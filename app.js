{
const S = window.SITE;
const P = S.projects;
const byId = Object.fromEntries(P.map(p => [p.id, p]));
const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* [[key sentence]] in data.js becomes a highlighted <mark>. */
const rich = s => esc(s).replace(/\[\[(.+?)\]\]/g, '<mark>$1</mark>');
const GH = '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
const ext = (href, html, cls) => `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${html}</a>`;
const codeBtn = (p, cls) => p.repo ? ext(p.repo, `${GH}GitHub`, cls) : `<span class="${cls} off" title="Client work: code is private">Private code</span>`;
const year = p => (p.when.match(/20\d\d/g) || ['']).pop();
const num = i => String(i + 1).padStart(2, '0');

/* ---------- illustrations: one drawn scene per project, in the site palette ---------- */
const C = { blue:'#bcdcf4', blueL:'#e3eff9', blueInk:'#2f6ea8', peach:'#ffd9c4', peachL:'#fff1e8', peachInk:'#c4683c', ink:'#232a33', line:'#dde1e7', grey:'#eef0f3' };
let gid = 0;
function rng(seed){ let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
function frame(bg, inner){
  const g = 'g' + (++gid);
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="${g}" x1="0" x2="1"><stop offset="0" stop-color="${C.blueInk}"/><stop offset="1" stop-color="${C.peachInk}"/></linearGradient></defs>
    <rect width="400" height="300" fill="${bg}"/>${inner(g)}</svg>`;
}
function mix(a, b, t){
  const A = a.match(/\w\w/g).map(h => parseInt(h, 16)), B = b.match(/\w\w/g).map(h => parseInt(h, 16));
  return `rgb(${A.map((v, k) => Math.round(v + (B[k] - v) * t)).join(',')})`;
}

/* Caught in 4K: a wall of listings, one lens, a few caught. */
const artLens = () => frame(C.blueL, g => {
  let o = '';
  const flag = new Set(['1,2', '3,4', '2,6', '0,5']);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) {
    const x = 10 + c * 56, y = 10 + r * 58, f = flag.has(r + ',' + c);
    o += `<rect x="${x}" y="${y}" width="48" height="50" rx="7" fill="${f ? C.peachL : '#fff'}" stroke="${f ? C.peachInk : '#d3e6f6'}" stroke-width="${f ? 2 : 1}"/>
      <rect x="${x + 6}" y="${y + 6}" width="36" height="22" rx="4" fill="${f ? '#f6c3a8' : '#cfe4f5'}"/>
      <rect x="${x + 6}" y="${y + 33}" width="30" height="4" rx="2" fill="${C.line}"/><rect x="${x + 6}" y="${y + 40}" width="22" height="4" rx="2" fill="${C.line}"/>`;
    if (f) o += `<circle cx="${x + 44}" cy="${y + 4}" r="8" fill="${C.peachInk}"/><path d="M${x + 41} ${y + 1}l6 6m0-6l-6 6" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`;
  }
  return o + `<rect x="0" y="128" width="400" height="16" fill="${C.blue}" opacity=".45"/>
    <circle cx="232" cy="150" r="58" fill="#fff" fill-opacity=".28" stroke="url(#${g})" stroke-width="9"/>
    <path d="M274 192l44 44" stroke="url(#${g})" stroke-width="14" stroke-linecap="round"/>`;
});

/* PhysiHeat: a city block from above, warm streets and cool shade. */
const artHeat = () => frame(C.grey, () => {
  const R = rng(11); let o = '';
  for (let y = 0; y < 15; y++) for (let x = 0; x < 20; x++) {
    const v = .5 + .28 * Math.sin(x / 3.1) * Math.cos(y / 2.6) + .18 * Math.sin((x + y) / 4.3) + (R() - .5) * .12;
    const t = Math.max(0, Math.min(1, v));
    o += `<rect x="${x * 20}" y="${y * 20}" width="20.5" height="20.5" fill="${t < .5 ? mix('bcdcf4', 'ffd9c4', t * 2) : mix('ffd9c4', 'f0a27a', (t - .5) * 2)}"/>`;
  }
  o += `<path d="M0 118H400M0 238H400M138 0V300M286 0V300" stroke="#fff" stroke-width="10" opacity=".9"/>`;
  [[18,18,96,80],[160,22,104,74],[306,16,80,86],[22,140,92,78],[158,138,110,82],[304,142,84,76],[30,252,90,40],[170,256,96,40]].forEach(([x, y, w, h]) =>
    o += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#fff" fill-opacity=".72" stroke="${C.line}"/>`);
  for (let i = 0; i < 26; i++) {
    const x = i % 2 ? 128 + (i % 3) * 3 : 276 + (i % 3) * 3, y = 10 + i * 11.2;
    o += `<circle cx="${x}" cy="${y}" r="${5 + (i % 3)}" fill="#a9d8b8" fill-opacity=".9"/>`;
  }
  return o;
});

/* Sundance: 83 films, ten bids. */
const artFilm = () => frame(C.peachL, g => {
  let o = '';
  const picks = new Set([3, 14, 22, 31, 40, 47, 55, 61, 70, 78]);
  const strip = y => { let t = `<rect x="0" y="${y}" width="400" height="30" fill="${C.ink}"/>`; for (let i = 0; i < 26; i++) t += `<rect x="${6 + i * 16}" y="${y + 5}" width="9" height="6" rx="1.5" fill="#fff" opacity=".8"/><rect x="${6 + i * 16}" y="${y + 19}" width="9" height="6" rx="1.5" fill="#fff" opacity=".8"/>`; return t; };
  o += strip(0) + strip(270);
  for (let i = 0; i < 83; i++) {
    const c = i % 12, r = Math.floor(i / 12), x = 35 + c * 30, y = 58 + r * 30, k = picks.has(i);
    o += k ? `<circle cx="${x}" cy="${y}" r="11" fill="url(#${g})"/><circle cx="${x}" cy="${y}" r="15" fill="none" stroke="${C.peachInk}" stroke-width="1.5" opacity=".5"/>`
           : `<circle cx="${x}" cy="${y}" r="8" fill="#fff" stroke="${C.line}" stroke-width="1.5"/>`;
  }
  return o;
});

/* Choose Your Chaos: four everyday scenes as comic panels (cab, dinner, commute, wedding). */
const artComic = () => frame('#fff', () => {
  let o = '';
  [[12, 12, C.blueL], [206, 12, C.peachL], [12, 156, C.peachL], [206, 156, C.blueL]].forEach(([x, y, f]) =>
    o += `<rect x="${x}" y="${y}" width="182" height="132" rx="12" fill="${f}" stroke="${C.ink}" stroke-width="3"/>`);
  const bub = (x, y, w) => `<path d="M${x} ${y}h${w}a10 10 0 0 1 10 10v12a10 10 0 0 1-10 10h-${w - 22}l-10 10v-10h-2a10 10 0 0 1-10-10v-12a10 10 0 0 1 10-10z" fill="#fff" stroke="${C.ink}" stroke-width="2"/><rect x="${x + 2}" y="${y + 10}" width="${w - 16}" height="4" rx="2" fill="${C.line}"/><rect x="${x + 2}" y="${y + 19}" width="${w - 30}" height="4" rx="2" fill="${C.line}"/>`;
  o += `<path d="M30 122H178" stroke="${C.ink}" stroke-width="2" stroke-dasharray="8 6"/>
    <rect x="52" y="78" width="96" height="30" rx="8" fill="${C.peachInk}" stroke="${C.ink}" stroke-width="2"/><path d="M70 78l10-18h40l12 18" fill="#fff" stroke="${C.ink}" stroke-width="2"/>
    <circle cx="74" cy="110" r="9" fill="${C.ink}"/><circle cx="128" cy="110" r="9" fill="${C.ink}"/>${bub(36, 22, 70)}`;
  o += `<path d="M224 116H378" stroke="${C.ink}" stroke-width="3"/><ellipse cx="262" cy="106" rx="22" ry="7" fill="#fff" stroke="${C.ink}" stroke-width="2"/><ellipse cx="338" cy="106" rx="22" ry="7" fill="#fff" stroke="${C.ink}" stroke-width="2"/>
    <path d="M292 80h16l-3 14h-10z M300 94v12" fill="${C.blue}" stroke="${C.ink}" stroke-width="2"/>${bub(300, 26, 60)}`;
  o += `<rect x="34" y="200" width="140" height="58" rx="10" fill="${C.blue}" stroke="${C.ink}" stroke-width="2"/>
    ${[0, 1, 2, 3].map(i => `<rect x="${44 + i * 32}" y="210" width="24" height="18" rx="3" fill="#fff" stroke="${C.ink}" stroke-width="1.5"/>`).join('')}
    <circle cx="66" cy="262" r="8" fill="${C.ink}"/><circle cx="142" cy="262" r="8" fill="${C.ink}"/>${bub(110, 168, 56)}`;
  o += `<path d="M214 186Q292 226 378 182" fill="none" stroke="${C.ink}" stroke-width="2"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const t = i / 7, x = 222 + t * 150, y = 186 + Math.sin(t * Math.PI) * 20; return `<circle cx="${x}" cy="${y + 8}" r="6" fill="${i % 2 ? C.peachInk : '#f5c04a'}" stroke="${C.ink}" stroke-width="1.5"/>`; }).join('')}
    <path d="M262 278v-34l14-16 14 16v34z" fill="#fff" stroke="${C.ink}" stroke-width="2"/><path d="M312 278v-34l14-16 14 16v34z" fill="${C.peach}" stroke="${C.ink}" stroke-width="2"/>`;
  return o;
});

/* Insurance: a customer conversation with a live quote, and a sales forecast. */
const artLedger = () => frame(C.blueL, g => {
  const b = (x, y, w, f, ln) => `<rect x="${x}" y="${y}" width="${w}" height="${18 + ln * 9}" rx="12" fill="${f}" stroke="${C.line}"/>` +
    Array.from({ length: ln }, (_, i) => `<rect x="${x + 12}" y="${y + 10 + i * 9}" width="${w - 24 - i * 18}" height="4" rx="2" fill="${f === '#fff' ? C.line : '#f2b799'}"/>`).join('');
  let o = `<rect x="24" y="20" width="200" height="260" rx="22" fill="#fff" fill-opacity=".55" stroke="#fff" stroke-width="2"/>`;
  o += b(40, 40, 150, '#fff', 2) + b(80, 84, 130, C.peach, 3) + b(40, 140, 120, '#fff', 1);
  o += `<rect x="80" y="178" width="130" height="76" rx="12" fill="#fff" stroke="url(#${g})" stroke-width="2.5"/>
    <rect x="94" y="192" width="54" height="6" rx="3" fill="${C.line}"/><rect x="94" y="208" width="80" height="16" rx="4" fill="url(#${g})"/>
    <rect x="94" y="232" width="64" height="6" rx="3" fill="${C.line}"/>`;
  const pts = [[250, 236], [272, 224], [294, 230], [316, 204], [338, 196], [360, 168], [382, 150]];
  return o + `<path d="M250 60V250H392" fill="none" stroke="${C.ink}" stroke-width="1.5" opacity=".4"/>
    <path d="M${pts.map(p => p.join(' ')).join('L')}" fill="none" stroke="url(#${g})" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    ${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff" stroke="${C.blueInk}" stroke-width="2"/>`).join('')}`;
});
const ART = { caughtin4k: artLens, physiheat: artHeat, sundance: artFilm, chaos: artComic, insurance: artLedger };

/* ---------- results visualisations (outcomes only, no method) ---------- */
function bars(rows, unit, label){
  const max = Math.max(...rows.map(r => r[1]), 1);
  return `<div class="viz"><p class="vl">${esc(label)}</p>${rows.map(([k, v, hi]) => `<div class="bar${hi ? ' hi' : ''}"><span>${esc(k)}</span><i><u style="width:${Math.max(v / max * 100, 1.5)}%"></u></i><b>${v}${unit}</b></div>`).join('')}</div>`;
}
const VIZ = {
  caughtin4k: () => bars([['Without Caught in 4K', 33], ['With Caught in 4K', 0, 1]], '%', 'Assistant runs hijacked by hidden instructions'),
  sundance: () => bars([['Our audience model', 70, 1], ['Back the famous director', 44], ['Random list of ten', 0]], '%', 'Audience gap closed, over six test years') +
                  bars([['Our audience model', 43, 1], ['Back the famous director', 25], ['Random list of ten', 13]], '%', "Picks in the year's top ten"),
  physiheat: () => bars([['NeurIPS 2023 baseline', 4.08], ['Our architecture', 2.54, 1]], ' °C', 'Error on unseen areas and heatwave days (lower is better)') +
    `<div class="viz"><ol class="steps">
      <li class="done"><b>Baseline reproduced</b><span>NeurIPS 2023 model</span></li>
      <li class="done"><b>Baseline beaten</b><span>With our own architecture</span></li>
      <li class="now"><b>Delhi</b><span>Tree-planting scenarios in the works</span></li></ol></div>`,
  chaos: () => `<div class="viz"><p class="vl">Four everyday scenarios</p><div class="scen">${['The cab', 'The dinner', 'The commute', 'The wedding'].map(t => `<span>${t}</span>`).join('')}</div></div>`,
  insurance: () => ''
};

/* ---------- home ---------- */
function card(p, i){
  return `<article class="card">
    <a class="art" href="#${p.id}" tabindex="-1" aria-hidden="true">${ART[p.id]()}<span class="n">${num(i)}</span><span class="yr">${esc(year(p))} •</span></a>
    <div class="cb">
      <span class="ctx">${esc(p.where.split(' · ')[0])}</span>
      <h3><a href="#${p.id}">${esc(p.title)}</a></h3>
      <p>${esc(p.sub)}</p>
      <div class="acts">${codeBtn(p, 'btn sm dark')}<a class="btn sm" href="#${p.id}">View</a></div>
    </div>
  </article>`;
}
function ribbon(){
  const row = S.ribbon.map(t => `<span>${esc(t)}</span><i aria-hidden="true"></i>`).join('');
  return `<div class="ribbon" aria-hidden="true"><div class="run">${row}${row}${row}${row}</div></div>`;
}
const ICON = {
  agent: '<path d="M12 3v3M8 9h8a3 3 0 013 3v4a3 3 0 01-3 3H8a3 3 0 01-3-3v-4a3 3 0 013-3z"/><circle cx="9.5" cy="14" r="1"/><circle cx="14.5" cy="14" r="1"/><path d="M2 13v2M22 13v2"/>',
  eval: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  city: '<path d="M3 21h18M5 21V9l5-3v15M10 21V4h6v17M16 21V11h3v10"/><circle cx="19" cy="5" r="2"/>',
  people: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M14.5 14.6c.8-.4 1.6-.6 2.5-.6 2.8 0 4 2 4 5"/>'
};
const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
function home(){
  app.className = 'home';
  app.innerHTML = `
  <section class="wrap about">
    <div class="me">
      ${S.photo ? `<div class="ring big"><img src="${esc(S.photo)}" alt="${esc(S.name)}"></div>` : ''}
      <p class="meta">${esc(S.intro)}</p>
      <div class="cta"><a class="btn dark" href="#projects">See my projects →</a>${ext(S.github, `${GH}GitHub`, 'btn')}</div>
    </div>
    <div class="ab">
      <p class="hello">Hello, I'm <b>${esc(S.first)}.</b></p>
      <h1>${esc(S.headline)}</h1>
      ${S.about.map(t => `<p class="abt">${rich(t)}</p>`).join('')}
      <p class="quote">${esc(S.quote)} <a href="#contact">Let's connect →</a></p>
    </div>
  </section>
  ${ribbon()}`;
}
function projects(){
  app.className = 'home';
  app.innerHTML = `
  <section class="wrap phead"><h1 class="pt">Projects</h1><p>Five projects across AI agents, deep learning, analytics and design. Open one for the results, or go straight to the code.</p></section>
  <section class="wrap grid" aria-label="Projects">${P.map(card).join('')}</section>
  ${ribbon()}`;
}
const KIND = { study: 'Study', work: 'Industry', community: 'Community' };
function detail(j){
  return `<span class="y">${esc(j.y)}</span><h2>${esc(j.t)}</h2><p class="o">${esc(j.o)}</p><p class="d">${esc(j.d)}</p>
    ${j.k ? `<div class="kpi"><b>${esc(j.k)}</b><span>${esc(j.kl)}</span></div>` : ''}`;
}
function experience(){
  app.className = 'page';
  const J = S.journey;
  /* Evenly spaced stops in order: the spacing says nothing about time between roles. */
  const order = J.map((j, i) => i).sort((x, y) => J[x].from - J[y].from);
  const n = order.length;
  const stops = order.map((i, k) => { const j = J[i];
    return `<button class="stop ${k % 2 ? 'down' : 'up'} ${j.lane}" data-i="${i}" style="left:${((k + .5) / n * 100).toFixed(2)}%" aria-label="${esc(j.t)}, ${esc(j.o)}">
      <span class="cd"><em>${KIND[j.lane]}</em><b>${esc(j.t)}</b><span>${esc(j.o.split(',')[0])}</span></span><i class="dot"></i></button>`; }).join('');
  const first = J.findIndex(j => j.t.startsWith('ML & GenAI'));
  app.innerHTML = `<section class="wrap simple xpage">
    <div class="xhead"><h1 class="pt">Experience</h1></div>
    <div class="jr"><div class="line" aria-hidden="true"></div>${stops}</div>
    <div class="xbottom">
      <div class="detail" id="detail" aria-live="polite">${detail(J[first])}</div>
      <div class="tools"><p class="vl">Toolbox</p>${S.skills.map(([k, v]) => `<div class="tg"><span>${esc(k)}</span><div>${v.split(', ').map(t => `<i>${esc(t)}</i>`).join('')}</div></div>`).join('')}</div>
    </div>
  </section>`;
  const btns = app.querySelectorAll('.stop');
  const pick = el => { btns.forEach(p => p.classList.toggle('sel', p === el)); document.getElementById('detail').innerHTML = detail(J[+el.dataset.i]); };
  btns.forEach(p => { p.addEventListener('click', () => pick(p)); p.addEventListener('mouseenter', () => pick(p)); p.addEventListener('focus', () => pick(p)); });
  pick(app.querySelector(`.stop[data-i="${first}"]`));
}
function contact(){
  app.className = 'page';
  app.innerHTML = `<section class="wrap simple contact">
    <h1>Let's build something <b>together.</b></h1>
    <p>Open to ML and AI engineering roles, research and collaborations.</p>
    <div class="cta">
      <a class="btn dark" href="mailto:${esc(S.email)}" data-email>${esc(S.email)}</a>
      ${ext(`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(S.email)}`, 'Write in Gmail ↗', 'btn')}
      ${ext(S.linkedin, 'LinkedIn ↗', 'btn')}
      ${ext(S.github, `${GH}GitHub`, 'btn')}
    </div>
  </section>`;
}

/* ---------- project page: split layout ---------- */
function project(p){
  app.className = 'page';
  const i = P.indexOf(p), next = P[(i + 1) % P.length];
  app.innerHTML = `
  <article class="wrap split">
    <div class="left">
      <a class="back" href="#projects">← All projects</a>
      <span class="ctx">${num(i)} · ${esc(p.where)} · ${esc(p.when)}${p.status ? ` · <em>${esc(p.status)}</em>` : ''}</span>
      <h1>${esc(p.title)}</h1>
      <p class="sub">${esc(p.sub)}</p>
      <p class="desc">${rich(p.desc)}</p>
      <div class="cta">${codeBtn(p, 'btn dark')}${p.live ? ext(p.live, 'Play it live ↗', 'btn') : ''}</div>
      <div class="table">
        <div class="row"><span>Team</span><p>${esc(p.team)}</p></div>
        <div class="row"><span>Technology</span><p>${p.tech.map(esc).join(' / ')}</p></div>
      </div>
      <a class="nextp" href="#${next.id}"><span>Next project</span><b>${esc(next.title)}</b><i aria-hidden="true">→</i></a>
    </div>
    <div class="right">
      <div class="hero-art">${ART[p.id]()}</div>
      <div class="results">
        <h2>Results</h2>
        ${VIZ[p.id]()}
        <div class="stats">${p.results.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>
        ${p.note ? `<p class="note">${esc(p.note)}</p>` : ''}
      </div>
    </div>
  </article>`;
}

/* ---------- routing (plain #hashes) ---------- */
function nav(k){ document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === k)); }
let tt;
function toast(html){ const t = document.getElementById('toast'); t.innerHTML = html; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 4000); }
async function copyEmail(){
  try { await navigator.clipboard.writeText(S.email); } catch (e) {}
  toast(`<b>${esc(S.email)}</b> copied <a href="https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(S.email)}" target="_blank" rel="noopener">Write in Gmail ↗</a>`);
}
document.addEventListener('click', e => {
  if (e.target.closest('[data-copy]')) { e.preventDefault(); copyEmail(); }
  else if (e.target.closest('[data-email]')) copyEmail(); /* the mail app still opens if one is set up */
});
function route(){
  const h = location.hash.slice(1);
  if (byId[h]) { project(byId[h]); nav('projects'); document.title = `${byId[h].title} · ${S.name}`; }
  else if (h === 'experience') { experience(); nav('experience'); document.title = `Experience · ${S.name}`; }
  else if (h === 'contact') { contact(); nav('contact'); document.title = `Contact · ${S.name}`; }
  else if (h === 'projects') { projects(); nav('projects'); document.title = `Projects · ${S.name}`; }
  else { home(); nav('home'); document.title = S.name; }
  window.scrollTo({ top: 0, behavior: 'instant' });
}
addEventListener('hashchange', route);
route();
}
