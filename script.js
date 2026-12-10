/* Interaksi situs: tema, bahasa, menu, tautan opsional, animasi muncul. */
(function () {
  'use strict';

  var root = document.documentElement;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- Tautan opsional dari config.js ---------- */
  var cfg = (typeof SITE_CONFIG === 'object' && SITE_CONFIG) ? SITE_CONFIG : {};
  document.querySelectorAll('[data-link]').forEach(function (el) {
    var key = el.getAttribute('data-link');
    var val = String(cfg[key] || '').trim();
    if (!val) return; /* tetap tersembunyi */
    if (key === 'email') {
      el.href = 'mailto:' + val;
    } else {
      el.href = val;
      if (key === 'cv' || /^https?:\/\//i.test(val)) {
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
      }
    }
    var label = el.querySelector('[data-link-text]');
    if (label) label.textContent = key === 'email' ? '(' + val + ')' : '';
    el.hidden = false;
  });

  /* ---------- Tema ---------- */
  var themeBtn = document.getElementById('themeToggle');
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  function paintThemeMeta() {
    if (!themeMeta) return;
    themeMeta.setAttribute('content', root.getAttribute('data-theme') === 'light' ? '#f7f5f0' : '#0d1117');
  }
  paintThemeMeta();
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      store.set('theme', next);
      paintThemeMeta();
    });
  }

  /* ---------- Bahasa (ID default, EN opsional) ---------- */
  var dict = (typeof I18N_EN === 'object' && I18N_EN) ? I18N_EN : {};
  var textNodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  var ariaNodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n-aria]'));
  var descMeta = document.querySelector('meta[name="description"]');
  var original = {
    title: document.title,
    desc: descMeta ? descMeta.getAttribute('content') : ''
  };
  textNodes.forEach(function (n) { n.setAttribute('data-id-html', n.innerHTML); });
  ariaNodes.forEach(function (n) { n.setAttribute('data-id-aria', n.getAttribute('aria-label') || ''); });

  var langBtns = Array.prototype.slice.call(document.querySelectorAll('.lang-btn'));

  function setLang(lang) {
    var en = lang === 'en';
    textNodes.forEach(function (n) {
      var key = n.getAttribute('data-i18n');
      n.innerHTML = (en && dict[key] != null) ? dict[key] : n.getAttribute('data-id-html');
    });
    ariaNodes.forEach(function (n) {
      var key = n.getAttribute('data-i18n-aria');
      n.setAttribute('aria-label', (en && dict[key] != null) ? dict[key] : n.getAttribute('data-id-aria'));
    });
    root.setAttribute('lang', en ? 'en' : 'id');
    document.title = (en && dict['meta.title']) ? dict['meta.title'] : original.title;
    if (descMeta) descMeta.setAttribute('content', (en && dict['meta.desc']) ? dict['meta.desc'] : original.desc);
    langBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === (en ? 'en' : 'id')));
    });
    /* Tautan opsional berisi teks yang ikut diterjemahkan: pasang ulang label email */
    var cfgEmail = String(cfg.email || '').trim();
    if (cfgEmail) {
      document.querySelectorAll('[data-link="email"] [data-link-text]').forEach(function (s) {
        s.textContent = '(' + cfgEmail + ')';
      });
    }
  }

  langBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var lang = b.getAttribute('data-lang');
      store.set('lang', lang);
      setLang(lang);
    });
  });
  if (store.get('lang') === 'en') setLang('en');

  /* ---------- Menu mobile ---------- */
  var menu = document.getElementById('menu');
  var menuBtn = document.getElementById('menuToggle');
  function closeMenu() {
    if (!menu || !menuBtn) return;
    menu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
  if (menu && menuBtn) {
    menuBtn.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
    window.addEventListener('resize', function () { if (window.innerWidth > 820) closeMenu(); });
  }

  /* ---------- Bayangan garis pada navbar saat scroll ---------- */
  var nav = document.getElementById('nav');
  function onScroll() {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 8);
    if (window.scrollY < 200) {
      document.querySelectorAll('.menu a.active').forEach(function (a) { a.classList.remove('active'); });
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Tahun footer ---------- */
  var yr = document.getElementById('year');
  if (yr) yr.textContent = String(new Date().getFullYear());

  /* ---------- Animasi muncul + penanda menu aktif ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var hasIO = 'IntersectionObserver' in window;

  if (hasIO) {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { revealIO.observe(el); });

    var links = {};
    document.querySelectorAll('.menu a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var sections = Object.keys(links).map(function (id) { return document.getElementById(id); }).filter(Boolean);
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove('active'); });
          var a = links[en.target.id];
          if (a) a.classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }
})();
