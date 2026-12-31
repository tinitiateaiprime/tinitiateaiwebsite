// The shared template. Course text lives in the courses folder, not here.
{
const courses = {}, S = window.SHARED, H = window.HOME,
  // Where this folder is served from, so the page also works at another address (such as /masterclasses)
  BASE = document.currentScript.getAttribute('src').replace(/assets\/app\.js.*$/, ''),
  // On the website, links stay on the same site. In a preview they open tinitiateai.com in a new tab
  LIVE = /(^|\.)tinitiateai\.com$|^localhost$/.test(location.hostname), SITE = LIVE ? '' : 'https://tinitiateai.com', main = document.getElementById('main'), rail = document.getElementById('rail');
window.COURSE = (id, c) => { courses[id] = c; };

// The 8 sections every course page has: key, short name, full name, line icon
const SECTIONS = [
  ['welcome', 'Welcome', 'Why are you here today?', 'home'],
  ['jobs', 'Jobs and salary', 'Are there really jobs?', 'chart-bar'],
  ['chances', 'Is it for me?', 'What are my chances, and how tough is the work?', 'user-check'],
  ['course', 'What is it?', 'What is this course, and can I learn it without coding?', 'bulb'],
  ['topics', 'Roadmap', 'What will I learn?', 'route'],
  ['demo', 'Sample class', 'How does a class feel?', 'device-laptop'],
  ['jobHelp', 'Job help', 'How will you help me get a job?', 'briefcase'],
  ['start', 'Join', 'How do I start?', 'rocket']
];
const COLOURS = ['blue', 'yellow', 'black', 'sky'];

// Text helpers. t() makes text safe and turns [[...]] into a "Team to add" label
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const t = s => esc(s).replace(/\[\[(.+?)\]\]/g, '<span class="fill">Team to add: $1</span>');
const each = (a, f) => (a || []).map(f).join('');
// Icons. icon('Python') gives the real logo if assets/icons.js has one, else a line icon, else nothing
const line = n => LINES[n] ? `<svg class="ln" viewBox="0 0 24 24" aria-hidden="true">${LINES[n]}</svg>` : '';
const logo = n => LOGOS[n] ? `<span class="lg">${each([].concat(LOGOS[n]), f => `<img src="${BASE}assets/logos/${f}" alt="">`)}</span>` : '';
const icon = n => logo(n) || line(LINE_FOR[n]);
const brand = n => `<span class="brand">${icon(n)}${t(n)}</span>`;
const brands = a => `<p class="brands">${each(a, brand)}</p>`;
const from = rows => rows ? `<p class="from">${each(rows, ([label, ...names]) => `<span><em>${t(label)}</em>${each(names, brand)}</span>`)}</p>` : '';
const dots = a => `<ul class="dots">${each(a, x => `<li class="${logo(x) ? 'has' : ''}">${logo(x)}${t(x)}</li>`)}</ul>`;
const go = path => path == 'book' ? go('/request-callback') : path[0] == '#' ? `href="${path}"` : `href="${esc(path[0] == '/' ? SITE + path : path)}"${LIVE && path[0] == '/' ? '' : ' target="_blank" rel="noopener"'}`;
const lesson = path => go('/masterclasses/' + path);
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
    <div class="cols l facts"><div class="stack"><div><h3>${line('briefcase')}Jobs you can apply for</h3><p>${each(d.roles, (r, i) => (i ? ', ' : '') + t(r))}</p></div>${d.hiring ? `<div><h3>${line('building')}Who is hiring</h3><p>${t(d.hiring)}</p></div>` : ''}</div>
    <div class="stack"><div class="hd"><h3>${line('currency-rupee')}Salary per year in India</h3>${from(d.salaryFrom && [['Data from', ...d.salaryFrom]])}</div>${salary(d.salary)}<p class="small">${t(d.salaryNote)}</p></div></div>`; },

  chances: d => `<h2>${t(d.title)}</h2><div class="cols"><div class="stack"><p class="lead">Your chances of getting in</p>${rated(d.people, 4)}</div><div class="stack"><p class="lead">How tough the work is</p>${rated(d.work, 3)}</div></div>
    <div class="checks"><strong>${t(S.entryFact.figure)}</strong><div><p>${t(S.entryFact.text)}</p>${from(S.entryFact.sources)}</div><div><h3>${line('search')}What companies check</h3>${dots(d.checks)}</div></div>`,

  course: d => `<h2>${t(d.title)}</h2><ul class="trio">${each(d.simple, ([a, b, i]) => `<li>${LINES[i] ? `<span class="big">${line(i)}</span>` : chev('#2f54eb')}<h3>${t(a)}</h3><p>${t(b)}</p></li>`)}</ul>
    <div class="cols r"><div class="coding"><p>Can I learn it without coding?</p><h3>${t(d.codingAnswer)}</h3><p>${t(d.coding)}</p></div><div class="stack"><h3>${line('user-check')}This course suits you if</h3>${dots(d.suits)}<p>${t(d.notFor)}</p></div></div>`,

  topics: (d, c, id) => `<h2>${t(d.title)}</h2>${roadmap(id)}`,

  demo: d => `<div class="head"><h2>${t(d.title)}</h2><p class="lead">${t(d.lead)}</p></div><div id="demo">${demoStep(d, 0)}</div>${d.note ? `<p class="small">${t(d.note)}</p>` : ''}`,

  jobHelp: d => `<h2>${t(d.title)}</h2>
    <div class="projects"><h3>Projects you could build</h3><ul class="flow">${each(d.projects, ([a, b, tools]) => `<li><h3>${t(a)}</h3><p>${t(b)}</p>${tools ? brands(tools) : ''}</li>`)}</ul></div>
    <div><h3>Job readiness and placement assistance: free step-by-step guides</h3>${phases()}</div>`,

  start: d => `<h2>${t(d.title)}</h2><div class="cols"><div class="stack"><ol>${each(S.steps, ([a, b]) => `<li>${line(LINE_FOR[a]) || chev('var(--pop)')}<div><h3>${t(a)}</h3><p>${t(b)}</p></div></li>`)}</ol>
    <p>${t(S.batchNote)}</p><a class="cta" ${go('book')}>Book 2 free classes</a>
    <p class="contact">${each(S.phones, ([a, b]) => `<span>${line('phone')}${t(a)} <b>${t(b)}</b></span>`)}<span>${line('mail')}${t(S.email)}</span></p></div>
    ${faq()}</div>`
};
const faq = () => `<div class="white">${each(S.faq, ([q, a], i) => `<details name="faq" ${i ? '' : 'open'}><summary>${t(q)}</summary><p>${t(a)}</p></details>`)}</div>`;

// The roadmap: a road with ten stops in three levels. On a computer you tap a stop and the arrow drives to it.
// On a phone the road runs down the page and every step is open
const LEVELS3 = ['Basics', 'Core skills', 'Job ready'], level = k => k < 3 ? 0 : k < 7 ? 1 : 2;
const stopAt = i => [105 + i * 110, i % 2 ? 196 : 144];
const wave = (() => { let d = 'M-20 170C20 170 45 144 105 144'; for (let i = 1; i < 10; i++) { const [x, y] = stopAt(i), [a, b] = stopAt(i - 1); d += `C${a + 55} ${b} ${x - 55} ${y} ${x} ${y}`; } return d + 'C1150 196 1175 170 1220 170'; })();
const inside = ([, , points, tools, link]) => `<div class="learn"><h4>You will learn</h4>${dots(points)}</div><div class="use">${tools.length ? `<h4>You will use</h4>${brands(tools)}` : ''}<a class="more" ${lesson(link)}>Open the free lesson ${chev('currentColor')}</a></div>`;
const stepCard = (s, k) => `<div class="step l${level(k)}"><div class="what"><p>Step ${k + 1} of 10</p><h3>${t(s[0])}</h3><p class="lead">${t(s[1])}</p></div>${inside(s)}</div>`;
const roadmap = (id, p = 0) => { const d = courses[id].topics, steps = d.roads[p].steps, face = s => logo(s[3][0]) || line(LINE_FOR[s[3][0]] || LINE_FOR[s[0]] || 'flag');
  return `<div class="roadmap" data-course="${id}" data-path="${p}" data-at="0">${d.roads.length > 1 ? `<div class="pick" role="group" aria-label="${esc(d.pick)}"><b>${t(d.pick)}</b>${each(d.roads, (x, i) => `<button type="button" data-road="${i}" aria-pressed="${i == p}">${logo(x.logo)}${t(x.name)}</button>`)}</div>` : ''}
    <div class="map"><ul class="levels">${each(LEVELS3, (x, i) => `<li class="l${i}"><b>Level ${i + 1}</b> ${x}</li>`)}</ul>
      <svg viewBox="0 26 1200 254" aria-hidden="true"><path class="tar" d="${wave}"/><path class="gone" d="${wave}" pathLength="1000"/><path class="mid" d="${wave}"/><path class="car" d="M-14 -13H4L18 0L4 13H-14L-1 0Z"/></svg>
      <ol>${each(steps, (s, i) => { const [x, y] = stopAt(i); return `<li class="${i % 2 ? 'low' : 'high'} l${level(i)}" style="left:${x / 12}%;top:${(y - 26) / 2.54}%"><button type="button" data-stop="${i}" aria-pressed="${!i}"><span class="pin">${face(s)}</span><span class="tag"><b>${i + 1}</b> ${t(s[0])}</span></button></li>`; })}</ol></div>
    <div class="board"><div class="now" aria-live="polite">${stepCard(steps[0], 0)}</div>
    <div class="hop"><button type="button" data-hop="-1" disabled>Back</button><button type="button" data-hop="1">Next step</button></div></div>
    <ol class="down">${each(steps, (s, i) => `${i == 0 || i == 3 || i == 7 ? `<li class="sign l${level(i)}">Level ${level(i) + 1}: ${LEVELS3[level(i)]}</li>` : ''}<li><span class="pin">${face(s)}</span>${stepCard(s, i)}</li>`)}</ol></div>`; };
let driving = 0;
const drive = (el, k, jump) => { const steps = courses[el.dataset.course].topics.roads[el.dataset.path].steps, tar = el.querySelector('.tar'), gone = el.querySelector('.gone'), car = el.querySelector('.car'), len = tar.getTotalLength();
  if (!len) return; // hidden on phones
  // Distance along the road where each stop sits
  const reach = i => { const x = stopAt(i)[0] + 50; let a = 0, b = len; for (let n = 0; n < 24; n++) { const m = (a + b) / 2; tar.getPointAtLength(m).x < x ? a = m : b = m; } return a; };
  const place = at => { const q = tar.getPointAtLength(at), n = tar.getPointAtLength(Math.min(len, at + 4)); car.setAttribute('transform', `translate(${q.x} ${q.y}) rotate(${Math.atan2(n.y - q.y, n.x - q.x) * 57.3})`); gone.style.strokeDasharray = `${at / len * 1000} 2000`; };
  const from = +el.dataset.len || reach(0), to = reach(k), t0 = performance.now(), still = jump || matchMedia('(prefers-reduced-motion: reduce)').matches; el.dataset.at = k; el.dataset.len = to;
  cancelAnimationFrame(driving); const go = now => { const f = still ? 1 : Math.min(1, (now - t0) / 700), s = f * f * (3 - 2 * f); place(from + (to - from) * s); if (f < 1) driving = requestAnimationFrame(go); }; go(t0);
  if (jump) return;
  el.querySelectorAll('[data-stop]').forEach((x, i) => { x.setAttribute('aria-pressed', i == k); x.classList.toggle('past', i < k); });
  el.querySelector('.now').innerHTML = stepCard(steps[k], k);
  const [back, next] = el.querySelectorAll('[data-hop]'); back.disabled = !k; next.disabled = k > 8; };
// The placement guides, in four phases
const phases = () => `<ol class="phases">${each(H.jobs.phases, ([name, say, guides]) => `<li><div class="ph">${line(LINE_FOR[name])}<h3>${t(name)}</h3><p>${t(say)}</p></div><ul>${each(guides, ([g, file]) => `<li><a ${lesson(file.startsWith('../') ? file.slice(3) + '.html' : 'placement-assistance/' + file + '.html')}>${t(g)}${chev('currentColor')}</a></li>`)}</ul></li>`)}</ol>`;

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
  const all = COURSE_LIST.filter(id => courses[id]).map(id => [courses[id].name, blanks(courses[id])]).filter(x => x[1].length);
  const n = all.reduce((s, x) => s + x[1].length, 0);
  return all.length ? `<details class="team"><summary>Team checklist: ${n} details to add before students see this</summary><div>${each(all, ([name, b]) => `<section><h3>${t(name)}</h3><ul>${each(b, x => `<li><span class="fill">${esc(x)}</span></li>`)}</ul></section>`)}</div></details>` : ''; };

// Home page
const listed = () => COURSE_LIST.filter(id => courses[id]);
const goArrow = '<svg class="ln" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M13 5l7 7l-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// The slides at the top: words on a colour cut like the Tinitiate arrow, and what it points at
const heroMark = '<svg class="mk" viewBox="0 0 100 68" aria-hidden="true"><path d="M0 0H66L100 34L66 68H0L34 34Z" fill="currentColor"/></svg>';
const tick = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SHOW = {
  steps: p => `<ol class="h-steps">${each(p.steps, ([a, b, pics, say], i) => `<li>${say ? `<em>${t(say)}</em>` : ''}<div><strong>${i + 1}</strong><b>${t(a)}</b><small>${t(b)}</small><span>${Array.isArray(pics) ? each(pics, logo) : line(pics)}</span></div></li>`)}</ol>`,
  areas: p => `<ul class="h-areas">${each(p.areas, ([n, c, l, to]) => `<li><a ${go(to)}><b>${c}</b><span>${t(n)}</span><em>${each(l, logo)}</em></a></li>`)}</ul>`,
  team: p => `<ul class="h-team">${each(p.team, ([n, w, to, facts]) => `<li><h3>${t(n)}</h3><p>${t(w)}</p>${facts.length ? `<dl>${each(facts, ([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`)}</dl>` : ''}<a ${go(to)} aria-label="${esc(n)} on LinkedIn">${logo('LinkedIn')}See LinkedIn profile</a></li>`)}</ul>`,
  projects: p => `<ul class="h-jobs">${each(p.projects, x => `<li><a ${go(x.course[1])}><span class="h-pic" aria-hidden="true">${
    x.shop ? `<img src="${BASE}${x.shop[0]}" alt=""><span><b>${t(x.shop[1])}</b><u>${t(x.shop[2])}</u></span>` : x.chat ? `<q>${t(x.chat[0])}</q><q>${t(x.chat[1])}</q>` : `<small>${t(x.report[0])}</small><strong>${t(x.report[1])}</strong>${each(x.report[2], ([a, b]) => `<span class="h-sum"><i>${t(a)}</i>${t(b)}</span>`)}`
  }</span><span class="h-what"><b>${t(x.name)}</b>${t(x.text)}<small>${t(x.course[0])} course</small></span></a></li>`)}</ul>`,
  profile: ({ person, role, resume: [rn, parts], linkedin: [ln, place, open, skills], interview: [mn, ask, good] }) => `<div class="h-board" role="img" aria-label="${esc([rn, ln, mn].join(', '))}">
    <div class="h-cv"><em>${t(rn)}</em><header><h3>${t(person)}</h3><p>${t(role)}</p></header>${each(parts, ([h, a, b]) => `<section>${h ? `<h4>${t(h)}</h4>` : ''}${a ? `<b>${t(a)}</b>` : ''}<p>${t(b)}</p></section>`)}</div>
    <div class="h-card h-in"><em>${logo('LinkedIn')}${t(ln)}</em><i class="h-cover"></i><i class="h-face"><svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="4.2" fill="currentColor"/><path d="M3.5 23a8.5 8.5 0 0 1 17 0z" fill="currentColor"/></svg></i><div><h3>${t(person)}</h3><p>${t(role)}</p><small>${t(place)}</small><mark>${t(open)}</mark><p class="h-skills">${each(skills, s => `<span>${t(s)}</span>`)}</p></div></div>
    <div class="h-card h-talk"><em>${t(mn)}</em><p>${t(ask)}</p><b><i>${tick}</i>${t(good)}</b></div></div>`
};
const slide = (p, i) => `<article class="sl ${p.look}${i ? '' : ' on'}" aria-label="${esc(p.name)}"><div class="h-show">${SHOW[p.show](p)}</div><i class="h-edge"></i>
  <div class="h-say"><div><p class="h-name">${heroMark}${t(p.name)}</p>${i ? `<h2>${t(p.title)}</h2>` : `<h1>${t(p.title)}</h1>`}<p>${t(p.lead)}</p><ul>${each(p.points, x => `<li>${tick}${t(x)}</li>`)}</ul><a class="btn" ${go(p.link[1])}>${t(p.link[0])}</a></div></div></article>`;
const hero = () => `<section class="hero" id="top" aria-label="Meet Tinitiate AI">${each(H.hero, slide)}
  <div class="h-turn"><button type="button" class="back" aria-label="Previous slide">${goArrow}</button><button type="button" class="next" aria-label="Next slide">${goArrow}</button></div></section>`;
const lessons = () => `<section class="band lessons" id="lessons"><div class="top2"><div><h2>${t(H.lessons.title)}</h2><p class="lead">${t(H.lessons.lead)}</p></div><label for="find">Find a technology<input id="find" type="search" placeholder="Try Python, Spark or React" autocomplete="off"></label></div>
  <div class="tabs">${each(H.lessons.groups, ([name], i) => `<button type="button" data-group="${i}" aria-pressed="${!i}">${t(name)}</button>`)}</div>
  ${each(H.lessons.groups, ([name, id, list], i) => `<div class="group"${i ? ' hidden' : ''}><div><h3>${t(name)}</h3>${id ? `<a href="#${id}">See the course</a>` : ''}</div><ul>${each(list, ([a, b, to, pic, tag]) => `<li data-find="${esc((name + ' ' + a + ' ' + b).toLowerCase())}"><a ${lesson(to)}>${logo(pic) || `<span class="lg">${line(LINE_FOR[pic])}</span>`}<span><b>${t(a)}</b>${tag ? `<em>${t(tag)}</em>` : ''}<small>${t(b)}</small></span></a></li>`)}</ul></div>`)}<p id="none" hidden>No lesson matches that yet. Try a shorter word.</p></section>`;
const home = () => `${hero()}
  <section id="courses"><div class="intro"><h2>${t(H.courses.title)}</h2><p class="lead">${t(H.courses.lead)}</p></div>
  <div class="first"><div><h3>${t(H.courses.first.title)}</h3><p>${t(H.courses.first.text)}</p></div><ul>${each(H.courses.first.items, ([a, to]) => `<li><a ${go(to)}>${logo(a == 'APIs' ? 'OpenAPI' : a) || `<span class="lg">${line(LINE_FOR[a])}</span>`}${t(a)}</a></li>`)}<li><a ${go(H.courses.first.link)}>See all ${H.courses.first.count}</a></li></ul></div>
  <div class="cards">${each(listed(), id => { const c = courses[id]; return `<a class="card ${colour(c, id)}" href="#${id}">${pic(c)}<h3>${t(c.name)}</h3><p>${t(c.card)}</p><span class="mini">${each(c.topics.tools, logo)}</span><b>${H.courses.counts[id] ? H.courses.counts[id] + ' courses. ' : ''}See how it works ${chev('currentColor')}</b></a>`; })}</div>
  <p class="every"><a class="more" ${go(H.courses.all[1])}>${t(H.courses.all[0])} ${chev('currentColor')}</a></p></section>
  <section class="band ready" id="job-readiness"><div class="top2"><div><h2>${t(H.jobs.title)}</h2><p class="lead">${t(H.jobs.lead)}</p></div><a class="cta" ${lesson(H.jobs.all)}>Open all the guides</a></div>${phases()}</section>
  ${lessons()}
  <section class="band free" id="questions"><div class="stack"><h2>Your first 2 classes are free</h2><p class="lead">See how we teach and meet your mentor before you decide.</p><p>${t(S.batchNote)}</p><a class="cta" ${go('book')}>Book 2 free classes</a></div>${faq()}</section>
  ${team()}`;
document.getElementById('foot').innerHTML = `${each(S.phones, ([a, b], i) => `<div><h3>${t(S.offices[i][0])}</h3><p class="small ico">${line('map-pin')}<span>${t(S.offices[i][1])}</span></p><p class="ico">${line('phone')}${t(b)}</p>${i ? '' : `<p class="ico">${line('mail')}${t(S.email)}</p>`}</div>`)}
  ${each(S.siteLinks, ([h, links]) => `<nav aria-label="${esc(h)}"><h3>${t(h)}</h3>${each(links, ([a, to]) => `<a ${go(to)}>${t(a)}</a>`)}</nav>`)}`;

// Address: #ai opens the course, #ai-3 opens its third section
let now = null;
const read = () => { const h = location.hash.slice(1), m = h.match(/^(.+)-([1-8])$/);
  return courses[h] ? { id: h, n: 0 } : m && courses[m[1]] ? { id: m[1], n: m[2] - 1 } : null; };
const href = (id, n) => '#' + id + (n ? '-' + (n + 1) : '');
const HOME_LINKS = [['Courses', '#courses'], ['Job help', '#job-readiness'], ['Free lessons', '#lessons'], ['Questions', '#questions']];
const bar = document.getElementById('bar'), menu = document.getElementById('menu');
let homeY = 0, stopHero = null;
// Top bar. On the home page it lists the sections. Inside a course it lists all the courses, and a switch keeps the same section
const chrome = () => {
  const n = now ? now.n : 0, list = each(listed(), id => `<a href="${href(id, n)}" ${now?.id == id ? 'aria-current="page"' : ''}>${t(courses[id].name)}</a>`);
  bar.innerHTML = now ? list : each(HOME_LINKS, ([a, to]) => `<a href="${to}">${a}</a>`);
  bar.setAttribute('aria-label', now ? 'Courses' : 'On this page');
  menu.lastElementChild.innerHTML = `<div><h3>Courses</h3>${list}</div><div><h3>Masterclass</h3><a href="#top">Home</a>${each(HOME_LINKS, ([a, to]) => `<a href="${to}">${a}</a>`)}</div><div><h3>Tinitiate AI</h3>${each(S.siteLinks[0][1], ([a, to]) => `<a ${go(to)}>${t(a)}</a>`)}</div>`;
};
const show = e => {
  const was = now; now = read(); menu.open = false; rail.hidden = !now; document.body.classList.toggle('in', !!now); chrome();
  if (!now) {
    document.title = 'Tinitiate AI masterclass';
    if (was || !document.getElementById('top')) { main.innerHTML = home(); stopHero = startHero(main.querySelector('.hero')); }
    const to = location.hash.length > 1 && location.hash != '#top' && document.getElementById(location.hash.slice(1));
    if (to && main.contains(to)) to.scrollIntoView(); else if (e || was) scrollTo(0, location.hash ? 0 : homeY);
    return;
  }
  stopHero?.(); stopHero = null;
  const { id, n } = now, c = courses[id], s = SECTIONS[n];
  document.title = c.name + ' course';
  main.innerHTML = `<section class="slide ${s[0]} ${colour(c, id)}" data-section="${s[0]}" aria-label="${s[2]}">${VIEWS[s[0]](c[s[0]], c, id)}</section>`;
  const list = `<ol>${each(SECTIONS, (x, i) => `<li><a href="${href(id, i)}" class="${i < n ? 'done' : ''}" ${i == n ? 'aria-current="page"' : ''} title="${x[2]}">${line(x[3])}<span>${x[1]}</span></a></li>`)}</ol>`;
  const next = listed()[(listed().indexOf(id) + 1) % listed().length];
  rail.innerHTML = `<a class="mv" href="${n ? href(id, n - 1) : '#courses'}">${n ? 'Back' : 'All courses'}</a>${list}<details class="jump"><summary>${s[1]}, ${n + 1} of 8</summary>${list}</details>
    <a class="mv n" href="${n < 7 ? href(id, n + 1) : '#' + next}">${n < 7 ? 'Next<span>: ' + SECTIONS[n + 1][1] + '</span>' : 'Next course'}</a>`;
  const map = main.querySelector('.roadmap'); if (map) drive(map, 0, true);
  scrollTo(0, 0);
};
addEventListener('resize', () => { const m = main.querySelector('.roadmap'); if (m && !m.dataset.len) drive(m, +m.dataset.at, true); });
addEventListener('scroll', () => { if (!now && main.querySelector('.hero')) homeY = scrollY; }, { passive: true });
document.addEventListener('click', e => { for (const d of document.querySelectorAll('#menu[open],.jump[open]')) if (!d.contains(e.target) || e.target.closest('a')) d.open = false; });
addEventListener('keydown', e => { if (e.key == 'Escape') for (const d of document.querySelectorAll('#menu[open],.jump[open]')) { d.open = false; d.firstElementChild.focus(); } });
// Free lessons: one group at a time, or every match while someone is searching
const showLessons = pick => {
  const words = document.getElementById('find').value.toLowerCase().split(/\s+/).filter(Boolean), tabs = [...main.querySelectorAll('[data-group]')]; let any = false;
  pick ??= Math.max(0, tabs.findIndex(x => x.dataset.last)); tabs.forEach((x, i) => { x.toggleAttribute('data-last', false); if (i == pick) x.dataset.last = '1'; x.setAttribute('aria-pressed', !words.length && i == pick); });
  main.querySelectorAll('.group').forEach((g, i) => { let n = 0; g.querySelectorAll('[data-find]').forEach(x => { const ok = words.every(w => x.dataset.find.includes(w)); x.hidden = !ok; n += ok; }); g.hidden = words.length ? !n : i != pick; any ||= n > 0; });
  document.getElementById('none').hidden = any; };
main.addEventListener('input', e => { if (e.target.id == 'find') showLessons(); });

main.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.group) { document.getElementById('find').value = ''; showLessons(+b.dataset.group); return; }
  const map = b.closest('.roadmap');
  if (map) { if (b.dataset.road) { map.insertAdjacentHTML('afterend', roadmap(map.dataset.course, +b.dataset.road)); const fresh = map.nextElementSibling; map.remove(); drive(fresh, 0, true); fresh.querySelector(`[data-road="${b.dataset.road}"]`).focus({ preventScroll: true }); }
    else drive(map, b.dataset.stop ? +b.dataset.stop : Math.max(0, Math.min(9, +map.dataset.at + +b.dataset.hop))); return; }
  if (!now) return;
  const c = courses[now.id];
  if (b.dataset.step) { const go = b.classList.contains('go'); document.getElementById('demo').innerHTML = demoStep(c.demo, +b.dataset.step);
    main.querySelector(go ? '.steps .go' : `.steps [data-step="${b.dataset.step}"]`).focus({ preventScroll: true }); }
  if (b.dataset.order) { const p = document.getElementById('saved'), k = (+p.dataset.n || 0) + 1; p.dataset.n = k;
    p.textContent = `${k} ${k == 1 ? 'order' : 'orders'} saved. Last one: ${b.dataset.order}`; }
});
// Arrow keys and presentation clickers move between sections
addEventListener('keydown', e => {
  if (!now || e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.('pre,input,details')) return;
  const d = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key]; if (!d) return;
  e.preventDefault(); const n = now.n + d; if (n >= 0 && n < 8) location.hash = href(now.id, n);
});
const full = document.getElementById('full');
full.addEventListener('click', () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen())?.catch(() => { full.textContent = 'Press F11 for full screen'; }));
document.addEventListener('fullscreenchange', () => { full.textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen'; });

// Load each course file named in _list.js, then draw. A broken file is reported and skipped
Promise.all(COURSE_LIST.map(id => new Promise(done => {
  const s = document.createElement('script'); s.src = BASE + 'courses/' + id + '.js'; s.onload = s.onerror = done; document.body.append(s);
}))).then(() => {
  COURSE_LIST.filter(id => !courses[id]).forEach(id => console.warn('Could not load courses/' + id + '.js. Check the file name and its commas and quotes.'));
  addEventListener('hashchange', show); show();
});
}
