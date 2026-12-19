/* Renders every section from data.js (window.ARCHIVE). No build step. */
(() => {
  'use strict';
  const A = window.ARCHIVE;
  const CASE_PAGE = document.body.dataset.page === 'case';
  /* on the case-study page most home sections don't exist: hand back a throw-away element so the shared code runs harmlessly */
  const $ = (s, r = document) => r.querySelector(s) || (CASE_PAGE && r === document ? document.createElement('div') : null);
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
  const head = (eyebrow, id, title, lede) => `<header class="sec__head"><p class="eyebrow">${eyebrow}</p><h2 id="${id}">${title}</h2>${lede ? `<p class="lede">${lede}</p>` : ''}</header>`;

  /* ---------- nav ---------- */
  const menu = $('#menu'), nav = $('#nav');
  menu.addEventListener('click', () => { const o = menu.getAttribute('aria-expanded') === 'true'; menu.setAttribute('aria-expanded', String(!o)); nav.classList.toggle('is-open', !o); });
  $$('a', nav).forEach((a) => a.addEventListener('click', () => { menu.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); }));

  /* ---------- hero ---------- */
  const H = A.hero;
  $('#hero-h').innerHTML = esc(H.lead).replace(/\*([^*]+)\*/g, '<span class="hl">$1</span>');
  if (A.meta.intro) $('#hero-intro').textContent = A.meta.intro; else $('#hero-intro').hidden = true;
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
  const flow = ab.flow || {};
  const STEP_NAME = ['Understand', 'Create', 'Execute', 'Measure'];
  const STEP_ICON = ['search', 'video', 'pin', 'chart'];
  $('#about').innerHTML = `${head('About', 'about-h', 'A little about me')}
    <div class="about">
      <div class="about__copy">
        ${ab.statement.map((p) => `<p>${esc(p)}</p>`).join('')}
        <dl class="facts">${ab.facts.map((f) => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('')}</dl>
      </div>
      <ul class="cards">${ab.cards.map((c) => `<li class="card glass"><span class="card__ico">${icon(c.icon)}</span><div><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div></li>`).join('')}</ul>
    </div>`;

  /* ---------- how I work ---------- */
  $('#how').innerHTML = `${head('Process', 'how-h', 'How I work')}
    <div class="how">
      <div class="how__intro"><p class="how__title">${esc(flow.title || 'One loop, every project.')}</p><p class="how__text">${esc(flow.text || '')}</p></div>
      <ol class="how__cards">
        ${ab.principles.map((p, i) => `<li class="how__card glass"><span class="how__ico" aria-hidden="true">${icon(STEP_ICON[i] || 'search')}</span><span class="how__n">${String(i + 1).padStart(2, '0')}</span><h4>${esc(STEP_NAME[i] || '')}</h4><p>${esc(p)}</p></li>`).join('')}
      </ol>
    </div>`;


  /* ---------- problems I get called in for ---------- */
  const PB = A.problems;
  if (PB && PB.items && PB.items.length) {
    $('#problems').innerHTML = `${head(esc(PB.eyebrow), 'problems-h', esc(PB.title))}
      <ul class="probs">${PB.items.map((p, i) => `<li class="prob glass"><span class="prob__n">${String(i + 1).padStart(2, '0')}</span><span class="prob__ico" aria-hidden="true">${icon(p.icon)}</span>
        <h3>${esc(p.problem)}</h3><p class="prob__sees">${esc(p.sees)}</p>
        <p class="prob__first"><span>My first step</span>${esc(p.first)}</p></li>`).join('')}</ul>
      <p class="probs__cta">Recognise one of these? <a href="#contact">Tell me about it</a></p>`;
  } else $('#problems').hidden = true;

  /* ---------- experience ---------- */
  const full = A.roles.filter((r) => r.type === 'full-time').reverse();
  const interns = A.roles.filter((r) => r.type === 'internship').reverse();
  const tl = full.map((r, i) => `<li class="tl__item"><i class="tl__dot${i === 0 ? ' is-now' : ''}" aria-hidden="true"></i>
      <div class="role glass"><div class="role__top"><h3>${esc(r.title)}</h3><span class="role__dates">${ph(r.dates)}</span></div>
      <ul class="role__list">${r.responsibilities.map((x) => `<li>${ph(x.text)}</li>`).join('')}</ul></div></li>`).join('');
  const internRow = (r) => `<details class="int">
      <summary><span class="int__title">${esc(r.title)}</span><span class="int__co">${esc(r.company)}</span><span class="int__dates">${esc(r.dates)}</span></summary>
      <div class="int__body"><p class="int__place">${esc(r.place)}</p><ul>${r.responsibilities.map((x) => `<li>${ph(x.text)}</li>`).join('')}</ul>
      ${r.achievements.length ? `<div class="tiles tiles--sm">${r.achievements.map((a) => stat(a)).join('')}</div>` : ''}</div></details>`;
  $('#experience').innerHTML = `${head('Experience', 'exp-h', 'Where I\u2019ve worked')}
    <div class="exp glass">
      <div class="exp__top"><h3>Masai</h3><span class="role__dates">June 2025 – Present</span></div>
      <ol class="tl">${tl}</ol>
    </div>
    <h3 class="sub">Internships</h3>
    <div class="ints glass">${interns.map(internRow).join('')}</div>`;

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

  const pc = (id) => {
    const p = byId(id);
    return `<article class="pcard glass">
      <p class="eyebrow">${esc(typeName(p.type))}</p>
      <h3>${ph(p.title)}</h3><p class="pcard__sum">${ph(p.headline || p.summary)}</p>
      <div class="tiles tiles--col">${(p.cardStats || p.outcome).slice(0, 3).map((o) => stat(o, 'tile--row')).join('')}</div>
      <a class="more" href="case.html?id=${id}">Read the file <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
    </article>`;
  };
  $('#impact').innerHTML = `${head('Impact', 'impact-h', 'Work that moved the numbers')}
    <div class="pcards">${[...A.impact, ...A.projects.map((p) => p.id).filter((id) => !A.impact.includes(id))].map(pc).join('')}</div>
`;

  /* ---------- project dialog ---------- */
  const dlg = $('#rec'); let opener = null;
  const list = (a) => `<ul>${a.map((x) => `<li>${ph(x)}</li>`).join('')}</ul>`;
  const projectHtml = (p, hd = 'h2') => `<p class="eyebrow">${esc(typeName(p.type))}</p><${hd} id="rec-title">${ph(p.title)}</${hd}><p class="lede lede--result">${ph(p.headline || '[One sentence: what changed because of this work]')}</p>
      <div class="tiles">${p.outcome.map((o) => stat(o)).join('')}</div>
      <dl class="rec__dl rec__dl--top">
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
        <dt>What I'd test next</dt><dd>${ph(p.next || '[One thing you would test or change next time]')}</dd>
      </dl>
      <ul class="tags">${p.skills.map((s) => `<li>${esc(skillName[s])}</li>`).join('')}</ul>
      <div class="rec__cta"><p>Want something like this?</p><a class="btn btn--primary" href="mailto:${esc(A.meta.email)}?subject=${encodeURIComponent('Something like: ' + (p.title || p.name || ''))}">Email me</a></div>`;

  document.addEventListener('click', (e) => {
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
  const toolIcon = (t) => t.img ? `<img src="${esc(t.img)}" alt="" class="logo-img" width="64" height="64" loading="lazy">` : t.brand && window.BRAND && window.BRAND[t.brand]
    ? `<svg viewBox="0 0 24 24" aria-hidden="true" class="logo"><path d="${window.BRAND[t.brand]}"/></svg>`
    : t.mono ? `<svg viewBox="0 0 24 24" aria-hidden="true" class="logo mono"><text x="12" y="15.6" text-anchor="middle">${esc(t.mono)}</text></svg>`
    : `<svg viewBox="0 0 24 24" aria-hidden="true">${GLYPH[t.glyph] || GLYPH.grid}</svg>`;
  /* tools as a semicircle of grouped sectors (wide screens); the plain grid above stays for phones */
  const toolArc = () => {
    const byName = Object.fromEntries(A.tools.map((t) => [t.name, t]));
    const groups = (A.toolGroups || []).map((g) => ({ ...g, list: g.tools.map((n) => byName[n]).filter(Boolean) }));
    const used = new Set(groups.flatMap((g) => g.list.map((t) => t.name)));
    const rest = A.tools.filter((t) => !used.has(t.name));
    if (rest.length) groups.push({ name: 'More', list: rest });
    if (!groups.length) return '';
    const N = groups.length, CX = 50, CY = 50, VH = 68, rad = (d) => d * Math.PI / 180;
    const order = groups.map((g, i) => i).sort((x, y) => groups[y].list.length - groups[x].list.length || x - y);   /* biggest group on the outer ring */
    order.forEach((gi, k) => { groups[gi].r = 46 - k * 5.4; groups[gi].k = k; });
    const pt = (r, d) => [CX + r * Math.cos(rad(d)), CY + r * Math.sin(rad(d))];
    const pct = ([x, y]) => `left:${x.toFixed(2)}%;top:${(y / VH * 100).toFixed(2)}%`;
    const ring = (g, i) => { const [x0, y0] = pt(g.r, 180), [x1, y1] = pt(g.r, 360);
      return `<path class="arc__w" d="M${x0.toFixed(2)} ${y0.toFixed(2)} A${g.r} ${g.r} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}"/><path class="arc__hit" data-g="${i}" d="M${x0.toFixed(2)} ${y0.toFixed(2)} A${g.r} ${g.r} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}"/>`; };
    const leader = (g, left, row) => { const x = left ? CX - g.r : CX + g.r; return `<path class="arc__ld" d="M${x.toFixed(2)} ${CY} V${(CY + 3 + row * 3.9).toFixed(2)}"/>`; };
    let rl = 0, rr = 0; const rows = [];
    order.forEach((gi, k) => { const left = k % 2 === 0; rows[gi] = { left, row: left ? rl++ : rr++ }; });
    const body = groups.map((g, i) => {
      const tiles = g.list.map((t, j) => `<li class="arc__t" data-j="${j}" style="left:50%;top:50%"><i>${toolIcon(t)}</i><span class="sr">${esc(t.name)}</span></li>`).join('');
      const { left, row } = rows[i], x = left ? CX - g.r : CX + g.r, y = CY + 3 + row * 3.9;
      return `<div class="arc__g" data-g="${i}" data-r="${g.r}" data-dir="${g.k % 2 ? -1 : 1}"><button type="button" class="arc__b ${left ? 'is-l' : 'is-r'}" aria-pressed="false" style="${pct([x, y])}"><small>0${g.k + 1}</small>${esc(g.name)}</button><ul class="arc__l" aria-label="${esc(g.name)} tools">${tiles}</ul></div>`;
    }).join('');
    const svg = groups.map((g, i) => ring(g, i) + leader(g, rows[i].left, rows[i].row)).join('');
    return `<div class="arc" data-n="${N}"><div class="arc__stage" style="aspect-ratio:100 / ${VH}"><svg class="arc__svg" viewBox="0 0 100 ${VH}" aria-hidden="true" focusable="false">${svg}</svg>${body}
      </div>
      <p class="arc__cap" role="status" aria-live="polite" data-def="Hover or tap a group to see its tools."><span>Hover or tap a group to see its tools.</span></p></div>`;
  };
  /* arc motion: tiles drift along their ring, fading in and out at the ends; paused while the pointer is over the arc */
  const arcMotion = () => {
    const arc = document.querySelector('.arc'); if (!arc) return;
    const gs = [...arc.querySelectorAll('.arc__g')].map((g) => ({ r: +g.dataset.r, dir: +g.dataset.dir, t: [...g.querySelectorAll('.arc__t')] }));
    const VH = 68, still = matchMedia('(prefers-reduced-motion: reduce)').matches; let t0 = performance.now(), off = 0, hov = false, vis = true, last = 0;
    const draw = () => gs.forEach((g, gi) => g.t.forEach((el, j) => {
      const n = g.t.length, p = (((j / n) + off * g.dir * (.55 + gi * .04)) % 1 + 1) % 1, a = 180 + p * 180, f = Math.min(1, p / .07, (1 - p) / .07);
      el.style.left = (50 + g.r * Math.cos(a * Math.PI / 180)).toFixed(2) + '%'; el.style.top = ((50 + g.r * Math.sin(a * Math.PI / 180)) / VH * 100).toFixed(2) + '%'; el.style.setProperty('--f', Math.max(0, f).toFixed(2));
    }));
    draw(); if (still) return;
    arc.addEventListener('pointerenter', () => { hov = true; }); arc.addEventListener('pointerleave', () => { hov = false; });
    new IntersectionObserver((es) => { vis = es[0].isIntersecting; }).observe(arc);
    const tick = (now) => { if (vis && !hov && !document.hidden) { off += (now - last) / 1000 * .012; draw(); } last = now; requestAnimationFrame(tick); };
    requestAnimationFrame((n) => { last = n; tick(n); });
  };
  /* arc: hover or focus previews a group, click pins it */
  const arcGroup = (i) => (A.toolGroups || [])[i] || { name: 'More', tools: A.tools.filter((t) => !(A.toolGroups || []).some((x) => x.tools.includes(t.name))).map((t) => t.name) };
  const arcShow = (arc, gi) => {
    const cap = arc.querySelector('.arc__cap');
    if (gi == null) { delete arc.dataset.sel; cap.innerHTML = `<span>${esc(cap.dataset.def)}</span>`; return; }
    const g = arcGroup(gi); arc.dataset.sel = gi;
    cap.innerHTML = `<b>${esc(g.name)}:</b> (${esc(g.tools.join(', '))})`;
  };
  const arcRest = (arc) => arcShow(arc, arc.dataset.pin === undefined ? null : arc.dataset.pin);
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.arc__b'); if (!b) return;
    const arc = b.closest('.arc'), gi = b.closest('.arc__g').dataset.g, on = arc.dataset.pin !== gi;
    arc.querySelectorAll('.arc__b').forEach((x) => x.setAttribute('aria-pressed', 'false'));
    if (on) { arc.dataset.pin = gi; b.setAttribute('aria-pressed', 'true'); } else delete arc.dataset.pin;
    arcRest(arc);
  });
  document.addEventListener('pointerover', (e) => { const g = e.target.closest && e.target.closest('.arc [data-g]'); if (g) arcShow(g.closest('.arc'), g.dataset.g); });
  document.addEventListener('pointerout', (e) => { const g = e.target.closest && e.target.closest('.arc [data-g]'); if (g && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.arc [data-g]'))) arcRest(g.closest('.arc')); });
  document.addEventListener('focusin', (e) => { const g = e.target.closest && e.target.closest('.arc__g'); if (g) arcShow(g.closest('.arc'), g.dataset.g); });
  document.addEventListener('focusout', (e) => { const g = e.target.closest && e.target.closest('.arc__g'); if (g) arcRest(g.closest('.arc')); });
  const certs = A.coursework.flatMap((c) => c.items);
  $('#skills').innerHTML = `${head('Skills', 'skills-h', 'What I bring to the table')}
    <div class="sgrid">${A.skillCards.map(scard).join('')}
      <div class="scard glass scard--tools"><div class="scard__h"><span class="card__ico">${icon('wrench')}</span><div><h3>Tools</h3><p>What I work in every day</p></div></div>
        <ul class="tools">${A.tools.map((t) => `<li><i>${toolIcon(t)}</i>${esc(t.name)}</li>`).join('')}</ul>${toolArc()}</div>
    </div>
    <h3 class="sub">Certifications</h3>
    <div class="glass edu2__certs edu2__certs--solo"><ul>${certs.map((c) => { const n = typeof c === 'string' ? c : c.name, u = typeof c === 'string' ? '' : c.url; return u ? `<li><a href="${esc(u)}" target="_blank" rel="noopener">${icon('award')}${esc(n)}<span class="sr"> (opens certificate)</span></a></li>` : `<li>${icon('award')}${esc(n)}</li>`; }).join('')}</ul></div>
    <p class="resume-line"><a class="btn btn--ghost" href="${esc(A.meta.resume)}" download>Download resume (PDF)</a> <a class="btn btn--ghost" href="${esc(A.meta.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></p>`;

  arcMotion();

  /* hover spot: a small ring that follows a mouse and swells over links and buttons; inverts brightness but keeps the blue hue */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduceMotion) {
    const spot = document.createElement('div'); spot.className = 'spot'; spot.setAttribute('aria-hidden', 'true'); spot.innerHTML = '<i></i>'; document.body.appendChild(spot);
    addEventListener('pointermove', (e) => { spot.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; spot.classList.add('is-on'); spot.classList.toggle('is-hot', !!(e.target.closest && e.target.closest('a, button, summary, .pcard, .card, .scard, .prob'))); }, { passive: true });
    document.addEventListener('pointerleave', () => spot.classList.remove('is-on'));
  }

  /* ---------- contact ---------- */
  $('#mail-addr').href = `mailto:${A.meta.email}`;
  $('#mail-addr').textContent = A.meta.email;
  $('#link-linkedin').href = A.meta.linkedin;
  $('#foot-email').href = `mailto:${A.meta.email}`; $('#foot-email').textContent = A.meta.email;
  $('#foot-linkedin').href = A.meta.linkedin;
  $('#foot-resume').href = A.meta.resume;

  $('#link-email').href = `mailto:${A.meta.email}`;
  if (A.meta.googleForm) { const f = $('#link-form'); f.href = A.meta.googleForm; f.hidden = false; }

  /* ---------- contact form: emailed to me through formsubmit.co ---------- */
  const cform = $('#cform');
  if (cform && A.meta.formEndpoint) {
    cform.hidden = false;
    const st = $('#cf-status'), btn = $('#cf-send');
    const say = (t, cls) => { st.textContent = t; st.className = 'cform__status ' + (cls || ''); };
    cform.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = new FormData(cform);
      if (f.get('_honey')) return;
      cform.querySelectorAll('.is-invalid').forEach((x) => x.classList.remove('is-invalid'));
      const bad = [...cform.querySelectorAll('[required]')].filter((x) => !x.value.trim() || !x.checkValidity());
      if (bad.length) { bad.forEach((x) => x.classList.add('is-invalid')); bad[0].focus(); say('Please fill in your name, a valid email and a message.', 'is-bad'); return; }
      btn.disabled = true; say('Sending…');
      const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 15000);
      try {
        const r = await fetch(A.meta.formEndpoint, { method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name: f.get('name'), email: f.get('email'), message: f.get('message'), _subject: 'New message from your portfolio', _replyto: f.get('email'), _template: 'table', _captcha: 'false' }) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || j.success === 'false' || j.success === false) throw new Error('send failed');
        cform.reset(); say('Thanks, your message is on its way. I will reply by email.', 'is-ok');
      } catch (err) {
        /* never leave the visitor stuck: offer the same message as a ready-to-send email */
        const href = `mailto:${A.meta.email}?subject=${encodeURIComponent('Portfolio message from ' + f.get('name'))}&body=${encodeURIComponent(f.get('message') + '\n\n' + f.get('name') + ' (' + f.get('email') + ')')}`;
        st.className = 'cform__status is-bad'; st.innerHTML = `The form is taking too long. <a href="${href}">Send this as an email instead</a>, it is already filled in.`;
      }
      clearTimeout(timer);
      btn.disabled = false;
    });
  }

  /* land on the hero (or the #hash target) */
  requestAnimationFrame(() => {
    let t = null; try { t = location.hash.length > 1 ? $(location.hash) : null; } catch (e) { /* not a selector */ }
    if (t) t.scrollIntoView({ behavior: 'instant' }); else window.scrollTo({ top: 0, behavior: 'instant' });
  });

  /* ---------- faq ---------- */
  const FQ = A.faq;
  if (FQ && FQ.items && FQ.items.length) {
    const ftMonths = (() => { const n = new Date(); return Math.max(1, (n.getFullYear() - 2025) * 12 + (n.getMonth() + 1 - 6)); })();
    const ftText = (() => { if (ftMonths < 12) return ftMonths + (ftMonths === 1 ? ' month' : ' months'); const y = Math.round(ftMonths / 6) / 2; return y + (y === 1 ? ' year' : ' years'); })();
    const items = FQ.items.map((f) => ({ ...f, a: f.a.replace('{ft}', ftText) }));
    const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    $('#faq').innerHTML = `<div class="faqs"><header class="faqs__head"><p class="eyebrow">${esc(FQ.eyebrow)}</p><h2 id="faq-h">${esc(FQ.title)} <em>${esc(FQ.accent || '')}</em></h2></header>
      <div class="faq">${items.map((f) => `<details class="faq__i"><summary>${esc(f.q)}<i aria-hidden="true"></i></summary>
        <div class="faq__a"><p>${esc(f.a)}</p>${f.open ? `<a class="more" href="case.html?id=${esc(f.open)}">${esc(f.link)} ${arrow}</a>` : f.href ? `<a class="more" href="${esc(f.href)}">${esc(f.link)} ${arrow}</a>` : ''}</div></details>`).join('')}</div></div>`;
    const ld = document.createElement('script'); ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
    document.head.appendChild(ld);
  } else $('#faq').hidden = true;

  /* ---------- notes (blog): appears only once blog-data.js has posts ---------- */
  const BL = window.BLOG || { posts: [] }, posts = (BL.posts || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const fmtDate = (d) => { const t = new Date(d + 'T00:00:00'); return isNaN(t) ? '' : t.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); };
  {
    const sec = $('#blog'); sec.hidden = false;
    sec.innerHTML = `${head(esc(BL.eyebrow || 'Notes'), 'blog-h', esc(BL.title || 'Notes'), esc(BL.lede || ''))}
      <div class="posts">${!posts.length ? `<article class="post glass post--soon"><p class="post__meta"><span>Coming soon</span></p><h3>First note on the way</h3><p>I'm writing up campaigns and packaging that caught my eye, and what I'd take from them. Check back shortly.</p></article>` : ''}${posts.map((p, i) => `<article class="post glass"><p class="post__meta"><span>${esc(p.tag || '')}</span><time datetime="${esc(p.date)}">${esc(fmtDate(p.date))}</time></p>
        <h3>${esc(p.title)}</h3><p>${esc(p.summary || '')}</p><a class="more" href="#" data-post="${i}">Read the note <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></article>`).join('')}</div>`;
    const cta = document.querySelector('.nav__cta'); if (cta) { const a = document.createElement('a'); a.href = '#blog'; a.textContent = BL.eyebrow || 'Notes'; cta.before(a); }
  }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-post]'); if (!t) return;
    e.preventDefault(); const p = posts[+t.dataset.post]; if (!p) return;
    opener = t;
    $('#rec-inner').innerHTML = `<button class="rec__close" type="button" data-close aria-label="Close">&times;</button>
      <p class="post__meta"><span>${esc(p.tag || '')}</span><time datetime="${esc(p.date)}">${esc(fmtDate(p.date))}</time></p><h2 id="rec-title">${esc(p.title)}</h2>
      <div class="post__body">${(p.body || []).map((x) => `<p>${esc(x)}</p>`).join('')}</div>${p.link ? `<a class="btn btn--ghost post__src" href="${esc(p.link)}" target="_blank" rel="noopener">Read the original</a>` : ''}`;
    dlg.showModal();
  });

  /* ---------- case-study page (case.html?id=CF-001) ---------- */
  if (CASE_PAGE) {
    const id = new URLSearchParams(location.search).get('id'), p = byId(id), root = document.getElementById('casepage');
    if (p) {
      document.title = `${p.title.replace(/\[|\]/g, '')} · Akshaya Reddy`;
      root.innerHTML = `<a class="case__back" href="./#impact"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>All work</a><article class="rec case"><div class="rec__inner">${projectHtml(p, 'h1')}</div></article>`;
    } else {
      document.title = 'Case study not found · Akshaya Reddy';
      root.innerHTML = '<a class="case__back" href="./#impact">All work</a><h1>Case study not found</h1><p class="lede">That link doesn\'t match a project. Head back to the work and pick one.</p>';
    }
  }

  /* ---------- motion: progress bar, scroll reveal (once), active nav ---------- */
  const prog = $('#progress');
  const onScroll = () => { const h = document.documentElement; prog.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`; const sc = h.scrollTop > 8; $('#bar').classList.toggle('is-scrolled', sc); if (!sc && window.innerWidth >= 980) { nav.classList.remove('is-open'); menu.setAttribute('aria-expanded', 'false'); } };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const targets = '.sec__head, .prob, .post, .faq__i, .faqs__head, .about__copy, .card, .exp, .ints, .pcard, .growth, .growth__card, .how li, .scard, .edu2 > div, .resume-line, .contact, .hero__copy, .hero__visual, .stats li';
  const io = 'IntersectionObserver' in window && !reduceMotion
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' })
    : null;
  $$(targets).forEach((el) => { el.classList.add('rv'); if (io) io.observe(el); else el.classList.add('is-in'); });

  const links = $$('a', nav).filter((a) => a.hash && a.hash !== '#contact');
  const secs = [$('#top'), ...links.map((a) => $(a.hash))].filter(Boolean);
  if ('IntersectionObserver' in window) {
    const so = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((a) => a.classList.toggle('is-active', a.hash === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach((s) => so.observe(s));
  }
})();
