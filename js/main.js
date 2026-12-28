/* designbyjoachim — main.js
   Theme, reveals, scroll progress + scroll-spy, copy, demos.
   No dependencies. Every block is null-safe so it runs on every page. */
(() => {
  'use strict';

  const root = document.documentElement;
  const reduceMQ = matchMedia('(prefers-reduced-motion: reduce)');
  const reduce = () => reduceMQ.matches;
  window.__siteReady = true;

  const tr = (k, fallback) => (window.I18N ? window.I18N.t(k) : fallback);

  /* ---------------- Theme ---------------- */
  const darkMQ = matchMedia('(prefers-color-scheme: dark)');
  const currentTheme = () => root.dataset.theme || (darkMQ.matches ? 'dark' : 'light');

  function syncTheme() {
    const t = currentTheme();
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-label', t === 'dark' ? tr('toLight', 'Switch to light theme') : tr('toDark', 'Switch to dark theme'));
      const label = btn.querySelector('[data-theme-label]');
      if (label) label.textContent = t === 'dark' ? tr('dark', 'Dark') : tr('light', 'Light');
    });
    document.dispatchEvent(new CustomEvent('themechange'));
  }

  function setTheme(t) {
    root.dataset.theme = t;
    // Only for this visit: next time the site follows the system again.
    try { sessionStorage.setItem('theme', t); } catch (e) { /* private mode */ }
    syncTheme();
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-theme-toggle]');
    if (!btn) return;
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    if (document.startViewTransition && !reduce()) document.startViewTransition(() => setTheme(next));
    else setTheme(next);
  });
  // The system switched (e.g. sunset): follow it, dropping any manual choice.
  darkMQ.addEventListener('change', () => {
    delete root.dataset.theme;
    try { sessionStorage.removeItem('theme'); } catch (e) { /* private mode */ }
    syncTheme();
  });
  syncTheme();

  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------------- Reveal on load / on scroll ---------------- */
  document.querySelectorAll('[data-stagger]').forEach((group) => {
    [...group.children].forEach((child, i) => child.style.setProperty('--i', i));
  });

  const revealables = [...document.querySelectorAll('[data-reveal], [data-stagger]')];
  const onLoad = revealables.filter((el) => el.hasAttribute('data-reveal-load') || el.closest('.dock'));
  const onScroll = revealables.filter((el) => !onLoad.includes(el));

  requestAnimationFrame(() => setTimeout(() => onLoad.forEach((el) => el.classList.add('is-in')), 80));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    onScroll.forEach((el) => io.observe(el));
  } else {
    onScroll.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------------- Scroll progress, scroll-spy, island ---------------- */
  const island = document.querySelector('[data-island]');
  const spyLinks = [...document.querySelectorAll('[data-spy]')].filter((a) => !a.closest('[hidden]'));
  const sectionIds = [...new Set(spyLinks.map((a) => a.dataset.spy))];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter((el) => el && !el.hidden);
  const numEl = document.querySelector('[data-island-num]');
  const pctEl = document.querySelector('[data-island-pct]');
  const pct2El = document.querySelector('[data-island-pct2]');

  let target = 0;
  let shown = 0;
  let progressRaf = null;
  let idleTimer = null;
  let activeId = null;

  const readProgress = () => {
    const max = root.scrollHeight - root.clientHeight;
    return max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
  };

  function paintProgress() {
    progressRaf = null;
    shown = reduce() ? target : shown + (target - shown) * 0.2;
    if (Math.abs(target - shown) < 0.0005) shown = target;
    root.style.setProperty('--p', shown.toFixed(4));
    const pct = Math.round(shown * 100);
    if (pctEl) pctEl.textContent = pct;
    if (pct2El) pct2El.textContent = pct + '%';
    if (shown !== target) progressRaf = requestAnimationFrame(paintProgress);
  }

  function updateSpy() {
    if (!sections.length) return;
    const line = window.innerHeight * 0.4;
    let id = sections[0].id;
    sections.forEach((s) => { if (s.getBoundingClientRect().top <= line) id = s.id; });
    if (target > 0.995) id = sections[sections.length - 1].id;
    if (id === activeId) return;
    activeId = id;
    spyLinks.forEach((a) => {
      if (a.dataset.spy === id) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
    if (numEl) numEl.textContent = String(sectionIds.indexOf(id) + 1).padStart(2, '0');
  }

  let scrollTick = false;
  function handleScroll(fromUser) {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(() => {
      scrollTick = false;
      target = readProgress();
      if (!progressRaf) progressRaf = requestAnimationFrame(paintProgress);
      updateSpy();
      if (island && fromUser) {
        island.classList.add('is-scrolling');
        clearTimeout(idleTimer);
        idleTimer = setTimeout(() => island.classList.remove('is-scrolling'), 1800);
      }
    });
  }

  window.addEventListener('scroll', () => handleScroll(true), { passive: true });
  window.addEventListener('resize', () => handleScroll(false));
  target = shown = readProgress();
  paintProgress();
  updateSpy();

  /* ---------------- Island: open height follows the menu's content ---------------- */
  const islandMenu = island && island.querySelector('.island__menu');
  if (islandMenu) {
    const fitIsland = () => island.style.setProperty('--menu-h', islandMenu.offsetHeight + 'px');
    fitIsland();
    if (document.fonts) document.fonts.ready.then(fitIsland);
    new ResizeObserver(fitIsland).observe(islandMenu);
  }

  /* ---------------- Sideways strips (Playground, Selected work): arrow buttons ---------------- */
  document.querySelectorAll('[data-strip]').forEach((strip) => {
    const scope = strip.closest('section') || document;
    const ctrl = scope.querySelector('[data-strip-ctrl]');
    const prev = scope.querySelector('[data-strip-prev]');
    const next = scope.querySelector('[data-strip-next]');
    const items = [...strip.children];
    const pad = () => parseFloat(getComputedStyle(strip).scrollPaddingLeft) || 0;

    const syncCtrl = () => {
      const max = strip.scrollWidth - strip.clientWidth;
      if (ctrl) ctrl.hidden = max <= 2;
      if (prev) prev.disabled = strip.scrollLeft <= 2;
      if (next) next.disabled = strip.scrollLeft >= max - 2;
    };
    const move = (dir) => {
      // snap to the first item past (or before) the current position
      const x = strip.scrollLeft;
      const lefts = items.map((el) => el.offsetLeft - pad());
      const target = dir > 0
        ? lefts.find((l) => l > x + 2)
        : [...lefts].reverse().find((l) => l < x - 2);
      strip.scrollTo({ left: target ?? (dir > 0 ? strip.scrollWidth : 0), behavior: reduce() ? 'auto' : 'smooth' });
    };

    prev?.addEventListener('click', () => move(-1));
    next?.addEventListener('click', () => move(1));
    strip.addEventListener('scroll', syncCtrl, { passive: true });
    new ResizeObserver(syncCtrl).observe(strip);
    syncCtrl();
  });

  /* ---------------- Copy to clipboard (works on plain http too) ---------------- */
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    if (!ok) throw new Error('copy failed');
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    const label = btn.querySelector('span') || btn;
    let t = null;
    btn.addEventListener('click', async () => {
      try { await copyText(btn.dataset.copy); }
      catch (e) { label.textContent = tr('pressCtrlC', 'Press Ctrl+C'); return; }
      label.textContent = tr('copied', 'Copied');
      clearTimeout(t);
      t = setTimeout(() => { label.textContent = tr('copy', 'Copy'); }, 1600);
    });
  });
})();
