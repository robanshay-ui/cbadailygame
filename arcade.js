/* CBA Daily — arcade layer: original chiptune music + sfx, title screen, Shootaround mini game, Pro Shop.
   All music is composed here (no samples); all art is original pixel art from pixel.js. */
window.ARCADE_FACTORY = function (X) {
  'use strict';
  const { $, esc, PX } = X;
  const S = () => X.getS();

  /* ================= audio ================= */
  const AU = { ctx: null, master: null, music: null, timer: null, step: 0, next: 0, song: null, noise: null };
  function ac() {
    if (!AU.ctx) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      try { AU.ctx = new C(); } catch (e) { return null; }
      AU.master = AU.ctx.createGain(); AU.master.gain.value = 0.5; AU.master.connect(AU.ctx.destination);
      AU.music = AU.ctx.createGain(); AU.music.gain.value = 0.12; AU.music.connect(AU.master);
      const len = AU.ctx.sampleRate * 0.5, buf = AU.ctx.createBuffer(1, len, AU.ctx.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1; AU.noise = buf;
    }
    if (AU.ctx.state === 'suspended') AU.ctx.resume().catch(() => {});
    return AU.ctx;
  }
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  function tone(dest, type, freq, t, dur, vol, slide) {
    const c = AU.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.03);
  }
  function hit(dest, t, dur, vol, hp) {
    const c = AU.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = AU.noise; f.type = 'highpass'; f.frequency.value = hp; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest); s.start(t); s.stop(t + dur + 0.02);
  }
  // Original 4-bar loop in A minor (Am – F – C – G), 16th-note steps.
  const LEAD = [69,0,72,0,76,0,74,72, 71,0,69,0,67,0,69,0, 72,0,76,0,79,0,77,76, 74,0,72,0,71,0,0,0, 69,0,72,0,76,0,79,0, 81,0,79,76,74,0,72,0, 71,0,72,0,74,0,76,0, 72,0,71,0,69,0,0,0];
  const ROOT = [45, 41, 48, 43];
  const DRUM = 'k...h.h.s...h.hh';
  const SONGS = { title: { bpm: 128, tr: 0 }, game: { bpm: 156, tr: 2 } };
  function startMusic(name) {
    if (S().profile.music === 'off') return stopMusic();
    if (!ac()) return;
    if (AU.song === name && AU.timer) return;
    stopMusic(); AU.song = name; AU.step = 0; AU.next = AU.ctx.currentTime + 0.08;
    const sg = SONGS[name], spb = 60 / sg.bpm / 4;
    AU.timer = setInterval(() => {
      if (!AU.ctx) return;
      while (AU.next < AU.ctx.currentTime + 0.15) {
        const i = AU.step % 64, t = AU.next, bar = Math.floor(i / 16);
        const n = LEAD[i]; if (n) tone(AU.music, 'square', mtof(n + sg.tr), t, spb * 1.8, 0.5);
        if (i % 2 === 0) { const r = ROOT[bar] + sg.tr + (i % 4 === 2 ? 12 : 0); tone(AU.music, 'triangle', mtof(r), t, spb * 1.9, 0.9); }
        if (i % 16 === 0 && AU.step >= 64) tone(AU.music, 'square', mtof(ROOT[bar] + 24 + sg.tr), t, spb * 6, 0.18);
        const d = DRUM[i % 16];
        if (d === 'k') tone(AU.music, 'sine', 140, t, 0.12, 1, 45);
        if (d === 's') hit(AU.music, t, 0.12, 0.5, 1800);
        if (d === 'h') hit(AU.music, t, 0.03, 0.25, 7000);
        AU.step++; AU.next += spb;
      }
    }, 25);
  }
  function stopMusic() { clearInterval(AU.timer); AU.timer = null; AU.song = null; }
  function sfx(name) {
    if (S().profile.sfx === false || !ac()) return;
    const t = AU.ctx.currentTime + 0.01, m = AU.master;
    if (name === 'swish') { hit(m, t, 0.18, 0.35, 3500); tone(m, 'square', 660, t, 0.08, 0.12); tone(m, 'square', 990, t + 0.08, 0.12, 0.12); }
    if (name === 'make') { tone(m, 'square', 523, t, 0.07, 0.12); tone(m, 'square', 784, t + 0.07, 0.1, 0.12); }
    if (name === 'rim') { tone(m, 'square', 330, t, 0.06, 0.12, 180); tone(m, 'square', 220, t + 0.06, 0.08, 0.1, 120); }
    if (name === 'miss') tone(m, 'triangle', 200, t, 0.2, 0.2, 90);
    if (name === 'shoot') tone(m, 'square', 300, t, 0.08, 0.08, 600);
    if (name === 'coin') { tone(m, 'square', 988, t, 0.06, 0.12); tone(m, 'square', 1319, t + 0.06, 0.16, 0.12); }
    if (name === 'blip') tone(m, 'square', 880, t, 0.04, 0.08);
    if (name === 'buzz') tone(m, 'sawtooth', 110, t, 0.7, 0.18);
    if (name === 'tick') tone(m, 'square', 1200, t, 0.03, 0.06);
    if (name === 'fire') { [523, 659, 784, 1047].forEach((f, k) => tone(m, 'square', f, t + k * 0.05, 0.08, 0.1)); }
  }

  /* ================= title screen ================= */
  function viewTitle(app) {
    document.body.classList.add('focus');
    const st = S(), lv = X.level();
    app.innerHTML = `<div class="tscreen" id="ts">
      <div class="tsbg">${PX.arena(false)}</div>
      <div class="tsin">
        <div class="tslogo p2">CBA<br>DAILY</div>
        <div class="tssub px">The 91-day cap game</div>
        <div class="tsav">${PX.avatar(st.profile.look, lv, 'Your agent')}</div>
        <div class="tsmenu" role="menu">
          <button class="tsbtn" role="menuitem" data-go="start"><span class="blink">▶</span> Press start</button>
          <button class="tsbtn" role="menuitem" data-go="hoops">🏀 Shootaround <small>best ${Number(st.hoops && st.hoops.best) || 0} · ${X.tokens()} token${X.tokens() === 1 ? '' : 's'}</small></button>
          <button class="tsbtn" role="menuitem" data-go="shop">🛒 Pro Shop <small>${(st.vc || 0).toLocaleString()} VC</small></button>
          <button class="tsbtn" role="menuitem" data-go="music">♪ Music: <span id="tsMu">${st.profile.music === 'off' ? 'Off' : 'On'}</span></button>
        </div>
        <p class="tshint px" id="tsHint">${st.profile.music === 'off' ? '' : 'Tap anywhere for sound'}</p>
      </div></div>`;
    const go = k => {
      sfx('blip');
      if (k === 'start') { stopMusicIfTitleOnly(); document.body.classList.remove('focus'); location.hash = '#today'; X.route(); }
      if (k === 'hoops') { location.hash = '#hoops'; }
      if (k === 'shop') { stopMusicIfTitleOnly(); location.hash = '#shop'; }
      if (k === 'music') { st.profile.music = st.profile.music === 'off' ? 'title' : 'off'; X.save(); $('tsMu').textContent = st.profile.music === 'off' ? 'Off' : 'On'; if (st.profile.music === 'off') stopMusic(); else startMusic('title'); $('tsHint').textContent = ''; }
    };
    app.querySelectorAll('[data-go]').forEach(b => b.onclick = e => { e.stopPropagation(); go(b.dataset.go); });
    $('ts').addEventListener('pointerdown', () => { if (st.profile.music !== 'off') { startMusic('title'); const h = $('tsHint'); if (h) h.textContent = ''; } }, { once: true });
    const btns = [...app.querySelectorAll('.tsbtn')]; let k = 0; btns[0].focus();
    app.onkeydown = e => {
      if (e.key === 'ArrowDown') { k = (k + 1) % btns.length; btns[k].focus(); sfx('blip'); e.preventDefault(); }
      if (e.key === 'ArrowUp') { k = (k - 1 + btns.length) % btns.length; btns[k].focus(); sfx('blip'); e.preventDefault(); }
    };
    if (st.profile.music !== 'off') startMusic('title'); // works if the browser already allows audio
  }
  function stopMusicIfTitleOnly() { if (S().profile.music !== 'always') stopMusic(); }

  /* ================= Shootaround ================= */
  let G = null;
  function viewHoops(app) {
    document.body.classList.add('focus');
    const st = S(); st.hoops = st.hoops || { best: 0, plays: 0 };
    app.innerHTML = `<div class="strip"><div class="in"><button class="x" id="hX" aria-label="Back">✕</button><span class="px" style="color:#F6F7EA;flex:1">Shootaround</span><span class="px" style="color:#FEE79F" id="hHud"></span></div></div>
     <div class="stage" style="padding-bottom:40px"><div class="court"><canvas id="hc" width="320" height="180" aria-label="Basketball shooting game"></canvas><div class="hover" id="hOv"></div></div>
     <button class="btn wide" id="hShoot" style="margin-top:12px;min-height:64px;font-size:20px" disabled>Shoot</button>
     <p class="mute" style="font-size:14px;text-align:center;margin:8px 0 0">Tap Shoot (or the court, or press Space) when the marker is in the gold zone. Hit 3 in a row to catch fire.</p></div>`;
    $('hX').onclick = () => { endGame(true); if (S().profile.music !== 'always') stopMusic(); location.hash = '#arcade'; };
    menu();
  }
  function menu(last) {
    const st = S(), ov = $('hOv'); if (!ov) return;
    const tk = X.tokens(), cap = X.gameVCLeft();
    ov.hidden = false;
    ov.innerHTML = `<div class="hpanel">${last ? `<div class="p2" style="font-size:18px;color:#FEE79F">${last.score} PTS</div><p class="px" style="margin:6px 0">${last.newBest ? 'NEW HIGH SCORE!' : 'Best: ' + st.hoops.best}${last.ranked ? ` · +${last.vc} VC` : ' · practice'}</p>` : `<div class="p2" style="font-size:16px;color:#FEE79F">SHOOTAROUND</div><p class="px" style="margin:6px 0">High score: ${st.hoops.best}</p>`}
      <button class="btn wide" id="hRank" ${tk ? '' : 'disabled'}>Ranked run · ${tk} token${tk === 1 ? '' : 's'}</button>
      <p class="mute" style="font-size:13px;margin:4px 0 8px">${tk ? `Counts for your high score and league. Earns VC (${cap} left today).` : 'Out of tokens. Earn more: finish a lesson, a review session or a boss.'}</p>
      <button class="btn ghost wide" id="hPrac">Practice (free)</button></div>`;
    $('hRank').onclick = () => { if (!X.useToken()) return; start(true); };
    $('hPrac').onclick = () => start(false);
    const sb = $('hShoot'); if (sb) sb.disabled = true;
    hud();
  }
  function hud() { const h = $('hHud'); if (!h) return; h.textContent = G && G.on ? `${G.score} PTS · ${Math.ceil(G.t)}s${G.combo >= 3 ? ' · 🔥' : ''}` : `BEST ${S().hoops.best}`; }
  function solveV(dx, dy, th, g) { const c = Math.cos(th), den = 2 * c * c * (dx * Math.tan(th) - dy); return den > 0 ? Math.sqrt(g * dx * dx / den) : 300; }
  function start(ranked) {
    const cv = $('hc'); if (!cv) return;
    $('hOv').hidden = true;
    if (S().profile.music !== 'off') startMusic('game');
    const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(PX.avatar(S().profile.look, X.level(), '').replace('<svg ', '<svg width="64" height="76" '));
    const r = PX.rng(Date.now() & 0xffff);
    const crowd = []; for (let i = 0; i < 260; i++) crowd.push([Math.floor(r() * 320), 6 + Math.floor(r() * 26) * 3, ['#2A1F5C', '#3a2b7a', '#4a3896', '#7A2333', '#c9a24a', '#1e1645'][Math.floor(r() * 6)]]);
    G = { on: true, ranked, t: 40, score: 0, combo: 0, made: 0, shots: 0, phase: 0, speed: 1, ball: null, img, crowd, msg: null, lastTick: 41, hx: 250, hy: 86, baseX: 250, pc: 0.5, w: 0.16, fire: false };
    newHoop();
    const sb = $('hShoot'); sb.disabled = false; sb.onclick = shoot;
    cv.onpointerdown = e => { e.preventDefault(); shoot(); };
    document.onkeydown = e => { if (!G || !G.on) return; if (e.code === 'Space' || e.key === 'Enter') { e.preventDefault(); shoot(); } };
    let last = performance.now();
    const loop = now => { if (!G || !G.on) return; const dt = Math.min(0.05, (now - last) / 1000); last = now; tick(dt); if (!G || !G.on) return; draw(cv.getContext('2d')); G.raf = requestAnimationFrame(loop); };
    G.raf = requestAnimationFrame(loop);
  }
  function newHoop() {
    const r = Math.random;
    G.baseX = 205 + r() * 80; G.hx = G.baseX; G.hy = 66 + r() * 34;
    G.pc = 0.28 + r() * 0.44; G.w = Math.max(0.06, 0.17 - G.made * 0.006);
    G.period = Math.max(0.65, 1.35 - G.made * 0.035);
  }
  function shoot() {
    if (!G || !G.on || G.ball) return;
    const p = G.meter;
    const th = 0.98, g = 330, x0 = 46, y0 = 104;
    const vReq = solveV(G.hx - x0, y0 - G.hy, th, g);
    const v = vReq * (1 + (p - G.pc) * 0.55);
    G.ball = { x: x0, y: y0, vx: v * Math.cos(th), vy: -v * Math.sin(th), g, p, rim: 0, age: 0 };
    G.shots++; sfx('shoot');
  }
  function resolve(made, swish) {
    const b = G.ball; G.ball = null;
    if (made) {
      G.made++; G.combo++;
      let pts = 2 + (swish ? 1 : 0);
      if (G.combo >= 3) { pts *= 2; if (!G.fire) sfx('fire'); G.fire = true; }
      G.score += pts; sfx(swish ? 'swish' : 'make');
      G.msg = { text: (G.combo >= 3 ? '🔥 ' : '') + (swish ? 'SWISH! +' : '+') + pts, t: 0.9, c: swish ? '#FEE79F' : '#F6F7EA' };
    } else { G.combo = 0; G.fire = false; G.msg = { text: b && b.rim ? 'RIM OUT' : 'MISS', t: 0.7, c: '#FF6B6B' }; sfx(b && b.rim ? 'rim' : 'miss'); }
    newHoop(); hud();
  }
  function tick(dt) {
    G.t -= dt; G.phase += dt;
    if (G.t <= 5 && Math.ceil(G.t) < G.lastTick) { G.lastTick = Math.ceil(G.t); if (G.t > 0) sfx('tick'); }
    if (G.made >= 8) G.hx = G.baseX + Math.sin(G.phase * 1.2) * Math.min(26, 6 + G.made);
    G.meter = (Math.sin(G.phase * Math.PI * 2 / G.period) + 1) / 2;
    if (G.msg) { G.msg.t -= dt; if (G.msg.t <= 0) G.msg = null; }
    const b = G.ball;
    if (b) {
      b.age += dt; const steps = 4;
      for (let k = 0; k < steps; k++) {
        const h = dt / steps; const py = b.y;
        b.vy += b.g * h; b.x += b.vx * h; b.y += b.vy * h;
        const rimL = G.hx - 8, rimR = G.hx + 8, board = G.hx + 11;
        if (b.x > board - 2 && b.y > G.hy - 26 && b.y < G.hy + 4 && b.vx > 0) { b.vx = -b.vx * 0.55; b.x = board - 2; b.rim = 1; sfx('rim'); }
        if (py < G.hy && b.y >= G.hy && b.vy > 0) {
          if (b.x > rimL + 2 && b.x < rimR - 2) { const sw = Math.abs(b.p - G.pc) < G.w * 0.3 && !b.rim; resolve(true, sw); return; }
          if (Math.abs(b.x - rimL) <= 2.5 || Math.abs(b.x - rimR) <= 2.5) { b.vy = -b.vy * 0.45; b.vx *= 0.6; b.rim++; sfx('rim'); if (b.rim > 2) { resolve(false); return; } }
        }
        if (b.y > 175 || b.x > 330 || b.x < -10 || b.age > 3) { resolve(false); return; }
      }
    }
    if (G.t <= 0) { finish(); return; }
    hud();
  }
  function px(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), w, h); }
  function draw(c) {
    c.imageSmoothingEnabled = false;
    px(c, 0, 0, 320, 180, '#0B0E20');
    for (const [x, y, col] of G.crowd) { px(c, x, y, 2, 2, col); }
    px(c, 0, 108, 320, 72, '#C98A4B'); for (let y = 112; y < 180; y += 6) px(c, 0, y, 320, 3, '#A86B35');
    px(c, 0, 108, 320, 1, '#F6F7EA');
    // hoop
    const hx = G.hx, hy = G.hy;
    px(c, hx + 11, hy - 28, 3, 34, '#F6F7EA'); px(c, hx + 12, hy - 12, 1, 8, '#e0662a'); px(c, hx + 14, hy - 4, 10, 2, '#9AA3C7'); px(c, hx + 22, hy - 4, 2, 112 - hy + 4, '#9AA3C7');
    px(c, hx - 8, hy, 17, 2, '#e0662a');
    for (let i = 0; i < 6; i++) { px(c, hx - 7 + i * 3, hy + 2, 1, 8 - Math.abs(2.5 - i), '#F6F7EA'); }
    // shooter
    if (G.img.complete) c.drawImage(G.img, 22, 72, 32, 38);
    // meter
    px(c, 6, 28, 8, 82, '#142834'); const zt = 28 + (1 - G.pc - G.w / 2) * 82; px(c, 6, zt, 8, G.w * 82, '#FEE79F'); px(c, 6, 28 + (1 - G.pc - G.w * 0.15) * 82, 8, Math.max(1, G.w * 0.3 * 82), '#5CE08A');
    if (!G.ball) px(c, 3, 28 + (1 - G.meter) * 82 - 1, 14, 2, '#FF6B6B');
    // ball
    const b = G.ball; if (b) { const col = G.fire ? '#FF6B6B' : '#e07a3a'; px(c, b.x - 3, b.y - 2, 6, 4, col); px(c, b.x - 2, b.y - 3, 4, 6, col); px(c, b.x - 3, b.y, 6, 1, '#0B0E20'); if (G.fire) px(c, b.x - 6, b.y - 1, 3, 2, '#FEE79F'); }
    // hud text
    c.font = '8px "Press Start 2P", monospace'; c.fillStyle = '#F6F7EA'; c.fillText(String(G.score).padStart(3, '0'), 140, 14); c.fillStyle = G.t <= 5 ? '#FF6B6B' : '#FEE79F'; c.fillText(String(Math.max(0, Math.ceil(G.t))).padStart(2, '0'), 296, 14);
    if (G.combo >= 3) { c.fillStyle = '#FF6B6B'; c.fillText('ON FIRE', 128, 28); }
    if (G.msg) { c.fillStyle = G.msg.c; c.fillText(G.msg.text, hx - 40, hy - 36); }
    if (!G.ranked) { c.fillStyle = '#9AA3C7'; c.fillText('PRACTICE', 20, 172); }
  }
  function endGame(silent) { if (G) { G.on = false; cancelAnimationFrame(G.raf); document.onkeydown = null; } if (!silent) {} G = null; }
  function finish() {
    const g = G; endGame(true); sfx('buzz');
    const st = S(); st.hoops = st.hoops || { best: 0, plays: 0 };
    let vc = 0, newBest = false;
    if (g.ranked) { st.hoops.plays++; if (g.score > st.hoops.best) { st.hoops.best = g.score; newBest = true; } vc = X.gameVC(Math.floor(g.score / 2)); }
    X.save(); X.onGame && X.onGame(g.score, g.ranked);
    menu({ score: g.score, ranked: g.ranked, vc, newBest });
    hud();
  }

  /* ================= Pro Shop ================= */
  const CATS = [['top', 'Jerseys & fits'], ['hat', 'Hats'], ['shoes', 'Kicks'], ['acc', 'Gear'], ['bg', 'Backdrops']];
  let shopCat = 'top', tryOn = null, armed = null;
  function owns(slot, i) { const st = S(); return i === 0 || !!(st.owned && st.owned[slot + ':' + i]); }
  function viewShop(app) {
    const st = S(); st.owned = st.owned || {};
    const look = PX.parseLook(st.profile.look);
    const preview = tryOn ? Object.assign({}, look, tryOn) : look;
    const lv = X.level();
    const items = PX.ITEMS[shopCat];
    app.innerHTML = `<div class="stack"><div class="row" style="justify-content:space-between"><h1 class="h1">Pro Shop</h1><span class="p2 gold" style="font-size:16px">${(st.vc || 0).toLocaleString()} VC</span></div>
     <p class="mute" style="margin:0">Earn VC by answering right (combos pay extra), finishing lessons, reviews and bosses, and ranked Shootaround runs.</p>
     <div class="shopTop"><div class="shopAv">${PX.avatar(PX.lookCode(preview), lv, 'Preview of your agent')}</div><div class="stack" style="gap:8px">${tryOn ? '<p class="px gold" style="margin:0">Trying on</p><button class="btn ghost sm" id="shReset">Back to my fit</button>' : '<p class="px" style="margin:0">Your fit</p>'}<p class="mute" style="font-size:13px;margin:0">Tap any item to try it on.</p></div></div>
     <div class="seg scroll" style="flex-wrap:nowrap">${CATS.map(([k, t]) => `<button data-cat="${k}" class="${shopCat === k ? 'on' : ''}">${t}</button>`).join('')}</div>
     <div class="shopGrid">${items.map((it, i) => {
        const own = owns(shopCat, i), eq = look[shopCat] === i, locked = it.lvl && lv < it.lvl, poor = (st.vc || 0) < it.price;
        const pv = Object.assign({}, look, { [shopCat]: i });
        const action = eq ? `<span class="px" style="color:var(--ok);font-size:12px">Equipped</span>` : own ? `<button class="btn sm" data-eq="${i}">Equip</button>` : locked ? `<span class="px mute" style="font-size:12px">🔒 LV ${it.lvl}</span>` : `<button class="btn sm ${armed === shopCat + i ? 'alt' : ''}" data-buy="${i}" ${poor ? 'disabled' : ''}>${armed === shopCat + i ? 'Tap to confirm' : it.price.toLocaleString() + ' VC'}</button>`;
        return `<div class="shopItem ${eq ? 'eq' : ''}" data-try="${i}"><div class="shopMini">${PX.avatar(PX.lookCode(pv), lv, '')}</div><b>${esc(it.name)}</b>${!own && poor && !locked ? `<small class="mute">${(it.price - (st.vc || 0)).toLocaleString()} VC to go</small>` : ''}<div>${action}</div></div>`;
      }).join('')}</div>
     <p class="mute" style="font-size:13px">Jerseys use classic color schemes with original designs; no real team names or logos.</p></div>`;
    app.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { shopCat = b.dataset.cat; armed = null; viewShop(app); });
    app.querySelectorAll('[data-try]').forEach(el => el.onclick = e => { if (e.target.closest('button')) return; tryOn = { [shopCat]: +el.dataset.try }; sfx('blip'); viewShop(app); });
    app.querySelectorAll('[data-eq]').forEach(b => b.onclick = () => { const L = PX.parseLook(st.profile.look); L[shopCat] = +b.dataset.eq; st.profile.look = PX.lookCode(L); tryOn = null; X.save(); X.header(); sfx('blip'); viewShop(app); });
    app.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => {
      const i = +b.dataset.buy, it = items[i];
      if (armed !== shopCat + i) { armed = shopCat + i; viewShop(app); return; }
      armed = null;
      if (!X.spendVC(it.price)) { viewShop(app); return; }
      st.owned[shopCat + ':' + i] = true;
      const L = PX.parseLook(st.profile.look); L[shopCat] = i; st.profile.look = PX.lookCode(L); tryOn = null;
      X.save(); X.header(); sfx('coin'); X.onBuy && X.onBuy();
      X.banner(`<div class="p2" style="font-size:16px">NEW GEAR</div><div style="width:110px;margin:12px auto">${PX.avatar(st.profile.look, lv, '')}</div><p class="px" style="font-size:18px">${esc(it.name)}</p>`);
      viewShop(app);
    });
    const rs = $('shReset'); if (rs) rs.onclick = () => { tryOn = null; viewShop(app); };
  }

  return { viewTitle, viewHoops, viewShop, startMusic, stopMusic, sfx, endGame: () => endGame(true), resetShop: () => { tryOn = null; armed = null; } };
};
