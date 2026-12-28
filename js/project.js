/* designbyjoachim — project.js
   Renders project.html?p=<slug> from window.PROJECTS. Runs before main.js,
   so the reveal code picks up the elements created here. */
(() => {
  'use strict';

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const arrow = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  const L = window.I18N || { lang: 'en', t: (k) => k };
  const t = L.t;
  // Swap in this project's translated copy, if there is one.
  const localise = (p) => {
    const tr = (p.i18n && p.i18n[L.lang]) || {};
    const text = tr.text;
    return Object.assign({}, p, {
      role: tr.role || p.role,
      summary: tr.summary || p.summary,
      period: String(p.period).replace('now', t('now')),
      sections: (p.sections || []).map((sec, i) => ({
        title: i === 0 ? t('whatIDid') : sec.title,
        text: i === 0 && text ? text : sec.text,
        items: sec.items
      }))
    });
  };

  const mount = document.getElementById('project');
  const list = window.PROJECTS || [];
  const slug = new URLSearchParams(location.search).get('p');
  const index = list.findIndex((p) => p.slug === slug);

  if (index === -1) {
    document.title = t('notFound') + ' · Joachim';
    mount.innerHTML =
      '<section class="p-head"><div class="wrap-2" data-reveal data-reveal-load>' +
      '<span class="p-meta">404</span><h1>' + esc(t('notFound')) + '</h1>' +
      '<p class="p-summary">' + esc(t('notFoundText')) + '</p>' +
      '<div class="p-actions"><a class="pill-btn" href="index.html#work">' + esc(t('seeAll')) + '</a></div>' +
      '</div></section>';
    return;
  }

  const p = localise(list[index]);
  const next = localise(list[(index + 1) % list.length]);
  document.title = p.name + ' · Joachim';

  const visit = document.querySelector('[data-visit]');
  if (visit && p.url) { visit.href = p.url; visit.hidden = false; }

  const cover = p.image
    ? '<div class="cover"><img src="' + esc(p.image) + '" alt="' + esc(t('homepageOf') + ' ' + p.name) + '"></div>'
    : '<div class="cover cover--' + esc(p.cover) + '" role="img" aria-label="' + esc(p.name) + ' cover">' + window.coverArt(p.cover) + '</div>';

  const sections = (p.sections || []).map((s) =>
    '<section class="p-section"><div class="wrap-2">' +
      '<h2 data-reveal style="--y:6px;--blur:0px">' + esc(s.title) + '</h2>' +
      (s.text
        ? '<div class="p-text" data-stagger>' + s.text.map((t) => '<p>' + esc(t) + '</p>').join('') + '</div>'
        : '<ul data-stagger>' + (s.items || []).map((it) => '<li>' + esc(it) + '</li>').join('') + '</ul>') +
    '</div></section>'
  ).join('');

  mount.innerHTML =
    '<section class="p-head"><div class="wrap-2" data-reveal data-reveal-load style="--y:20px;--blur:10px">' +
      '<span class="p-meta">' + esc(p.role) + ' / ' + esc(p.period) + '</span>' +
      '<h1>' + esc(p.name) + '</h1>' +
      '<p class="p-summary">' + esc(p.summary) + '</p>' +
      (p.stack && p.stack.length ? '<p class="p-stack">' + p.stack.map(esc).join(' · ') + '</p>' : '') +
      (p.url ? '<div class="p-actions"><a class="pill-btn" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(t('visitSite')) + ' ' + arrow + '</a></div>' : '') +
    '</div></section>' +
    '<section class="p-cover"><div class="wrap-2">' + cover + '</div></section>' +
    '<div class="p-sections">' + sections + '</div>' +
    '<section class="next"><a href="project.html?p=' + esc(next.slug) + '">' +
      '<div class="wrap-2 next__inner">' +
        '<div><span class="p-meta">' + esc(t('nextProject')) + '</span><h2>' + esc(next.name) + '</h2></div>' +
        '<span class="faint">' + esc(next.role) + '</span>' +
      '</div>' +
    '</a></section>';

  // Lets the cover morph from the homepage card (cross-document View Transitions).
  const coverEl = mount.querySelector('.cover');
  if (coverEl) coverEl.style.viewTransitionName = 'cover-' + p.slug;
})();
