/* DSE Ben Sir — EN / 中文 toggle for the interactive demo pages.
 *
 * Usage on a page:
 *   <script>window.LANG_ZH = { "English string": "中文", ... };</script>   (optional)
 *   <script>window.LANG_ZH_RULES = [ [/regex/, "replacement"], ... ];</script> (optional, applied after exact lookup)
 *   <script src="js/lang.js?v=1"></script>
 *
 * The button is injected fixed at the top-right. The chosen language is stored
 * in localStorage under "dseben-lang". DOM text nodes are translated by exact
 * match against the dictionary; dynamic text (slider readouts, canvas
 * fillText) is re-translated through a MutationObserver and a fillText hook.
 */
(function () {
  'use strict';

  var KEY = 'dseben-lang';
  var lang = 'en';
  try { lang = localStorage.getItem(KEY) === 'zh' ? 'zh' : 'en'; } catch (e) {}

  /* ---------- shared site chrome (nav / footer / common controls) ---------- */
  var CORE = {
    'DSE Ben Sir': 'DSE Ben Sir',
    'Physics Tutoring': '物理科補導',
    'How it works': '運作方式',
    'About Ben Sir': '關於 Ben Sir',
    'Courses': '課程',
    'Reviews': '評價',
    'FAQ': '常見問題',
    'Blog': '網誌',
    'WhatsApp': 'WhatsApp',
    'Home': '主頁',
    'Explore': '瀏覽',
    'Contact': '聯絡',
    'Ask a free question': '免費發問',
    'DSE Ben Sir. All rights reserved.': 'DSE Ben Sir。版權所有。',
    'Physics tutoring for DSE & HKAL': 'DSE 與 HKAL 物理補導',
    'One-on-one online Physics tutoring for DSE and HKAL students. Personalised notes, daily homework help and proven exam technique.':
      '為 DSE 與 HKAL 學生提供一對一在線物理補導。個人化筆記、每日功課輔導及經實證的應試技巧。',
    'Play': '播放',
    'Pause': '暫停',
    'Reset': '重設',
    'Start': '開始',
    'Pause / Resume': '暫停 / 繼續',
    'kg': '千克',
    'm/s': '米/秒',
    'm/s²': '米/秒²',
    's': '秒',
    'Chat with Ben Sir': '與 Ben Sir 傾談',
    'Book a one-on-one Zoom session with Ben Sir — or ask a free question on WhatsApp.':
      '與 Ben Sir 預約一對一 Zoom 課堂 — 或即場在 WhatsApp 免費發問。',
    'Want to master optics step by step?': '想一步步掌握光學嗎？'
  };

  var DICT = {};
  var RULES = [];
  function mergeDict() {
    DICT = {};
    var k;
    for (k in CORE) DICT[k] = CORE[k];
    for (k in (window.LANG_ZH || {})) DICT[k] = window.LANG_ZH[k];
    RULES = (window.LANG_ZH_RULES || []).slice();
  }
  mergeDict();

  function t(s) {
    if (lang !== 'zh') return s;
    if (DICT[s] !== undefined) return DICT[s];
    var trim = s.trim();
    if (DICT[trim] !== undefined) return DICT[trim];
    /* breadcrumb-style node: "/ <title>" — translate the trailing title */
    var m = trim.match(/^\/\s*(.+)$/);
    if (m && DICT[m[1]] !== undefined) return s.replace(m[1], DICT[m[1]]);
    var out = s;
    for (var i = 0; i < RULES.length; i++) {
      if (RULES[i][0].test(out)) out = out.replace(RULES[i][0], RULES[i][1]);
    }
    return out;
  }

  /* ---------- DOM translation ---------- */
  var origText = new WeakMap();   // text node -> original English
  var origAttr = new WeakMap();   // element -> {attr: original}
  var mutating = false;

  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1 };

  function translateTextNode(node) {
    var data = node.data;
    if (!data || !data.trim()) return;
    if (!origText.has(node)) origText.set(node, data);
    var en = origText.get(node);
    var lead = en.match(/^\s*/)[0];
    var trail = en.match(/\s*$/)[0];
    var core = en.trim();
    var zh = t(core);
    var out = lead + zh + trail;
    if (out !== node.data) node.data = out;
  }

  function translateElement(el) {
    if (!el || !el.attributes) return;
    var rec = origAttr.get(el);
    if (!rec) { rec = {}; origAttr.set(el, rec); }
    var attrs = ['placeholder', 'aria-label', 'title', 'alt', 'value'];
    for (var i = 0; i < attrs.length; i++) {
      var a = attrs[i];
      var v = el.getAttribute(a);
      if (v == null) continue;
      if (!(a in rec)) rec[a] = v;
      var zh = t(rec[a]);
      if (zh !== v) el.setAttribute(a, zh);
    }
  }

  /* element-level blocks: <p data-zh="key"> with the full Chinese HTML in the
   * dictionary under the same key — used for prose with inline markup. */
  var origHTML = new WeakMap();
  function translateElZh(el) {
    var k = el.getAttribute('data-zh');
    if (DICT[k] === undefined) return;
    if (!origHTML.has(el)) origHTML.set(el, el.innerHTML);
    var want = lang === 'zh' ? DICT[k] : origHTML.get(el);
    if (el.innerHTML !== want) el.innerHTML = want;
  }

  function walk(root) {
    if (mutating) return;
    mutating = true;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (n.nodeType === 1) {
          if (SKIP_TAGS[n.tagName]) return NodeFilter.FILTER_REJECT;
          if (n.hasAttribute && n.hasAttribute('data-zh')) { translateElZh(n); return NodeFilter.FILTER_REJECT; }
          return NodeFilter.FILTER_ACCEPT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === 3) translateTextNode(node);
      else translateElement(node);
    }
    mutating = false;
  }

  function restore(root) {
    if (mutating) return;
    mutating = true;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (n.nodeType === 1) {
          if (SKIP_TAGS[n.tagName]) return NodeFilter.FILTER_REJECT;
          if (n.hasAttribute && n.hasAttribute('data-zh')) { translateElZh(n); return NodeFilter.FILTER_REJECT; }
          return NodeFilter.FILTER_ACCEPT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === 3) {
        if (origText.has(node)) node.data = origText.get(node);
      } else if (origAttr.has(node)) {
        var rec = origAttr.get(node);
        for (var a in rec) node.setAttribute(a, rec[a]);
      }
    }
    mutating = false;
  }

  /* ---------- dynamic content: MutationObserver ---------- */
  var mo = new MutationObserver(function (muts) {
    if (lang !== 'zh' || mutating) return;
    for (var i = 0; i < muts.length; i++) {
      var m = muts[i];
      if (m.type === 'characterData') {
        translateTextNode(m.target);
      } else if (m.type === 'childList') {
        for (var j = 0; j < m.addedNodes.length; j++) {
          var n = m.addedNodes[j];
          if (n.nodeType === 1) walk(n);
          else if (n.nodeType === 3) translateTextNode(n);
        }
      }
    }
  });

  /* ---------- canvas fillText hook ---------- */
  var fillTextOrig = CanvasRenderingContext2D.prototype.fillText;
  CanvasRenderingContext2D.prototype.fillText = function (text, x, y, maxlen) {
    if (lang === 'zh' && typeof text === 'string') text = t(text);
    return fillTextOrig.call(this, text, x, y, maxlen);
  };

  /* ---------- toggle button ---------- */
  var btn = null;
  function makeButton() {
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-toggle';
    btn.setAttribute('aria-label', 'Toggle language / 切換語言');
    btn.addEventListener('click', function () {
      setLang(lang === 'zh' ? 'en' : 'zh');
    });
    document.body.appendChild(btn);
  }

  function applyTitle() {
    if (DICT['@title'] !== undefined) {
      document.title = lang === 'zh' ? DICT['@title'] : (origTitle || document.title);
    }
  }
  var origTitle = document.title;

  /* force canvas redraws in the new language by re-firing slider input */
  function nudgeCanvases() {
    var canvases = document.querySelectorAll('canvas');
    for (var i = 0; i < canvases.length; i++) {
      var cv = canvases[i];
      var scope = cv.closest('.animation-container') || cv.closest('section') || cv.parentElement || document;
      var inputs = scope.querySelectorAll ? scope.querySelectorAll('input[type="range"]') : [];
      if (inputs.length) {
        try { inputs[0].dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {}
      }
    }
  }

  function setLang(l) {
    lang = l;
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
    applyTitle();
    if (lang === 'zh') { walk(document.body); } else { restore(document.body); }
    nudgeCanvases();
    updateButton();
    // re-run once after paint so late dynamic content is caught
    setTimeout(function () { if (lang === 'zh') walk(document.body); }, 60);
  }

  function updateButton() {
    if (!btn) return;
    btn.textContent = lang === 'zh' ? 'EN' : '中文';
    btn.classList.toggle('zh', lang === 'zh');
  }

  /* ---------- styles ---------- */
  var css =
    '.lang-toggle{position:fixed;top:14px;right:18px;z-index:1000;' +
    'background:linear-gradient(135deg,#2563eb,#1d4ed8);color:#fff;border:0;' +
    'border-radius:999px;padding:8px 16px;font:600 13.5px/1 Inter,system-ui,sans-serif;' +
    'cursor:pointer;box-shadow:0 2px 10px rgba(15,23,42,.25);letter-spacing:.02em}' +
    '.lang-toggle:hover{background:#1e40af}' +
    '.lang-toggle.zh{background:linear-gradient(135deg,#0f172a,#1e293b)}';
  function injectStyles() {
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);
  }

  /* ---------- boot ---------- */
  function boot() {
    injectStyles();
    makeButton();
    updateButton();
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
    applyTitle();
    if (lang === 'zh') { walk(document.body); nudgeCanvases(); }
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.LANG = {
    t: t,
    get lang() { return lang; },
    set: setLang,
    retranslate: function () { if (lang === 'zh') walk(document.body); }
  };
})();