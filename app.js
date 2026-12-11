/* CBA Daily v2 — arcade CBA course. Vanilla JS. */
{
'use strict';
const D = window.DATA || { curriculum: [], lessons: {}, amounts: [] };
const CURR = D.curriculum, LES = D.lessons;
const LESSONS = CURR.filter(c => c.type === 'lesson' && LES[c.id]);
const BOSSES = CURR.filter(c => c.type === 'boss');
const $ = id => document.getElementById(id);
const APP = $('app');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const pad = n => String(n).padStart(2, '0');
const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => ymd(new Date());
const parseD = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const x = parseD(s); x.setDate(x.getDate() + n); return ymd(x); };
const dayDiff = (a, b) => Math.round((parseD(b) - parseD(a)) / 864e5);
const weekKey = (s = today()) => { const d = parseD(s); const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day); const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return t.getUTCFullYear() + '-W' + pad(Math.ceil(((t - y0) / 864e5 + 1) / 7)); };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const norm = s => String(s).toLowerCase().trim().replace(/[$,.%]/g, '').replace(/^the\s+/, '').replace(/\s+/g, ' ');
const lev = (a, b) => { const m = a.length, n = b.length; if (Math.abs(m - n) > 1) return 2; const d = Array.from({ length: m + 1 }, (_, i) => [i]); for (let j = 1; j <= n; j++) d[0][j] = j; for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[m][n]; };
const reduceMotion = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ================= state ================= */
const KEY = 'cbaDaily.v2';
const NOTE_MAX = 400; // explain-it-back notes are synced inside progress.state (DB limit: < 200000 bytes)
const fresh = () => ({ v: 2, xp: 0, xpDay: {}, lessons: {}, concepts: {}, bosses: {}, badges: {}, counters: {}, quests: null, notes: {}, stats: { right: 0, total: 0 }, streak: { count: 0, last: '', best: 0, freezes: 2, days: 0, note: '' }, rev: { date: '', n: 0, extra: 0 }, profile: { look: 'v100000000', theme: 'dark', timer: false, hide: false, music: 'title', sfx: true }, vc: 0, vcTotal: 0, owned: {}, tokens: 1, tokenDay: '', hoops: { best: 0, plays: 0 }, gameVC: { date: '', n: 0 }, lastSeen: 0, lastActive: '', away: 0 });
let S = fresh();
try {
  const raw = localStorage.getItem(KEY);
  if (raw) S = Object.assign(fresh(), JSON.parse(raw));
  else { const v1 = localStorage.getItem('cbaDaily.v1'); if (v1) { const o = JSON.parse(v1); if (o.streak) Object.assign(S.streak, { count: o.streak.count || 0, last: o.streak.last || '', best: o.streak.count || 0 }); if (o.stats) S.stats = o.stats; } }
} catch (e) {}
const saveLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const save = () => { saveLocal(); queuePush(); };
const C = c => S.counters[c] || 0;
const inc = (c, n = 1) => { S.counters[c] = C(c) + n; };
/* ---- VC economy ---- */
let COMBO = 0;
function addVC(n, label) { n = Math.max(0, Math.round(n)); if (!n) return 0; S.vc = (S.vc || 0) + n; S.vcTotal = (S.vcTotal || 0) + n; vcChip('+' + n + ' VC' + (label ? ' · ' + label : '')); return n; }
function spendVC(n) { if ((S.vc || 0) < n) return false; S.vc -= n; save(); return true; }
function vcChip(t) { const c = document.createElement('div'); c.className = 'xpchip vc'; c.textContent = t; document.body.appendChild(c); setTimeout(() => c.remove(), 950); }
function scoreAns(ok) { S.stats.total++; if (ok) S.stats.right++; if (ok) { COMBO++; addVC(2); if (COMBO % 3 === 0) { addVC(5, 'COMBO x' + COMBO); try { AR.sfx('coin'); } catch (e) {} } } else COMBO = 0; }
function grantToken() { S.tokens = Math.min(5, (S.tokens || 0) + 1); }
function useToken() { if ((S.tokens || 0) <= 0) return false; S.tokens--; save(); header(); return true; }
function gameVCLeft() { const t = today(); if (!S.gameVC || S.gameVC.date !== t) S.gameVC = { date: t, n: 0 }; return Math.max(0, 40 - S.gameVC.n); }
function gameVC(n) { const left = gameVCLeft(); const got = Math.min(left, Math.max(0, n)); S.gameVC.n += got; if (got) addVC(got, 'Shootaround'); save(); return got; }

/* ================= levels / xp ================= */
const LEVELS = [[1, 'Intern', 0], [2, 'Agency Assistant', 300], [3, 'Associate', 800], [4, 'Cap Analyst', 1500], [5, 'Recruiting Coordinator', 2400], [6, 'Junior Agent', 3600], [7, 'Agent', 5000], [8, 'Senior Agent', 6800], [9, 'NBPA Candidate', 9000], [10, 'Certified Agent', 12000], [11, 'Agency Partner', 15000], [12, 'Super-Agent', 18500]];
const levelOf = xp => { let l = LEVELS[0]; for (const L of LEVELS) if (xp >= L[2]) l = L; return l; };
const xpWeek = () => { const wk = weekKey(); return Object.entries(S.xpDay).filter(([d]) => weekKey(d) === wk).reduce((a, [, v]) => a + v, 0); };
function addXP(n, extra) {
  if (extra) n = Math.ceil(n / 2);
  if (!n) return;
  const before = levelOf(S.xp)[0];
  S.xp += n;
  const d = today();
  S.xpDay[d] = Math.min(300, (S.xpDay[d] || 0) + n);
  const keep = addDays(d, -15); for (const k of Object.keys(S.xpDay)) if (k < keep) delete S.xpDay[k];
  chip('+' + n + ' XP');
  const after = levelOf(S.xp)[0];
  if (after > before) setTimeout(() => banner(`<div class="p2">LEVEL UP</div><p class="px" style="font-size:20px">Contract signed: ${esc(levelOf(S.xp)[1])}</p><div style="width:120px;margin:12px auto">${PX.avatar(S.profile.look, after)}</div><p class="mute">New gear unlocked on your agent.</p>`), 350);
  save(); header();
}
function chip(t) { const c = document.createElement('div'); c.className = 'xpchip'; c.textContent = t; document.body.appendChild(c); setTimeout(() => c.remove(), 950); }
function banner(html, ms = 2600) { const b = document.createElement('div'); b.className = 'banner'; b.innerHTML = `<div>${html}<p class="mute" style="font-size:13px">Tap to continue</p></div>`; b.onclick = () => b.remove(); document.body.appendChild(b); if (!reduceMotion()) setTimeout(() => b.remove(), ms + 2000); }

/* ================= streak ================= */
function creditDay() {
  const t = today(), st = S.streak;
  if (st.last === t) return;
  if (!st.last) st.count = 1;
  else {
    const gap = dayDiff(st.last, t);
    if (gap === 1) st.count++;
    else if (gap > 1) { const miss = gap - 1; if (st.freezes >= miss) { st.freezes -= miss; st.count++; st.note = `Freeze used for ${miss} day${miss > 1 ? 's' : ''}. Streak safe.`; } else { st.count = 1; st.note = ''; } }
  }
  st.last = t; st.days++; st.best = Math.max(st.best, st.count);
  if (st.count > 0 && st.count % 7 === 0) st.freezes = Math.min(3, st.freezes + 1);
  if (S.away >= 5) { S.badges.backgym || (S.badges.backgym = t); S.away = 0; }
  save(); checkBadges();
}
function shownStreak() { const st = S.streak; if (!st.last) return 0; const gap = dayDiff(st.last, today()); if (gap <= 1) return st.count; return st.freezes >= gap - 1 ? st.count : 0; }
function touchActive() { const t = today(); if (S.tokenDay !== t) { S.tokenDay = t; grantToken(); if (S.lastActive) addVC(10, 'daily'); } if (S.lastActive && S.lastActive !== t) { const gap = dayDiff(S.lastActive, t); if (gap >= 5) S.away = gap; if (gap >= 3) breakReset(); } S.lastActive = t; }

/* ================= spaced repetition (Leitner-6) ================= */
const INT = [1, 3, 7, 14, 30, 60];
const concept = id => S.concepts[id];
function startConcept(id, box) { const c = S.concepts[id] || { box: 0, reps: 0, lapses: 0, lastItems: [], firstSeen: today(), mastered: false, hof: false }; if (!c.box || box > c.box) { c.box = box; c.due = addDays(today(), INT[box - 1]); } S.concepts[id] = c; }
function gradeConcept(id, results) {
  const c = S.concepts[id]; if (!c) return null;
  const ok = results.filter(x => x === true).length, miss = results.filter(x => x === false).length, n = results.length;
  let move = 'stay';
  if (ok === n) {
    move = 'up';
    if (c.box >= 6) { c.hof = true; c.due = addDays(today(), 120); if (!S.badges.hof) S.badges.hof = today(); }
    else { c.box++; c.due = addDays(today(), INT[c.box - 1]); }
    if (c.box >= 5 && !c.mastered) { c.mastered = true; addXP(25); }
  } else if (miss === n) { move = 'down'; c.box = 1; c.lapses++; c.due = addDays(today(), 1); }
  else { c.due = addDays(today(), c.box <= 3 ? 1 : Math.floor(INT[c.box - 1] / 2)); }
  c.reps++; save(); return move;
}
function breakReset() { const t = today(); for (const c of Object.values(S.concepts)) { if (!c.due) continue; const over = dayDiff(c.due, t); if (over > 2 * INT[c.box - 1]) c.due = t; } }
const dueIds = () => Object.entries(S.concepts).filter(([id, c]) => LES[id] && c.due && c.due <= today()).sort((a, b) => a[1].box - b[1].box || (a[1].due < b[1].due ? -1 : 1)).map(([id]) => id);
const revLeft = () => { if (S.rev.date !== today()) { S.rev = { date: today(), n: 0, extra: 0 }; } return Math.max(0, 20 - S.rev.n); };
const readyCount = () => Math.min(dueIds().length, Math.floor(revLeft() / 2)) * 2; // reviews come in pairs per concept
const REFS = L => { const r = ['q0', 'q1', 'q2', 'q3', 'q4', 'cz', 'in']; (L.flash || []).forEach((_, i) => r.push('f' + i)); return r.filter(x => x !== 'in' || L.interactive); };
function pickItems(id, n = 2) {
  const L = LES[id], c = S.concepts[id] || { lastItems: [] };
  let pool = REFS(L).filter(r => !(c.lastItems || []).includes(r));
  if (pool.length < n) pool = REFS(L);
  const obj = shuffle(pool.filter(r => r[0] !== 'f'));
  const first = obj[0], rest = shuffle(pool.filter(r => r !== first && (r !== 'in' || Math.random() < .5)));
  const items = [first, ...rest].slice(0, n);
  if (S.concepts[id]) S.concepts[id].lastItems = items;
  return items.map(ref => ({ id, ref }));
}
function interleave(groups) {
  // groups: arrays of items per concept; output with no same concept back-to-back where possible
  const out = []; const q = groups.map(g => g.slice()).filter(g => g.length);
  let last = null;
  while (q.some(g => g.length)) {
    const cands = q.filter(g => g.length && g[0].id !== last).sort((a, b) => b.length - a.length);
    const g = cands[0] || q.find(g => g.length);
    const it = g.shift(); out.push(it); last = it.id;
  }
  return out;
}
function buildReview(maxItems, extra) {
  const ids = dueIds(); const k = Math.floor(maxItems / 2);
  return interleave(ids.slice(0, k).map(id => pickItems(id, 2)));
}

/* ================= badges + quests ================= */
const done = id => S.lessons[id] && S.lessons[id].done;
const lessonsDone = () => LESSONS.filter(l => done(l.id)).length;
const masteredN = () => Object.values(S.concepts).filter(c => c.mastered).length;
const bossesWon = () => Object.values(S.bosses).filter(b => b.won).length;
const BADGES = [
  ['first', 'First Day on the Job', 'Complete lesson 1', () => lessonsDone() >= 1],
  ['guess', 'Guesser', 'Miss 10 warm guesses', () => C('pretestMiss') >= 10],
  ['myth', 'Myth Buster', '25 myths busted', () => C('myths') >= 25],
  ['calc', 'Cap Sheet', 'Solve 10 calculators', () => C('calc') >= 10],
  ['closer', 'Closer', '15 scenarios correct', () => C('scenario') >= 15],
  ['organizer', 'Organizer', '10 perfect sort/order puzzles', () => C('organizer') >= 10],
  ['match', 'Matchmaker', '10 perfect match puzzles', () => C('matchPerfect') >= 10],
  ['plain', 'Say It Plain', '20 explain-it-backs', () => C('explain') >= 20],
  ['wk1', 'Week One Down', 'Defeat Boss 1', () => S.bosses[1] && S.bosses[1].won],
  ['giant', 'Giant Killer', 'Beat a boss first try', () => Object.values(S.bosses).some(b => b.firstTry)],
  ['comeback', 'Comeback', 'Beat a boss after a "not yet"', () => Object.values(S.bosses).some(b => b.won && b.attempts > 1)],
  ['iron', 'Iron Man', '14-day streak', () => S.streak.best >= 14],
  ['season', 'Full Season', '82 streak days', () => S.streak.days >= 82],
  ['backgym', 'Back in the Gym', 'Return after 5+ days', () => !!S.badges.backgym],
  ['five', 'Five Minutes Is Enough', '10 quick sessions', () => C('quick') >= 10],
  ['rookies', 'Rookie Class', '10 cards collected', () => lessonsDone() >= 10],
  ['start5', 'Starting Five', '5 concepts mastered', () => masteredN() >= 5],
  ['rotation', 'Rotation', '25 concepts mastered', () => masteredN() >= 25],
  ['hof', 'Hall of Famer', 'First Hall of Fame card', () => !!S.badges.hof],
  ['light', 'Lightning Hands', 'Perfect timed Lightning Round', () => C('lightPerfect') >= 1],
  ['voice', 'Locker Room Voice', 'Post 5 replies', () => C('replies') >= 5],
  ['mentor', 'Mentor', '3 best answers', () => C('bestCredited') >= 3],
  ['shopper', 'First Drip', 'Buy your first item', () => Object.keys(S.owned || {}).length >= 1],
  ['drip', 'Fit Check', 'Own 10 items', () => Object.keys(S.owned || {}).length >= 10],
  ['baller', 'Baller', 'Score 40+ in a ranked Shootaround', () => (S.hoops && S.hoops.best) >= 40],
  ['book', 'Whole Book', 'All lessons complete', () => LESSONS.length > 0 && lessonsDone() >= LESSONS.length],
  ['certified', 'Certified', 'All bosses defeated', () => BOSSES.length > 0 && bossesWon() >= BOSSES.length],
];
function checkBadges() {
  const got = [];
  for (const [id, name, , test] of BADGES) { if (!S.badges[id] || S.badges[id] === true) { let ok = false; try { ok = test(); } catch (e) {} if (ok && typeof S.badges[id] !== 'string') { S.badges[id] = today(); got.push(name); } } }
  if (got.length) { save(); setTimeout(() => banner(`<div class="p2" style="font-size:18px">BADGE UNLOCKED</div><p class="px" style="font-size:22px">${got.map(esc).join('<br>')}</p>`), 900); }
}
const QUESTS = { rev3: 'Get 3 review items right in a row', cloze: 'Nail the fill-in-the-blank without a hint', desk: 'Do 1 Agent Desk scenario', explain30: "Explain today's rule in 30 words or less", card: 'Quiz yourself from one of your cards', light: 'Play a Lightning Round' };
function quests() {
  const t = today();
  if (!S.quests || S.quests.date !== t) { const keys = Object.keys(QUESTS); const r = PX.rng(PX.hash(t)); const pickd = []; while (pickd.length < 3) { const k = keys[Math.floor(r() * keys.length)]; if (!pickd.includes(k)) pickd.push(k); } S.quests = { date: t, list: pickd.map(id => ({ id, done: false })), bonus: false }; save(); }
  return S.quests;
}
function questDone(id) { const q = quests(); const it = q.list.find(x => x.id === id); if (!it || it.done) return; it.done = true; addXP(15); addVC(10); if (q.list.every(x => x.done) && !q.bonus) { q.bonus = true; addXP(20); } save(); }
const sessionDoneToday = () => S.streak.last === today() || Object.values(S.lessons).some(l => l.doneDate === today() || l.quickDate === today()) || Object.values(S.bosses).some(b => b.lastDate === today());

/* ================= header ================= */
function header() {
  const lv = levelOf(S.xp), nxt = LEVELS[lv[0]] || null;
  $('hStreak').textContent = shownStreak(); $('hFreeze').textContent = S.streak.freezes; $('hLevel').textContent = lv[0]; const hv = $('hVC'); if (hv) hv.textContent = (S.vc || 0).toLocaleString();
  const pct = nxt ? (S.xp - lv[2]) / (nxt[2] - lv[2]) : 1;
  $('xpbar').innerHTML = Array.from({ length: 20 }, (_, i) => `<i class="${i < Math.round(pct * 20) ? 'on' : ''}"></i>`).join('');
  $('xpbar').title = nxt ? `${S.xp - lv[2]} / ${nxt[2] - lv[2]} XP to ${nxt[1]}` : 'Max level';
  const r = readyCount(); const d = $('revDot'); d.hidden = !r; d.textContent = r;
  document.documentElement.dataset.theme = S.profile.theme || 'dark';
  acctBtn();
}

/* ================= runner (one screen at a time) ================= */
let RUN = null;
function runner(opts) {
  // opts: {steps, title, onExit, onDone, mode}
  document.body.classList.add('focus');
  RUN = Object.assign({ i: 0, results: {} }, opts);
  APP.innerHTML = `<div class="strip"><div class="in"><button class="x" id="rX" aria-label="Save and leave">✕</button><div class="pips" id="rPips"></div><span class="left px" id="rLeft"></span></div></div><div class="stage"><div id="rTop"></div><div id="rStage"></div></div><div class="dock"><div class="in"><div id="rFb"></div><div class="row" style="justify-content:flex-end;flex-wrap:nowrap"><button class="btn ghost" id="rAlt" hidden></button><button class="btn" id="rMain" style="flex:1;max-width:340px">Next</button></div></div></div>`;
  $('rX').onclick = () => { const o = RUN; leaveRun(); o.onExit && o.onExit(o); };
  window.scrollTo(0, 0);
  showStep();
}
function leaveRun() { RUN = null; document.body.classList.remove('focus'); location.hash = '#today'; route(); }
function showStep() {
  const R = RUN; if (!R) return;
  if (R.i >= R.steps.length) { const o = R; RUN = null; document.body.classList.remove('focus'); o.onDone && o.onDone(o); return; }
  const n = R.steps.length;
  $('rPips').innerHTML = R.steps.map((_, k) => `<i class="${k < R.i ? 'on' : k === R.i ? 'cur' : ''}"></i>`).join('');
  $('rLeft').textContent = '~' + Math.max(1, Math.ceil((n - R.i) * 35 / 60)) + ' MIN';
  $('rFb').innerHTML = ''; $('rFb').className = '';
  const alt = $('rAlt'); alt.hidden = true; alt.onclick = null;
  const st = R.steps[R.i];
  const el = $('rStage'); el.innerHTML = ''; el.className = 'screen'; void el.offsetWidth;
  if (R.top) $('rTop').innerHTML = R.top();
  const api = {
    el, step: st, mode: R.mode,
    main(label, fn, enabled = true) { const b = $('rMain'); b.textContent = label; b.disabled = !enabled; b.onclick = fn; },
    alt(label, fn) { alt.hidden = !label; alt.textContent = label || ''; alt.onclick = fn; },
    feedback(ok, html) { const f = $('rFb'); f.className = 'fb ' + (ok === true ? 'ok' : ok === false ? 'bad' : ''); f.innerHTML = `<span class="ic" aria-hidden="true">${ok === true ? '✓' : ok === false ? '✕' : '•'}</span><div>${html}</div>`; },
    next() { if (st.key && RUN.lessonId) markSeen(RUN.lessonId, st.key); RUN.i++; window.scrollTo(0, 0); showStep(); },
    record(key, v) { R.results[key] = v; },
  };
  api.main('Next', api.next);
  try { st.render(api); } catch (e) { console.error(e); el.innerHTML = '<p class="mute">This screen had a problem loading. Skip ahead.</p>'; api.main('Next', api.next); }
  const f = el.querySelector('input,textarea'); if (f && !('ontouchstart' in window)) setTimeout(() => f.focus(), 60);
}
function markSeen(id, key) { const l = S.lessons[id] || (S.lessons[id] = { seen: [], res: {} }); if (!l.seen.includes(key)) l.seen.push(key); saveLocal(); }

/* ================= item renderers ================= */
// each calls cb({correct, first, hinted, fast}) once answered; renders feedback via api
function itemTitle(L) { return `<div class="row" style="margin-bottom:10px"><span class="tag">${esc(L.title)}</span></div>`; }
function renderMCQ(api, q, cb, o = {}) {
  const t0 = Date.now();
  const idx = q.type === 'tf' ? q.o.map((_, i) => i) : shuffle(q.o.map((_, i) => i));
  const isTF = q.type === 'tf';
  api.el.innerHTML += `${o.label ? `<p class="tag">${o.label}</p>` : ''}<p class="big">${esc(q.q)}</p><div class="${isTF ? 'tf' : 'stack'}" id="opts">${idx.map((i, k) => `<button class="opt" data-i="${i}">${isTF ? '' : `<span class="k">${'ABCD'[k]}</span>`}<span>${esc(q.o[i])}</span></button>`).join('')}</div>`;
  let hinted = false, answered = false;
  api.main(o.mainLabel || 'Pick an answer', null, false);
  const hintT = !isTF && o.hint !== false ? setTimeout(() => { if (!answered && RUN && api.el.isConnected && RUN.steps[RUN.i] === api.step) api.alt('Hint', () => { hinted = true; const wrong = [...api.el.querySelectorAll('.opt')].filter(b => +b.dataset.i !== q.a && !b.classList.contains('gone')); if (wrong.length > 1) { const w = pick(wrong); w.classList.add('gone'); w.disabled = true; } api.alt(null); }); }, 20000) : null;
  api.el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    if (answered) return; answered = true; clearTimeout(hintT); api.alt(null);
    const i = +b.dataset.i, ok = i === q.a;
    api.el.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.i === q.a) x.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    if (!o.silent) api.feedback(ok, (ok ? '<b>Yes.</b> ' : '<b>Not this one.</b> ') + esc(q.w));
    cb({ correct: ok, hinted, fast: ok && Date.now() - t0 < 1500 });
  });
}
function renderCloze(api, cz, cb) {
  const parts = String(cz.s).split('___');
  api.el.innerHTML += `<p class="tag">Fill in the blank</p><p class="cz">${esc(parts[0])}<input id="czIn" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer">${esc(parts.slice(1).join('___'))}</p>`;
  let hinted = false, answered = false;
  const go = () => {
    if (answered) return; const v = norm($('czIn').value); if (!v) return; answered = true;
    const ok = cz.a.some(a => { const n = norm(a); return n === v || (n.length >= 6 && lev(n, v) <= 1); });
    $('czIn').disabled = true;
    api.feedback(ok, ok ? '<b>Locked in.</b>' : `<b>Answer:</b> ${esc(cz.a[0])}`); api.alt(null);
    cb({ correct: ok, hinted });
  };
  api.main('Check', go);
  api.alt('Hint', () => { hinted = true; const a = String(cz.a[0]); api.feedback(null, `Starts with <b>${esc(a[0])}</b> · ${a.length} characters`); api.alt(null); });
  setTimeout(() => { const i = $('czIn'); if (i) i.onkeydown = e => { if (e.key === 'Enter') go(); }; }, 0);
}
function renderFlash(api, f, cb) {
  api.el.innerHTML += `<p class="tag">Flashcard · tap to flip</p><div class="flash" id="fl" tabindex="0" role="button" aria-label="Flip card"><div class="card" id="flc">${esc(f.front)}</div></div><div class="grid2" id="rate" hidden style="grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px">${['Again', 'Hard', 'Got it', 'Easy'].map((t, i) => `<button class="opt" style="justify-content:center;font:700 14px Pixelify Sans;text-transform:uppercase" data-r="${i}">${t}</button>`).join('')}</div>`;
  api.main('Flip', flip);
  let flipped = false;
  function flip() { if (flipped) return; flipped = true; $('fl').classList.add('flipped'); $('flc').textContent = f.back; $('rate').hidden = false; api.main('Rate it', null, false); }
  $('fl').onclick = flip; $('fl').onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } };
  api.el.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { api.el.querySelectorAll('[data-r]').forEach(x => x.disabled = true); b.classList.add('right'); cb({ correct: +b.dataset.r >= 2, self: true }); });
}
function renderInteractive(api, it, cb, L) {
  const k = it && it.kind;
  if (k === 'scenario') {
    api.el.innerHTML += `<div class="case"><span class="tag">Case file</span><p style="margin:10px 0 0">${esc(it.setup)}</p></div><div style="height:14px"></div>`;
    renderMCQ(api, { type: 'mcq', q: it.q, o: it.o, a: it.a, w: it.w }, r => { if (r.correct) inc('scenario'); cb(r); });
    return;
  }
  if (k === 'calc') {
    api.el.innerHTML += `<p class="tag">Cap sheet · calculate</p><p class="big">${esc(it.q)}</p><div class="row"><input class="inp" id="cIn" inputmode="decimal" autocomplete="off" style="max-width:220px;font:700 22px Pixelify Sans" aria-label="Your answer"><span class="px" style="font-size:18px">${esc(it.unit || '')}</span></div>`;
    let tries = 0, done2 = false;
    const go = () => {
      if (done2) return; const raw = String($('cIn').value).replace(/[$,\sM%a-z]/gi, ''); const v = parseFloat(raw); if (isNaN(v)) return;
      const diff = Math.abs(v - it.answer), tol = +it.tolerance || 0; tries++;
      const math = `<div style="white-space:pre-line;margin-top:6px">${esc(it.w)}</div>`;
      if (diff <= tol + 1e-9) { done2 = true; inc('calc'); api.feedback(true, `<b>${tries === 1 ? 'Exact.' : 'Got it.'}</b> ${esc(it.answer)} ${esc(it.unit || '')}${math}`); cb({ correct: tries === 1, solved: true }); }
      else if (tries === 1 && diff <= tol * 3 + 1e-9) { api.feedback(null, 'Close. Check your rounding and try once more.'); }
      else if (tries === 1) { api.feedback(false, 'Not quite. One more try.'); }
      else { done2 = true; $('cIn').disabled = true; api.feedback(false, `<b>Answer: ${esc(it.answer)} ${esc(it.unit || '')}</b>${math}`); cb({ correct: false }); }
    };
    api.main('Check', go); setTimeout(() => { const i = $('cIn'); if (i) i.onkeydown = e => { if (e.key === 'Enter') go(); }; }, 0);
    return;
  }
  if (k === 'sort') {
    const items = shuffle(it.items.map((x, i) => ({ ...x, i })));
    const place = {}; let sel = null, tries = 0, fin = false;
    api.el.innerHTML += `<p class="tag">Sort it</p><p class="big" style="font-size:20px">${esc(it.prompt)}</p><p class="mute" style="font-size:14px;margin:0">Tap an item, then tap where it belongs. (Or drag it.)</p><div class="tray" id="tray"></div><div class="buckets" id="bk">${it.buckets.map((b, j) => `<div class="bucket" data-b="${j}" role="button" tabindex="0"><h4>${esc(b)}</h4><div class="bin" data-b="${j}"></div></div>`).join('')}</div>`;
    const draw = (focusI) => {
      $('tray').innerHTML = items.filter(x => place[x.i] == null).map(x => `<button class="chipItem ${sel === x.i ? 'sel' : ''} ${x.bad ? 'wrong' : ''}" draggable="true" data-i="${x.i}" aria-pressed="${sel === x.i}">${esc(x.t)}</button>`).join('') || '<p class="mute" style="font-size:14px;margin:0">All placed. Hit Check.</p>';
      api.el.querySelectorAll('.bin').forEach(bin => { const j = +bin.dataset.b; bin.innerHTML = items.filter(x => place[x.i] === j).map(x => `<button class="chipItem ${x.ok ? 'right' : ''} ${sel === x.i ? 'sel' : ''}" draggable="${!x.ok}" data-i="${x.i}" aria-pressed="${sel === x.i}">${esc(x.t)}</button>`).join(''); });
      api.el.querySelectorAll('.chipItem').forEach(b => { b.onclick = e => {
        e.stopPropagation(); if (fin) return; const x = items.find(y => y.i === +b.dataset.i);
        // with another item lifted, tapping a chip already in a bucket drops into that bucket
        if (sel != null && sel !== x.i && place[x.i] != null) return dropTo(sel, place[x.i]);
        if (x.ok) return; sel = sel === x.i ? null : x.i; draw(x.i);
      }; b.ondragstart = e => { e.dataTransfer.setData('text/plain', b.dataset.i); }; });
      api.main('Check', check, items.every(x => place[x.i] != null) && !fin);
      if (focusI != null) { const f = api.el.querySelector(`.chipItem[data-i="${focusI}"]`); if (f) f.focus(); }
    };
    const dropTo = (i, j) => { const x = items.find(y => y.i === i); if (!x || x.ok || fin) return; place[i] = j; x.bad = false; sel = null; draw(); const a = document.activeElement; if (!a || a === document.body) { const bk = api.el.querySelector(`.bucket[data-b="${j}"]`); if (bk) bk.focus(); } };
    api.el.querySelectorAll('.bucket').forEach(bk => {
      const drop = i => dropTo(i, +bk.dataset.b);
      bk.onclick = () => { if (sel != null) drop(sel); };
      bk.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && sel != null) { e.preventDefault(); drop(sel); } };
      bk.ondragover = e => { e.preventDefault(); bk.classList.add('hot'); }; bk.ondragleave = () => bk.classList.remove('hot');
      bk.ondrop = e => { e.preventDefault(); bk.classList.remove('hot'); drop(+e.dataTransfer.getData('text/plain')); };
    });
    function check() {
      tries++; let wrong = 0;
      items.forEach(x => { if (place[x.i] === x.b) x.ok = true; else { wrong++; x.bad = true; delete place[x.i]; } });
      if (!wrong) { fin = true; draw(); if (tries === 1) inc('organizer'); api.feedback(true, tries === 1 ? '<b>Perfect sort.</b>' : '<b>Sorted.</b>'); api.main('Next', api.next); cb({ correct: tries === 1, solved: true }); }
      else if (tries < 2) { draw(); api.feedback(false, `${wrong} went back to the tray. One more try.`); }
      else { fin = true; items.forEach(x => { place[x.i] = x.b; x.ok = true; x.bad = false; }); draw(); api.feedback(false, '<b>Here is the right sort.</b> Look it over, then continue.'); api.main('Next', api.next); cb({ correct: false }); }
    }
    draw(); return;
  }
  if (k === 'order') {
    let ord = shuffle(it.steps.map((t, i) => ({ t, i })));
    if (ord.every((x, k2) => x.i === k2)) ord.reverse();
    let tries = 0, fin = false, marks = {};
    api.el.innerHTML += `<p class="tag">Put it in order</p><p class="big" style="font-size:20px">${esc(it.prompt)}</p><div class="stack" id="ord" style="gap:6px"></div>`;
    const draw = (focusSel) => {
      $('ord').innerHTML = ord.map((x, k2) => `<div class="ordRow ${marks[x.i] === true ? 'right' : marks[x.i] === false ? 'wrong' : ''}"><b class="px" style="width:22px">${k2 + 1}</b><span>${esc(x.t)}</span><button data-u="${k2}" aria-label="Move up: ${esc(x.t)}" ${fin || k2 === 0 ? 'disabled' : ''}>▲</button><button data-d="${k2}" aria-label="Move down: ${esc(x.t)}" ${fin || k2 === ord.length - 1 ? 'disabled' : ''}>▼</button></div>`).join('');
      $('ord').querySelectorAll('[data-u]').forEach(b => b.onclick = () => { const j = +b.dataset.u; [ord[j - 1], ord[j]] = [ord[j], ord[j - 1]]; marks = {}; draw(j - 1 > 0 ? `[data-u="${j - 1}"]` : `[data-d="${j - 1}"]`); });
      $('ord').querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const j = +b.dataset.d; [ord[j + 1], ord[j]] = [ord[j], ord[j + 1]]; marks = {}; draw(j + 1 < ord.length - 1 ? `[data-d="${j + 1}"]` : `[data-u="${j + 1}"]`); });
      if (focusSel) { const f = $('ord').querySelector(focusSel); if (f) f.focus(); }
    };
    const check = () => {
      tries++; let wrong = 0; ord.forEach((x, k2) => { marks[x.i] = x.i === k2; if (x.i !== k2) wrong++; });
      if (!wrong) { fin = true; draw(); if (tries === 1) inc('organizer'); api.feedback(true, '<b>Right order.</b>'); api.main('Next', api.next); cb({ correct: tries === 1, solved: true }); }
      else if (tries < 2) { draw(); api.feedback(false, `${wrong} in the wrong spot (red). Fix and check again.`); }
      else { fin = true; ord = it.steps.map((t, i) => ({ t, i })); marks = {}; ord.forEach(x => marks[x.i] = true); draw(); api.feedback(false, '<b>Here is the correct order.</b>'); api.main('Next', api.next); cb({ correct: false }); }
    };
    draw(); api.main('Check', check); return;
  }
  if (k === 'match') {
    const left = shuffle(it.pairs.map((p, i) => ({ t: p[0], i }))), right = shuffle(it.pairs.map((p, i) => ({ t: p[1], i })));
    let selL = null, misses = 0, paired = new Set(), busy = false;
    api.el.innerHTML += `<p class="tag">Match them</p><p class="big" style="font-size:20px">${esc(it.prompt)}</p><div class="match"><div class="stack" style="gap:8px" id="mL"></div><div class="stack" style="gap:8px" id="mR"></div></div>`;
    const draw = (focusSel) => {
      $('mL').innerHTML = left.map(x => `<button class="mt ${paired.has(x.i) ? 'done' : ''} ${selL === x.i ? 'sel' : ''}" data-l="${x.i}" aria-pressed="${selL === x.i}" ${paired.has(x.i) ? 'disabled' : ''}>${esc(x.t)}</button>`).join('');
      $('mR').innerHTML = right.map(x => `<button class="mt ${paired.has(x.i) ? 'done' : ''}" data-r="${x.i}" ${paired.has(x.i) ? 'disabled' : ''}>${esc(x.t)}</button>`).join('');
      $('mL').querySelectorAll('[data-l]').forEach(b => b.onclick = () => { selL = +b.dataset.l; draw(`[data-l="${selL}"]`); });
      $('mR').querySelectorAll('[data-r]').forEach(b => b.onclick = () => {
        if (selL == null || busy) { if (!busy) api.feedback(null, 'Tap a term on the left first.'); return; }
        const r = +b.dataset.r;
        if (r === selL) { paired.add(r); selL = null; draw('#mL .mt:not([disabled])'); if (paired.size === it.pairs.length) { if (!misses) inc('matchPerfect'); api.feedback(misses === 0, misses === 0 ? '<b>Clean sweep.</b>' : `<b>All matched</b> (${misses} miss${misses > 1 ? 'es' : ''}).`); api.main('Next', api.next); cb({ correct: misses === 0, solved: true }); } }
        else { misses++; busy = true; b.classList.add('wrong'); const back = selL; setTimeout(() => { busy = false; if (selL === back) selL = null; if (api.el.isConnected) draw(`[data-l="${back}"]`); }, 260); }
      });
      if (focusSel) { const f = api.el.querySelector(focusSel); if (f) f.focus(); }
    };
    draw(); api.main('Match all pairs', null, false); return;
  }
  api.el.innerHTML += '<p class="mute">Unknown exercise.</p>'; cb({ correct: true });
}
function renderRef(api, L, ref, cb, o = {}) {
  if (ref[0] === 'q') return renderMCQ(api, L.quiz[+ref[1]], cb, o);
  if (ref === 'cz') return renderCloze(api, L.cloze, cb);
  if (ref[0] === 'f') return renderFlash(api, L.flash[+ref[1]], cb);
  if (ref === 'in') return renderInteractive(api, L.interactive, cb, L);
}
function onAnswer(api, r, xpFirst, opts = {}) {
  scoreAns(r.correct);
  let xp = r.correct ? (r.hinted ? 2 : xpFirst) : (opts.missXP || 0);
  if (opts.retry && r.correct) xp = 2;
  if (xp) addXP(xp, opts.extra); else save();
  api.main('Next', api.next);
}

/* ================= lesson ================= */
function lessonSteps(L, mode) {
  const steps = [];
  const add = (key, render) => steps.push({ key, render });
  const srcs = (L.sources || []).map(String).filter(u => /^https?:\/\//i.test(u));
  const src = () => srcs.length ? `<p class="src">Source: ${srcs.map(u => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(u.replace('https://', ''))}</a>`).join(' · ')}</p>` : '';
  const tags = `<div class="row" style="margin-bottom:12px"><span class="tag">WK ${esc(L.week)} · DAY ${esc(L.day)}</span><span class="tag">${esc(L.level)}</span></div>`;
  const chunks = L.chunks || [];
  add('hook', api => { api.el.innerHTML = `${tags}<div class="row" style="gap:16px;align-items:center"><div style="width:72px;flex:none;background:var(--salmon);border:4px solid #0B0E20;padding:8px">${PX.emblem(PX.emblemForId(L.id))}</div><div><p class="tag" style="background:transparent;padding:0">${esc(L.unit)}</p><h1 class="h1">${esc(L.title)}</h1></div></div><p class="big" style="margin-top:18px">${esc(L.hook)}</p>${src()}`; api.main("Let's go", api.next); });
  if (mode === 'full') add('pre', api => { api.el.innerHTML = `<p class="tag" style="background:var(--purple);color:#fff">Warm guess · doesn't count</p><p class="mute" style="font-size:15px">Guess before you learn it. A wrong guess now helps it stick later.</p>`; renderMCQ(api, L.quiz[0], r => { if (!r.correct) inc('pretestMiss'); api.main('Learn it', api.next); }, { hint: false }); });
  add('tldr', api => { api.el.innerHTML = `<p class="tag">The rule</p><p class="big" style="font-size:clamp(26px,4.4vw,34px);line-height:1.3">${esc(L.tldr)}</p>`; });
  chunks.forEach((ch, i) => {
    if (mode === 'quick' && i > 0) return;
    add('ch' + i, api => { api.el.innerHTML = `<p class="tag">${i + 1} / ${chunks.length}</p><h2 class="h2" style="margin:10px 0 12px">${esc(ch.h)}</h2><div class="prose"><p style="font-size:19px">${esc(ch.body)}</p></div>`; });
    if (mode === 'full' && i === 1) add('q1', quizStep(L, 1, 'Pop check'));
  });
  if (mode === 'full' && chunks.length < 2) add('q1', quizStep(L, 1, 'Pop check'));
  if (L.analogy || (L.numbers && L.numbers.length)) add('pic', api => { api.el.innerHTML = `<p class="tag">Picture it</p><div class="panel" style="margin-top:10px"><p class="big" style="font-size:21px;margin:0">${esc(L.analogy)}</p></div>${L.numbers && L.numbers.length ? `<div class="ladderMini">${L.numbers.map(n => `<div><span>${esc(n[0])} <span class="mute" style="font-size:12px">${esc(n[2])}</span></span><b>${esc(n[1])}</b></div>`).join('')}</div>` : ''}`; });
  if (mode === 'quick') { add('q1', quizStep(L, 1, 'Quick check')); add('cz', clozeStep(L)); return steps; }
  if (L.example) add('ex', api => {
    const sents = String(L.example).match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g) || [L.example];
    let shown = 1;
    const draw = () => { api.el.innerHTML = `<p class="tag">Worked example</p><div class="panel" style="margin-top:10px"><div class="prose">${sents.slice(0, shown).map(s => `<p style="font-size:18px;${/\d/.test(s) ? 'font-weight:700' : ''}">${esc(s.trim())}</p>`).join('')}</div></div>${src()}`; api.main(shown < sents.length ? 'Next line' : 'Got it', shown < sents.length ? () => { shown++; draw(); } : api.next); };
    draw();
  });
  if (L.interactive) add('in', api => { api.el.innerHTML = `<div class="row" style="margin-bottom:8px"><span class="tag" style="background:var(--salmon);color:#0B0E20">Your turn</span></div>`; renderInteractive(api, L.interactive, r => { RUN.results.in = r.correct; if (r.correct || r.solved) addXP(10); scoreAns(r.correct); save(); api.main('Next', api.next); }, L); });
  if (L.myth && L.myth.length >= 2) add('myth', api => {
    api.el.innerHTML = `<p class="tag">Myth or fact?</p>`;
    renderMCQ(api, { type: 'tf', q: L.myth[0], o: ['True', 'False'], a: 1, w: '' }, r => {
      if (r.correct) { inc('myths'); addXP(5); }
      api.el.insertAdjacentHTML('beforeend', `<div style="margin-top:18px"><span class="stamp">MYTH</span><p class="big" style="font-size:20px;margin-top:14px">${esc(L.myth[1])}</p></div>`);
      api.feedback(r.correct, r.correct ? '<b>Busted.</b> That one fools a lot of people.' : '<b>It\'s a myth.</b> Read the fact below.');
      api.main('Next', api.next);
    }, { silent: true, hint: false });
  });
  if (L.agentAngle) add('agent', api => { api.el.innerHTML = `<p class="tag">Agent's desk</p><div class="panel" style="margin-top:10px"><p style="font-size:19px;margin:0">${esc(L.agentAngle)}</p></div><p class="px" style="font-size:14px;margin:18px 0 8px">Which client would this matter for?</p><div class="row">${['Rookie', 'Vet free agent', 'Max player', 'Two-way guy'].map(t => `<button class="btn ghost" style="min-height:44px;font-size:13px;padding:8px 12px">${t}</button>`).join('')}</div>`; api.el.querySelectorAll('.row .btn').forEach(b => b.onclick = () => { api.el.querySelectorAll('.row .btn').forEach(x => x.classList.remove('alt')); b.classList.add('alt'); api.feedback(null, `Good. Picture that client when you hear this rule.`); }); });
  add('q2', quizStep(L, 2, 'Lock it in'));
  add('q3', quizStep(L, 3, 'Lock it in'));
  add('q4', quizStep(L, 4, 'Lock it in'));
  add('cz', clozeStep(L));
  add('explain', api => {
    api.el.innerHTML = `<p class="tag">Say it back</p><h2 class="h2" style="margin:10px 0">Tell your client in 2 sentences</h2><textarea id="exT" placeholder="In plain words…" maxlength="${NOTE_MAX}" aria-label="Explain the rule in your own words">${esc(S.notes[L.id] || '')}</textarea><div class="keys" id="kz" hidden>${(L.keys || []).map((k, i) => `<label><input type="checkbox" data-k="${i}"><span>${esc(k)}</span></label>`).join('')}</div>`;
    let checked = false;
    api.main('Check my points', () => {
      if (checked) return api.next(); checked = true;
      const txt = $('exT').value.trim().slice(0, NOTE_MAX); S.notes[L.id] = txt;
      if (txt.length > 15) { inc('explain'); addXP(10); const w = txt.split(/\s+/).length; if (w <= 30 && w >= 5) RUN.explain30 = true; }
      $('kz').hidden = false; api.feedback(null, 'Tick the points you covered. Missed one? That\'s what review is for.'); api.main('Finish', api.next);
    });
    api.alt('Skip', () => api.next());
  });
  return steps;
}
function quizStep(L, i, label) {
  return api => { api.el.innerHTML = ''; renderMCQ(api, L.quiz[i], r => { RUN.results['q' + i] = r.correct && !r.hinted; onAnswer(api, r, 5); if (!r.correct && RUN.mode === 'full') queueRetry(L, 'q' + i); }, { label }); };
}
function clozeStep(L) {
  return api => { api.el.innerHTML = ''; renderCloze(api, L.cloze, r => { RUN.results.cz = r.correct && !r.hinted; if (r.correct && !r.hinted) RUN.clozeClean = true; onAnswer(api, r, 5); if (!r.correct && RUN.mode === 'full') queueRetry(L, 'cz'); }); };
}
function queueRetry(L, ref) {
  const R = RUN; if (!R || R.retried[ref]) return; R.retried[ref] = true;
  const at = R.steps.findIndex(s => s.key === 'explain');
  R.steps.splice(at < 0 ? R.steps.length : at, 0, { key: ref + 'r', render: api => { api.el.innerHTML = '<p class="tag" style="background:var(--purple);color:#fff">Second shot</p>'; renderRef(api, L, ref, r => onAnswer(api, r, 2, { retry: true })); } });
}
function startLesson(id, mode = 'full') {
  const L = LES[id]; if (!L) return;
  touchActive();
  const rec = S.lessons[id] || (S.lessons[id] = { seen: [], res: {} });
  let steps = lessonSteps(L, mode);
  if (!rec.done && rec.seen && rec.seen.length) { const seen = new Set(rec.seen); const rest = steps.filter(s => !seen.has(s.key)); if (rest.length >= 2) steps = rest; }
  // warm-up reviews (up to 4 items) before a full lesson
  if (mode === 'full' && !rec.done) {
    const warm = buildReview(Math.min(4, revLeft()));
    if (warm.length) steps = reviewSteps(warm, 'Warm-up').concat(steps);
  }
  runner({ steps, mode, lessonId: id, retried: {}, results: Object.assign({}, rec.res),
    onExit: o => { const r = S.lessons[id] || (S.lessons[id] = { seen: [], res: {} }); r.res = Object.assign(r.res || {}, o.results); finishQuickIfReady(id, o); save(); },
    onDone: o => finishLesson(id, mode, o) });
}
function finishQuickIfReady() {}
function finishLesson(id, mode, o) {
  const L = LES[id], rec = S.lessons[id] || (S.lessons[id] = { seen: [], res: {} });
  rec.res = Object.assign(rec.res || {}, o.results);
  const t = today();
  if (mode === 'quick') {
    rec.quick = true; rec.quickDate = t; inc('quick');
    rec.seen = rec.seen || []; if (!rec.seen.includes('pre')) rec.seen.push('pre'); // the full lesson resumes at chunk 2 (no warm guess after learning the rule)
    startConcept(id, 1); addXP(20); addVC(10); creditDay();
  } else {
    const keys = ['q1', 'q2', 'q3', 'q4', 'cz', 'in'];
    const score = keys.filter(k => rec.res[k] === true).length;
    const first = !rec.done; rec.done = true; rec.doneDate = t; rec.score = score;
    if (first) { startConcept(id, score >= 5 ? 2 : 1); addXP(50); addVC(25); grantToken(); }
    creditDay();
  }
  if (o.clozeClean) questDone('cloze');
  if (o.explain30) questDone('explain30');
  save(); checkBadges();
  showFinish(L, mode);
}
function showFinish(L, mode) {
  document.body.classList.remove('focus');
  const rec = S.lessons[L.id];
  const nxt = nextLesson();
  APP.innerHTML = `<div class="stack" style="max-width:640px;margin:auto;text-align:center">
   <div class="p2" style="font-size:clamp(14px,3vw,20px);color:var(--goldInk);margin-top:10px">${mode === 'quick' ? 'RULE LOCKED' : 'LESSON CLEARED'}</div>
   <p class="mute" style="margin:0">${mode === 'quick' ? `Streak kept. Finish the full lesson any time for the full card.` : `Score ${rec.score}/6 on the first try. ${rec.score >= 5 ? 'This card starts higher in review.' : 'Review will bring this back tomorrow.'}`}</p>
   <div style="max-width:220px;margin:8px auto">${cardHTML(L, true)}</div>
   <p class="px" style="font-size:14px;margin:0">${mode === 'quick' ? 'Rookie card added' : 'New card for your collection'}</p>
   <div class="stack" style="margin-top:6px">
    <a class="btn wide" href="#today" style="text-decoration:none">Back to the arena</a>
    ${MODE === 'cloud' && !ME ? `<button class="btn alt wide" id="saveAcct">Save my progress & join the league</button><p class="mute" style="font-size:14px;margin:0">You're playing as a guest. Progress only lives on this device until you make an account.</p>` : ''}
    ${MODE === 'cloud' && ME ? `<button class="btn alt wide" id="askL">Ask the league about this</button>` : ''}
    ${nxt && nxt.id !== L.id ? `<button class="btn ghost wide" id="goNext">Keep going: Day ${esc(nxt.day)} · ${esc(nxt.title)}</button>` : ''}
   </div></div>`;
  const gn = $('goNext'); if (gn) gn.onclick = () => startLesson(nxt.id);
  const ak = $('askL'); if (ak) ak.onclick = () => composeThread(L.id);
  const sa = $('saveAcct'); if (sa) sa.onclick = () => openAuth('signup', 'Your progress so far carries over to your new account.');
  window.scrollTo(0, 0); header();
}

/* ================= review ================= */
function reviewSteps(items, label, opts = {}) {
  const tally = {};
  const need = {}; items.forEach(it => need[it.id] = (need[it.id] || 0) + 1);
  let streak3 = 0;
  return items.map(it => ({ key: null, render: api => {
    const L = LES[it.id];
    api.el.innerHTML = `<div class="row" style="margin-bottom:10px"><span class="tag" style="background:var(--purple);color:#fff">${esc(label)}</span><span class="tag">${esc(L.title)}</span></div>`;
    renderRef(api, L, it.ref, r => {
      // fast-correct taps don't count as a pass, but they aren't misses either (null = stay)
      const pass = r.correct && !r.hinted ? (r.fast ? null : true) : false;
      (tally[it.id] = tally[it.id] || []).push(pass);
      if (!opts.noCap) { revLeft(); S.rev.n++; }
      if (S.rev.n >= 6 && !opts.noCap) creditDay();
      streak3 = r.correct ? streak3 + 1 : 0; if (streak3 >= 3) questDone('rev3');
      scoreAns(r.correct);
      addXP(r.correct ? 3 : 1, opts.extra);
      if (tally[it.id].length === need[it.id] && !opts.noGrade) { const mv = gradeConcept(it.id, tally[it.id]); if (mv === 'up') $('rFb').insertAdjacentHTML('beforeend', `<div class="px" style="font-size:13px;color:#FEE79F;margin-left:40px">▲ ${esc(L.title)} moved up a box</div>`); opts.onGrade && opts.onGrade(it.id, mv); }
      api.main('Next', api.next);
    }, { hint: false });
  } }));
}
function startReview(extra) {
  touchActive();
  const max = extra ? 10 : revLeft();
  const items = buildReview(max);
  if (!items.length) { if (location.hash === '#review') route(); else location.hash = '#review'; return; }
  const moved = { up: 0, down: 0, stay: 0 };
  runner({ steps: reviewSteps(items, extra ? 'Extra reps' : 'Review', { extra, noCap: extra, onGrade: (id, mv) => moved[mv]++ }), mode: 'review',
    onDone: () => { document.body.classList.remove('focus'); if (!extra && items.length >= 4) { addVC(10); grantToken(); save(); } APP.innerHTML = `<div class="panel" style="max-width:600px;margin:auto;text-align:center"><div class="p2" style="font-size:16px;color:var(--goldInk)">REVIEW DONE</div><p class="big">${items.length} items · ${moved.up} concept${moved.up === 1 ? '' : 's'} moved up</p><p class="mute">${moved.down ? `${moved.down} will come back tomorrow for another rep.` : 'Everything holds. Nice.'}</p><a class="btn" href="#today" style="text-decoration:none">Back to the arena</a></div>`; header(); checkBadges(); } });
}
function viewReview() {
  const n = readyCount(), due = dueIds();
  APP.innerHTML = `<div class="panel stack" style="max-width:680px;margin:auto"><h1 class="h1">Review</h1>
   <p class="big" style="margin:0">${n ? `${n} ready · about ${Math.max(1, Math.ceil(n * 25 / 60))} min` : 'Nothing ready right now.'}</p>
   <p class="mute" style="margin:0">Spaced review brings each concept back right before you'd forget it: 1, 3, 7, 14, 30, then 60 days. Getting both items right moves a card up a box. Box 5 means mastered.</p>
   ${n ? `<button class="btn" id="rvGo">Start review</button>` : ''}
   ${!n && Object.keys(S.concepts).length ? `<button class="btn ghost" id="rvX">Extra reps anyway (10)</button>` : ''}
   ${!Object.keys(S.concepts).length ? '<p class="note">Finish your first lesson and its concept joins your review deck.</p>' : ''}
   <div class="stack" style="gap:6px">${[1, 2, 3, 4, 5, 6].map(b => { const k = Object.values(S.concepts).filter(c => c.box === b).length; return `<div class="row" style="flex-wrap:nowrap"><span class="px" style="width:64px;font-size:13px">BOX ${b}</span><div style="flex:1;height:14px;background:var(--line)"><div style="height:100%;width:${Math.min(100, k * 8)}%;background:${b >= 5 ? 'var(--gold)' : 'var(--purple)'}"></div></div><b class="px" style="width:30px;text-align:right">${k}</b></div>`; }).join('')}</div>
  </div>`;
  const g = $('rvGo'); if (g) g.onclick = () => startReview(false);
  const x = $('rvX'); if (x) x.onclick = () => { const ids = Object.keys(S.concepts).filter(id => LES[id]); ids.forEach(id => { }); startExtraAny(); };
}
function startExtraAny() {
  const ids = shuffle(Object.keys(S.concepts).filter(id => LES[id])).slice(0, 5);
  const items = interleave(ids.map(id => pickItems(id, 2)));
  runner({ steps: reviewSteps(items, 'Extra reps', { extra: true, noCap: true, noGrade: true }), mode: 'review', onDone: () => { leaveRun(); } });
}

/* ================= boss ================= */
const weekLessons = w => LESSONS.filter(l => l.week === w);
const bossReady = w => { const ls = CURR.filter(c => c.week === w && c.type === 'lesson'); return ls.length > 0 && ls.every(l => done(l.id)); };
function startBoss(w) {
  const B = BOSSES.find(b => b.week === w); if (!B) return;
  touchActive();
  const own = shuffle(weekLessons(w).map(l => l.id));
  const items = [];
  own.forEach(id => items.push({ id, ref: 'q' + (1 + Math.floor(Math.random() * 4)) }));
  shuffle(own.filter(id => LES[id].interactive)).slice(0, 2).forEach(id => items.push({ id, ref: 'in' }));
  if (own.length) items.push({ id: pick(own), ref: 'cz' });
  const older = Object.entries(S.concepts).filter(([id]) => LES[id] && LES[id].week < w).sort((a, b) => a[1].box - b[1].box).map(([id]) => id);
  shuffle(older.slice(0, 10)).slice(0, 6).forEach(id => items.push({ id, ref: 'q' + Math.floor(Math.random() * 5) }));
  while (items.length < 15 && own.length) items.push({ id: pick(own), ref: pick(['q0', 'q1', 'q2', 'q3', 'q4', 'cz']) });
  const queue = interleave(Object.values(items.reduce((m, it) => { (m[it.id] = m[it.id] || []).push(it); return m; }, {})));
  const state = { hp: 12, missed: [], phase: 1 };
  const rec = S.bosses[w] || (S.bosses[w] = { attempts: 0, won: false });
  // the attempt is counted in bossResult, so "Save & leave" mid-fight doesn't hide the boss from Today or mark the day done
  const bossName = (B.title || ('Boss ' + w)).toUpperCase();
  const top = () => `<div class="panel bossTop" style="margin-bottom:14px"><div style="width:84px">${PX.boss(w, bossName)}</div><div><p class="px" style="margin:0;font-size:15px">${esc(bossName)}</p><div class="hp" aria-label="Boss health ${Math.ceil(state.hp)} of 12">${Array.from({ length: 12 }, (_, i) => `<i class="${i >= Math.ceil(state.hp) ? 'gone' : (i === Math.ceil(state.hp) - 1 && state.hp % 1) ? 'half' : ''}"></i>`).join('')}</div><p class="mute" style="font-size:13px;margin:4px 0 0">${state.phase === 1 ? 'Land 12 hits to K.O.' : 'Second chance: half damage'}</p></div></div>`;
  const mk = (it, dmg) => ({ key: null, render: api => {
    const L = LES[it.id];
    api.el.innerHTML = `<div class="row" style="margin-bottom:8px"><span class="tag">${esc(L.title)}</span></div>`;
    renderRef(api, L, it.ref, r => {
      scoreAns(r.correct);
      if (r.correct) { state.hp = Math.max(0, state.hp - dmg); addXP(5); $('rTop').innerHTML = top(); const sp = document.querySelector('#rTop .bossSprite'); if (sp) sp.classList.add('hit'); chip('+' + (dmg === 1 ? 8 : 4) + ' DMG'); }
      else { state.missed.push(it.id); }
      save();
      if (state.hp <= 0) { api.main('K.O.!', () => { RUN.i = RUN.steps.length; showStep(); }); }
      else api.main('Next', api.next);
    }, { hint: false });
  } });
  const steps = queue.map(it => mk(it, 1));
  steps.push({ key: null, render: api => {
    if (state.hp <= 0) { RUN.i = RUN.steps.length; return showStep(); }
    const retry = [...new Set(state.missed)].slice(0, 3);
    if (!retry.length) { RUN.i = RUN.steps.length; return showStep(); }
    state.phase = 2; $('rTop').innerHTML = top();
    api.el.innerHTML = `<div class="panel" style="text-align:center"><p class="p2" style="font-size:14px;color:var(--goldInk)">SECOND CHANCE</p><p class="big">Boss at ${Math.ceil(state.hp)} HP. ${retry.length} missed concept${retry.length > 1 ? 's' : ''} come back with new questions, worth half damage.</p></div>`;
    retry.forEach(id => { const used = new Set(queue.filter(q => q.id === id).map(q => q.ref)); const refs = ['q0', 'q1', 'q2', 'q3', 'q4', 'cz'].filter(r => !used.has(r)); RUN.steps.push(mk({ id, ref: pick(refs.length ? refs : ['q0']) }, 0.5)); });
    api.main('Fight on', api.next);
  } });
  runner({ steps, mode: 'boss', top, onDone: () => bossResult(w, state, rec, bossName) });
}
function bossResult(w, state, rec, name) {
  const won = state.hp <= 0;
  rec = S.bosses[w] || (S.bosses[w] = { attempts: 0, won: false }); // S may have been replaced by a sync merge mid-fight
  rec.attempts = (rec.attempts || 0) + 1; rec.lastDate = today();
  if (won) { const first = !rec.won && rec.attempts === 1; rec.won = true; if (first) { rec.firstTry = true; S.streak.freezes = Math.min(3, S.streak.freezes + 1); } addXP(150); addVC(60); grantToken(); }
  else { addXP(50); addVC(15); [...new Set(state.missed)].forEach(id => { if (S.concepts[id]) { S.concepts[id].box = 1; S.concepts[id].due = addDays(today(), 1); } }); }
  creditDay(); save(); checkBadges();
  document.body.classList.remove('focus');
  const left = [...new Set(state.missed)].slice(0, 3);
  APP.innerHTML = `<div class="panel stack" style="max-width:640px;margin:auto;text-align:center">
   <div class="p2" style="font-size:clamp(18px,4vw,30px);color:${won ? 'var(--goldInk)' : 'var(--salmon)'}">${won ? 'K.O.!' : 'NOT YET'}</div>
   <div style="width:110px;margin:auto">${PX.boss(w, name)}</div>
   <p class="big" style="margin:0">${won ? `You beat ${esc(name)}. +150 XP${rec.firstTry ? ' and a streak freeze' : ''}.` : `${esc(name)} is at ${Math.ceil(state.hp)} HP. +50 XP for the fight.`}</p>
   ${won ? `<div style="max-width:200px;margin:auto">${trophyHTML(w)}</div>` : `<p class="mute">These are what's left. They're back in review tomorrow. Rematch any time; next week is already open.</p><div class="stack" style="gap:6px">${left.map(id => `<div class="note">${esc(LES[id].title)}</div>`).join('')}</div><button class="btn alt" id="rematch">Rematch</button>`}
   <a class="btn ghost" href="#today" style="text-decoration:none">Back to the arena</a></div>`;
  const rm = $('rematch'); if (rm) rm.onclick = () => startBoss(w);
  header();
}

/* ================= extra credit ================= */
function startLightning() {
  const pool = LESSONS.filter(l => done(l.id) || (S.lessons[l.id] && S.lessons[l.id].quick)).flatMap(l => LES[l.id].quiz.map((q, i) => ({ id: l.id, i })));
  if (pool.length < 5) { banner('<p class="px" style="font-size:18px">Finish a couple of lessons to unlock the Lightning Round.</p>'); return; }
  const items = shuffle(pool).slice(0, 10); let right = 0, start = 0, timed = !!S.profile.timer, over = false, timer = null;
  const steps = [{ key: null, render: api => {
    api.el.innerHTML = `<div class="panel stack" style="text-align:center"><div class="p2" style="font-size:16px;color:var(--goldInk)">LIGHTNING ROUND</div><p class="big" style="margin:0">10 fast questions. No explanations until the end.</p><label class="row" style="justify-content:center"><input type="checkbox" id="lt" ${timed ? 'checked' : ''} style="width:22px;height:22px"> 60-second timer (optional)</label></div>`;
    $('lt').onchange = e => { timed = e.target.checked; S.profile.timer = timed; save(); };
    api.main('Press start', () => { start = Date.now(); if (timed) timer = setInterval(() => { const left = 60 - Math.floor((Date.now() - start) / 1000); const l = $('rLeft'); if (l) l.textContent = Math.max(0, left) + 's'; if (left <= 0) { over = true; clearInterval(timer); if (RUN) { RUN.i = RUN.steps.length; showStep(); } } }, 250); api.next(); });
  } }];
  const missed = [];
  items.forEach(it => steps.push({ key: null, render: api => { const q = LES[it.id].quiz[it.i]; renderMCQ(api, q, r => { scoreAns(r.correct); if (r.correct) right++; else missed.push(q); addXP(r.correct ? 3 : 0, true); api.next(); }, { silent: true, hint: false }); } }));
  runner({ steps, mode: 'light', onExit: () => clearInterval(timer), onDone: () => {
    clearInterval(timer); questDone('light');
    if (timed && !over && right === 10) inc('lightPerfect');
    save(); checkBadges();
    APP.innerHTML = `<div class="panel stack" style="max-width:640px;margin:auto"><div class="p2" style="font-size:16px;color:var(--goldInk);text-align:center">${right}/10</div>${missed.length ? `<p class="px" style="font-size:14px">Review these</p>${missed.map(q => `<div class="note"><b>${esc(q.q)}</b><br>${esc(q.o[q.a])}. ${esc(q.w)}</div>`).join('')}` : '<p class="big" style="text-align:center">Clean round.</p>'}<a class="btn" href="#today" style="text-decoration:none">Back to the arena</a></div>`; header();
  } });
}
function startDesk() {
  const pool = LESSONS.filter(l => done(l.id) && LES[l.id].interactive && ['scenario', 'calc'].includes(LES[l.id].interactive.kind));
  const any = pool.length ? pool : LESSONS.filter(l => done(l.id) && LES[l.id].interactive);
  if (!any.length) { banner('<p class="px" style="font-size:18px">Finish a lesson to unlock Agent Desk.</p>'); return; }
  const L = LES[pick(any).id];
  runner({ steps: [{ key: null, render: api => { api.el.innerHTML = `<div class="row" style="margin-bottom:8px"><span class="tag" style="background:var(--salmon);color:#0B0E20">Agent desk</span><span class="tag">${esc(L.title)}</span></div>`; renderInteractive(api, L.interactive, r => { addXP(r.correct || r.solved ? 10 : 2, true); questDone('desk'); api.main('Done', api.next); }, L); } }], mode: 'desk', onDone: () => leaveRun() });
}

/* ================= cards ================= */
const RAR = { refresh: ['#8A94A6', 'Common'], core: ['#7C5BC8', 'Rare'], advanced: ['#F2937A', 'Epic'], expert: ['#FEE79F', 'Legendary'] };
function cardState(id) { const c = S.concepts[id], l = S.lessons[id]; if (!l || (!l.done && !l.quick)) return 'none'; if (c && c.hof) return 'hof'; if (c && c.mastered) return 'mast'; return 'rookie'; }
function cardHTML(L, forceShow) {
  const st = forceShow ? (cardState(L.id) === 'none' ? 'rookie' : cardState(L.id)) : cardState(L.id);
  const num = String(LESSONS.findIndex(x => x.id === L.id) + 1).padStart(3, '0');
  if (st === 'none') return `<div class="tc ghost"><span class="px">No. ${num}</span><span class="px">Week ${esc(L.week)}</span></div>`;
  const c = S.concepts[L.id] || {};
  const rar = RAR[L.level] || RAR.core;
  const tint = ['#F6F7EA', '#fff3d6', '#e8f4ff', '#f3e8ff'][PX.hash(L.id) % 4];
  return `<button class="tc ${st === 'rookie' ? 'rookie' : ''} ${st === 'hof' ? 'hof' : ''}" style="--rar:${rar[0]}" data-card="${esc(L.id)}" aria-label="${esc(L.title)} card"><div class="pt">${PX.emblem(PX.emblemForId(L.id), tint)}</div>${st === 'rookie' ? '<span class="rib">ROOKIE</span>' : st === 'hof' ? '<span class="rib">HALL OF FAME</span>' : ''}<div class="np"><b>${esc(L.title)}</b><small>NO. ${num}/${String(LESSONS.length).padStart(3, '0')} · ${rar[1].toUpperCase()} · BOX ${c.box || 0}</small></div></button>`;
}
function trophyHTML(w) { const B = BOSSES.find(b => b.week === w); return `<div class="tc hof" style="--rar:#FEE79F;cursor:default"><div class="pt" style="background:#2A1F5C">${PX.emblem('trophy')}</div><span class="rib">TROPHY</span><div class="np"><b>${esc(B ? B.title : 'Week ' + w)}</b><small>WEEK ${esc(w)} · UNIT TROPHY</small></div></div>`; }
let cardFilter = 'all';
function viewCards() {
  const got = LESSONS.filter(l => cardState(l.id) !== 'none');
  const weeks = [...new Set(LESSONS.map(l => l.week))];
  const list = LESSONS.filter(l => cardFilter === 'all' || String(l.week) === cardFilter);
  APP.innerHTML = `<div class="stack"><div class="row" style="justify-content:space-between"><h1 class="h1">Card collection</h1><span class="px gold">${got.length}/${LESSONS.length}</span></div>
   <p class="mute" style="margin:0">Finish a lesson to earn a Rookie card. Master it in review for full color; clear box 6 for Hall of Fame.</p>
   <div class="seg scroll" style="flex-wrap:nowrap">${['all', ...weeks.map(String)].map(w => `<button class="${cardFilter === w ? 'on' : ''}" data-w="${esc(w)}">${w === 'all' ? 'All' : 'WK ' + esc(w)}</button>`).join('')}</div>
   ${Object.values(S.bosses).some(b => b.won) ? `<p class="px" style="margin:6px 0 0;font-size:14px">Unit trophies</p><div class="cards">${Object.entries(S.bosses).filter(([, b]) => b.won).map(([w]) => trophyHTML(+w)).join('')}</div>` : ''}
   <div class="cards">${list.map(l => cardHTML(LES[l.id])).join('')}</div></div>`;
  APP.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { cardFilter = b.dataset.w; viewCards(); });
  APP.querySelectorAll('[data-card]').forEach(b => b.onclick = () => openCard(b.dataset.card));
}
function openCard(id) {
  const owned = LESSONS.filter(l => cardState(l.id) !== 'none').map(l => l.id);
  let k = owned.indexOf(id), flipped = false;
  const draw = (focusSel) => {
    const L = LES[owned[k]];
    modal(`<div class="viewer"><button class="arrow" id="cvP" aria-label="Previous card">◀</button><div>${flipped ? `<div class="back" tabindex="0" role="button" aria-label="Card back. Activate to flip"><h4>${esc(L.title)}</h4><p style="margin:0 0 8px">${esc(L.tldr)}</p><h4>Key points</h4><ul style="padding-left:18px;margin:0 0 10px">${(L.keys || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul><button class="btn wide" id="cvQ" style="font-size:14px">Quiz me (2)</button>${MODE === 'cloud' ? `<button class="btn ghost wide" id="cvD" style="font-size:14px;margin-top:8px;color:#0B0E20;box-shadow:0 0 0 3px #0B0E20">Discuss in locker room</button>` : ''}</div>` : cardHTML(L)}</div><button class="arrow" id="cvN" aria-label="Next card">▶</button></div><p class="px" style="text-align:center;color:#F6F7EA;font-size:13px">Tap the card to flip</p>`, true);
    const face = $('mbox').querySelector('.tc,.back');
    if (face) { face.onclick = e => { if (e.target.id === 'cvQ' || e.target.id === 'cvD') return; flipped = !flipped; draw('.tc,.back'); }; if (face.classList.contains('back')) face.onkeydown = e => { if (e.target === face && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); face.click(); } }; }
    $('cvP').onclick = () => { k = (k - 1 + owned.length) % owned.length; flipped = false; draw('#cvP'); };
    $('cvN').onclick = () => { k = (k + 1) % owned.length; flipped = false; draw('#cvN'); };
    if (focusSel) { const f = $('mbox').querySelector(focusSel); if (f) f.focus(); }
    const dq = $('cvD'); if (dq) dq.onclick = () => { closeModal(); leaguePane = 'locker'; LK.open = null; LK.lesson = L.id; LK.filter = 'all'; location.hash = '#league'; };
    const q = $('cvQ'); if (q) q.onclick = () => { const wasRookie = cardState(L.id) === 'rookie'; closeModal(); runner({ steps: reviewSteps(pickItems(L.id, 2), 'Card quiz', { noCap: true, noGrade: true, extra: true }), mode: 'card', onDone: () => { questDone('card'); location.hash = '#cards'; route(); } }); };
  };
  draw();
}
let modalReturn = null;
function modal(html, dark) { if ($('modal').hidden) modalReturn = document.activeElement; $('mbox').innerHTML = `<button class="mclose" id="mX" aria-label="Close" style="${dark ? 'color:#F6F7EA' : ''}">✕</button>${dark ? html : `<div class="panel">${html}</div>`}`; $('modal').hidden = false; $('mX').onclick = closeModal; if (!$('mbox').contains(document.activeElement)) $('mX').focus(); }
function closeModal() { $('modal').hidden = true; $('mbox').innerHTML = ''; if (modalReturn && modalReturn.isConnected) modalReturn.focus(); modalReturn = null; if (staleView) { staleView = false; setTimeout(() => { if (!RUN) route(); }, 0); } }
$('modal').onclick = e => { if (e.target.id === 'modal') closeModal(); };
document.addEventListener('keydown', e => { if ($('modal').hidden) return; const typing = /^(INPUT|TEXTAREA)$/.test(e.target.tagName); if (!typing && e.key === 'ArrowLeft' && $('cvP')) $('cvP').click(); if (!typing && e.key === 'ArrowRight' && $('cvN')) $('cvN').click(); if (e.key === 'Escape') closeModal(); });

/* ================= today ================= */
function nextLesson() { return LESSONS.find(l => !done(l.id)) || null; }
function pendingBoss() { for (const B of BOSSES) { if (bossReady(B.week) && !(S.bosses[B.week] && S.bosses[B.week].attempts)) return B; } return null; }
function viewToday() {
  touchActive(); save();
  const nl = nextLesson(), pb = pendingBoss(), r = readyCount();
  const dayDone = sessionDoneToday();
  const rec = nl ? S.lessons[nl.id] : null;
  const partial = rec && !rec.done && rec.seen && rec.seen.length;
  const lv = levelOf(S.xp);
  const q = quests();
  const meter = [dayDone, r === 0 && Object.keys(S.concepts).length > 0, q.list.some(x => x.done)];
  let primary = '';
  if (!LESSONS.length) primary = `<p class="big">Lessons are loading in. Check back soon.</p>`;
  else if (pb) primary = `<p class="tag" style="background:var(--salmon);color:#0B0E20">Boss battle · week ${esc(pb.week)}</p><h2 class="h1" style="margin:8px 0">${esc(pb.title)}</h2><p class="mute" style="margin:0 0 12px">15 questions · about 8 min · no timer</p><button class="btn wide" id="goBoss">Press start</button>${nl ? `<button class="link" id="goLesson2">or keep going: Day ${esc(nl.day)}</button>` : ''}`;
  else if (nl) primary = `${dayDone ? '<p class="okmsg px" style="margin:0 0 6px">✓ Today\'s session is done. Anything more is bonus.</p>' : ''}<p class="tag">Week ${esc(nl.week)} · ${esc(nl.unit)}</p><h2 class="h1" style="margin:8px 0">Day ${esc(nl.day)}: ${esc(nl.title)}</h2><p class="mute" style="margin:0 0 12px">${esc(LES[nl.id].hook)}</p><button class="btn wide" id="goLesson">${partial ? 'Continue' : dayDone ? 'Bonus lesson' : 'Start'} · ${partial ? Math.max(2, 8 - Math.round(rec.seen.length / 2)) : 8} min</button>${!rec || !rec.quick ? `<button class="btn ghost wide" id="goQuick" style="margin-top:10px">Just the rule · 2 min</button>` : ''}`;
  else primary = `<div class="p2" style="font-size:16px;color:var(--goldInk)">SEASON COMPLETE</div><p class="big">You've cleared every lesson. Keep your cards sharp in review and push them to the Hall of Fame.</p>`;
  APP.innerHTML = `<div class="stack">
   <div class="arena">${PX.arena(S.profile.theme === 'light')}<div class="title p2 ${dayDone ? '' : 'blink'}">${dayDone ? 'NICE WORK TODAY' : 'PRESS START'}</div><div class="onCourt">${PX.avatar(S.profile.look, lv[0])}</div></div>
   <div class="row" style="justify-content:space-between"><span class="px">${esc(lv[1])}</span><span class="px gold">${S.xp.toLocaleString()} XP</span></div>
   ${S.streak.note ? `<div class="note">❄ ${esc(S.streak.note)} <button class="link" id="noteX" style="padding:0 6px">OK</button></div>` : ''}
   ${S.streak.last && dayDiff(S.streak.last, today()) > 1 && shownStreak() === 0 && S.streak.best ? `<div class="note">Welcome back. Best streak: ${S.streak.best}. It's still on your profile.</div>` : ''}
   ${MODE === 'cloud' && !ME && (lessonsDone() >= 1 || Object.keys(S.lessons).length) ? `<div class="panel row" style="justify-content:space-between;border-color:var(--gold)"><span><b>Playing as a guest.</b> Make an account to save your progress and show up in your friends' league.</span><button class="btn sm" id="guestSave">Sign up</button></div>` : ''}
   <div class="panel">${primary}</div>
   <div class="grid2">
    <div class="panel"><p class="px" style="margin:0 0 8px;font-size:14px">Today's power meter</p><div class="meter">${meter.map(m => `<i class="${m ? 'on' : ''}"></i>`).join('')}</div><p class="mute" style="font-size:13px;margin:6px 0 0">Lesson · reviews · quest</p>
     ${r ? `<button class="link" id="goRev">${r} reviews ready →</button>` : '<p class="mute" style="font-size:14px;margin:8px 0 0">No reviews waiting.</p>'}</div>
    <div class="panel"><p class="px" style="margin:0 0 4px;font-size:14px">Daily quests</p>${dayDone ? q.list.map(x => `<div class="quest ${x.done ? 'done' : ''}"><span class="ck"></span><span style="font-size:15px">${esc(QUESTS[x.id])}</span><span class="px gold" style="margin-left:auto;font-size:12px">+15</span></div>`).join('') : '<p class="mute" style="font-size:14px">Unlock after today\'s session.</p>'}</div>
   </div>
   <div class="panel"><div class="row" style="justify-content:space-between;margin-bottom:10px"><p class="px" style="margin:0;font-size:14px">Arcade</p><span class="px gold" style="font-size:13px">${(S.vc || 0).toLocaleString()} VC · ${S.tokens || 0} token${(S.tokens || 0) === 1 ? '' : 's'}</span></div><div class="grid2" style="gap:10px"><a class="btn alt" href="#hoops" style="text-decoration:none;text-align:center">🏀 Shootaround · best ${(S.hoops && S.hoops.best) || 0}</a><a class="btn alt" href="#shop" style="text-decoration:none;text-align:center">🛒 Pro Shop</a><a class="btn ghost" href="#arcade" style="text-decoration:none;text-align:center">Title screen</a></div></div>
   ${dayDone ? `<div class="panel"><p class="px" style="margin:0 0 10px;font-size:14px">Extra credit · half XP</p><div class="grid2" style="gap:10px"><button class="btn alt" id="xLight">Lightning round</button><button class="btn alt" id="xReps">Extra reps</button><button class="btn alt" id="xDesk">Agent desk</button></div></div>` : ''}
  </div>`;
  const on = (id, fn) => { const b = $(id); if (b) b.onclick = fn; };
  on('goBoss', () => startBoss(pb.week)); on('goLesson', () => startLesson(nl.id)); on('goLesson2', () => startLesson(nl.id)); on('goQuick', () => startLesson(nl.id, 'quick'));
  on('goRev', () => startReview(false)); on('xLight', startLightning); on('xReps', () => (dueIds().length ? startReview(true) : startExtraAny())); on('xDesk', startDesk);
  on('guestSave', () => openAuth('signup', 'Your progress so far carries over to your new account.'));
  on('noteX', () => { S.streak.note = ''; save(); viewToday(); });
}

/* ================= map ================= */
function viewMap() {
  const weeks = [...new Set(CURR.map(c => c.week))];
  APP.innerHTML = `<div class="stack"><a class="link" href="#more">◀ More</a><h1 class="h1">Season schedule</h1><p class="mute" style="margin:0">13 weeks. Tap any lesson to study it. Purple = done, gold = mastered.</p><input class="inp" id="mapQ" placeholder="Search lessons, e.g. apron, Bird, offer sheet" aria-label="Search lessons"><div id="mapL"></div></div>`;
  const draw = () => {
    const s = norm($('mapQ').value || '');
    $('mapL').innerHTML = weeks.map(w => {
      const days = CURR.filter(c => c.week === w);
      const unit = days[0].unit;
      if (s) { const hits = days.filter(c => c.type === 'lesson' && LES[c.id] && norm(c.title + ' ' + LES[c.id].tldr + ' ' + unit).includes(s)); if (!hits.length) return ''; return `<div class="wk"><span class="px">WK ${esc(w)}</span><div class="stack" style="gap:6px">${hits.map(c => `<button class="link" style="text-align:left;padding:4px 0" data-l="${esc(c.id)}">Day ${esc(c.day)}: ${esc(c.title)}</button>`).join('')}</div></div>`; }
      return `<div class="wk"><div><span class="px">WK ${esc(w)}</span></div><div><p style="margin:0 0 6px;font-size:14px" class="mute">${esc(unit)}</p><div class="dots">${days.map(c => { if (c.type === 'boss') { const b = S.bosses[w]; return `<button class="dotB ${b && b.won ? 'won' : ''}" data-b="${esc(w)}" title="${esc(c.title)}" ${bossReady(w) ? '' : 'disabled'} aria-label="Boss: ${esc(c.title)}">★</button>`; } const has = !!LES[c.id]; const st = cardState(c.id); return `<button class="dotL ${!has ? 'na' : st === 'mast' || st === 'hof' ? 'mast' : st === 'rookie' && done(c.id) ? 'done' : ''}" data-l="${esc(c.id)}" title="Day ${esc(c.day)}: ${esc(c.title)}" ${has ? '' : 'disabled'} aria-label="Day ${esc(c.day)}: ${esc(c.title)}">${esc(c.day)}</button>`; }).join('')}</div></div></div>`;
    }).join('') || '<p class="mute">No lessons match.</p>';
    $('mapL').querySelectorAll('[data-l]').forEach(b => b.onclick = () => startLesson(b.dataset.l));
    $('mapL').querySelectorAll('[data-b]').forEach(b => b.onclick = () => startBoss(+b.dataset.b));
  };
  $('mapQ').oninput = draw; draw();
}

/* ================= tools: payroll ladder ================= */
const AM = (() => { const m = {}; (D.amounts || []).forEach(a => { m[a.label] = parseFloat(String(a.value).replace(/[$,]/g, '')) / 1e6; }); return m; })();
const LN = { floor: AM['Minimum Team Salary'] || 148.465, cap: AM['Salary Cap'] || 164.961, tax: AM['Luxury Tax'] || 200.428, a1: AM['First Apron'] || 209.015, a2: AM['Second Apron'] || 221.686, ntmle: AM['Non-Taxpayer Mid-Level Exception (NTMLE)'] || 15.044, tmle: AM['Taxpayer Mid-Level Exception (MLE/TMLE)'] || 6.064, room: AM['Room Mid-Level Exception'] || 9.366, bae: AM['Bi-Annual Exception (BAE)'] || 5.477, bracket: D.taxBracket || 6.064 };
const money = v => '$' + v.toFixed(2).replace(/\.?0+$/, '') + 'M';
function taxBill(over, rep) { const base = rep ? [2.5, 2.75, 3.5, 4.25] : [1.5, 1.75, 2.5, 3.25]; let t = 0, i = 0; while (over > 1e-9) { const r = i < 4 ? base[i] : base[3] + 0.5 * (i - 3); const c = Math.min(LN.bracket, over); t += c * r; over -= c; i++; } return t; }
function viewTools() {
  APP.innerHTML = `<div class="stack"><a class="link" href="#more">◀ More</a><h1 class="h1">Payroll ladder</h1><p class="mute" style="margin:0">Drag a team's payroll and see which tools it keeps. 2026-27 lines from cbaguide.com.</p>
  <div class="grid2"><div class="panel stack"><div class="p2" id="tPay" style="font-size:22px;color:var(--goldInk)"></div><div id="tZone" class="px" style="color:var(--salmon)"></div><input type="range" id="tR" min="130" max="240" step="0.5" value="205" aria-label="Team payroll in millions"><div class="row">${[['Cap space', 140], ['Mid-pack', 185], ['Tax team', 205], ['Apron', 215], ['All-in', 228]].map(([n, v]) => `<button class="btn ghost" style="min-height:44px;font-size:12px;padding:6px 10px" data-v="${v}">${n}</button>`).join('')}</div><label class="row"><input type="checkbox" id="tRep" style="width:22px;height:22px"> Repeater taxpayer</label><div id="tN"></div><p class="px" style="margin:6px 0 0;font-size:14px;color:var(--ok)">Still available</p><ul id="tCan" style="margin:0;padding-left:20px"></ul><p class="px" style="margin:6px 0 0;font-size:14px;color:var(--bad)">Off the table</p><ul id="tCant" style="margin:0;padding-left:20px"></ul><p class="mute" style="font-size:13px">Tax estimate uses the projected ${money(LN.bracket)} bracket size. Simplified; check cbaguide.com/thresholds before advising anyone.</p></div><div class="therm" id="tTh"></div></div></div>`;
  const draw = () => {
    const p = +$('tR').value, rep = $('tRep').checked; $('tPay').textContent = money(p);
    let zone, can = ['Minimum contracts', 'Re-signing own players with Bird rights'], cant = [];
    if (p < LN.cap) { zone = 'Under the cap'; can.unshift(`About ${money(LN.cap - p)} of room (before cap holds)`, `Room exception (${money(LN.room)}) after using room`); cant.push('Non-taxpayer MLE (once the team uses room)'); if (p < LN.floor) can.push(`Below the floor: ${money(LN.floor - p)} shortfall goes to players`); }
    else if (p < LN.tax) { zone = 'Over the cap, under the tax'; can.unshift(`Non-taxpayer MLE (${money(LN.ntmle)})`, `Bi-annual exception (${money(LN.bae)})`, 'Sign-and-trade acquisitions', 'Salary aggregation in trades'); }
    else if (p < LN.a1) { zone = 'In the tax, below the first apron'; can.unshift(`Non-taxpayer MLE (${money(LN.ntmle)}), hard-caps at the first apron`, 'Bi-annual exception, hard-caps at the first apron', 'Salary aggregation in trades'); }
    else if (p < LN.a2) { zone = 'Above the first apron'; can.unshift(`Taxpayer MLE (${money(LN.tmle)}), hard-caps at the second apron`, 'Trades taking back up to 100% of outgoing salary'); cant.push('Non-taxpayer MLE', 'Bi-annual exception', 'Acquiring players in sign-and-trades', 'Signing buyout players who earned more than the NTMLE'); }
    else { zone = 'Above the second apron'; can.push('Trades taking back up to 100% of outgoing salary'); cant.push('Any mid-level exception', 'Bi-annual exception', 'Aggregating salaries in trades', 'Sending cash in trades', 'Trading the first-round pick seven years out (frozen)', 'Trade exceptions from earlier seasons'); }
    $('tZone').textContent = zone; $('tCan').innerHTML = can.map(x => `<li>${esc(x)}</li>`).join(''); $('tCant').innerHTML = (cant.length ? cant : ['Nothing major']).map(x => `<li>${esc(x)}</li>`).join('');
    const over = Math.max(0, p - LN.tax), tax = taxBill(over, rep);
    $('tN').innerHTML = `<div class="ladderMini"><div><span>Vs. cap</span><b>${p < LN.cap ? money(LN.cap - p) + ' under' : money(p - LN.cap) + ' over'}</b></div><div><span>Vs. tax line</span><b>${p < LN.tax ? money(LN.tax - p) + ' under' : money(over) + ' over'}</b></div><div><span>Est. tax bill</span><b>${tax ? money(tax) : '$0'}</b></div><div><span>Salary + tax</span><b>${money(p + tax)}</b></div></div>`;
    const rungs = [['Second apron', LN.a2, 999, '#FF6B6B'], ['First apron', LN.a1, LN.a2, '#F2937A'], ['Tax line', LN.tax, LN.a1, '#FEE79F'], ['Salary cap', LN.cap, LN.tax, '#5CE08A'], ['Minimum team salary', LN.floor, LN.cap, '#9AA3C7'], ['Below the floor', 0, LN.floor, '#5b6478']];
    $('tTh').innerHTML = rungs.map(([n, lo, hi, c]) => `<div class="rung ${p >= lo && p < hi ? 'lit' : ''}" style="background:${c}"><span>${n}${p >= lo && p < hi ? ' ◀ YOU' : ''}</span><b>${lo ? money(lo) : ''}</b></div>`).join('');
  };
  $('tR').oninput = draw; $('tRep').onchange = draw;
  APP.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { $('tR').value = b.dataset.v; draw(); });
  draw();
}

/* ================= more / profile ================= */
function viewMore() {
  const lv = levelOf(S.xp);
  APP.innerHTML = `<div class="stack"><h1 class="h1">More</h1><div class="grid2">
   <a class="panel" href="#map" style="text-decoration:none;color:inherit"><p class="px" style="margin:0;font-size:18px">Season map</p><p class="mute" style="margin:6px 0 0">All 13 weeks, search, study any lesson.</p></a>
   <a class="panel" href="#shop" style="text-decoration:none;color:inherit"><p class="px" style="margin:0;font-size:18px">Pro Shop</p><p class="mute" style="margin:6px 0 0">Spend VC on jerseys, kicks, hats and gear.</p></a>
   <a class="panel" href="#arcade" style="text-decoration:none;color:inherit"><p class="px" style="margin:0;font-size:18px">Arcade</p><p class="mute" style="margin:6px 0 0">Title screen, music and Shootaround.</p></a>
   <a class="panel" href="#tools" style="text-decoration:none;color:inherit"><p class="px" style="margin:0;font-size:18px">Payroll ladder</p><p class="mute" style="margin:6px 0 0">See which tools a team keeps at any payroll.</p></a>
   <a class="panel" href="#profile" style="text-decoration:none;color:inherit"><div class="row" style="flex-wrap:nowrap"><div style="width:48px">${PX.avatar(S.profile.look, lv[0])}</div><div><p class="px" style="margin:0;font-size:18px">Profile & badges</p><p class="mute" style="margin:4px 0 0">${esc(lv[1])} · ${Object.values(S.badges).filter(v => typeof v === 'string').length} badges</p></div></div></a>
   <div class="panel"><p class="px" style="margin:0;font-size:18px">About</p><p class="mute" style="margin:6px 0 0;font-size:15px">Every rule and figure is checked against <a href="https://cbaguide.com" target="_blank" rel="noopener" style="color:var(--goldInk)">cbaguide.com</a>. For learning, not legal advice.</p></div>
  </div></div>`;
}
function viewProfile() {
  const lv = levelOf(S.xp), L = PX.parseLook(S.profile.look);
  const set = (k, v) => { const o = PX.parseLook(S.profile.look); o[k] = v; S.profile.look = PX.lookCode(o); save(); viewProfile(); };
  APP.innerHTML = `<div class="stack"><a class="link" href="#more">◀ More</a>
   <div class="panel"><div class="row" style="flex-wrap:nowrap;gap:18px"><div style="width:110px;flex:none;background:var(--crowd);padding:10px;border:4px solid #000">${PX.avatar(S.profile.look, lv[0])}</div><div><h1 class="h1">${esc(ME ? '@' + ME.username : 'Guest agent')}</h1><p class="px gold" style="margin:6px 0 0">LV ${lv[0]} · ${esc(lv[1])}</p><p class="mute" style="margin:4px 0 0">${S.xp.toLocaleString()} XP · best streak ${S.streak.best} · ${lessonsDone()}/${LESSONS.length} lessons · ${masteredN()} mastered</p></div></div>
    <p class="px" style="font-size:13px;margin:16px 0 6px">Skin</p><div class="swatches">${PX.SKIN.map((c, i) => `<button style="background:${c}" class="${L.s === i ? 'on' : ''}" data-s="${i}" aria-label="Skin tone ${i + 1}"></button>`).join('')}</div>
    <p class="px" style="font-size:13px;margin:12px 0 6px">Hair style</p><div class="seg">${['Short', 'Full', 'Fade'].map((t, i) => `<button class="${L.h === i ? 'on' : ''}" data-h="${i}">${t}</button>`).join('')}</div>
    <p class="px" style="font-size:13px;margin:12px 0 6px">Hair color</p><div class="swatches">${PX.HAIRC.map((c, i) => `<button style="background:${c}" class="${L.k === i ? 'on' : ''}" data-k="${i}" aria-label="Hair color ${i + 1}"></button>`).join('')}</div>
    <p class="px" style="font-size:13px;margin:12px 0 6px">Suit</p><div class="swatches">${PX.SUIT.map((c, i) => `<button style="background:${c}" class="${L.c === i ? 'on' : ''}" data-c="${i}" aria-label="Suit color ${i + 1}"></button>`).join('')}</div>
    <p><a class="btn alt" href="#shop" style="text-decoration:none">🛒 Pro Shop: jerseys, kicks, hats</a></p><p class="mute" style="font-size:13px">Your agent gets new gear every level: lanyard, clipboard, tie, calculator, whistle, briefcase, blazer, headset, study book, gold badge, watch, shades.</p></div>
   <div class="panel"><h2 class="h2" style="margin-bottom:12px">Badges</h2><div class="badges">${BADGES.map(([id, name, how]) => `<div class="badge ${typeof S.badges[id] === 'string' ? 'got' : ''}"><span class="px">${esc(name)}</span>${esc(how)}</div>`).join('')}</div></div>
   <div class="panel stack"><h2 class="h2">Settings</h2>
    <div class="row"><span style="flex:1">Theme</span><div class="seg"><button class="${S.profile.theme !== 'light' ? 'on' : ''}" data-th="dark">Arena night</button><button class="${S.profile.theme === 'light' ? 'on' : ''}" data-th="light">Day game</button></div></div>
    <div class="row"><span style="flex:1">Music</span><div class="seg">${[['off', 'Off'], ['title', 'Title screen'], ['always', 'Always']].map(([k, t]) => `<button class="${(S.profile.music || 'title') === k ? 'on' : ''}" data-mu="${k}">${t}</button>`).join('')}</div></div>
    <label class="row"><input type="checkbox" id="pSfx" ${S.profile.sfx !== false ? 'checked' : ''} style="width:22px;height:22px"> Sound effects</label>
    <label class="row"><input type="checkbox" id="pTimer" ${S.profile.timer ? 'checked' : ''} style="width:22px;height:22px"> Lightning Round timer on by default</label>
    ${MODE === 'cloud' ? `<label class="row"><input type="checkbox" id="pHide" ${S.profile.hide ? 'checked' : ''} style="width:22px;height:22px"> Hide me from the league</label>` : ''}
    <div class="row"><button class="btn ghost" id="pExport" style="font-size:13px">Copy my progress (JSON)</button><button class="btn ghost" id="pReset" style="font-size:13px">Reset progress…</button></div><div id="pMsg" class="mute" style="font-size:14px"></div>
    ${ME ? `<button class="btn ghost" id="pOut" style="font-size:13px">Log out</button>` : MODE === 'cloud' ? `<button class="btn alt" id="pIn">Create account / Log in</button>` : ''}</div></div>`;
  APP.querySelectorAll('[data-s]').forEach(b => b.onclick = () => set('s', +b.dataset.s));
  APP.querySelectorAll('[data-h]').forEach(b => b.onclick = () => set('h', +b.dataset.h));
  APP.querySelectorAll('[data-k]').forEach(b => b.onclick = () => set('k', +b.dataset.k));
  APP.querySelectorAll('[data-c]').forEach(b => b.onclick = () => set('c', +b.dataset.c));
  APP.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { S.profile.theme = b.dataset.th; save(); header(); viewProfile(); });
  APP.querySelectorAll('[data-mu]').forEach(b => b.onclick = () => { S.profile.music = b.dataset.mu; save(); if (b.dataset.mu === 'always') AR.startMusic('title'); else AR.stopMusic(); viewProfile(); });
  $('pSfx').onchange = e => { S.profile.sfx = e.target.checked; save(); };
  $('pTimer').onchange = e => { S.profile.timer = e.target.checked; save(); };
  const ph = $('pHide'); if (ph) ph.onchange = e => { S.profile.hide = e.target.checked; save(); };
  $('pExport').onclick = async () => { try { await navigator.clipboard.writeText(JSON.stringify(S)); $('pMsg').textContent = 'Copied.'; } catch (e) { $('pMsg').textContent = 'Copy blocked here.'; } };
  let armed = false; $('pReset').onclick = () => { if (!armed) { armed = true; $('pReset').textContent = 'Tap again to erase everything'; return; } const keep = S.profile; S = fresh(); S.profile = keep; save(); viewProfile(); header(); };
  const po = $('pOut'); if (po) po.onclick = logout; const pi = $('pIn'); if (pi) pi.onclick = () => openAuth('signup');
}

/* ================= league ================= */
let leagueTab = 'week', leaguePane = 'standings';
async function viewLeague() {
  APP.innerHTML = `<div class="stack"><h1 class="h1">League</h1><div class="seg" role="tablist"><button data-p="standings" class="${leaguePane === 'standings' ? 'on' : ''}">Standings</button><button data-p="locker" class="${leaguePane === 'locker' ? 'on' : ''}">Locker room</button></div><div id="lg"></div></div>`;
  APP.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { leaguePane = b.dataset.p; LK.open = null; viewLeague(); });
  const box = $('lg');
  const invite = `<div class="row"><button class="btn ghost" id="inv" style="font-size:13px">Copy invite link</button><span class="mute" id="invM" style="font-size:14px"></span></div>`;
  const wire = () => { const b = $('inv'); if (b) b.onclick = async () => { const u = location.origin + location.pathname; try { await navigator.clipboard.writeText(u); $('invM').textContent = 'Copied: ' + u; } catch (e) { $('invM').textContent = u; } }; };
  if (MODE !== 'cloud') { box.innerHTML = `<div class="panel"><p class="big" style="margin:0">The friends league and locker room live on the public site.</p><p class="mute">Open CBA Daily on the web, make an account, and invite friends to compete and trade answers.</p></div>`; return; }
  if (!ME) { box.innerHTML = `<div class="panel stack"><p class="big" style="margin:0">Make an account to join the league.</p><p class="mute" style="margin:0">Compete with friends on weekly XP, and post questions in the locker room for the group to answer. Anything you've done as a guest carries over.</p><div class="row"><button class="btn" id="lgS">Create account</button><button class="btn ghost" id="lgL">Log in</button></div>${invite}</div>`; $('lgS').onclick = () => openAuth('signup'); $('lgL').onclick = () => openAuth('login'); wire(); return; }
  if (leaguePane === 'locker') return viewLocker(box);
  return viewStandings(box, invite, wire);
}

/* ================= private leagues ================= */
const LG = { list: null };
async function loadLeagues() { try { const { data, error } = await SB.rpc('my_leagues'); if (!error) LG.list = data || []; } catch (e) {} return LG.list || []; }
async function viewStandings(box, invite, wire) {
  box.innerHTML = '<p class="mute">Loading…</p>';
  const list = await loadLeagues(); if (!$('lg')) return;
  const active = list.filter(l => l.status === 'active'), pending = list.filter(l => l.status === 'invited');
  let sel = S.profile.league || (active[0] ? String(active[0].id) : 'global');
  if (sel !== 'global' && !active.some(l => String(l.id) === sel)) sel = active[0] ? String(active[0].id) : 'global';
  const cur = active.find(l => String(l.id) === sel);
  box.innerHTML = `${pending.map(l => `<div class="panel row" style="justify-content:space-between;margin-bottom:12px;border-color:var(--gold)"><span><b>@${esc(l.invited_by_name || 'a friend')}</b> invited you to <b>${esc(l.name)}</b></span><span class="row"><button class="btn sm" data-acc="${Number(l.id)}">Accept</button><button class="btn ghost sm" data-dec="${Number(l.id)}">Decline</button></span></div>`).join('')}
   <div class="seg scroll" style="flex-wrap:nowrap"><button data-sel="global" class="${sel === 'global' ? 'on' : ''}">Everyone</button>${active.map(l => `<button data-sel="${Number(l.id)}" class="${sel === String(l.id) ? 'on' : ''}">${esc(l.name)}</button>`).join('')}<button id="lgNew">+ New league</button></div>
   ${cur ? `<div class="panel stack" style="margin-top:12px;gap:10px"><div class="row" style="justify-content:space-between"><h2 class="h2">${esc(cur.name)}</h2><span class="mute">${Number(cur.members)} member${Number(cur.members) === 1 ? '' : 's'}</span></div>
     <form id="fInv" class="row" style="flex-wrap:nowrap"><input class="inp" id="invU" placeholder="Friend's username" autocomplete="off" autocapitalize="off" aria-label="Friend's username" maxlength="20"><button class="btn sm" type="submit" style="flex:none">Invite</button></form><div id="invMsg" class="mute" style="font-size:14px"></div>
     <div class="row"><button class="btn ghost sm" id="cpJoin">Copy join link</button><span class="mute" id="cpMsg" style="font-size:13px"></span></div></div>` : `<p class="mute" style="font-size:14px;margin:12px 0 0">Everyone with an account. Make a private league to compete with just your friends.</p>`}
   <div class="seg" style="margin-top:12px"><button data-t="week" class="${leagueTab === 'week' ? 'on' : ''}">This week</button><button data-t="all" class="${leagueTab === 'all' ? 'on' : ''}">All-time</button></div>
   <div class="panel" style="margin-top:12px" id="lgT"><p class="mute">Loading…</p></div>
   ${cur ? `<div class="row" style="margin-top:12px"><button class="btn ghost sm" id="lgLeave">${cur.is_owner ? 'Delete league' : 'Leave league'}</button></div>` : invite}`;
  if (!cur) wire();
  box.querySelectorAll('[data-sel]').forEach(b => b.onclick = () => { S.profile.league = b.dataset.sel; save(); viewLeague(); });
  box.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { leagueTab = b.dataset.t; viewLeague(); });
  box.querySelectorAll('[data-acc]').forEach(b => b.onclick = async () => { b.disabled = true; await SB.rpc('respond_invite', { lid: +b.dataset.acc, accept: true }); S.profile.league = b.dataset.acc; save(); viewLeague(); lockerDot(); });
  box.querySelectorAll('[data-dec]').forEach(b => b.onclick = async () => { b.disabled = true; await SB.rpc('respond_invite', { lid: +b.dataset.dec, accept: false }); viewLeague(); lockerDot(); });
  $('lgNew').onclick = newLeague;
  if (cur) {
    const joinUrl = location.origin + location.pathname + '?join=' + encodeURIComponent(cur.code || '');
    $('cpJoin').onclick = async () => { try { await navigator.clipboard.writeText(joinUrl); $('cpMsg').textContent = 'Copied. Anyone with this link can join.'; } catch (e) { $('cpMsg').textContent = joinUrl; } };
    $('invU').oninput = e => { e.target.value = e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''); };
    $('fInv').onsubmit = async e => {
      e.preventDefault(); const u = $('invU').value.trim(); if (!u) return; const m = $('invMsg');
      const { data, error } = await SB.rpc('invite_to_league', { lid: cur.id, uname: u });
      if (error) { m.className = 'err'; m.textContent = error.message || 'Could not invite.'; return; }
      const msg = { invited: `Invite sent to @${u}. They'll see it in their League tab.`, not_found: `No account named @${u}. Send them the join link instead — they'll make an account and land in this league.`, already_member: `@${u} is already in this league.`, already_invited: `@${u} already has a pending invite.` }[data] || 'Done.';
      m.className = data === 'invited' ? 'okmsg' : 'mute'; m.textContent = msg; if (data === 'invited') { $('invU').value = ''; drawTable(); }
    };
    let armed = false; $('lgLeave').onclick = async () => { if (!armed) { armed = true; $('lgLeave').textContent = cur.is_owner ? 'Tap again to delete for everyone' : 'Tap again to leave'; return; }
      if (cur.is_owner) await SB.from('leagues').delete().eq('id', cur.id); else await SB.from('league_members').delete().eq('league_id', cur.id).eq('user_id', ME.id);
      S.profile.league = 'global'; save(); viewLeague(); };
  }
  async function drawTable() {
    let data = null, error = null;
    try { ({ data, error } = cur ? await SB.rpc('league_standings2', { lid: cur.id, wk: weekKey() }) : await SB.rpc('league2', { wk: weekKey() })); if (error) ({ data, error } = cur ? await SB.rpc('league_standings', { lid: cur.id, wk: weekKey() }) : await SB.rpc('league', { wk: weekKey() })); } catch (e) { error = e; }
    if (!$('lgT')) return;
    if (error) { $('lgT').innerHTML = '<p class="mute">Could not load the standings. Try again in a moment.</p>'; return; }
    let rows = Array.isArray(data) ? data.slice() : [];
    const inv = rows.filter(r => r.status === 'invited'); rows = rows.filter(r => r.status !== 'invited');
    if (leagueTab === 'all') rows.sort((a, b) => (b.mastered - a.mastered) || (b.xp - a.xp));
    $('lgT').innerHTML = `<div class="scroll"><table class="lb"><thead><tr><th>#</th><th>Agent</th><th class="n">${leagueTab === 'week' ? 'Week XP' : 'Mastered'}</th><th class="n hide-sm">Streak</th><th class="n hide-sm">Acc.</th><th class="n" title="Shootaround high score">🏀</th></tr></thead><tbody>${rows.map((r, i) => `<tr class="${r.username === ME.username ? 'me' : ''}"><td class="px">${i + 1}</td><td><span class="av" style="display:inline-block">${PX.avatar(String(r.avatar || 's1h0c0k0').replace(/[^a-z0-9]/g, ''), Number(r.level) || 1, '')}</span>@${esc(r.username)} <span class="tag hide-sm">LV ${Number(r.level) || 1}</span></td><td class="n px">${leagueTab === 'week' ? Number(r.xp_week) || 0 : Number(r.mastered) || 0}</td><td class="n hide-sm">${Number(r.streak) || 0}</td><td class="n hide-sm">${r.accuracy == null ? '–' : Number(r.accuracy) + '%'}</td><td class="n px">${Number(r.hoops) || 0}</td></tr>`).join('') || '<tr><td colspan="6" class="mute">No agents yet. Invite a friend.</td></tr>'}${inv.map(r => `<tr style="opacity:.55"><td></td><td>@${esc(r.username)} <span class="tag">invited</span></td><td class="n">–</td><td class="n hide-sm"></td><td class="n hide-sm"></td><td></td></tr>`).join('')}</tbody></table></div><p class="mute" style="font-size:13px;margin:10px 0 0">Weekly XP counts up to 300 per day and resets Monday. Accuracy is shown, not ranked.</p>`;
  }
  drawTable();
}
function newLeague() {
  modal(`<h2 class="h2">New league</h2><form id="fL"><label class="fld"><span>League name</span><input class="inp" id="lN" maxlength="40" required placeholder="e.g. Emerson Agents"></label><div class="err" id="lE" role="alert"></div><button class="btn wide" type="submit">Create league</button></form><p class="mute" style="font-size:14px">Then invite friends by username, or copy the join link and text it to them.</p>`);
  $('fL').onsubmit = async e => {
    e.preventDefault(); const btn = $('fL').querySelector('button[type=submit]'); btn.disabled = true; const name = $('lN').value.trim();
    if (name.length < 3) { $('lE').textContent = 'At least 3 characters.'; btn.disabled = false; return; }
    const { data, error } = await SB.from('leagues').insert({ name }).select('id').single();
    if (error) { $('lE').textContent = /up to 10/.test(error.message) ? error.message : 'Could not create the league.'; btn.disabled = false; return; }
    S.profile.league = String(data.id); save(); closeModal(); leaguePane = 'standings'; if (location.hash !== '#league') location.hash = '#league'; else route();
  };
}
async function joinPending() {
  let code = null; try { code = sessionStorage.getItem('cbaJoin'); } catch (e) {}
  if (!code || MODE !== 'cloud') return;
  if (!ME) { openAuth('signup', "You've been invited to a league. Create an account (or log in) to join it."); return; }
  try { sessionStorage.removeItem('cbaJoin'); } catch (e) {}
  const { data, error } = await SB.rpc('join_league', { join_code: code });
  if (error) { banner(`<p class="px" style="font-size:18px">${esc(error.message || 'That invite link did not work.')}</p>`); return; }
  const l = (data || [])[0]; if (l) { S.profile.league = String(l.league_id); save(); leaguePane = 'standings'; banner(`<div class="p2" style="font-size:16px">LEAGUE JOINED</div><p class="px" style="font-size:20px">${esc(l.league_name)}</p>`); location.hash = '#league'; route(); }
}
(() => { try { const q = new URLSearchParams(location.search); const j = q.get('join'); if (j && /^[a-z0-9]{4,16}$/i.test(j)) { sessionStorage.setItem('cbaJoin', j.toLowerCase()); q.delete('join'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash); } } catch (e) {} })();

/* ================= locker room (discussion) ================= */
const LK = { filter: 'all', lesson: '', open: null, admin: null, poll: null };
const ago = iso => { const s = Math.max(0, (Date.now() - new Date(iso)) / 1000); if (s < 60) return 'just now'; if (s < 3600) return Math.floor(s / 60) + 'm ago'; if (s < 86400) return Math.floor(s / 3600) + 'h ago'; return Math.floor(s / 86400) + 'd ago'; };
const who = p => { p = p || {}; return `<span class="who"><span class="av">${PX.avatar(String(p.avatar || 's1h0c0k0').replace(/[^a-z0-9]/g, ''), Math.min(12, Math.max(1, Number(p.level) || 1)), '')}</span><b>@${esc(p.username || 'agent')}</b><span class="tag">LV ${Math.min(12, Math.max(1, Number(p.level) || 1))}</span></span>`; };
const lessonLabel = id => { const L = LES[id]; return L ? `Day ${esc(L.day)} · ${esc(L.title)}` : ''; };
function forumDay() { const t = today(); if (!S.forum || S.forum.date !== t) S.forum = { date: t, q: 0, r: 0 }; return S.forum; }
async function creditBest() {
  try { const { data } = await SB.rpc('my_best_answers'); const n = Number(data) || 0; const had = C('bestCredited'); if (n > had) { S.counters.bestCredited = n; addXP(20 * (n - had)); addVC(20 * (n - had)); banner(`<div class="p2" style="font-size:16px">BEST ANSWER</div><p class="px" style="font-size:18px">A friend marked your reply as the best answer. +${20 * (n - had)} XP</p>`); checkBadges(); } } catch (e) {}
}
async function lockerDot() {
  if (MODE !== 'cloud' || !ME) return;
  try { const since = S.lastLocker || '1970-01-01T00:00:00Z'; const { count } = await SB.from('threads').select('id', { count: 'exact', head: true }).gt('last_activity', since); const d = $('lgDot'); if (d) { d.hidden = !count; d.textContent = count > 9 ? '9+' : count; } } catch (e) {}
}
async function viewLocker(box) {
  clearInterval(LK.poll);
  if (LK.admin == null) { try { const { data } = await SB.rpc('is_admin'); LK.admin = !!data; } catch (e) { LK.admin = false; } }
  if (LK.open) return viewThread(box, LK.open);
  const opts = LESSONS.map(l => `<option value="${esc(l.id)}" ${LK.lesson === l.id ? 'selected' : ''}>Day ${esc(l.day)} · ${esc(l.title)}</option>`).join('');
  box.innerHTML = `<div class="stack"><div class="panel stack" style="gap:10px"><p class="big" style="margin:0">Stuck on a rule? Ask the league.</p><p class="mute" style="margin:0;font-size:15px">Explaining a rule to someone else is one of the best ways to lock it in. Best answers earn the answerer +20 XP.</p><button class="btn" id="lkNew">Ask a question</button></div>
   <div class="row" style="justify-content:space-between"><div class="seg">${[['all', 'All'], ['open', 'Unanswered'], ['mine', 'Mine']].map(([k, t]) => `<button data-f="${k}" class="${LK.filter === k ? 'on' : ''}">${t}</button>`).join('')}</div><button class="btn ghost" id="lkRef" style="font-size:12px;min-height:44px;padding:8px 12px">Refresh</button></div>
   <select class="inp" id="lkLes" aria-label="Filter by lesson"><option value="">All lessons</option>${opts}</select>
   <div id="lkList" class="stack" style="gap:10px"><p class="mute">Loading…</p></div></div>`;
  $('lkNew').onclick = () => composeThread(LK.lesson);
  $('lkRef').onclick = () => viewLocker(box);
  $('lkLes').onchange = e => { LK.lesson = e.target.value; viewLocker(box); };
  box.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { LK.filter = b.dataset.f; viewLocker(box); });
  let q = SB.from('threads').select('id,title,body,lesson_id,best_reply,reply_count,created_at,last_activity,user_id,profiles(username,avatar,level)').order('last_activity', { ascending: false }).limit(60);
  if (LK.lesson) q = q.eq('lesson_id', LK.lesson);
  if (LK.filter === 'open') q = q.is('best_reply', null);
  if (LK.filter === 'mine') q = q.eq('user_id', ME.id);
  const { data, error } = await q;
  if (!$('lkList')) return;
  if (error) { $('lkList').innerHTML = '<p class="mute">Could not load the locker room. Try Refresh.</p>'; return; }
  S.lastLocker = new Date().toISOString(); saveLocal(); lockerDot(); creditBest();
  $('lkList').innerHTML = (data || []).map(t => `<button class="thread" data-id="${Number(t.id)}"><div class="row" style="justify-content:space-between;gap:6px">${who(t.profiles)}<span class="mute" style="font-size:13px">${ago(t.last_activity)}</span></div><p class="tt">${esc(t.title)}</p>${t.lesson_id && LES[t.lesson_id] ? `<span class="tag">${lessonLabel(t.lesson_id)}</span>` : ''}<div class="row" style="gap:12px;margin-top:6px"><span class="px" style="font-size:12px">${Number(t.reply_count) || 0} repl${Number(t.reply_count) === 1 ? 'y' : 'ies'}</span>${t.best_reply ? '<span class="px" style="font-size:12px;color:var(--ok)">✓ Answered</span>' : '<span class="px" style="font-size:12px;color:var(--salmon)">Open</span>'}</div></button>`).join('') || `<div class="panel"><p class="mute" style="margin:0">${LK.filter === 'all' && !LK.lesson ? 'No questions yet. Be the first: what rule tripped you up?' : 'Nothing here yet.'}</p></div>`;
  $('lkList').querySelectorAll('[data-id]').forEach(b => b.onclick = () => { LK.open = +b.dataset.id; viewLocker(box); });
}
function composeThread(lessonId) {
  if (MODE !== 'cloud') return;
  if (!ME) return openAuth('signup');
  const opts = LESSONS.map(l => `<option value="${esc(l.id)}" ${lessonId === l.id ? 'selected' : ''}>Day ${esc(l.day)} · ${esc(l.title)}</option>`).join('');
  modal(`<h2 class="h2">Ask the league</h2><form id="fT"><label class="fld"><span>Question</span><input class="inp" id="tT" maxlength="140" required placeholder="e.g. Does a sign-and-trade hard-cap the sending team too?"></label><label class="fld"><span>Details (optional)</span><textarea id="tB" maxlength="2000" placeholder="What you think the answer is, or what confused you"></textarea></label><label class="fld"><span>Lesson (optional)</span><select class="inp" id="tL"><option value="">No specific lesson</option>${opts}</select></label><div class="err" id="tE" role="alert"></div><button class="btn wide" type="submit">Post question</button></form><p class="mute" style="font-size:13px">Keep it about the CBA and be kind. Posts are visible to everyone with an account.</p>`);
  $('fT').onsubmit = async e => {
    e.preventDefault(); const btn = $('fT').querySelector('button[type=submit]'); btn.disabled = true;
    const title = $('tT').value.trim(), body = $('tB').value.trim(), lesson_id = $('tL').value || null;
    if (title.length < 3) { $('tE').textContent = 'Give your question a few more words.'; btn.disabled = false; return; }
    const { data, error } = await SB.from('threads').insert({ title, body, lesson_id }).select('id').single();
    if (error) { $('tE').textContent = /Slow down/.test(error.message) ? error.message : 'Could not post. Try again.'; btn.disabled = false; return; }
    const f = forumDay(); if (f.q < 3) { f.q++; addXP(5); } inc('questions'); save(); checkBadges();
    closeModal(); leaguePane = 'locker'; LK.open = data.id; if (location.hash !== '#league') location.hash = '#league'; else route();
  };
}
async function viewThread(box, id) {
  box.innerHTML = `<div class="stack"><button class="link" id="lkBack" style="text-align:left">◀ Locker room</button><div id="th"><p class="mute">Loading…</p></div></div>`;
  $('lkBack').onclick = () => { LK.open = null; clearInterval(LK.poll); viewLocker(box); };
  const [tr, rr] = await Promise.all([
    SB.from('threads').select('id,title,body,lesson_id,best_reply,reply_count,created_at,user_id,profiles(username,avatar,level)').eq('id', id).maybeSingle(),
    SB.from('replies').select('id,body,created_at,user_id,profiles(username,avatar,level),assists(user_id)').eq('thread_id', id).order('created_at', { ascending: true }),
  ]);
  if (!$('th')) return;
  const t = tr.data;
  if (tr.error || !t) { $('th').innerHTML = '<p class="mute">This question was removed or could not load.</p>'; return; }
  const reps = (rr.data || []).slice();
  const mineQ = t.user_id === ME.id;
  const best = reps.find(r => r.id === t.best_reply);
  const ordered = best ? [best, ...reps.filter(r => r !== best)] : reps;
  const repHTML = r => { const n = (r.assists || []).length, gave = (r.assists || []).some(a => a.user_id === ME.id), mine = r.user_id === ME.id;
    return `<div class="reply ${r.id === t.best_reply ? 'best' : ''}">${r.id === t.best_reply ? '<p class="px" style="margin:0 0 6px;font-size:12px;color:var(--ok)">✓ Best answer</p>' : ''}<div class="row" style="justify-content:space-between;gap:6px">${who(r.profiles)}<span class="mute" style="font-size:13px">${ago(r.created_at)}</span></div><p class="body">${esc(r.body)}</p><div class="row" style="gap:8px">
      <button class="btn ghost sm ${gave ? 'on' : ''}" data-as="${Number(r.id)}" ${mine ? 'disabled title="You can\'t assist your own reply"' : ''} aria-pressed="${gave}">🏀 Assist${n ? ' · ' + n : ''}</button>
      ${mineQ && !mine && r.id !== t.best_reply ? `<button class="btn ghost sm" data-best="${Number(r.id)}">Mark best answer</button>` : ''}
      ${mine || LK.admin ? `<button class="btn ghost sm" data-del="${Number(r.id)}">Delete</button>` : ''}</div></div>`; };
  $('th').innerHTML = `<div class="panel stack" style="gap:10px"><div class="row" style="justify-content:space-between;gap:6px">${who(t.profiles)}<span class="mute" style="font-size:13px">${ago(t.created_at)}</span></div><h2 class="h2" style="text-transform:none;letter-spacing:0;font-family:'Atkinson Hyperlegible',sans-serif">${esc(t.title)}</h2>${t.body ? `<p class="body">${esc(t.body)}</p>` : ''}
    ${t.lesson_id && LES[t.lesson_id] ? `<div class="row"><span class="tag">${lessonLabel(t.lesson_id)}</span><button class="link" id="thStudy" style="min-height:44px">Study this lesson</button></div>` : ''}
    ${mineQ || LK.admin ? `<div class="row"><button class="btn ghost sm" id="thDel">Delete question</button></div>` : ''}</div>
   <p class="px" style="margin:6px 0 0;font-size:14px">${reps.length} repl${reps.length === 1 ? 'y' : 'ies'}${mineQ && reps.length && !best ? ' · tap "Mark best answer" on the one that helped' : ''}</p>
   <div class="stack" style="gap:10px">${ordered.map(repHTML).join('') || '<p class="mute">No replies yet. Know the rule? Explain it.</p>'}</div>
   <form id="fR" class="panel stack" style="gap:8px"><label class="fld" style="margin:0"><span>Your answer</span><textarea id="rB" maxlength="2000" required placeholder="Explain it like you're telling a client. Cite the lesson or cbaguide.com if you can."></textarea></label><div class="err" id="rE" role="alert"></div><button class="btn" type="submit">Post reply</button></form>`;
  const reload = () => viewThread(box, id);
  const st = $('thStudy'); if (st) st.onclick = () => startLesson(t.lesson_id);
  const td = $('thDel'); if (td) { let armed = false; td.onclick = async () => { if (!armed) { armed = true; td.textContent = 'Tap again to delete'; return; } const { error } = await SB.from('threads').delete().eq('id', id); if (!error) { LK.open = null; viewLocker(box); } }; }
  $('th').querySelectorAll('[data-del]').forEach(b => { let armed = false; b.onclick = async () => { if (!armed) { armed = true; b.textContent = 'Tap again'; return; } await SB.from('replies').delete().eq('id', +b.dataset.del); reload(); }; });
  $('th').querySelectorAll('[data-as]').forEach(b => b.onclick = async () => { b.disabled = true; const rid = +b.dataset.as; if (b.getAttribute('aria-pressed') === 'true') await SB.from('assists').delete().eq('reply_id', rid).eq('user_id', ME.id); else await SB.from('assists').insert({ reply_id: rid }); reload(); });
  $('th').querySelectorAll('[data-best]').forEach(b => b.onclick = async () => { b.disabled = true; const { error } = await SB.from('threads').update({ best_reply: +b.dataset.best }).eq('id', id); if (error) { b.disabled = false; return; } reload(); });
  $('fR').onsubmit = async e => {
    e.preventDefault(); const btn = $('fR').querySelector('button[type=submit]'); const body = $('rB').value.trim(); if (!body) return; btn.disabled = true;
    const { error } = await SB.from('replies').insert({ thread_id: id, body });
    if (error) { $('rE').textContent = /Slow down/.test(error.message) ? error.message : 'Could not post. Try again.'; btn.disabled = false; return; }
    const f = forumDay(); if (f.r < 5) { f.r++; addXP(5); } inc('replies'); save(); checkBadges(); reload();
  };
  clearInterval(LK.poll);
  LK.poll = setInterval(async () => { if (!$('fR') || document.hidden) { if (!$('fR')) clearInterval(LK.poll); return; } if ($('rB').value) return; const { count } = await SB.from('replies').select('id', { count: 'exact', head: true }).eq('thread_id', id); if (count !== reps.length && $('fR') && !$('rB').value) reload(); }, 20000);
}

/* ================= sync ================= */
const CLOUD = { url: 'https://mfuoapgbqzgucwhkwijt.supabase.co', key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1mdW9hcGdicXpndWN3aGt3aWp0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY5MjM4NzksImV4cCI6MjExMjQ5OTg3OX0.L7HcOw7vCjqX8Kcy9UoKfsdjktVrnkc2JW2NewJXV_I' };
let REF = null, ready = false, busy = false, again = false, pushT = null, MODE = 'local', SB = null, ME = null;
const syncMsg = t => { const el = $('sync'); if (el) el.textContent = t; };
function mergeState(a, b) {
  if (!b || b.v !== 2) return a;
  const base = (b.xp || 0) > (a.xp || 0) ? b : a, other = base === a ? b : a;
  const d = fresh(), m = Object.assign(d, JSON.parse(JSON.stringify(base)));
  for (const k of ['streak', 'profile', 'rev', 'stats']) m[k] = Object.assign({}, fresh()[k], m[k] || {});
  for (const k of ['xpDay', 'lessons', 'concepts', 'bosses', 'badges', 'counters', 'notes']) if (!m[k] || typeof m[k] !== 'object') m[k] = {};
  for (const [id, c] of Object.entries(other.concepts || {})) { const x = m.concepts[id]; if (!x || (c.reps || 0) > (x.reps || 0) || ((c.reps || 0) === (x.reps || 0) && (c.box || 0) > (x.box || 0))) m.concepts[id] = c; }
  for (const [id, l] of Object.entries(other.lessons || {})) { const x = m.lessons[id]; if (!x) m.lessons[id] = l; else { x.done = x.done || l.done; x.quick = x.quick || l.quick; x.score = Math.max(x.score || 0, l.score || 0); x.seen = [...new Set([...(x.seen || []), ...(l.seen || [])])]; x.doneDate = x.doneDate || l.doneDate; x.quickDate = x.quickDate || l.quickDate; x.res = Object.assign({}, l.res || {}, x.res || {}); } }
  for (const [w, bo] of Object.entries(other.bosses || {})) { const x = m.bosses[w]; if (!x) m.bosses[w] = bo; else { x.won = x.won || bo.won; x.firstTry = x.firstTry || bo.firstTry; x.attempts = Math.max(x.attempts || 0, bo.attempts || 0); if ((bo.lastDate || '') > (x.lastDate || '')) x.lastDate = bo.lastDate; } }
  for (const [k, v] of Object.entries(other.badges || {})) if (!m.badges[k]) m.badges[k] = v;
  for (const [k, v] of Object.entries(other.counters || {})) m.counters[k] = Math.max(m.counters[k] || 0, v);
  for (const [k, v] of Object.entries(other.xpDay || {})) m.xpDay[k] = Math.max(m.xpDay[k] || 0, v);
  for (const [k, v] of Object.entries(other.notes || {})) if (v && v.length > (m.notes[k] || '').length) m.notes[k] = v;
  const sa = m.streak, sb = other.streak || {}; if ((sb.last || '') > (sa.last || '')) { m.streak = Object.assign({}, fresh().streak, sb, { best: Math.max(sa.best || 0, sb.best || 0) }); } else m.streak.best = Math.max(sa.best || 0, sb.best || 0);
  if ((other.stats || {}).total > (m.stats || {}).total) m.stats = other.stats;
  const ra = m.rev, rb = other.rev || {}; if (rb.date && rb.date === ra.date) ra.n = Math.max(ra.n || 0, rb.n || 0); else if ((rb.date || '') > (ra.date || '')) m.rev = Object.assign({}, rb);
  return m;
}
function pubStats() { const st = S.streak, stats = S.stats || {}, total = Math.max(0, Math.floor(+stats.total || 0)); return { learned: lessonsDone(), mastered: Math.min(500, masteredN()), streak: shownStreak(), streak_last: /^\d{4}-\d{2}-\d{2}$/.test(st.last || '') ? st.last : null, correct: Math.max(0, Math.min(Math.floor(+stats.right || 0), total)), total, xp: Math.max(0, Math.floor(+S.xp || 0)), xp_week: Math.max(0, Math.min(2100, Math.floor(xpWeek() || 0))), week_key: weekKey(), level: levelOf(S.xp)[0], avatar: String((S.profile && S.profile.look) || '').replace(/[^a-z0-9]/g, '').slice(0, 12), hidden: !!(S.profile && S.profile.hide), hoops: Math.min(5000, Math.max(0, Math.floor((S.hoops && S.hoops.best) || 0))) }; }
// progress.state must stay under 200000 bytes; notes are the only unbounded part, so shrink them in the synced copy if needed
function remoteState() {
  const bytes = o => new Blob([JSON.stringify(o)]).size;
  if (bytes(S) < 190000) return S;
  const c = JSON.parse(JSON.stringify(S)); for (const k of Object.keys(c.notes || {})) c.notes[k] = String(c.notes[k]).slice(0, 80);
  if (bytes(c) >= 190000) c.notes = {};
  return c;
}
function queuePush() { if (!ready) return; clearTimeout(pushT); pushT = setTimeout(push, 1500); }
async function writeRemote() {
  if (MODE === 'claude') return REF.set(JSON.parse(JSON.stringify(S)));
  if (MODE === 'cloud' && ME) { const { error } = await SB.from('progress').upsert(Object.assign({ user_id: ME.id, state: remoteState(), updated_at: new Date().toISOString() }, pubStats())); if (error) throw error; }
}
async function readRemote() {
  if (MODE === 'claude') { const snap = await REF.get(); return { exists: snap.exists, cached: !!(snap.metadata && snap.metadata.fromCache), data: snap.exists ? snap.data() : null }; }
  const { data, error } = await SB.from('progress').select('state').eq('user_id', ME.id).maybeSingle(); if (error) throw error;
  const st = data && data.state; return { exists: !!(st && st.v === 2), cached: false, data: st };
}
async function push() { if (!ready) return; if (busy) { again = true; return; } busy = true; syncMsg('Saving…'); try { await writeRemote(); syncMsg(MODE === 'cloud' && ME ? 'Saved to @' + ME.username : 'Synced across devices'); } catch (e) { syncMsg('Saved on this device (sync failed)'); } finally { busy = false; if (again) { again = false; push(); } } }
// re-render after a sync without closing an open modal (e.g. the password-reset form opened from a recovery link)
let staleView = false;
function refresh() { if (RUN) return; if (!$('modal').hidden) { staleView = true; header(); return; } route(); }
async function pull() {
  if (MODE === 'local' || (MODE === 'cloud' && !ME)) return;
  const t = setTimeout(() => syncMsg('Sync is slow, saving on this device'), 10000);
  try { const r = await readRemote(); clearTimeout(t); if (r.exists) { S = mergeState(S, r.data); saveLocal(); ready = true; refresh(); push(); } else if (!r.cached) { ready = true; push(); } else syncMsg('Offline, saving on this device'); }
  catch (e) { clearTimeout(t); syncMsg('Saved on this device (sync unavailable)'); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && !RUN) pull(); });
async function initClaude() { try { const db = await window.claude.use('db'), user = await window.claude.use('user'); if (!db || !user) { syncMsg('Saving on this device'); return; } const id = await user.id(); if (!id) { syncMsg('Saving on this device'); return; } MODE = 'claude'; REF = db.collection('data/users/' + id).doc('progress2'); await pull(); } catch (e) { syncMsg('Saving on this device'); } }
function initCloud() {
  if (!window.supabase) { syncMsg('Guest: saving on this device'); return; }
  MODE = 'cloud'; SB = window.supabase.createClient(CLOUD.url, CLOUD.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  $('acctBtn').hidden = false; syncMsg('Guest: saving on this device');
  SB.auth.onAuthStateChange((ev, session) => { setTimeout(() => { if (ev === 'PASSWORD_RECOVERY') openAuth('reset'); onSession(session); }, 0); });
}
async function onSession(session) {
  if (!session) { if (ME) { ME = null; ready = false; } acctBtn(); syncMsg('Guest: saving on this device'); setTimeout(joinPending, 300); return; }
  if (ME && ME.id === session.user.id) return;
  let uname = null; try { const { data } = await SB.from('profiles').select('username').eq('id', session.user.id).maybeSingle(); uname = data && data.username; } catch (e) {}
  ME = { id: session.user.id, username: uname || 'agent', email: session.user.email }; acctBtn();
  if (/access_token|error_description|type=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search + '#today');
  await pull(); refresh(); lockerDot(); joinPending();
}
async function logout() { await SB.auth.signOut(); ME = null; ready = false; const keep = S.profile; S = fresh(); S.profile = keep; saveLocal(); closeModal(); location.hash = '#today'; route(); }
function acctBtn() { const b = $('acctBtn'); if (b) b.textContent = ME ? '@' + ME.username : 'Sign up'; }
$('acctBtn').onclick = () => (ME ? (location.hash = '#profile') : openAuth('signup'));

/* ================= auth modal ================= */
const fld = (id, label, type, extra) => `<label class="fld"><span>${label}</span><input class="inp" id="${id}" type="${type}" ${extra || ''}></label>`;
function openAuth(mode, note) {
  const H = {
    signup: `<h2 class="h2">Join the league</h2><p class="mute" style="font-size:15px">Save progress to an account, play on any device and compete with friends. Guest progress carries over.</p><form id="fA">${fld('uN', 'Username', 'text', 'autocomplete="username" maxlength="20" required')}<p class="mute" style="font-size:13px;margin:0">3–20 lowercase letters, numbers or _. Friends see this.</p>${fld('uE', 'Email', 'email', 'autocomplete="email" required')}${fld('uP', 'Password', 'password', 'autocomplete="new-password" minlength="8" required')}<div class="err" id="aE" role="alert"></div><button class="btn wide" type="submit">Create account</button></form><p class="mute" style="font-size:14px">Have one? <button class="link" data-m="login">Log in</button></p>`,
    login: `<h2 class="h2">Log in</h2><form id="fA">${fld('uE', 'Email', 'email', 'autocomplete="email" required')}${fld('uP', 'Password', 'password', 'autocomplete="current-password" required')}<div class="err" id="aE" role="alert"></div><button class="btn wide" type="submit">Log in</button></form><p class="mute" style="font-size:14px"><button class="link" data-m="forgot">Forgot password?</button> · <button class="link" data-m="signup">New account</button></p>`,
    forgot: `<h2 class="h2">Reset password</h2><form id="fA">${fld('uE', 'Email', 'email', 'autocomplete="email" required')}<div class="err" id="aE" role="alert"></div><button class="btn wide" type="submit">Send reset link</button></form><p><button class="link" data-m="login">Back to log in</button></p>`,
    reset: `<h2 class="h2">New password</h2><form id="fA">${fld('uP', 'New password', 'password', 'autocomplete="new-password" minlength="8" required')}<div class="err" id="aE" role="alert"></div><button class="btn wide" type="submit">Save password</button></form>`,
  };
  modal((note ? `<p class="note" style="margin:0 0 12px">${esc(note)}</p>` : '') + H[mode]);
  $('mbox').querySelectorAll('[data-m]').forEach(b => b.onclick = () => openAuth(b.dataset.m, note));
  const err = (t, ok) => { const e = $('aE'); e.className = ok ? 'okmsg' : 'err'; e.textContent = t; };
  const f = $('fA'), btn = f.querySelector('button[type=submit]');
  const un = $('uN'); if (un) un.oninput = e => { e.target.value = e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''); };
  f.onsubmit = async e => {
    e.preventDefault(); btn.disabled = true; err('');
    try {
      if (mode === 'signup') {
        const u = $('uN').value.trim(); if (!/^[a-z0-9_]{3,20}$/.test(u)) throw new Error('Username must be 3–20 lowercase letters, numbers or underscores.');
        const { data: free, error: e1 } = await SB.rpc('username_available', { name: u }); if (e1) throw e1; if (!free) throw new Error('That username is taken.');
        const { data, error } = await SB.auth.signUp({ email: $('uE').value.trim(), password: $('uP').value, options: { data: { username: u }, emailRedirectTo: location.origin + location.pathname } });
        if (error) throw error; if (!data.session) err('Account created. Check your email to confirm it, then log in.', true); else closeModal();
      } else if (mode === 'login') {
        const { error } = await SB.auth.signInWithPassword({ email: $('uE').value.trim(), password: $('uP').value });
        if (error) throw new Error(/confirm/i.test(error.message) ? 'Confirm your email first, then log in.' : 'Wrong email or password.'); closeModal();
      } else if (mode === 'forgot') {
        const { error } = await SB.auth.resetPasswordForEmail($('uE').value.trim(), { redirectTo: location.origin + location.pathname }); if (error) throw error; err('If that email has an account, a reset link is on its way.', true);
      } else if (mode === 'reset') {
        const { error } = await SB.auth.updateUser({ password: $('uP').value }); if (error) throw error; err('Password updated.', true); setTimeout(closeModal, 900);
      }
    } catch (x) { err(x.message || 'Something went wrong. Try again.'); } finally { btn.disabled = false; }
  };
  const first = $('mbox').querySelector('input'); if (first) setTimeout(() => first.focus(), 40);
}

/* ================= router ================= */
const VIEWS = { arcade: () => AR.viewTitle(APP), hoops: () => AR.viewHoops(APP), shop: () => { AR.resetShop(); AR.viewShop(APP); }, today: viewToday, review: viewReview, cards: viewCards, league: viewLeague, more: viewMore, map: viewMap, tools: viewTools, profile: viewProfile };
const TAB = { arcade: 'today', hoops: 'today', shop: 'more', today: 'today', review: 'review', cards: 'cards', league: 'league', more: 'more', map: 'more', tools: 'more', profile: 'more' };
function route() {
  if (RUN) return;
  let h = location.hash.slice(1) || 'today'; if (!VIEWS[h]) h = 'today';
  document.body.classList.remove('focus'); if (!$('modal').hidden) closeModal(); APP.onkeydown = null;
  if (h !== 'hoops') AR.endGame(); if (h !== 'arcade' && h !== 'hoops') { if ((S.profile.music || 'title') === 'always') AR.startMusic('title'); else AR.stopMusic(); } S.lastSeen = Date.now();
  document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.t === TAB[h]));
  if (h !== 'league') clearInterval(LK.poll);
  VIEWS[h](); header(); window.scrollTo(0, 0); if (h === 'today') lockerDot();
}
window.addEventListener('hashchange', () => { if (RUN) { const o = RUN; RUN = null; document.body.classList.remove('focus'); o.onExit && o.onExit(o); } route(); });
document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === (location.hash || '#today') && !RUN) { e.preventDefault(); route(); } });
const AR = window.ARCADE_FACTORY({ getS: () => S, save, $, esc, PX, level: () => levelOf(S.xp)[0], tokens: () => S.tokens || 0, useToken, gameVCLeft, gameVC, spendVC, banner, header, route, onGame: () => { save(); }, onBuy: () => checkBadges() });
(() => { const h = location.hash.slice(1); if ((!h || h === 'today') && (!S.lastSeen || Date.now() - S.lastSeen > 2 * 3600e3)) history.replaceState(null, '', location.pathname + location.search + '#arcade'); })();
document.addEventListener('visibilitychange', () => { if (document.hidden) { S.lastSeen = Date.now(); saveLocal(); if ((S.profile.music || 'title') !== 'off') AR.stopMusic(); } });
header(); route();
if (window.claude && window.claude.use) initClaude(); else initCloud();
}
