/* Handfeel demo runtime (window.hf). Load it in <head>, not deferred, so the theme is set before first paint.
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

  hf.setTheme(params.get('theme') || 'paper');
  if (hf.preview) root.setAttribute('data-preview', '');

  /* pause / resume: the tab is hidden, or the host page says the card is off screen. */
  function syncPause() {
    var next = pausedByHost || document.hidden;
    if (next === paused) return;
    paused = next;
    emit(paused ? 'pause' : 'resume');
  }
  document.addEventListener('visibilitychange', syncPause);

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
