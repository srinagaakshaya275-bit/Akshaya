/* Renders every section from data.js (window.ARCHIVE). No build step. */
(() => {
  'use strict';
  const A = window.ARCHIVE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');
  /* sections are built by script, so the browser's saved scroll spot is wrong on refresh: start at the top (or the #hash) */
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* [bracketed] text is a placeholder: keep it visible, in italics */
  const ph = (s) => esc(s).replace(/\[[^\]]+\]/g, (m) => `<span class="ph">${m}</span>`);
  const hasPh = (v) => /\[[^\]]+\]/.test(JSON.stringify(v));
  const skillName = Object.fromEntries(A.skills.map((s) => [s.id, s.name]));
  const typeName = (t) => A.projectTypes[t] || t;
  const byId = (id) => A.projects.find((p) => p.id === id);

  const ICON = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="3"/><path d="m16 10 5-3v10l-5-3"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M18 14.4c1.9.7 3 2.4 3 5.6"/>',
    mega: '<path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1Z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="m8 15 4-4 3 3 5-6"/>',
    wrench: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    award: '<circle cx="12" cy="9" r="5"/><path d="m9 13.500-1.500 7L12 18l4.500 2.500-1.500-7"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.500C19 14.800 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/>'
  };
  const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[n] || ICON.search}</svg>`;

  const stat = (o, cls = '') => `<div class="tile ${cls}"><b>${ph(o.value)}</b><span>${ph(o.label)}</span></div>`;
  const n2 = (n) => String(n).padStart(2, '0');
  const head = (n, label, id, title, lede) => `<header class="sec__head"><p class="sec__idx"><b>${n2(n)}</b>${label}</p><h2 id="${id}">${title}</h2>${lede ? `<p class="lede">${lede}</p>` : ''}</header>`;
  const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* ---------- nav ---------- */
  const menu = $('#menu'), nav = $('#nav');
  menu.addEventListener('click', () => { const o = menu.getAttribute('aria-expanded') === 'true'; menu.setAttribute('aria-expanded', String(!o)); nav.classList.toggle('is-open', !o); });
  $$('a', nav).forEach((a) => a.addEventListener('click', () => { menu.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); }));

  /* ---------- hero ---------- */
  const H = A.hero;
  $('#hero-h').innerHTML = `${esc(H.lead)} <span>${esc(H.accent)}</span>`;
  $('#hero-intro').textContent = A.meta.intro;
  $('#hero-who').innerHTML = `${A.portrait && A.portrait.src ? `<img class="avatar" src="${esc(A.portrait.src)}" alt="${esc(A.portrait.alt || A.meta.name)}" width="72" height="72">` : ''}<span><b>${esc(A.meta.name)}</b>${esc(A.meta.positioning)}</span>`;
  $('#hero-resume').href = A.meta.resume;

  const growth = A.growth;
  const max = Math.max(...growth.map((g) => g.to));
  const bars = (g) => `<div class="gbar"><div class="gbar__top"><span>${g.name} followers</span><b>${g.a} → ${g.b}</b></div>
    <div class="gbar__track" role="img" aria-label="${g.name} followers grew from ${g.a} to ${g.b}"><i class="gbar__from" style="width:${(g.from / max) * 100}%"></i><i class="gbar__to" style="width:${(g.to / max) * 100}%"></i></div></div>`;
  $('#hero-visual').innerHTML = `
    <div class="perf glass">
      <div class="perf__top"><span>Impact snapshot</span><em>Masai</em></div>
      <div class="perf__bars">${growth.map(bars).join('')}</div>
      <div class="perf__tiles">
        ${stat({ value: '₹15L', label: 'Budget managed in a month' })}${stat({ value: '7+', label: 'AI verdicts flipped' })}
      </div>
    </div>`;
  $('#stats').innerHTML = A.highlights.map((h) => `<li><b>${esc(h.value)}</b><span>${esc(h.label)}</span></li>`).join('');
  $('#marquee').innerHTML = [0, 1].map(() => `<ul>${A.marquee.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>`).join('');

  /* ---------- about ---------- */
  const ab = A.about;
  $('#about').innerHTML = `${head(1, 'About', 'about-h', 'A little about me')}
    <p class="about__lead">${esc(ab.statement[0])}</p>
    <div class="about__cols">
      <div class="about__left">
        <p class="about__body">${esc(ab.statement[1])}</p>
        <dl class="facts">${ab.facts.map((f) => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('')}</dl>
      </div>
      <ol class="focus">${ab.cards.map((c, i) => `<li><span class="focus__n">${n2(i + 1)}</span><div><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div><span class="focus__ico">${icon(c.icon)}</span></li>`).join('')}</ol>
    </div>
    <h3 class="sub">How I work</h3>
    <ol class="how">${ab.principles.map((p, i) => `<li><span class="how__n">${n2(i + 1)}</span><h4>${esc(['Understand', 'Create', 'Execute', 'Measure'][i] || '')}</h4><p>${esc(p)}</p></li>`).join('')}</ol>`;

  /* ---------- experience ---------- */
  const full = A.roles.filter((r) => r.type === 'full-time').reverse();
  const interns = A.roles.filter((r) => r.type === 'internship').reverse();
  const tl = full.map((r, i) => `<li class="tl__item"><i class="tl__dot${i === 0 ? ' is-now' : ''}" aria-hidden="true"></i>
      <div class="role"><div class="role__top"><h3>${esc(r.title)}</h3><span class="role__dates">${ph(r.dates)}</span></div>
      <ul class="role__list">${r.responsibilities.map((x) => `<li>${ph(x.text)}</li>`).join('')}</ul></div></li>`).join('');
  const internRow = (r, i) => `<details class="int">
      <summary><span class="int__n">${n2(i + 1)}</span><span class="int__title">${esc(r.title)}</span><span class="int__co">${esc(r.company)}</span><span class="int__dates">${esc(r.dates)}</span></summary>
      <div class="int__body"><p class="int__place">${esc(r.place)}</p><ul>${r.responsibilities.map((x) => `<li>${ph(x.text)}</li>`).join('')}</ul>
      ${r.achievements.length ? `<div class="tiles tiles--sm">${r.achievements.map((a) => stat(a)).join('')}</div>` : ''}</div></details>`;
  $('#experience').innerHTML = `${head(2, 'Experience', 'exp-h', 'Where I\u2019ve worked')}
    <div class="exp">
      <aside class="exp__side"><p class="eyebrow">Full-time</p><h3>Masai</h3><p class="exp__dates">June 2025 – Present</p></aside>
      <ol class="tl">${tl}</ol>
    </div>
    <h3 class="sub">Internships</h3>
    <div class="ledger">${interns.map(internRow).join('')}</div>`;

  /* ---------- impact ---------- */
  /* two real data points per chart: no invented months in between */
  const line = (g) => {
    const lo = Math.min(g.from, g.to) * 0.6, hi = g.to * 1.08, W = 600, H = 220, px = 48;
    const y = (v) => 24 + (1 - (v - lo) / (hi - lo)) * (H - 80);
    const x1 = px, x2 = W - px, y1 = y(g.from), y2 = y(g.to), id = 'lg' + g.name;
    const pct = Math.round((g.to / g.from - 1) * 100);
    return `<div class="growth__card glass">
      <div class="growth__top"><div><p class="eyebrow">${g.name} followers</p><h3>${g.a} <i aria-hidden="true">→</i> ${g.b}</h3></div><span class="badge">+${pct}%${g.organic ? ' organic' : ''}</span></div>
      <svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${g.name} followers grew from ${g.a} to ${g.b}" preserveAspectRatio="xMidYMid meet">
        <defs><linearGradient id="${id}s" x1="0" x2="1"><stop offset="0" stop-color="#22D3EE"/><stop offset=".5" stop-color="#4C8DFF"/><stop offset="1" stop-color="#8B7BFF"/></linearGradient>
        <linearGradient id="${id}f" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4C8DFF" stop-opacity=".35"/><stop offset="1" stop-color="#4C8DFF" stop-opacity="0"/></linearGradient></defs>
        <g class="chart__grid">${[0.25, 0.5, 0.75, 1].map((t) => `<line x1="${px}" x2="${W - px}" y1="${24 + t * (H - 80)}" y2="${24 + t * (H - 80)}"/>`).join('')}</g>
        <path d="M${x1} ${y1}L${x2} ${y2}V${H - 56}H${x1}Z" fill="url(#${id}f)"/>
        <path d="M${x1} ${y1}L${x2} ${y2}" stroke="url(#${id}s)" stroke-width="5" stroke-linecap="round"/>
        <circle cx="${x1}" cy="${y1}" r="9" class="chart__dot"/><circle cx="${x2}" cy="${y2}" r="9" class="chart__dot"/>
        <text x="${x1}" y="${y1 - 20}" class="chart__val">${g.a}</text><text x="${x2}" y="${y2 - 20}" text-anchor="end" class="chart__val">${g.b}</text>
        <text x="${x1}" y="${H - 18}" class="chart__lbl">Start</text><text x="${x2}" y="${H - 18}" text-anchor="end" class="chart__lbl">Now</text>
      </svg></div>`;
  };

  const stats3 = (p) => (p.cardStats || p.outcome).slice(0, 3);
  const bento = (id, i) => {
    const p = byId(id), [lead, ...more] = stats3(p);
    const flips = p.verdicts ? `<ul class="flips" aria-label="Examples of AI answers before and after">${p.verdicts.slice(0, 3).map((v) => `<li><s>${ph(v.before)}</s><i aria-hidden="true">→</i><b>${ph(v.after)}</b></li>`).join('')}</ul>` : '';
    return `<article class="bento bento--${i} glass">
      <div class="bento__top"><p class="eyebrow">${esc(typeName(p.type))}</p><span class="bento__n" aria-hidden="true">${n2(i + 1)}</span></div>
      <h3>${ph(p.title)}</h3><p class="bento__sum">${ph(p.summary)}</p>
      ${flips}
      <div class="bento__lead"><b>${ph(lead.value)}</b><span>${ph(lead.label)}</span></div>
      <ul class="bento__more">${more.map((o) => `<li><b>${ph(o.value)}</b><span>${ph(o.label)}</span></li>`).join('')}</ul>
      <a class="more" href="#" data-open="${id}">Read the file ${ARROW}</a>
    </article>`;
  };
  const rest = A.projects.map((p) => p.id).filter((id) => !A.impact.includes(id));
  const irow = (id, i) => {
    const p = byId(id), o = stats3(p)[0];
    return `<li><button type="button" class="irow" data-open="${id}"><span class="irow__n">${n2(i + 1)}</span>
      <span class="irow__t"><b>${ph(p.title)}</b><em>${ph(p.summary)}</em></span>
      <span class="irow__m"><b>${ph(o.value)}</b><span>${ph(o.label)}</span></span>${ARROW}</button></li>`;
  };
  $('#impact').innerHTML = `${head(3, 'Impact', 'impact-h', 'Work that moved the numbers')}
    <div class="bento-grid">${A.impact.map(bento).join('')}</div>
    <h3 class="sub">More work</h3>
    <ul class="index">${rest.map(irow).join('')}</ul>
`;

  /* ---------- project dialog ---------- */
  const dlg = $('#rec'); let opener = null;
  const list = (a) => `<ul>${a.map((x) => `<li>${ph(x)}</li>`).join('')}</ul>`;
  const open = (id, from) => {
    const p = byId(id); if (!p) return; opener = from || null;
    $('#rec-inner').innerHTML = `<button type="button" class="rec__close" data-close aria-label="Close">×</button>
      <p class="eyebrow">${esc(typeName(p.type))}</p><h2 id="rec-title">${ph(p.title)}</h2><p class="lede">${ph(p.summary)}</p>
      <div class="tiles">${p.outcome.map((o) => stat(o)).join('')}</div>
      <dl class="rec__dl rec__dl--top">
        <dt>The result</dt><dd>${ph(p.headline || '[One sentence: what changed because of this work]')}</dd>
        <dt>Before and after</dt><dd>${ph(p.baseline || '[Where it started, and where it ended up]')}</dd>
        <dt>Cost and efficiency</dt><dd>${ph(p.efficiency || '[Cost per lead, booking or registration, or how it compared with a benchmark]')}</dd>
      </dl>
      ${p.showGrowth ? `<div class="growth growth--in">${growth.map(line).join('')}</div>` : ''}
      ${p.verdicts ? `<div class="vt vt--in">
        <div class="vt__top"><h3>AI Overview sentiment</h3><span class="vt__key"><i class="k-bad"></i>Before <i class="k-good"></i>After</span></div>
        <ul>${p.verdicts.map((v) => `<li><span class="q">${esc(v.q)}</span><span class="pill pill--bad">${ph(v.before)}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg><span class="pill pill--good">${ph(v.after)}</span></li>`).join('')}</ul>
        ${p.sourcesNote ? `<div class="vt__src">${p.sourcesNote.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}<p>${esc(p.sourcesNote.text)}</p></div>` : ''}</div>` : ''}
      <dl class="rec__dl">
        <dt>My role</dt><dd>${ph(p.role)}</dd>
        <dt>Challenge</dt><dd>${ph(p.challenge)}</dd>
        <dt>Objective</dt><dd>${ph(p.objective)}</dd>
        <dt>Strategy</dt><dd>${ph(p.strategy)}</dd>
        <dt>What I did</dt><dd>${list(p.execution)}</dd>
        <dt>Deliverables</dt><dd>${list(p.deliverables)}</dd>
        ${p.learnings && p.learnings.length ? `<dt>Learnings</dt><dd>${list(p.learnings)}</dd>` : ''}
      </dl>
      <ul class="tags">${p.skills.map((s) => `<li>${esc(skillName[s])}</li>`).join('')}</ul>`;
    if (!dlg.open) dlg.showModal();
  };
  document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-open]');
    if (o) { e.preventDefault(); open(o.dataset.open, o); return; }
    if (e.target.closest('[data-close]') || e.target === dlg) dlg.close();
  });
  dlg.addEventListener('close', () => { if (opener) opener.focus(); opener = null; });

  /* ---------- skills (+ education & certifications) ---------- */
  const searchMock = `<div class="mock" aria-hidden="true"><div class="mock__q"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>is this course worth it?</span><i class="caret"></i></div>
    <div class="mock__ai"><b>AI Overview</b><div><s></s><s></s><em>Positive</em></div></div></div>`;
  const scard = (c, i) => `<div class="scard glass scard--${i}"><div class="scard__h"><span class="card__ico">${icon(c.icon)}</span><div><h3>${esc(c.title)}</h3><p>${esc(c.sub)}</p></div></div>
    ${c.search ? searchMock : ''}<ul class="dots">${c.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
  const GLYPH = {
    sprout: '<path d="M12 21v-9"/><path d="M12 12c0-4 3-6 7-6 0 4-3 6-7 6Z"/><path d="M12 15c0-3-2.500-5-6-5 0 3.500 2.500 5 6 5Z"/>', pulse: '<path d="M3 12h4l2-6 4 12 2-6h6"/>',
    bolt: '<path d="M13 3 5 14h6l-1 7 8-11h-6l1-7Z"/>', share: '<circle cx="6" cy="12" r="2.500"/><circle cx="18" cy="6" r="2.500"/><circle cx="18" cy="18" r="2.500"/><path d="m8.200 10.800 7.600-3.600M8.200 13.200l7.600 3.600"/>',
    people: ICON.people, video: '<rect x="3" y="6" width="13" height="12" rx="3"/><path d="m16 10 5-3v10l-5-3"/>', grid: '<rect x="4" y="4" width="7" height="7" rx="1.500"/><rect x="13" y="4" width="7" height="7" rx="1.500"/><rect x="4" y="13" width="7" height="7" rx="1.500"/><rect x="13" y="13" width="7" height="7" rx="1.500"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="m8 15 4-4 3 3 5-6"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.500-3.500"/>'
  };
  const toolIcon = (t) => t.brand && window.BRAND && window.BRAND[t.brand]
    ? `<svg viewBox="0 0 24 24" aria-hidden="true" class="logo"><path d="${window.BRAND[t.brand]}"/></svg>`
    : `<svg viewBox="0 0 24 24" aria-hidden="true">${GLYPH[t.glyph] || GLYPH.grid}</svg>`;
  const certs = A.coursework.flatMap((c) => c.items);
  $('#skills').innerHTML = `${head(4, 'Skills', 'skills-h', 'What I bring to the table')}
    <div class="sgrid">${A.skillCards.map(scard).join('')}</div>
    <h3 class="sub">Tools</h3>
    <ul class="tools">${A.tools.map((t) => `<li><i>${toolIcon(t)}</i>${esc(t.name)}</li>`).join('')}</ul>
    <h3 class="sub">Certifications</h3>
    <ul class="certs">${certs.map((c) => { const n = typeof c === 'string' ? c : c.name, u = typeof c === 'string' ? '' : c.url; return u ? `<li><a href="${esc(u)}" target="_blank" rel="noopener">${icon('award')}${esc(n)}<span class="sr"> (opens certificate)</span></a></li>` : `<li>${icon('award')}${esc(n)}</li>`; }).join('')}</ul>
    <p class="resume-line"><a class="btn btn--ghost" href="${esc(A.meta.resume)}" download>Download resume (PDF)</a> <a class="btn btn--ghost" href="${esc(A.meta.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></p>`;

  /* ---------- contact ---------- */
  $('#mail-addr').href = `mailto:${A.meta.email}`;
  $('#mail-addr').innerHTML = esc(A.meta.email).replace('@', '@<wbr>');
  $('#hero-linkedin').href = A.meta.linkedin;

  $('#link-email').href = `mailto:${A.meta.email}`;
  if (A.meta.googleForm) { const f = $('#link-form'); f.href = A.meta.googleForm; f.hidden = false; }

  /* land on the hero (or the #hash target) */
  requestAnimationFrame(() => {
    let t = null; try { t = location.hash.length > 1 ? $(location.hash) : null; } catch (e) { /* not a selector */ }
    if (t) t.scrollIntoView({ behavior: 'instant' }); else window.scrollTo({ top: 0, behavior: 'instant' });
  });

  /* ---------- motion ---------- */
  const prog = $('#progress');
  const onScroll = () => { const h = document.documentElement; prog.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* reveal each block once, staggered inside its parent */
  const targets = '.sec__head, .about__lead, .about__left, .focus li, .how li, .exp__side, .role, .int, .bento, .irow, .scard, .tools li, .certs li, .resume-line, .contact, .who, .hero h1, .hero__copy, .hero__visual, .stats li';
  const io = 'IntersectionObserver' in window && !reduceMotion
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' })
    : null;
  const seen = new Map();
  $$(targets).forEach((el) => {
    const k = el.parentElement, n = seen.get(k) || 0; seen.set(k, n + 1);
    el.style.setProperty('--d', Math.min(n, 8) * 70 + 'ms');
    el.classList.add('rv'); if (io) io.observe(el); else el.classList.add('is-in');
  });

  /* hero numbers count up once */
  if (io) {
    const fmt = (v, dec, comma) => comma ? v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) : v.toFixed(dec);
    const co = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return; co.unobserve(e.target);
      const el = e.target, txt = el.textContent, m = txt.match(/^([^\d]*)([\d,]*\.?\d+)(.*)$/); if (!m) return;
      const to = parseFloat(m[2].replace(/,/g, '')), dec = (m[2].split('.')[1] || '').length, comma = m[2].includes(',');
      el.setAttribute('aria-label', txt); const t0 = performance.now(), dur = 1400;
      const step = (t) => { const p = Math.min(1, (t - t0) / dur), k = 1 - Math.pow(1 - p, 3); el.textContent = m[1] + fmt(to * k, dec, comma) + m[3]; if (p < 1) requestAnimationFrame(step); else el.textContent = txt; };
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    $$('#stats b').forEach((b) => co.observe(b));
  }

  /* soft light that follows the pointer across glass cards */
  $$('.glass, .irow').forEach((g) => g.classList.add('spot'));
  if (!reduceMotion && matchMedia('(hover: hover)').matches) {
    document.addEventListener('pointermove', (e) => {
      const t = e.target.closest && e.target.closest('.spot'); if (!t) return;
      const r = t.getBoundingClientRect(); t.style.setProperty('--mx', (e.clientX - r.left) + 'px'); t.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  const links = $$('a', nav).filter((a) => a.hash && a.hash !== '#contact');
  const secs = [$('#top'), ...links.map((a) => $(a.hash))].filter(Boolean);
  if ('IntersectionObserver' in window) {
    const so = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((a) => a.classList.toggle('is-active', a.hash === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach((s) => so.observe(s));
  }
})();
