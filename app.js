{
const S = window.SITE;
const P = S.projects;
const byId = Object.fromEntries(P.map(p => [p.id, p]));
const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const GH = '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
const ext = (href, html, cls) => `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${html}</a>`;
const codeBtn = (p, cls) => p.repo ? ext(p.repo, `${GH}GitHub`, cls) : `<span class="${cls} off" title="Client work: code is private">Private code</span>`;
const initials = S.name.split(' ').map(w => w[0]).join('');

/* ---------- home: hero, ribbon, tabs ---------- */
const TABS = ['projects', 'experience', 'contact'];

function card(p, i){
  return `<article class="card">
    <span class="num">0${i + 1}</span>
    <span class="ctx">${esc(p.where.split(' · ')[0])}</span>
    <h3><a href="#${p.id}">${esc(p.title)}</a></h3>
    <p>${esc(p.sub)}</p>
    <div class="chips">${p.tech.filter(t => t !== 'Python').slice(0, 2).map(t => `<span>${esc(t)}</span>`).join('')}</div>
    <div class="acts">${codeBtn(p, 'btn sm light')}<a class="btn sm" href="#${p.id}">View</a></div>
  </article>`;
}

function ribbon(){
  const row = S.ribbon.map(t => `<span>${esc(t)}</span><i aria-hidden="true"></i>`).join('');
  return `<div class="ribbon" aria-hidden="true">
    <div class="strip"><div class="run">${row}${row}${row}${row}</div></div>
  </div>`;
}

function photo(){
  return S.photo
    ? `<div class="photo mono-card"><div class="win"><img src="${esc(S.photo)}" alt="${esc(S.name)}"></div></div>`
    : `<div class="photo mono-card" role="img" aria-label="${esc(S.name)}"><div class="win"><span>${esc(initials)}</span></div></div>`;
}

function home(){
  app.innerHTML = `
  <section class="wrap hero">
    <div class="copy">
      <p class="hello">Hello, I'm <b>${esc(S.first)}.</b></p>
      <h1>${esc(S.headline)}</h1>
      <p class="intro">${esc(S.intro)}</p>
      <div class="cta">
        <a class="btn light" href="#contact" data-tab="contact">Get in touch</a>
        <a class="btn" href="#projects" data-tab="projects">View all works</a>
      </div>
    </div>
    ${photo()}
  </section>
  <section class="wrap work" id="work">
    <div class="tabs" role="tablist" aria-label="Portfolio">
      ${TABS.map(k => `<button role="tab" id="t-${k}" aria-controls="p-${k}" data-k="${k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}
    </div>
    <div class="tp" role="tabpanel" id="p-projects" aria-labelledby="t-projects">
      <div class="grid">${P.map(card).join('')}</div>
    </div>
    <div class="tp" role="tabpanel" id="p-experience" aria-labelledby="t-experience">
      <div class="about">
        <ol class="xp">${S.journey.map(j => `<li><span class="y">${esc(j.y)}</span><b>${esc(j.t)}</b><span class="o">${esc(j.o)}</span></li>`).join('')}</ol>
        <div class="box"><h3>Toolbox</h3>${S.skills.map(([k, v]) => `<p><b>${esc(k)}</b>${esc(v)}</p>`).join('')}</div>
      </div>
    </div>
    <div class="tp" role="tabpanel" id="p-contact" aria-labelledby="t-contact">
      <div class="contact">
        <h2>Let's build something <b>together.</b></h2>
        <p>Open to ML and AI engineering roles, research and collaborations.</p>
        <div class="cta">
          <a class="btn light" href="mailto:${esc(S.email)}">${esc(S.email)}</a>
          ${ext(S.linkedin, 'LinkedIn', 'btn')}
          ${ext(S.github, `${GH}GitHub`, 'btn')}
        </div>
      </div>
    </div>
  </section>
  ${ribbon()}`;
  app.className = 'home';
  const tl = app.querySelector('.tabs');
  tl.addEventListener('click', e => { const b = e.target.closest('[role=tab]'); if (b) { showTab(b.dataset.k); history.replaceState(null, '', '#' + b.dataset.k); } });
  tl.addEventListener('keydown', e => {
    const i = TABS.indexOf(document.activeElement.dataset.k);
    if (i < 0 || !['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    const k = TABS[(i + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length];
    showTab(k); history.replaceState(null, '', '#' + k); app.querySelector('#t-' + k).focus();
  });
}

function showTab(k){
  TABS.forEach(t => {
    const b = app.querySelector('#t-' + t), on = t === k;
    b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
    app.querySelector('#p-' + t).hidden = !on;
  });
  nav(k);
}

function nav(k){
  document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === k));
}

/* ---------- project page: description, results, tools ---------- */
function project(p){
  app.className = '';
  const i = P.indexOf(p), prev = P[(i + P.length - 1) % P.length], next = P[(i + 1) % P.length];
  app.innerHTML = `
  <article class="wrap proj">
    <a class="back" href="#projects">← All projects</a>
    <div class="ph">
      <div>
        <span class="ctx">${esc(p.where)} · ${esc(p.when)}${p.status ? ` · <em>${esc(p.status)}</em>` : ''}</span>
        <h1>${esc(p.title)}</h1>
        <p class="sub">${esc(p.sub)}</p>
      </div>
      <div class="cta">${codeBtn(p, 'btn light')}${p.live ? ext(p.live, 'Play it live ↗', 'btn') : ''}</div>
    </div>
    <div class="pbody">
      <div class="desc">
        <h2>About</h2>
        <p>${esc(p.desc)}</p>
        <p class="team">${esc(p.team)}</p>
        <h2>Technology</h2>
        <div class="chips">${p.tech.map(t => `<span>${esc(t)}</span>`).join('')}</div>
      </div>
      <div>
        <h2>Results</h2>
        <div class="res">${p.results.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>
        ${p.note ? `<p class="note">${esc(p.note)}</p>` : ''}
      </div>
    </div>
    <nav class="pn" aria-label="More projects">
      <a href="#${prev.id}">← ${esc(prev.title)}</a>
      <a href="#${next.id}">${esc(next.title)} →</a>
    </nav>
  </article>`;
  nav('projects');
}

/* ---------- routing (plain #hashes) ---------- */
function route(){
  const h = location.hash.slice(1);
  if (byId[h]) {
    project(byId[h]);
    document.title = `${byId[h].title} · ${S.name}`;
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }
  document.title = S.name;
  if (!app.querySelector('.hero')) { home(); window.scrollTo({ top: 0, behavior: 'instant' }); }
  showTab(TABS.includes(h) ? h : 'projects');
  if (!TABS.includes(h)) nav('home');
  else {
    const w = app.querySelector('#work');
    if (w.getBoundingClientRect().top > innerHeight - 160) w.scrollIntoView({ behavior: 'smooth' });
  }
}

/* Buttons in the hero switch tabs without a full re-render. */
app.addEventListener('click', e => {
  const a = e.target.closest('[data-tab]');
  if (!a) return;
  e.preventDefault();
  history.pushState(null, '', '#' + a.dataset.tab);
  route();
});
addEventListener('hashchange', route);
route();
}
