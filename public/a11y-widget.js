/**
 * סרגל נגישות — Drop-in Widget (Vanilla JS)
 * הדביקו לפני </body>:
 *   <script src="/a11y-widget.js" defer></script>
 *
 * מבודד לחלוטין: לא משנה layout/מיקום של האתר.
 * פיצ'רים מופעלים רק דרך קלאסים על <html>/<body>.
 */
(function () {
  'use strict';

  if (window.__MY_A11Y_WIDGET_LOADED__) return;
  window.__MY_A11Y_WIDGET_LOADED__ = true;

  var PREFIX = 'my-a11y';
  var STORAGE_KEY = 'my-a11y-settings-v1';
  var ROOT_ID = PREFIX + '-root';

  var DEFAULTS = {
    fontScale: 0, // -2..4
    contrast: false,
    grayscale: false,
    underlineLinks: false,
    readableFont: false,
    position: 'left', // 'left' | 'right' — פינה תחתונה ב-LTR; ב-RTL זה ימין/שמאל בהתאמה ויזואלית
  };

  var state = loadState();

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return Object.assign({}, DEFAULTS);
      return Object.assign({}, DEFAULTS, JSON.parse(raw));
    } catch (e) {
      return Object.assign({}, DEFAULTS);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* ignore quota / private mode */
    }
  }

  function injectStyles() {
    if (document.getElementById(PREFIX + '-styles')) return;

    var css =
      /* ===== Widget UI (fully scoped) ===== */
      '#' +
      ROOT_ID +
      ',' +
      '#' +
      ROOT_ID +
      ' *,' +
      '#' +
      ROOT_ID +
      ' *::before,' +
      '#' +
      ROOT_ID +
      ' *::after{' +
      'box-sizing:border-box !important;' +
      'font-family:Heebo,Arial,Helvetica,sans-serif !important;' +
      '}' +
      '#' +
      ROOT_ID +
      '{' +
      'all:initial;' +
      'position:fixed !important;' +
      'z-index:2147483000 !important;' +
      'direction:rtl !important;' +
      'inset:auto 16px 16px auto !important;' +
      'font-size:16px !important;' +
      'line-height:1.4 !important;' +
      'color:#1f1f1f !important;' +
      '}' +
      '#' +
      ROOT_ID +
      '[data-position="right"]{' +
      'inset:auto auto 16px 16px !important;' +
      '}' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-fab{' +
      'appearance:none !important;' +
      'border:0 !important;' +
      'margin:0 !important;' +
      'padding:0 !important;' +
      'width:56px !important;' +
      'height:56px !important;' +
      'border-radius:999px !important;' +
      'background:#2f5d50 !important;' +
      'color:#fff !important;' +
      'cursor:pointer !important;' +
      'display:inline-flex !important;' +
      'align-items:center !important;' +
      'justify-content:center !important;' +
      'box-shadow:0 8px 24px rgba(0,0,0,.22) !important;' +
      'transition:transform .15s ease, box-shadow .15s ease !important;' +
      '}' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-fab:hover{' +
      'transform:translateY(-1px) !important;' +
      'box-shadow:0 10px 28px rgba(0,0,0,.28) !important;' +
      '}' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-fab:focus-visible{' +
      'outline:3px solid #f0c14b !important;' +
      'outline-offset:3px !important;' +
      '}' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-fab-icon{' +
      'width:26px !important;' +
      'height:26px !important;' +
      'display:block !important;' +
      'fill:currentColor !important;' +
      '}' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-panel{' +
      'position:absolute !important;' +
      'bottom:68px !important;' +
      'right:0 !important;' +
      'width:min(320px, calc(100vw - 24px)) !important;' +
      'max-height:min(70vh, 520px) !important;' +
      'overflow:auto !important;' +
      'background:#fff !important;' +
      'color:#1f1f1f !important;' +
      'border:1px solid rgba(0,0,0,.12) !important;' +
      'border-radius:14px !important;' +
      'box-shadow:0 16px 40px rgba(0,0,0,.22) !important;' +
      'padding:14px !important;' +
      'display:none !important;' +
      '}' +
      '#' +
      ROOT_ID +
      '[data-position="right"] .' +
      PREFIX +
      '-panel{' +
      'right:auto !important;' +
      'left:0 !important;' +
      '}' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-panel[data-open="true"]{' +
      'display:block !important;' +
      '}' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-header{' +
      'display:flex !important;' +
      'align-items:center !important;' +
      'justify-content:space-between !important;' +
      'gap:8px !important;' +
      'margin:0 0 12px !important;' +
      '}' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-title{' +
      'margin:0 !important;' +
      'font-size:1.05rem !important;' +
      'font-weight:700 !important;' +
      'color:#1f1f1f !important;' +
      '}' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-close,' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-action,' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-toggle,' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-reset{' +
      'appearance:none !important;' +
      'border:1px solid rgba(0,0,0,.18) !important;' +
      'background:#f7f4ef !important;' +
      'color:#1f1f1f !important;' +
      'border-radius:10px !important;' +
      'cursor:pointer !important;' +
      'font-size:.92rem !important;' +
      'line-height:1.2 !important;' +
      'padding:10px 12px !important;' +
      'margin:0 !important;' +
      '}' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-close{' +
      'width:36px !important;' +
      'height:36px !important;' +
      'padding:0 !important;' +
      'display:inline-flex !important;' +
      'align-items:center !important;' +
      'justify-content:center !important;' +
      '}' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-close:focus-visible,' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-action:focus-visible,' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-toggle:focus-visible,' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-reset:focus-visible{' +
      'outline:3px solid #2f5d50 !important;' +
      'outline-offset:2px !important;' +
      '}' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-group{' +
      'margin:0 0 12px !important;' +
      'padding:10px !important;' +
      'border:1px solid rgba(0,0,0,.08) !important;' +
      'border-radius:12px !important;' +
      'background:#fbfaf7 !important;' +
      '}' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-label{' +
      'display:block !important;' +
      'margin:0 0 8px !important;' +
      'font-size:.86rem !important;' +
      'font-weight:600 !important;' +
      'color:#333 !important;' +
      '}' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-row{' +
      'display:flex !important;' +
      'gap:8px !important;' +
      'align-items:center !important;' +
      '}' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-action{' +
      'flex:1 1 auto !important;' +
      'min-height:40px !important;' +
      '}' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-scale{' +
      'min-width:42px !important;' +
      'text-align:center !important;' +
      'font-weight:700 !important;' +
      '}' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-toggle{' +
      'width:100% !important;' +
      'text-align:right !important;' +
      'display:flex !important;' +
      'justify-content:space-between !important;' +
      'align-items:center !important;' +
      'gap:10px !important;' +
      'margin:0 0 8px !important;' +
      '}' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-toggle[aria-pressed="true"]{' +
      'background:#2f5d50 !important;' +
      'border-color:#2f5d50 !important;' +
      'color:#fff !important;' +
      '}' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-toggle-state{' +
      'font-size:.8rem !important;' +
      'opacity:.9 !important;' +
      '}' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-reset{' +
      'width:100% !important;' +
      'background:#fff !important;' +
      'border-color:#c9a852 !important;' +
      'font-weight:700 !important;' +
      '}' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-hint{' +
      'margin:8px 0 0 !important;' +
      'font-size:.75rem !important;' +
      'color:#666 !important;' +
      '}' +
      /* ===== Page effects — classes on html/body only; never touch layout ===== */
      'html.a11y-font-scale-1{font-size:106.25% !important;}' +
      'html.a11y-font-scale-2{font-size:112.5% !important;}' +
      'html.a11y-font-scale-3{font-size:118.75% !important;}' +
      'html.a11y-font-scale-4{font-size:125% !important;}' +
      'html.a11y-font-scale--1{font-size:93.75% !important;}' +
      'html.a11y-font-scale--2{font-size:87.5% !important;}' +
      /* High contrast via invert (preserves layout completely); widget excluded */ +
      'body.a11y-active-contrast > *:not(#' +
      ROOT_ID +
      '){' +
      'filter:invert(1) hue-rotate(180deg) !important;' +
      '}' +
      'body.a11y-active-contrast > *:not(#' +
      ROOT_ID +
      ') img,' +
      'body.a11y-active-contrast > *:not(#' +
      ROOT_ID +
      ') video,' +
      'body.a11y-active-contrast > *:not(#' +
      ROOT_ID +
      ') picture,' +
      'body.a11y-active-contrast > *:not(#' +
      ROOT_ID +
      ') canvas{' +
      'filter:invert(1) hue-rotate(180deg) !important;' +
      '}' +
      /* Grayscale — only page content, not the widget */ +
      'html.a11y-grayscale body > *:not(#' +
      ROOT_ID +
      '){' +
      'filter:grayscale(1) !important;' +
      '}' +
      /* Combined contrast + grayscale */ +
      'html.a11y-grayscale body.a11y-active-contrast > *:not(#' +
      ROOT_ID +
      '){' +
      'filter:grayscale(1) invert(1) hue-rotate(180deg) !important;' +
      '}' +
      'html.a11y-underline-links a:not(#' +
      ROOT_ID +
      ' a){' +
      'text-decoration:underline !important;' +
      'text-underline-offset:0.18em !important;' +
      'text-decoration-thickness:0.12em !important;' +
      '}' +
      'html.a11y-readable-font body *:not(#' +
      ROOT_ID +
      '):not(#' +
      ROOT_ID +
      ' *){' +
      'font-family:Arial,Helvetica,sans-serif !important;' +
      'letter-spacing:0.02em !important;' +
      'word-spacing:0.04em !important;' +
      '}' +
      '@media (prefers-reduced-motion: reduce){' +
      '#' +
      ROOT_ID +
      ' .' +
      PREFIX +
      '-fab{transition:none !important;}' +
      '}';

    var style = document.createElement('style');
    style.id = PREFIX + '-styles';
    style.type = 'text/css';
    style.appendChild(document.createTextNode(css));
    document.head.appendChild(style);
  }

  function clampScale(n) {
    n = parseInt(n, 10);
    if (isNaN(n)) return 0;
    if (n < -2) return -2;
    if (n > 4) return 4;
    return n;
  }

  function clearFontScaleClasses(html) {
    var i;
    for (i = -2; i <= 4; i++) {
      if (i === 0) continue;
      html.classList.remove('a11y-font-scale-' + i);
    }
  }

  function applyToDocument() {
    var html = document.documentElement;
    var body = document.body;
    if (!body) return;

    clearFontScaleClasses(html);
    state.fontScale = clampScale(state.fontScale);
    if (state.fontScale !== 0) {
      html.classList.add('a11y-font-scale-' + state.fontScale);
    }

    body.classList.toggle('a11y-active-contrast', !!state.contrast);
    // Prefer html-scoped grayscale to keep widget colorful
    html.classList.toggle('a11y-grayscale', !!state.grayscale);
    body.classList.toggle('a11y-active-grayscale', false);

    html.classList.toggle('a11y-underline-links', !!state.underlineLinks);
    html.classList.toggle('a11y-readable-font', !!state.readableFont);

    var root = document.getElementById(ROOT_ID);
    if (root) {
      root.setAttribute('data-position', state.position === 'right' ? 'right' : 'left');
    }

    syncPanelUI();
  }

  function syncPanelUI() {
    var root = document.getElementById(ROOT_ID);
    if (!root) return;

    var scaleEl = root.querySelector('.' + PREFIX + '-scale');
    if (scaleEl) {
      var pct = 100 + state.fontScale * 6.25;
      scaleEl.textContent = Math.round(pct) + '%';
    }

    setToggle('contrast', state.contrast);
    setToggle('grayscale', state.grayscale);
    setToggle('underlineLinks', state.underlineLinks);
    setToggle('readableFont', state.readableFont);
    setToggle('positionRight', state.position === 'right');

    var posBtn = root.querySelector('[data-a11y-toggle="positionRight"] span:first-child');
    if (posBtn) {
      posBtn.textContent =
        state.position === 'right'
          ? 'מיקום כפתור: ימין המסך'
          : 'מיקום כפתור: שמאל המסך';
    }
  }

  function setToggle(key, on) {
    var root = document.getElementById(ROOT_ID);
    if (!root) return;
    var btn = root.querySelector('[data-a11y-toggle="' + key + '"]');
    if (!btn) return;
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    var stateEl = btn.querySelector('.' + PREFIX + '-toggle-state');
    if (stateEl) stateEl.textContent = on ? 'פעיל' : 'כבוי';
  }

  function openPanel() {
    var root = document.getElementById(ROOT_ID);
    var panel = root && root.querySelector('.' + PREFIX + '-panel');
    var fab = root && root.querySelector('.' + PREFIX + '-fab');
    if (!panel || !fab) return;

    panel.setAttribute('data-open', 'true');
    fab.setAttribute('aria-expanded', 'true');
    panel.removeAttribute('hidden');

    // Focus first focusable
    var first = panel.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (first) first.focus();
  }

  function closePanel(returnFocus) {
    var root = document.getElementById(ROOT_ID);
    var panel = root && root.querySelector('.' + PREFIX + '-panel');
    var fab = root && root.querySelector('.' + PREFIX + '-fab');
    if (!panel || !fab) return;

    panel.setAttribute('data-open', 'false');
    panel.setAttribute('hidden', '');
    fab.setAttribute('aria-expanded', 'false');
    if (returnFocus !== false) fab.focus();
  }

  function isOpen() {
    var panel = document.querySelector('#' + ROOT_ID + ' .' + PREFIX + '-panel');
    return !!(panel && panel.getAttribute('data-open') === 'true');
  }

  function getFocusable(container) {
    return Array.prototype.slice.call(
      container.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter(function (el) {
      return el.offsetParent !== null || el === document.activeElement;
    });
  }

  function onKeyDown(e) {
    if (!isOpen()) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closePanel(true);
      return;
    }

    if (e.key !== 'Tab') return;

    var panel = document.querySelector('#' + ROOT_ID + ' .' + PREFIX + '-panel');
    if (!panel) return;
    var items = getFocusable(panel);
    if (!items.length) return;

    var first = items[0];
    var last = items[items.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function onDocumentClick(e) {
    if (!isOpen()) return;
    var root = document.getElementById(ROOT_ID);
    if (!root) return;
    if (!root.contains(e.target)) closePanel(false);
  }

  function buildUI() {
    if (document.getElementById(ROOT_ID)) return;

    var root = document.createElement('div');
    root.id = ROOT_ID;
    root.setAttribute('data-position', state.position === 'right' ? 'right' : 'left');
    root.setAttribute('lang', 'he');
    root.setAttribute('dir', 'rtl');

    root.innerHTML =
      '<button type="button" class="' +
      PREFIX +
      '-fab" aria-label="פתח תפריט נגישות" aria-haspopup="dialog" aria-expanded="false" aria-controls="' +
      PREFIX +
      '-panel">' +
      '<svg class="' +
      PREFIX +
      '-fab-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M12 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm-1 5h2v4h3v2h-3v7h-2v-7H8v-2h3V7z"/>' +
      '<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".35"/>' +
      '</svg>' +
      '</button>' +
      '<div class="' +
      PREFIX +
      '-panel" id="' +
      PREFIX +
      '-panel" role="dialog" aria-modal="true" aria-labelledby="' +
      PREFIX +
      '-title" data-open="false" hidden>' +
      '<div class="' +
      PREFIX +
      '-header">' +
      '<h2 class="' +
      PREFIX +
      '-title" id="' +
      PREFIX +
      '-title">סרגל נגישות</h2>' +
      '<button type="button" class="' +
      PREFIX +
      '-close" aria-label="סגור תפריט נגישות">×</button>' +
      '</div>' +
      '<div class="' +
      PREFIX +
      '-group">' +
      '<span class="' +
      PREFIX +
      '-label" id="' +
      PREFIX +
      '-font-label">גודל טקסט</span>' +
      '<div class="' +
      PREFIX +
      '-row" role="group" aria-labelledby="' +
      PREFIX +
      '-font-label">' +
      '<button type="button" class="' +
      PREFIX +
      '-action" data-a11y-font="-1" aria-label="הקטן טקסט">א−</button>' +
      '<span class="' +
      PREFIX +
      '-scale" aria-live="polite">100%</span>' +
      '<button type="button" class="' +
      PREFIX +
      '-action" data-a11y-font="1" aria-label="הגדל טקסט">א+</button>' +
      '</div>' +
      '</div>' +
      '<div class="' +
      PREFIX +
      '-group">' +
      '<button type="button" class="' +
      PREFIX +
      '-toggle" data-a11y-toggle="contrast" aria-pressed="false">' +
      '<span>ניגודיות גבוהה</span><span class="' +
      PREFIX +
      '-toggle-state">כבוי</span></button>' +
      '<button type="button" class="' +
      PREFIX +
      '-toggle" data-a11y-toggle="grayscale" aria-pressed="false">' +
      '<span>גווני אפור</span><span class="' +
      PREFIX +
      '-toggle-state">כבוי</span></button>' +
      '<button type="button" class="' +
      PREFIX +
      '-toggle" data-a11y-toggle="underlineLinks" aria-pressed="false">' +
      '<span>הדגשת קישורים</span><span class="' +
      PREFIX +
      '-toggle-state">כבוי</span></button>' +
      '<button type="button" class="' +
      PREFIX +
      '-toggle" data-a11y-toggle="readableFont" aria-pressed="false">' +
      '<span>גופן קריא</span><span class="' +
      PREFIX +
      '-toggle-state">כבוי</span></button>' +
      '<button type="button" class="' +
      PREFIX +
      '-toggle" data-a11y-toggle="positionRight" aria-pressed="false">' +
      '<span>מיקום כפתור: שמאל המסך</span><span class="' +
      PREFIX +
      '-toggle-state">כבוי</span></button>' +
      '</div>' +
      '<button type="button" class="' +
      PREFIX +
      '-reset" data-a11y-reset>איפוס הגדרות</button>' +
      '<p class="' +
      PREFIX +
      '-hint">ניתן לסגור ב־Esc. ההגדרות נשמרות אוטומטית.</p>' +
      '</div>';

    document.body.appendChild(root);

    var fab = root.querySelector('.' + PREFIX + '-fab');
    var panel = root.querySelector('.' + PREFIX + '-panel');
    var closeBtn = root.querySelector('.' + PREFIX + '-close');

    fab.addEventListener('click', function () {
      if (isOpen()) closePanel(true);
      else openPanel();
    });

    closeBtn.addEventListener('click', function () {
      closePanel(true);
    });

    root.addEventListener('click', function (e) {
      var t = e.target.closest('[data-a11y-font]');
      if (t) {
        var delta = parseInt(t.getAttribute('data-a11y-font'), 10) || 0;
        state.fontScale = clampScale(state.fontScale + delta);
        saveState();
        applyToDocument();
        return;
      }

      var toggle = e.target.closest('[data-a11y-toggle]');
      if (toggle) {
        var key = toggle.getAttribute('data-a11y-toggle');
        if (key === 'contrast') state.contrast = !state.contrast;
        else if (key === 'grayscale') state.grayscale = !state.grayscale;
        else if (key === 'underlineLinks') state.underlineLinks = !state.underlineLinks;
        else if (key === 'readableFont') state.readableFont = !state.readableFont;
        else if (key === 'positionRight') {
          state.position = state.position === 'right' ? 'left' : 'right';
          // Update label text
          var label = toggle.querySelector('span');
          if (label && !label.classList.contains(PREFIX + '-toggle-state')) {
            label.textContent =
              state.position === 'right'
                ? 'מיקום כפתור: ימין המסך'
                : 'מיקום כפתור: שמאל המסך';
          }
        }
        saveState();
        applyToDocument();
        return;
      }

      if (e.target.closest('[data-a11y-reset]')) {
        state = Object.assign({}, DEFAULTS);
        saveState();
        applyToDocument();
        // Reset position label
        var posBtn = root.querySelector('[data-a11y-toggle="positionRight"] span:first-child');
        if (posBtn) posBtn.textContent = 'מיקום כפתור: שמאל המסך';
      }
    });

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onDocumentClick);
  }

  function init() {
    injectStyles();
    buildUI();
    applyToDocument();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
