/* handfeel-ux-library demo runtime (window.hf). Load it in <head>, not deferred, so the theme is set before first paint.
   Contract: docs/component-spec.md section 6. Message protocol and examples: scripts/README.md. */
(function () {
  'use strict';

  var root = document.documentElement;
  var params = new URLSearchParams(location.search);
  var KEY = /^[a-z0-9-]{1,40}$/;
  var listeners = { theme: [], voice: [], pause: [], resume: [] };
  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var pausedByHost = false;
  var paused = document.hidden;

  function emit(type, detail) {
    listeners[type].slice().forEach(function (fn) {
      try { fn(detail); } catch (err) { console.error(err); }
    });
  }

  var hf = window.hf = {
    preview: params.get('preview') === '1',
    theme: 'paper',
    get paused() { return paused; },
    get reducedMotion() { return motion.matches; },

    setTheme: function (key) {
      if (!KEY.test(key)) return;
      hf.theme = key;
      root.setAttribute('data-theme', key);
      emit('theme', key);
    },

    /* Returns a function that removes the listener. */
    on: function (type, fn) {
      if (!listeners[type]) throw new Error('hf.on: unknown event "' + type + '"');
      listeners[type].push(fn);
      return function () {
        listeners[type] = listeners[type].filter(function (f) { return f !== fn; });
      };
    },

    /* Polite live region. Clearing first makes screen readers repeat identical text. */
    announce: function (text) {
      if (!document.body) return;
      if (!live) {
        live = document.createElement('div');
        live.setAttribute('role', 'status');
        live.setAttribute('aria-live', 'polite');
        live.setAttribute('data-hf-live', '');
        live.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;margin:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none';
        document.body.appendChild(live);
      }
      live.textContent = '';
      clearTimeout(liveTimer);
      liveTimer = setTimeout(function () { live.textContent = String(text); }, 60);
    }
  };
  var live, liveTimer;

  /* The address wins, then a theme written on <html> (the web kit writes "plain"), then paper. */
  hf.setTheme(params.get('theme') || root.getAttribute('data-theme') || 'paper');
  if (hf.preview) root.setAttribute('data-preview', '');

  /* pause / resume: the tab is hidden, or the host page says the card is off screen. */
  function syncPause() {
    var next = pausedByHost || document.hidden;
    if (next === paused) return;
    paused = next;
    emit(paused ? 'pause' : 'resume');
  }
  document.addEventListener('visibilitychange', syncPause);

  /* ---- Inside a host page ----
     focus() and scrollIntoView() also scroll every page around a same-origin frame, so a demo that focuses its first
     field moves the gallery. In a frame they are replaced by versions that only scroll what is in here. */
  function reveal(el, block, inline, behavior) {
    var movedX = 0, movedY = 0; /* a smooth scroll has not happened yet when the next scroller is worked out */
    var root = document.scrollingElement || document.documentElement;
    var own = getComputedStyle(el);
    for (var p = el; p; p = up(p)) {
      if (p !== el && (p === root || (p !== document.body && /auto|scroll|hidden/.test(getComputedStyle(p).overflow)))) {
        var t = el.getBoundingClientRect(), v = p.getBoundingClientRect(), pad = getComputedStyle(p);
        var top = p === root ? 0 : v.top + p.clientTop, left = p === root ? 0 : v.left + p.clientLeft;
        var y = delta(block, t.top - movedY - px(own.scrollMarginTop), t.bottom - movedY + px(own.scrollMarginBottom), top + px(pad.scrollPaddingTop), top + p.clientHeight - px(pad.scrollPaddingBottom));
        var x = delta(inline, t.left - movedX - px(own.scrollMarginLeft), t.right - movedX + px(own.scrollMarginRight), left + px(pad.scrollPaddingLeft), left + p.clientWidth - px(pad.scrollPaddingRight));
        y = Math.max(-p.scrollTop, Math.min(y, p.scrollHeight - p.clientHeight - p.scrollTop));
        x = Math.max(-p.scrollLeft, Math.min(x, p.scrollWidth - p.clientWidth - p.scrollLeft));
        if (Math.abs(x) >= 1 || Math.abs(y) >= 1) { p.scrollBy({ left: x, top: y, behavior: behavior || 'auto' }); movedX += x; movedY += y; }
      }
      if (getComputedStyle(p).position === 'fixed') break;
    }
  }
  function up(el) { return el.assignedSlot || el.parentElement || el.getRootNode().host || null; }
  function px(value) { return parseFloat(value) || 0; }
  function delta(align, start, end, from, to) {
    var fits = start >= from && end <= to;
    if (align === 'start') return start - from;
    if (align === 'end') return end - to;
    if (align === 'center' || (align === 'needed' && !fits)) return (start + end) / 2 - (from + to) / 2;
    if (fits || (start < from && end > to)) return 0;
    return (start < from) === (end - start <= to - from) ? start - from : end - to;
  }
  if (window.parent !== window) {
    Element.prototype.scrollIntoView = function (o) {
      if (!this.isConnected || !this.getClientRects().length) return;
      if (o === undefined || typeof o === 'boolean') o = { block: o === false ? 'end' : 'start' };
      o = o || {};
      reveal(this, o.block || 'start', o.inline || 'nearest', o.behavior);
    };
    [HTMLElement.prototype, SVGElement.prototype].forEach(function (proto) {
      var focus = proto.focus;
      proto.focus = function (o) {
        var opts = Object.assign({}, o, { preventScroll: true }), before = document.activeElement;
        focus.call(this, opts);
        if (!(o && o.preventScroll) && document.activeElement === this && before !== this) reveal(this, 'needed', 'needed');
      };
    });
    /* These two focus something by themselves, sometimes a frame later. Put the pages around us back where they were. */
    [[window.HTMLDialogElement, 'showModal'], [HTMLElement, 'showPopover']].forEach(function (m) {
      var native = m[0] && m[0].prototype[m[1]];
      if (native) m[0].prototype[m[1]] = function () {
        var still = outerScrollers();
        native.apply(this, arguments);
        still();
        /* A frame out of sight is paused, and only goes on when somebody scrolls to it: by then it is too late to put anything back. */
        var until = performance.now() + 200, soon = function () { if (performance.now() < until) still(); };
        requestAnimationFrame(function () { soon(); requestAnimationFrame(soon); });
      };
    });
  }
  function outerScrollers() {
    var list = [];
    try {
      for (var w = window; w.frameElement; w = w.parent) {
        for (var el = w.frameElement; el; el = up(el)) list.push([el, el.scrollLeft, el.scrollTop]);
      }
    } catch (err) { /* the host is another origin, which cannot be scrolled from here */ }
    return function () {
      list.forEach(function (s) {
        if (s[0].scrollLeft !== s[1] || s[0].scrollTop !== s[2]) s[0].scrollTo({ left: s[1], top: s[2], behavior: 'instant' });
      });
    };
  }

  /* ---- Simulated hardware ---- */

  var DPAD = {
    up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight',
    enter: 'Enter', select: 'Enter', ok: 'Enter', center: 'Enter', back: 'Escape', escape: 'Escape'
  };
  var BUTTON = { a: 'Enter', b: 'Escape', x: 'x', y: 'y', l: 'q', r: 'e', l1: 'q', r1: 'e', lb: 'q', rb: 'e' };
  var CODE = { x: 'KeyX', y: 'KeyY', q: 'KeyQ', e: 'KeyE' };
  var KEYCODE = { ArrowUp: 38, ArrowDown: 40, ArrowLeft: 37, ArrowRight: 39, Enter: 13, Escape: 27, x: 88, y: 89, q: 81, e: 69 };
  var CROWN = { up: -40, down: 40 };
  var CLICKS_ON_ENTER = 'button, a[href], summary, input[type=button], input[type=submit], input[type=reset], input[type=image]';

  /* Clicking an on-screen button in the host page takes window focus, and browsers then forget which element had
     focus in here. Remember it, so a D-pad press carries on from where the user was. */
  var last = null;
  document.addEventListener('focusin', function (e) { last = e.target; });
  document.addEventListener('focusout', function () {
    setTimeout(function () {
      if (document.hasFocus() && document.activeElement === document.body) last = null;
    }, 0);
  });

  function target() {
    var el = document.activeElement;
    if (el && el !== root && el !== document.body) return el;
    return last && last.isConnected ? last : document.body;
  }

  function key(type, name, el) {
    return el.dispatchEvent(new KeyboardEvent(type, {
      key: name, code: CODE[name] || name, keyCode: KEYCODE[name], which: KEYCODE[name],
      bubbles: true, cancelable: true, composed: true, view: window
    }));
  }

  /* phase is optional: 'down' or 'up' for press-and-hold, otherwise a full press. */
  function press(name, phase) {
    if (!name) return;
    if (!hf.preview && !document.hasFocus()) {
      var back = target();
      window.focus();
      if (back !== document.body && back !== document.activeElement) back.focus({ preventScroll: true });
    }
    if (phase !== 'up') {
      var el = target();
      var proceed = key('keydown', name, el);
      /* Synthetic keys have no default action, so do what the browser would. */
      if (proceed && name === 'Enter' && el.matches(CLICKS_ON_ENTER) && !el.disabled) el.click();
    }
    if (phase !== 'down') key('keyup', name, target());
  }

  function input(control, value, phase) {
    if (control === 'crown') {
      var delta = typeof value === 'number' ? value : CROWN[value];
      if (!isFinite(delta) || !delta) return;
      target().dispatchEvent(new WheelEvent('wheel', {
        deltaY: delta, bubbles: true, cancelable: true, composed: true, view: window
      }));
    } else if (control === 'dpad') {
      press(DPAD[String(value).toLowerCase()], phase);
    } else if (control === 'button') {
      press(BUTTON[String(value).toLowerCase()], phase);
    } else if (control === 'voice') {
      var text = String(value == null ? '' : value).trim().slice(0, 500);
      if (text) emit('voice', text);
    }
  }

  /* Only the page that embeds or opened this one may talk to it, and only from the same origin.
     (Opened from disk every file has an opaque origin, so there the source check stands alone.) */
  window.addEventListener('message', function (event) {
    var data = event.data;
    if (!data || typeof data.type !== 'string' || data.type.indexOf('hf:') !== 0) return;
    if (event.source !== window.parent && event.source !== window.opener) return;
    if (event.origin !== location.origin && location.protocol !== 'file:') return;
    if (data.type === 'hf:theme') hf.setTheme(String(data.theme));
    else if (data.type === 'hf:input') input(data.control, data.value, data.phase);
    else if (data.type === 'hf:pause' || data.type === 'hf:resume') {
      pausedByHost = data.type === 'hf:pause';
      syncPause();
    }
  });
})();
