// The shared template. Course text lives in the courses folder, not here.
{
const courses = {}, S = window.SHARED, main = document.getElementById('main'), rail = document.getElementById('rail');
window.COURSE = (id, c) => { courses[id] = c; };

// The 8 sections every course page has: key, short name, full name, line icon
const SECTIONS = [
  ['welcome', 'Welcome', 'Why are you here today?', 'home'],
  ['jobs', 'Jobs', 'Are there really jobs?', 'chart-bar'],
  ['chances', 'Your chances', 'What are my chances, and how tough is the work?', 'stairs'],
  ['course', 'The course', 'What is this course, and can I learn it without coding?', 'bulb'],
  ['topics', 'Topics', 'What will I learn?', 'list-check'],
  ['demo', 'Sample class', 'How does a class feel?', 'device-laptop'],
  ['jobHelp', 'Job help', 'How will you help me get a job?', 'briefcase'],
  ['start', 'Start', 'How do I start?', 'rocket']
];
const COLOURS = ['blue', 'yellow', 'black', 'sky'];

// Text helpers. t() makes text safe and turns [[...]] into a "Team to add" label
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const t = s => esc(s).replace(/\[\[(.+?)\]\]/g, '<span class="fill">Team to add: $1</span>');
const each = (a, f) => (a || []).map(f).join('');
// Icons. icon('Python') gives the real logo if assets/icons.js has one, else a line icon, else nothing
const line = n => LINES[n] ? `<svg class="ln" viewBox="0 0 24 24" aria-hidden="true">${LINES[n]}</svg>` : '';
const logo = n => LOGOS[n] ? `<span class="lg">${each([].concat(LOGOS[n]), f => `<img src="assets/logos/${f}" alt="">`)}</span>` : '';
const icon = n => logo(n) || line(LINE_FOR[n]);
const brand = n => `<span class="brand">${icon(n)}${t(n)}</span>`;
const brands = a => `<p class="brands">${each(a, brand)}</p>`;
const from = rows => rows ? `<p class="from">${each(rows, ([label, ...names]) => `<span><em>${t(label)}</em>${each(names, brand)}</span>`)}</p>` : '';
const dots = a => `<ul class="dots">${each(a, x => `<li class="${logo(x) ? 'has' : ''}">${logo(x)}${t(x)}</li>`)}</ul>`;
const chev = c => `<svg viewBox="0 0 100 68" aria-hidden="true"><path d="M0 0H66L100 34L66 68H0L34 34Z" fill="${c}"/></svg>`;
const colour = (c, id) => COLOURS.includes(c.colour) ? c.colour : COLOURS[COURSE_LIST.indexOf(id) % 4];

// Pictures. Something goes in, the Tinitiate arrow does the work, something better comes out
const arrow = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 0H66L100 34L66 68H0L34 34Z" fill="var(--pop)"/>`;
const box = (x, y, w, h, f, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${more}/>`;
const W = 'var(--quiet)', K = '#0a0a0b', B = '#2f54eb', G = '#c3cbe6', Y = '#fff200';
const PICTURES = {
  data: () => [[14, 40, 44, 20, -18], [70, 22, 34, 20, 12], [22, 96, 30, 20, 24], [74, 84, 48, 20, -8], [10, 158, 50, 20, 10], [80, 148, 32, 20, -26], [30, 214, 36, 20, -12], [84, 206, 42, 20, 16]]
      .map(([x, y, w, h, r], i) => box(x, y, w, h, i % 3 ? W : Y, `transform="rotate(${r} ${x + w / 2} ${y + h / 2})"`)).join('')
    + arrow(146, 100, .95) + box(258, 32, 132, 204, W) + box(258, 32, 132, 34, Y)
    + [0, 1, 2, 3, 4].map(r => [0, 1, 2].map(c => box(268 + c * 41, 80 + r * 31, 30, 14, c ? G : B)).join('')).join(''),
  ai: () => box(26, 74, 92, 124, G, 'transform="rotate(-9 72 136)"') + box(26, 70, 92, 124, W, `stroke="${K}" stroke-width="3"`)
    + [90, 106, 122, 138, 154, 170].map((y, i) => box(38, y, i % 3 == 2 ? 44 : 68, 7, i == 2 || i == 3 ? B : G)).join('')
    + arrow(140, 98, .95)
    + `<path d="M262 44H390V104H300L276 126V104H262Z" fill="${B}"/><text x="326" y="88" font-size="42" font-weight="700" text-anchor="middle" fill="#fff" font-family="inherit">?</text>
       <path d="M254 142H384V226H372V248L348 226H254Z" fill="${W}" stroke="${K}" stroke-width="3"/>` + box(270, 160, 96, 9, K) + box(270, 179, 74, 9, K) + box(270, 200, 52, 11, B),
  fullstack: () => box(10, 46, 134, 178, W) + box(10, 46, 134, 24, G) + [22, 36, 50].map(x => `<circle cx="${x}" cy="58" r="4" fill="${K}"/>`).join('')
    + box(24, 84, 106, 56, B) + box(24, 152, 74, 9, G) + box(24, 168, 90, 9, G) + `<rect x="24" y="190" width="62" height="22" rx="11" fill="${Y}"/>`
    + arrow(152, 118, .36) + [80, 120, 160].map((y, i) => box(196, y, 76, 32, W) + `<circle cx="210" cy="${y + 16}" r="5" fill="${i == 1 ? B : G}"/>` + box(224, y + 12, 36, 8, G)).join('')
    + arrow(280, 118, .36)
    + `<path d="M322 92V188C322 200 388 200 388 188V92Z" fill="${W}"/><path d="M322 124C322 136 388 136 388 124M322 156C322 168 388 168 388 156" fill="none" stroke="${K}" stroke-width="3"/><ellipse cx="355" cy="92" rx="33" ry="11" fill="${Y}"/>`,
  governance: () => arrow(6, 104, .8) + box(100, 28, 286, 206, W, `stroke="${K}" stroke-width="3"`) + box(100, 28, 286, 38, B)
    + [0, 1, 2].map(c => box(118 + c * 92, 43, 50, 8, '#fff')).join('')
    + [0, 1, 2, 3].map(r => box(118, 86 + r * 36, 58, 10, G) + box(302, 86 + r * 36, 48, 10, G)).join('')
    + box(198, 67, 88, 166, Y) + [0, 1, 2, 3].map(r => [0, 1, 2, 3].map(d => `<circle cx="${216 + d * 17}" cy="${91 + r * 36}" r="5" fill="${K}" opacity=".32"/>`).join('')).join('')
    + `<path d="M224 146V128A18 18 0 0 1 260 128V146" fill="none" stroke="${K}" stroke-width="9"/>` + box(212, 144, 60, 48, K) + `<circle cx="242" cy="163" r="7" fill="${Y}"/>` + box(239, 165, 6, 14, Y),
  arrow: () => arrow(30, 40, 2.7)
};
const pic = c => `<svg class="pic" viewBox="0 0 400 264" aria-hidden="true">${(PICTURES[c.picture] || PICTURES.arrow)()}</svg>`;

const pay = rows => `<div class="pay">${each(rows, ([a, b]) => `<div><span>${icon(a)}${t(a)}</span><b>${t(b)}</b></div>`)}</div>`;
// Salary rows: [name, from, to] in lakh, or [name, "[[text]]"] until the team knows it
const salary = rows => { const top = Math.max(...rows.map(r => +r[2] || 0), 1);
  return `<ul class="bars pays">${each(rows, ([n, lo, hi]) => `<li><span>${t(n)}</span>${hi ? `<i style="--w:${hi / top}">₹${lo == hi ? lo : lo + ' to ' + hi} lakh</i>` : `<b>${t(lo)}</b>`}</li>`)}</ul>`; };
const LEVELS = { 'Tough to enter': 1, 'Needs strong practice': 2, 'Fair chance': 3, 'Easy to enter': 4, Light: 1, Moderate: 2, Heavy: 3 };
const meter = (name, max) => `<span class="meter ${max == 3 ? 'w' : ''}"><i aria-hidden="true">${Array.from({ length: max }, (_, i) => `<u class="${i < LEVELS[name] ? 'on' : ''}"></u>`).join('')}</i>${t(name)}</span>`;
const rated = (rows, max) => `<ul class="rate">${each(rows, ([a, r, why]) => `<li><div class="hd"><h3>${icon(a)}${t(a)}</h3>${meter(r, max)}</div><p>${t(why)}</p></li>`)}</ul>`;

// One function per section
const VIEWS = {
  welcome: (d, c) => `<div class="cols"><div class="stack"><h1>${t(d.title)}</h1><p class="lead">${t(d.lead)}</p>
    <div><p>Here is what you will find out:</p></div><ul>${each(d.points, p => `<li>${chev('var(--pop)')}${t(p)}</li>`)}</ul></div><div class="stack">${pic(c)}<div class="with"><p>Tools you will work with</p>${brands(c.topics.tools)}</div></div></div>`,

  jobs: d => { const top = Math.max(...d.bars.map(b => b[1]));
    return `<h2>${t(d.title)}</h2><div class="cols l"><div class="stack"><p class="figure ${d.figure.length > 6 ? 'long' : ''}">${t(d.figure)}</p><p class="lead">${t(d.figureText)}</p><p>${t(d.note)}</p>${from(d.sources)}</div>
    <div class="stack"><h3>${t(d.chart)}</h3><ul class="bars">${each(d.bars, ([n, v, hl]) => `<li class="${hl ? 'hl' : ''}"><span>${t(n)}</span><i style="--w:${v / top}">${d.plus ? '+' : ''}${d.rupee ? '₹' : ''}${d.unit == '%' && !d.plus ? v.toFixed(1) : v}${esc(d.unit)}</i></li>`)}</ul></div></div>
    <div class="cols l facts"><div class="stack"><div><h3>${line('briefcase')}Jobs you can apply for</h3><p>${each(d.roles, (r, i) => (i ? ', ' : '') + t(r))}</p></div><div><h3>${line('building')}Who is hiring</h3><p>${t(d.hiring)}</p></div></div>
    <div class="stack"><div class="hd"><h3>${line('currency-rupee')}Salary per year in India</h3>${from(d.salaryFrom && [['Data from', ...d.salaryFrom]])}</div>${salary(d.salary)}<p class="small">${t(d.salaryNote)}</p></div></div>`; },

  chances: d => `<h2>${t(d.title)}</h2><div class="cols"><div class="stack"><p class="lead">Your chances of getting in</p>${rated(d.people, 4)}</div><div class="stack"><p class="lead">How tough the work is</p>${rated(d.work, 3)}</div></div>
    <div class="checks"><strong>${t(S.entryFact.figure)}</strong><div><p>${t(S.entryFact.text)}</p>${from(S.entryFact.sources)}</div><div><h3>${line('search')}What companies check</h3>${dots(d.checks)}</div></div>`,

  course: d => `<h2>${t(d.title)}</h2><ul class="trio">${each(d.simple, ([a, b, i]) => `<li>${LINES[i] ? `<span class="big">${line(i)}</span>` : chev('#2f54eb')}<h3>${t(a)}</h3><p>${t(b)}</p></li>`)}</ul>
    <div class="cols r"><div class="coding"><p>Can I learn it without coding?</p><h3>${t(d.codingAnswer)}</h3><p>${t(d.coding)}</p></div><div class="stack"><h3>${line('user-check')}This course suits you if</h3>${dots(d.suits)}<p>${t(d.notFor)}</p></div></div>`,

  topics: d => `<h2>${t(d.title)}</h2><ol class="road">${each(d.stages, ([s, list], i) => `<li><h3>${t(s)}</h3>${each(list, (m, j) => `<button type="button" data-topic="${i},${j}" aria-pressed="${!i && !j}">${icon(m[0]) || line('list-check')}<span>${t(m[0])}</span></button>`)}</li>`)}</ol>
    <div class="detail" id="detail" aria-live="polite">${topic(d, 0, 0)}</div><div class="tags"><b>Tools you will use</b>${brands(d.tools)}</div>`,

  demo: d => `<div class="head"><h2>${t(d.title)}</h2><p class="lead">${t(d.lead)}</p></div><div id="demo">${demoStep(d, 0)}</div>${d.note ? `<p class="small">${t(d.note)}</p>` : ''}`,

  jobHelp: d => `<h2>${t(d.title)}</h2><ul class="flow">${each(S.help, ([a, b]) => `<li><span class="big">${icon(a)}</span><h3>${t(a)}</h3><p>${t(b)}</p></li>`)}</ul>
    <div class="projects"><h3>Projects you could build</h3><ul class="flow">${each(d.projects, ([a, b, tools]) => `<li><h3>${t(a)}</h3><p>${t(b)}</p>${tools ? brands(tools) : ''}</li>`)}</ul></div>`,

  start: d => `<h2>${t(d.title)}</h2><div class="cols"><div class="stack"><ol>${each(S.steps, ([a, b]) => `<li>${line(LINE_FOR[a]) || chev('var(--pop)')}<div><h3>${t(a)}</h3><p>${t(b)}</p></div></li>`)}</ol>
    <div class="white">${pay(d.batches)}</div><a class="cta" href="${esc(S.bookLink)}" target="_blank" rel="noopener">Book 2 free sessions</a>
    <p class="contact">${each(S.phones, ([a, b]) => `<span>${line('phone')}${t(a)} <b>${t(b)}</b></span>`)}<span>${line('mail')}${t(S.email)}</span></p></div>
    <div class="white">${each(S.faq, ([q, a], i) => `<details name="faq" ${i ? '' : 'open'}><summary>${t(q)}</summary><p>${t(a)}</p></details>`)}</div></div>`
};

const topic = (d, i, j) => { const m = d.stages[i][1][j]; return `<div class="what"><span class="big">${icon(m[0]) || line('list-check')}</span><div><h3>${t(m[0])}</h3><p class="lead">${t(m[1])}</p></div></div>${dots(m[2])}`; };

const RESULTS = {
  table: r => `<table><thead><tr>${each(r.head, h => `<th>${t(h)}</th>`)}</tr></thead><tbody>${each(r.rows, (row, i) => `<tr class="${(r.mark || []).includes(i) ? 'm' : ''}">${each(row, (x, j) => `<td class="${(r.markCol || []).includes(j) ? 'm' : ''}">${t(x)}</td>`)}</tr>`)}</tbody></table>`,
  chat: r => `<ul class="chat">${each(r.lines, ([who, x]) => `<li class="${esc(who)}">${t(x)}</li>`)}</ul>`,
  app: r => `<div class="shop"><h3>${t(r.title)}</h3><ul>${each(r.items, ([n, p]) => `<li><span>${t(n)}</span><b>${t(p)}</b>${r.button ? `<button type="button" data-order="${esc(n)}">${t(r.button)}</button>` : ''}</li>`)}</ul>${r.button ? '<p id="saved" aria-live="polite">No orders saved yet</p>' : ''}</div>`
};
const demoStep = (d, i) => { const s = d.steps[i], n = d.steps.length;
  return `<div class="stack" style="gap:1.2rem"><p class="say" aria-live="polite">${t(s.say)}</p><div class="cols"><div class="pane"><p class="bar">${s.tool || d.tool ? brand(s.tool || d.tool) : 'Code'}</p><pre tabindex="0" aria-label="Code">${esc(s.code)}</pre></div><div class="pane"><p class="bar">What we see</p><div class="out">${(RESULTS[s.result.type] || RESULTS.table)(s.result)}</div></div></div>
  <p class="answer">${t(s.answer)}</p><div class="steps">${each(d.steps, (_, k) => `<button type="button" data-step="${k}" aria-label="Step ${k + 1}" ${k == i ? 'aria-current="step"' : ''}>${k + 1}</button>`)}${i < n - 1 ? `<button type="button" class="go" data-step="${i + 1}">Next step</button>` : '<button type="button" class="go" data-step="0">Run it again</button>'}</div></div>`; };

// Everything still marked [[...]] in a course, for the team checklist
const blanks = o => typeof o == 'string' ? [...o.matchAll(/\[\[(.+?)\]\]/g)].map(m => m[1]) : o && typeof o == 'object' ? Object.values(o).flatMap(blanks) : [];
const team = () => { if (!S.showTeamChecklist) return '';
  const all = COURSE_LIST.filter(id => courses[id]).map(id => [courses[id].name, blanks(courses[id]), courses[id].review || []]).filter(x => x[1].length + x[2].length);
  const n = all.reduce((s, x) => s + x[1].length, 0);
  return all.length ? `<details class="team"><summary>Team checklist: ${n} details to add before students see this</summary><div>${each(all, ([name, b, r]) => `<section><h3>${t(name)}</h3><ul>${each(b, x => `<li><span class="fill">${esc(x)}</span></li>`)}${each(r, x => `<li>Mentor to confirm: ${esc(x)}</li>`)}</ul></section>`)}</div></details>` : ''; };

const home = () => `<section class="intro"><h1>${t(S.home.title)}</h1><p class="lead">${t(S.home.lead)}</p></section>
  <div class="cards">${each(COURSE_LIST.filter(id => courses[id]), id => { const c = courses[id]; return `<a class="card ${colour(c, id)}" href="#${id}">${pic(c)}<h2>${t(c.name)}</h2><p>${t(c.card)}</p><span class="mini">${each(c.topics.tools, logo)}</span><b>See this course ${chev('currentColor')}</b></a>`; })}</div>
  <section class="band free"><div class="stack"><h2>Your first 2 sessions are free</h2><p class="lead">See how we teach and meet your mentor before you decide.</p></div><a class="cta" href="${esc(S.bookLink)}" target="_blank" rel="noopener">Book 2 free sessions</a></section>
  ${team()}<footer>${each(S.phones, ([a, b]) => `<div><h3>${t(a)}</h3><p class="ico">${line('phone')}${t(b)}</p>${a == S.phones[0][0] ? `<p class="ico">${line('mail')}${t(S.email)}</p>` : ''}</div>`)}${each(S.offices, ([a, b]) => `<div><h3>${t(a)}</h3><p class="small ico">${line('map-pin')}<span>${t(b)}</span></p></div>`)}</footer>`;

// Address: #ai opens the course, #ai-3 opens its third section
let now = null;
const read = () => { const h = location.hash.slice(1), m = h.match(/^(.+)-([1-8])$/);
  return courses[h] ? { id: h, n: 0 } : m && courses[m[1]] ? { id: m[1], n: m[2] - 1 } : null; };
const href = (id, n) => '#' + id + (n ? '-' + (n + 1) : '');
const show = () => {
  now = read();
  const where = document.getElementById('where'); rail.hidden = !now;
  if (!now) { where.textContent = ''; document.title = 'Tinitiate course launch pad'; main.innerHTML = home(); }
  else {
    const { id, n } = now, c = courses[id], s = SECTIONS[n];
    where.textContent = c.name; document.title = c.name + ' course';
    main.innerHTML = `<section class="slide ${s[0]} ${colour(c, id)}" data-section="${s[0]}" aria-label="${s[2]}">${VIEWS[s[0]](c[s[0]], c)}</section>`;
    rail.innerHTML = `<a class="mv" href="${n ? href(id, n - 1) : '#home'}">${n ? 'Back' : 'All courses'}</a><span class="count">${n + 1} of 8: ${s[1]}</span>
      <ol>${each(SECTIONS, (x, i) => `<li><a href="${href(id, i)}" class="${i < n ? 'done' : ''}" ${i == n ? 'aria-current="page"' : ''} title="${x[2]}">${line(x[3])}<span>${x[1]}</span></a></li>`)}</ol>
      <a class="mv n" href="${n < 7 ? href(id, n + 1) : '#home'}">${n < 7 ? 'Next' : 'All courses'}</a>`;
  }
  scrollTo(0, 0);
};

main.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || !now) return;
  const c = courses[now.id];
  if (b.dataset.topic) { const [i, j] = b.dataset.topic.split(',').map(Number);
    main.querySelectorAll('[data-topic]').forEach(x => x.setAttribute('aria-pressed', x == b));
    const box = document.getElementById('detail'); box.innerHTML = topic(c.topics, i, j);
    if (innerWidth < 900) box.scrollIntoView({ block: 'center' }); }
  if (b.dataset.step) { const go = b.classList.contains('go'); document.getElementById('demo').innerHTML = demoStep(c.demo, +b.dataset.step);
    main.querySelector(go ? '.steps .go' : `.steps [data-step="${b.dataset.step}"]`).focus({ preventScroll: true }); }
  if (b.dataset.order) { const p = document.getElementById('saved'), k = (+p.dataset.n || 0) + 1; p.dataset.n = k;
    p.textContent = `${k} ${k == 1 ? 'order' : 'orders'} saved. Last one: ${b.dataset.order}`; }
});
// Arrow keys and presentation clickers move between sections
addEventListener('keydown', e => {
  if (!now || e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.('pre')) return;
  const d = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key]; if (!d) return;
  e.preventDefault(); const n = now.n + d; if (n >= 0 && n < 8) location.hash = href(now.id, n);
});
const full = document.getElementById('full');
full.addEventListener('click', () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen())?.catch(() => { full.textContent = 'Press F11 for full screen'; }));
document.addEventListener('fullscreenchange', () => { full.textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen'; });

// Load each course file named in _list.js, then draw. A broken file is reported and skipped
Promise.all(COURSE_LIST.map(id => new Promise(done => {
  const s = document.createElement('script'); s.src = 'courses/' + id + '.js'; s.onload = s.onerror = done; document.body.append(s);
}))).then(() => {
  COURSE_LIST.filter(id => !courses[id]).forEach(id => console.warn('Could not load courses/' + id + '.js. Check the file name and its commas and quotes.'));
  addEventListener('hashchange', show); show();
});
}
