/* Display controls: theme and language.
   Both choices are remembered, the theme starts from the system preference,
   and neither needs the network. */
(function () {
  var root = document.documentElement;
  var THEME_KEY = 'dm-theme';
  var LANG_KEY = 'dm-lang';

  function stored(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }
  function systemTheme() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  /* ---------- collapsible section list ---------- */
  var NAV_KEY = 'dm-nav';
  var nav = document.getElementById('nav');
  var navToggle = document.getElementById('nav-toggle');
  var navShow = document.getElementById('nav-show');
  var wide = window.matchMedia ? window.matchMedia('(min-width: 900px)') : null;

  function syncInert() {
    if (!nav) return;
    var closed = root.classList.contains('nav-collapsed');
    var hide = closed && (!wide || wide.matches);
    if (hide) nav.setAttribute('inert', '');
    else nav.removeAttribute('inert');
  }

  function applyNav(closed) {
    root.classList.toggle('nav-collapsed', closed);
    if (navToggle) navToggle.setAttribute('aria-expanded', closed ? 'false' : 'true');
    if (navShow) {
      navShow.hidden = !closed;
      navShow.setAttribute('aria-expanded', closed ? 'false' : 'true');
    }
    syncInert();
  }

  function setNav(closed) {
    store(NAV_KEY, closed ? 'closed' : 'open');
    applyNav(closed);
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      setNav(!root.classList.contains('nav-collapsed'));
    });
  }
  if (navShow) {
    navShow.addEventListener('click', function () {
      setNav(false);
      if (navToggle) navToggle.focus();
    });
  }
  if (wide) {
    var onWide = function () { syncInert(); };
    if (wide.addEventListener) wide.addEventListener('change', onWide);
    else if (wide.addListener) wide.addListener(onWide);
  }
  applyNav(stored(NAV_KEY) === 'closed');

  /* ---------- theme ---------- */
  var themeBtn = document.getElementById('theme-toggle');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeBtn) themeBtn.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f5f7fc' : '#04060d');
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      store(THEME_KEY, next);
      applyTheme(next);
      document.dispatchEvent(new CustomEvent('themechange', { detail: { theme: next } }));
    });
  }

  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: light)');
    var onChange = function () { if (!stored(THEME_KEY)) applyTheme(systemTheme()); };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }

  applyTheme(stored(THEME_KEY) === 'light' || stored(THEME_KEY) === 'dark' ? stored(THEME_KEY) : systemTheme());

  /* ---------- language ---------- */
  var langBtn = document.getElementById('lang-toggle');

  function applyLang(lang) {
    var ar = lang === 'ar';
    root.setAttribute('lang', ar ? 'ar' : 'en');
    root.setAttribute('dir', ar ? 'rtl' : 'ltr');
    if (langBtn) langBtn.setAttribute('aria-pressed', ar ? 'true' : 'false');
    if (window.DM_I18N) window.DM_I18N.apply(ar);
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
  }

  if (langBtn) {
    langBtn.addEventListener('click', function () {
      var next = root.getAttribute('lang') === 'ar' ? 'en' : 'ar';
      store(LANG_KEY, next);
      applyLang(next);
    });
  }

  applyLang(stored(LANG_KEY) === 'ar' ? 'ar' : 'en');
})();

/* The phone layout pins the two display controls in a row under the section
   strip, and that strip's height depends on how many sections it lists, so the
   row is told where to sit rather than guessing. */
(function () {
  function navHeight() {
    var nav = document.getElementById('nav');
    if (!nav) return;
    var h = Math.round(nav.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--nav-h', h + 'px');
  }
  window.addEventListener('resize', navHeight);
  window.addEventListener('load', navHeight);
  var nav = document.getElementById('nav');
  if (nav && window.ResizeObserver) new ResizeObserver(navHeight).observe(nav);
  navHeight();
})();
