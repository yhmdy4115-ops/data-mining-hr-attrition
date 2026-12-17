/* Motion layer for the attrition case study and the dashboard.
   Everything here is additive: with JavaScript off, or with reduced motion on,
   the page reads exactly as it does without it. Transform and opacity only. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var supportsIO = 'IntersectionObserver' in window;

  /* ---------- 1. decorate: reveal classes, counters, chart plates ---------- */

  var COUNT_SEL = '.stat-num, .tile-num, .kv-num, .big-pair span, .cap b';

  function addReveal(el, opts) {
    if (!el || el.nodeType !== 1) return;
    opts = opts || {};
    el.classList.add('rv');
    if (opts.blur) el.classList.add('rv-blur');
    if (opts.pop) el.classList.add('rv-pop');
    if (opts.y != null) el.style.setProperty('--rv-y', opts.y + 'px');
    if (opts.x != null) el.style.setProperty('--rv-x', opts.x + 'px');
    if (opts.d) el.style.setProperty('--rv-d', opts.d + 'ms');
  }

  function stagger(nodes, step, opts) {
    Array.prototype.forEach.call(nodes, function (el, i) {
      var o = { blur: opts && opts.blur, pop: opts && opts.pop, y: opts && opts.y, x: opts && opts.x };
      o.d = Math.min(i * step, 420);
      addReveal(el, o);
    });
  }

  function decorate() {
    var blocks = document.querySelectorAll('main > header, main > section, main > footer');
    Array.prototype.forEach.call(blocks, function (block) {
      var ghost = block.querySelector(':scope > .sec-num');
      if (ghost) addReveal(ghost, { y: 0, d: 40 });

      var kids = block.children;
      var step = 0;
      Array.prototype.forEach.call(kids, function (el) {
        if (el === ghost) return;
        var tag = el.tagName.toLowerCase();

        if (tag === 'h1' || tag === 'h2') {
          addReveal(el, { blur: true, y: 26, d: 30 });
          step = 90;
          return;
        }
        if (el.classList.contains('say') || el.classList.contains('kicker') || el.classList.contains('lede')) {
          addReveal(el, { y: 22, d: 60 });
          return;
        }
        if (el.classList.contains('stat')) {
          addReveal(el, { y: 34, d: 90 });
          return;
        }
        if (tag === 'figure' || el.classList.contains('table-wrap') || el.classList.contains('panel')) {
          addReveal(el, { blur: true, y: 40, d: 60 });
          return;
        }
        if (el.classList.contains('tiles')) {
          stagger(el.children, 90, { y: 34, pop: true });
          return;
        }
        if (el.classList.contains('cards')) {
          stagger(el.children, 80, { y: 38, blur: true });
          return;
        }
        if (el.classList.contains('fi')) {
          stagger(el.children, 60, { y: 16 });
          return;
        }
        if (el.classList.contains('kv')) {
          stagger(el.children, 70, { y: 18 });
          return;
        }
        if (tag === 'ul' || tag === 'ol') {
          stagger(el.children, 70, { y: 24 });
          return;
        }
        if (tag === 'footer') {
          addReveal(el, { y: 16 });
          return;
        }
        if (tag === 'p') {
          addReveal(el, { y: 20, d: 40 });
          return;
        }
      });
      /* anything left over still gets a gentle entrance */
      Array.prototype.forEach.call(block.querySelectorAll(':scope > p, :scope > div'), function (el) {
        if (!el.classList.contains('rv')) addReveal(el, { y: 20 });
      });
    });

    /* headline figures get their own pop */
    Array.prototype.forEach.call(document.querySelectorAll('.stat-num, .out-num'), function (el) {
      el.classList.add('rv-pop');
    });

    /* charts: the ones without a colour map are inverted so they sit on the dark page */
    Array.prototype.forEach.call(document.querySelectorAll('figure img'), function (img) {
      var src = img.getAttribute('src') || '';
      if (src.indexOf('cm') === -1 && src.indexOf('confusion') === -1) {
        img.classList.add('plate-dark');
      }
    });
  }

  /* ---------- 2. counters ---------- */

  var TOKEN = /(\d[\d,]*(?:\.\d+)?)/g;

  function fmt(v, decimals, comma) {
    if (comma) {
      return v.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      });
    }
    return v.toFixed(decimals);
  }

  function countUp(el) {
    if (el.dataset.counted === '1') return;
    el.dataset.counted = '1';
    var original = el.textContent;
    if (!/\d/.test(original)) return;

    var tokens = [];
    var m;
    TOKEN.lastIndex = 0;
    while ((m = TOKEN.exec(original)) !== null) {
      var raw = m[1];
      var clean = raw.replace(/,/g, '');
      var dot = clean.indexOf('.');
      tokens.push({
        start: m.index,
        end: m.index + raw.length,
        value: parseFloat(clean),
        decimals: dot === -1 ? 0 : clean.length - dot - 1,
        comma: raw.indexOf(',') !== -1
      });
    }
    if (!tokens.length) return;

    if (reduce) {
      el.textContent = original;
      return;
    }

    var duration = 1250;
    var start = null;

    function frame(now) {
      if (start === null) start = now;
      var t = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      var out = '';
      var cursor = 0;
      tokens.forEach(function (tk) {
        out += original.slice(cursor, tk.start);
        out += fmt(tk.value * eased, tk.decimals, tk.comma);
        cursor = tk.end;
      });
      out += original.slice(cursor);
      el.textContent = out;
      if (t < 1) {
        window.requestAnimationFrame(frame);
      } else {
        el.textContent = original;
      }
    }
    window.requestAnimationFrame(frame);
  }

  function countersIn(el) {
    if (el.matches && el.matches(COUNT_SEL)) countUp(el);
    Array.prototype.forEach.call(el.querySelectorAll(COUNT_SEL), countUp);
  }

  /* ---------- 3. reveal on scroll ---------- */

  function observeReveals() {
    var nodes = document.querySelectorAll('.rv');
    if (!supportsIO) {
      Array.prototype.forEach.call(nodes, function (el) {
        el.classList.add('in');
        countersIn(el);
      });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add('in');
        countersIn(el);
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.12 });

    Array.prototype.forEach.call(nodes, function (el) { io.observe(el); });

    /* the first screen should not wait for a scroll */
    window.setTimeout(function () {
      Array.prototype.forEach.call(nodes, function (el) {
        if (el.classList.contains('in')) return;
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.92 && r.bottom > 0) {
          el.classList.add('in');
          countersIn(el);
          io.unobserve(el);
        }
      });
    }, 60);
  }

  /* ---------- 4. nav: active section, sliding indicator, mobile follow ---------- */

  var nav = document.getElementById('nav');
  var links = nav ? Array.prototype.slice.call(nav.querySelectorAll('a')) : [];
  var hashLinks = links.filter(function (a) {
    var h = a.getAttribute('href') || '';
    return h.charAt(0) === '#';
  });
  var sections = hashLinks.map(function (a) {
    return document.querySelector(a.getAttribute('href'));
  });
  var indicator = null;

  function buildIndicator() {
    if (!nav) return;
    var list = nav.querySelector('ol');
    if (!list) return;
    indicator = document.createElement('span');
    indicator.className = 'nav-ind';
    indicator.setAttribute('aria-hidden', 'true');
    list.appendChild(indicator);
  }

  function placeIndicator(active) {
    if (!indicator || !active) return;
    var top = active.offsetTop;
    var h = active.offsetHeight;
    indicator.style.height = Math.max(18, h - 10) + 'px';
    indicator.style.transform = 'translateY(' + (top + 5) + 'px)';
    indicator.style.opacity = '1';
  }

  function setActive(active) {
    links.forEach(function (a) { a.classList.toggle('active', a === active); });
    placeIndicator(active);
  }

  function trackActive() {
    if (!nav || !hashLinks.length) return;
    var current = null;
    var mid = window.innerHeight * 0.42;
    for (var i = 0; i < sections.length; i++) {
      var s = sections[i];
      if (!s) continue;
      var r = s.getBoundingClientRect();
      if (r.top <= mid) current = hashLinks[i];
    }
    if (!current) current = hashLinks[0];
    setActive(current);

    /* keep the active chip visible in the phone nav */
    if (window.innerWidth <= 899 && nav.scrollWidth > nav.clientWidth) {
      var box = current.getBoundingClientRect();
      var navBox = nav.getBoundingClientRect();
      if (box.left < navBox.left + 8 || box.right > navBox.right - 8) {
        nav.scrollTo({
          left: nav.scrollLeft + (box.left - navBox.left) - navBox.width / 2 + box.width / 2,
          behavior: reduce ? 'auto' : 'smooth'
        });
      }
    }
  }

  /* ---------- 5. scroll-linked depth: progress, ghost drift, leaving sections ---------- */

  var progress = null;
  var ghosts = [];
  var blocks = [];

  function buildProgress() {
    progress = document.createElement('div');
    progress.id = 'progress';
    progress.setAttribute('aria-hidden', 'true');
    document.body.appendChild(progress);
  }

  function collect() {
    ghosts = Array.prototype.slice.call(document.querySelectorAll('.sec-num'));
    blocks = Array.prototype.slice.call(document.querySelectorAll('main > header, main > section'));
  }

  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      var y = window.pageYOffset || document.documentElement.scrollTop;
      var docH = document.documentElement.scrollHeight - window.innerHeight;

      if (progress) {
        progress.style.transform = 'scaleX(' + (docH > 0 ? Math.min(y / docH, 1) : 0) + ')';
      }

      var vh = window.innerHeight;
      var reads = [];
      var i;
      for (i = 0; i < ghosts.length; i++) reads.push(ghosts[i].getBoundingClientRect());
      var blockRects = [];
      for (i = 0; i < blocks.length; i++) blockRects.push(blocks[i].getBoundingClientRect());

      for (i = 0; i < ghosts.length; i++) {
        var r = reads[i];
        var shift = ((r.top + r.height / 2) - vh / 2) * 0.035;
        shift = Math.max(-44, Math.min(44, shift));
        ghosts[i].style.transform = 'translate3d(0,' + shift.toFixed(1) + 'px,0)';
      }

      for (i = 0; i < blocks.length; i++) {
        var br = blockRects[i];
        var past = br.bottom < vh * 0.22;
        if (past !== blocks[i].classList.contains('past')) {
          blocks[i].classList.toggle('past', past);
        }
      }

      trackActive();
    });
  }

  /* ---------- 6. boot ---------- */

  function wireCodePanels() {
    Array.prototype.forEach.call(document.querySelectorAll('.code-toggle'), function (btn) {
      var label = btn.textContent;
      btn.setAttribute('data-label', label);
      var body = btn.parentElement.querySelector('.code-body');
      if (body && body.scrollHeight <= body.clientHeight + 4) {
        btn.hidden = true;
      }
      btn.addEventListener('click', function () {
        var panel = btn.closest('.code-panel');
        if (!panel) return;
        var open = panel.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.textContent = open ? 'Show less' : label;
      });
    });
  }

  function boot() {
    buildIndicator();
    buildProgress();
    collect();
    wireCodePanels();

    if (!reduce) {
      root.classList.add('motion');
      decorate();
      observeReveals();
      Array.prototype.forEach.call(document.querySelectorAll('#nav li'), function (li, i) {
        window.setTimeout(function () { li.classList.add('in'); }, 40 + i * 45);
      });
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      onScroll();
    } else {
      /* reduced motion: everything is simply there */
      Array.prototype.forEach.call(document.querySelectorAll('#nav li'), function (li) { li.classList.add('in'); });
      Array.prototype.forEach.call(document.querySelectorAll('figure img'), function (img) {
        var src = img.getAttribute('src') || '';
        if (src.indexOf('cm') === -1 && src.indexOf('confusion') === -1) img.classList.add('plate-dark');
      });
      trackActive();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
