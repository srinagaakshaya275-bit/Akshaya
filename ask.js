/* Ask Akshaya AI: preset questions and answers, no backend, no API keys.
   Reads ask-data.js (window.ASK) and data.js (window.ARCHIVE). Renders into <section id="ask">. */
(() => {
  'use strict';
  const D = window.ASK;
  const A = window.ARCHIVE || {};
  const host = document.getElementById('ask');
  if (!D || !host) return;

  const meta = A.meta || {};
  const email = meta.email || 'srinagaakshaya275@gmail.com';
  /* checked each time, so a change of the setting is respected straight away */
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const listOf = (a) => (a.length < 3 ? a.join(' and ') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
  /* experience is calculated, so it stays right as the months go by */
  const months = (ym) => { const [y, m] = ym.split('-').map(Number); return y * 12 + (m - 1); };
  const yearsText = (y) => {
    if (y < 1) { const m = Math.max(1, Math.round(y * 12)); return `${m} month${m === 1 ? '' : 's'}`; }
    const r = Math.round(y * 10) / 10;
    return `${String(r).replace(/\.0$/, '')} ${r === 1 ? 'year' : 'years'}`;
  };
  const fullTime = () => yearsText((Date.now() - new Date(D.fullTimeStart.year, D.fullTimeStart.month - 1, 1)) / (365.25 * 864e5));
  const internMonths = () => {
    const set = new Set();
    (D.internships || []).forEach(([a, b]) => { for (let m = months(a); m <= months(b); m++) set.add(m); });
    return set.size;
  };
  const growth = (name) => { const g = (A.growth || []).find((x) => x.name === name); return g ? `${g.a} to ${g.b}` : ''; };
  const TOKENS = {
    email: () => `<a href="mailto:${esc(email)}">${esc(email)}</a>`,
    tools: () => esc(listOf((A.tools || []).map((t) => t.name))),
    ig: () => esc(growth('Instagram')),
    li: () => esc(growth('LinkedIn')),
    ft: () => esc(fullTime()),
    intern: () => esc(yearsText(internMonths() / 12))
  };
  const fill = (s) => esc(s).replace(/\{(\w+)\}/g, (m, k) => (TOKENS[k] ? TOKENS[k]() : m));
  const ARROW = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const BOT = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/></svg>';

  /* ---------- matching ---------- */
  const norm = (s) => s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  const rx = new Map();
  /* 4+ letters match as a word start (creator -> creators); shorter ones must be the whole word (ai, orm, cv) */
  const pattern = (kw) => {
    if (!rx.has(kw)) rx.set(kw, new RegExp('\\b' + kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + (kw.length >= 4 ? '' : '\\b')));
    return rx.get(kw);
  };
  const best = (text) => {
    const t = norm(text);
    let top = null, topScore = 0;
    D.items.forEach((it) => {
      const score = it.keywords.reduce((n, kw) => (pattern(kw).test(t) ? n + kw.split(' ').length : n), 0);
      if (score > topScore) { top = it; topScore = score; }   /* ties go to the earlier question */
    });
    return top;
  };

  /* ---------- markup ---------- */
  const extra = D.items.filter((it) => it.more);
  const chip = (it, hidden) => `<button type="button" class="ask__chip" data-id="${esc(it.id)}" id="ask-chip-${esc(it.id)}"${hidden ? ' hidden' : ''}>${esc(it.question)}</button>`;
  host.innerHTML = `
    <header class="sec__head">
      <p class="eyebrow">Ask</p>
      <h2 id="ask-h">${esc(D.heading)}</h2>
      <p class="lede">${esc(D.lede)}</p>
    </header>
    <div class="ask glass">
      <div class="ask__log" id="ask-log" role="log" aria-label="Conversation with Ask Akshaya AI" tabindex="0"></div>
      <div class="ask__chips" role="group" aria-label="Suggested questions">
        ${D.items.filter((it) => !it.more).map((it) => chip(it, false)).join('')}
        ${extra.length ? `<button type="button" class="ask__chip ask__toggle" id="ask-toggle" aria-expanded="false" aria-controls="${extra.map((it) => 'ask-chip-' + it.id).join(' ')}">${esc(D.moreLabel || 'More questions')}</button>${extra.map((it) => chip(it, true)).join('')}` : ''}
      </div>
      <form class="ask__form" id="ask-form" autocomplete="off">
        <label class="sr" for="ask-q">Type your question</label>
        <input id="ask-q" name="q" type="text" maxlength="200" enterkeyhint="send" placeholder="${esc(D.placeholder)}">
        <button class="btn btn--primary" type="submit">Ask</button>
      </form>
      <p class="ask__hint" id="ask-hint" role="status"></p>
      <p class="ask__note">${esc(D.note)}</p>
    </div>`;

  const log = host.querySelector('#ask-log');
  const input = host.querySelector('#ask-q');
  const hint = host.querySelector('#ask-hint');

  const toEnd = () => log.scrollTo({ top: log.scrollHeight, behavior: calm() ? 'auto' : 'smooth' });
  const add = (el) => {
    log.append(el);
    while (log.children.length > 30) log.firstElementChild.remove();   /* keep the page light */
    toEnd();
  };

  const linkHtml = (l) => {
    const href = l.href === '{linkedin}' ? (meta.linkedin || '#contact') : l.href;
    const attrs = [`href="${esc(href)}"`, 'class="ask__link"'];
    if (l.open) attrs.push(`data-open="${esc(l.open)}"`);
    if (l.external) attrs.push('target="_blank"', 'rel="noopener"');
    return `<a ${attrs.join(' ')}>${esc(l.label)}${l.external ? '<span class="sr"> (opens in a new tab)</span>' : ''} ${ARROW}</a>`;
  };

  const addUser = (text) => {
    const el = document.createElement('div');
    el.className = 'ask__msg ask__msg--me';
    el.innerHTML = `<div class="ask__bubble"><span class="sr">You: </span>${esc(text)}</div>`;
    add(el);
  };

  const wrapWords = (root) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    const total = nodes.reduce((n, t) => n + t.nodeValue.split(/\s+/).filter(Boolean).length, 0);
    const step = Math.min(32, 1000 / Math.max(total, 1));   /* the whole reveal stays about a second or less */
    let i = 0;
    nodes.forEach((t) => {
      const frag = document.createDocumentFragment();
      t.nodeValue.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.append(part); return; }
        const s = document.createElement('span');
        s.className = 'ask__w';
        s.style.setProperty('--d', Math.round(i++ * step) + 'ms');
        s.textContent = part;
        frag.append(s);
      });
      t.replaceWith(frag);
    });
  };

  const addAnswer = (item, animate) => {
    const el = document.createElement('div');
    el.className = 'ask__msg ask__msg--ai';
    el.innerHTML = `<span class="ask__av" aria-hidden="true">${BOT}</span>
      <div class="ask__bubble"><span class="sr">Akshaya AI: </span><p>${fill(item.answer)}</p>
      ${item.links && item.links.length ? `<div class="ask__links">${item.links.map(linkHtml).join('')}</div>` : ''}</div>`;
    if (animate) wrapWords(el.querySelector('p'));
    add(el);
  };

  /* ---------- replying (with a short typing indicator) ---------- */
  let timer = 0, finish = null;
  const settle = () => { if (finish) finish(); };

  const reply = (item, asked) => {
    settle();                                   /* a new question finishes the previous answer first */
    hint.textContent = '';
    addUser(asked);
    if (calm()) { addAnswer(item, false); return; }
    const typing = document.createElement('div');
    typing.className = 'ask__msg ask__msg--ai ask__msg--typing';
    typing.setAttribute('aria-hidden', 'true');
    typing.innerHTML = `<span class="ask__av">${BOT}</span><div class="ask__bubble"><span class="ask__dots"><i></i><i></i><i></i></span></div>`;
    add(typing);
    finish = () => { clearTimeout(timer); finish = null; typing.remove(); addAnswer(item, true); };
    timer = setTimeout(finish, 650);
  };

  const fallbackItem = () => ({
    answer: D.fallback,
    links: [{ label: `${D.fallbackLink}: ${email}`, href: `mailto:${email}` }]
  });

  /* ---------- events ---------- */
  host.querySelector('.ask__chips').addEventListener('click', (e) => {
    const b = e.target.closest('.ask__chip');
    if (!b) return;
    if (b.id === 'ask-toggle') {
      const open = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', String(open));
      b.textContent = open ? (D.lessLabel || 'Fewer questions') : (D.moreLabel || 'More questions');
      host.querySelectorAll('.ask__chip[id^="ask-chip-"]').forEach((c) => {
        if (extra.some((it) => 'ask-chip-' + it.id === c.id)) c.hidden = !open;
      });
      return;
    }
    const item = D.items.find((it) => it.id === b.dataset.id);
    if (item) reply(item, item.question);
  });

  host.querySelector('#ask-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) { hint.textContent = D.emptyHint; input.focus(); return; }
    input.value = '';
    reply(best(text) || fallbackItem(), text);
    input.focus();
  });

  /* ---------- opening message and a soft reveal on scroll ---------- */
  const hi = document.createElement('div');
  hi.className = 'ask__msg ask__msg--ai';
  hi.innerHTML = `<span class="ask__av" aria-hidden="true">${BOT}</span><div class="ask__bubble"><span class="sr">Akshaya AI: </span><p>${esc(D.greeting)}</p></div>`;
  log.append(hi);

  if ('IntersectionObserver' in window && !calm()) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
    host.querySelectorAll('.sec__head, .ask').forEach((el) => { el.classList.add('rv'); io.observe(el); });
  }
})();
