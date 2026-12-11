/* CBA Daily — original pixel art, drawn as SVG rect grids. No sprites from other games. */
window.PX = (() => {
  // run-length rows -> rects
  function grid(rows, pal) {
    let s = "";
    rows.forEach((r, y) => {
      let x = 0;
      while (x < r.length) {
        const ch = r[x];
        let w = 1;
        while (x + w < r.length && r[x + w] === ch) w++;
        const c = pal[ch];
        if (c) s += `<rect x="${x}" y="${y}" width="${w}" height="1" fill="${c}"/>`;
        x += w;
      }
    });
    return s;
  }
  const svg = (w, h, inner, cls = "", label = "") =>
    `<svg class="pix ${cls}" viewBox="0 0 ${w} ${h}" ${label ? `role="img" aria-label="${String(label).replace(/[&<>"']/g, m => "&#" + m.charCodeAt(0) + ";")}"` : 'aria-hidden="true"'} xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

  // seeded random
  function rng(seed) { let t = seed >>> 0; return () => { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
  function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  /* ---------- arena ---------- */
  function arena(light) {
    const W = 160, H = 90, r = rng(7);
    const crowdC = light ? ["#b7aee6", "#a79de0", "#c9c2ec", "#9a8fd6"] : ["#2A1F5C", "#3a2b7a", "#1e1645", "#4a3896"];
    const shirt = light ? ["#e98d7a", "#7C5BC8", "#f6f7ea", "#d8b45a"] : ["#7A2333", "#7C5BC8", "#c9a24a", "#3c5a8a"];
    let a = `<rect width="${W}" height="${H}" fill="${light ? "#d9d3f3" : "#0B0E20"}"/>`;
    // tiers
    for (let y = 0; y < 50; y += 5) a += `<rect x="0" y="${y + 4}" width="${W}" height="1" fill="${light ? "#c3bae9" : "#151033"}"/>`;
    let c1 = "", c2 = "";
    for (let y = 4; y < 48; y += 5) {
      for (let x = (y % 2) * 1; x < W; x += 3) {
        if (r() < 0.12) continue;
        const head = crowdC[(r() * crowdC.length) | 0], body = r() < 0.35 ? shirt[(r() * shirt.length) | 0] : crowdC[(r() * crowdC.length) | 0];
        const g = `<rect x="${x}" y="${y}" width="2" height="2" fill="${head}"/><rect x="${x}" y="${y + 2}" width="2" height="2" fill="${body}"/>`;
        if (r() < 0.5) c1 += g; else c2 += g;
      }
    }
    a += `<g>${c1}</g><g class="shimmer">${c2}</g>`;
    // scoreboard
    a += `<rect x="60" y="0" width="40" height="9" fill="#0B0E20"/><rect x="61" y="1" width="38" height="7" fill="#142834"/>`;
    a += `<rect x="63" y="3" width="2" height="3" fill="#FEE79F"/><rect x="66" y="3" width="2" height="3" fill="#FEE79F"/><rect x="92" y="3" width="2" height="3" fill="#F2937A"/><rect x="95" y="3" width="2" height="3" fill="#F2937A"/><rect x="74" y="3" width="12" height="3" fill="#7C5BC8"/>`;
    // spotlights
    a += `<polygon points="30,0 38,0 58,52 10,52" fill="#F6F7EA" opacity="${light ? 0.18 : 0.07}"/><polygon points="122,0 130,0 150,52 102,52" fill="#F6F7EA" opacity="${light ? 0.18 : 0.07}"/>`;
    // court
    const wood = light ? ["#E7C08F", "#D3A26B"] : ["#C98A4B", "#A86B35"];
    for (let y = 50, i = 0; y < H; y += 4, i++) a += `<rect x="0" y="${y}" width="${W}" height="4" fill="${wood[i % 2]}"/>`;
    for (let y = 50; y < H; y += 4) for (let x = (y * 7) % 23; x < W; x += 23) a += `<rect x="${x}" y="${y}" width="1" height="4" fill="${light ? "#c99a62" : "#8e5a2b"}" opacity=".5"/>`;
    const L = light ? "#0B0E20" : "#F6F7EA";
    a += `<rect x="0" y="50" width="${W}" height="1" fill="${L}"/>`;
    // key + circle (pixel ellipse)
    a += `<rect x="60" y="51" width="1" height="16" fill="${L}"/><rect x="99" y="51" width="1" height="16" fill="${L}"/><rect x="60" y="66" width="40" height="1" fill="${L}"/>`;
    for (let t = 0; t < 64; t++) { const ang = (t / 64) * Math.PI * 2; const x = Math.round(80 + Math.cos(ang) * 14), y = Math.round(78 + Math.sin(ang) * 6); a += `<rect x="${x}" y="${y}" width="1" height="1" fill="${L}"/>`; }
    a += `<rect x="74" y="76" width="12" height="4" fill="#7C5BC8" opacity=".55"/>`;
    // crowd silhouettes foreground
    const sil = light ? "#9a8fd6" : "#120d2c";
    for (let x = 0; x < W; x += 9) { const h = 4 + ((x * 13) % 5); a += `<rect x="${x}" y="${H - h}" width="6" height="${h}" fill="${sil}"/><rect x="${x + 1}" y="${H - h - 3}" width="4" height="3" fill="${sil}"/>`; if (x % 27 === 0) a += `<rect x="${x + 5}" y="${H - h - 7}" width="1" height="5" fill="${sil}"/>`; }
    return svg(W, H, a, "", "Pixel night arena with crowd and hardwood court");
  }

  /* ---------- avatar ---------- */
  const SKIN = ["#f1c7a0", "#d9a27a", "#b97a52", "#8d5a3b", "#5e3a24"];
  const HAIRC = ["#1b1410", "#3b2416", "#7a4a22", "#c99a3c", "#9a9a9a"];
  const SUIT = ["#142834", "#7A2333", "#3c3a7a", "#2f5a3a", "#5b5b66"];
  const HAIR = [
    ["....HHHHHHH.....", "...HHHHHHHHH....", "...HH.......H..."],
    ["...HHHHHHHHH....", "..HHHHHHHHHHH...", "..HHH.......HH.."],
    [".....HHHHH......", "....H.......H...", "................"],
  ];
  function parseLook(code) {
    const m = /^s(\d)h(\d)c(\d)(?:k(\d))?$/.exec(code || "") || [];
    return { s: +(m[1] || 1) % SKIN.length, h: +(m[2] || 0) % HAIR.length, c: +(m[3] || 0) % SUIT.length, k: +(m[4] || 0) % HAIRC.length };
  }
  function avatar(code, level = 1, label = "Your agent avatar") {
    const L = parseLook(code);
    const hair = HAIR[L.h];
    const tie = level >= 3 ? "T" : "W";
    const rows = [
      hair[0],
      hair[1],
      "...HSSSSSSSH" + "....",
      "...SSESSSESS....",
      "...SSSSSSSSS....",
      "....SSSMMSSS....",
      ".....SSSSS......",
      "..CCCCW" + tie + "WCCCC....",
      ".CCCCCW" + tie + "WCCCCC...",
      ".CCCCCW" + tie + "WCCCCC...",
      ".CCCCCC" + tie + "CCCCCC...",
      ".SCCCCCCCCCCS...",
      ".SCCCCCCCCCCS...",
      "...CCCCCCCC.....",
      "...PPPPPPPP.....",
      "...PPP..PPP.....",
      "...PPP..PPP.....",
      "...PPP..PPP.....",
      "..BBBB..BBBB....",
    ];
    // fix hair row 2 overlay
    rows[2] = rows[2].split("").map((ch, i) => (hair[2][i] === "H" ? "H" : ch)).join("");
    const pal = { H: HAIRC[L.k], S: SKIN[L.s], E: "#0B0E20", M: "#7A2333", W: "#F6F7EA", T: "#F2937A", C: SUIT[L.c], P: "#0B0E20", B: "#2a1a10" };
    let g = grid(rows, pal);
    const px = (x, y, c, w = 1, h = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
    if (level <= 2) g += px(6, 7, "#FEE79F", 1, 4) + px(5, 10, "#F6F7EA", 2, 2); // lanyard + badge
    if (level >= 7) g += px(5, 7, "#0B0E20", 1, 2) + px(9, 7, "#0B0E20", 1, 2); // blazer lapels
    if (level >= 2 && level <= 5) g += px(0, 11, "#7a4a22", 2, 4) + px(0, 12, "#F6F7EA", 2, 2); // clipboard
    if (level >= 6) g += px(0, 13, "#5a3418", 3, 3) + px(1, 12, "#5a3418", 1, 1); // briefcase
    if (level >= 4 && level <= 8) g += px(13, 11, "#9AA3C7", 2, 3) + px(13, 11, "#5CE08A", 2, 1); // calculator
    if (level >= 9) g += px(13, 11, "#7C5BC8", 3, 3) + px(14, 11, "#F6F7EA", 1, 3); // book
    if (level >= 5) g += px(9, 6, "#FEE79F"); // whistle
    if (level >= 8) g += px(2, 2, "#0B0E20", 1, 3) + px(12, 2, "#0B0E20", 1, 3) + px(12, 5, "#0B0E20", 1, 1) + px(11, 5, "#0B0E20"); // headset
    if (level >= 10) g += px(3, 8, "#FEE79F", 2, 2); // gold badge
    if (level >= 11) g += px(1, 12, "#FEE79F"); // watch
    if (level >= 12) g += px(4, 3, "#0B0E20", 7, 1) + px(1, 7, "#FEE79F", 1, 6) + px(12, 7, "#FEE79F", 1, 6); // shades + gold trim
    return svg(16, 19, g, "", label);
  }

  /* ---------- emblems (12x12) ---------- */
  const EMB = {
    ladder: ["..W......W..", "..WWWWWWWW..", "..W......W..", "..W......W..", "..WWWWWWWW..", "..W......W..", "..W......W..", "..WWWWWWWW..", "..W......W..", "..W......W..", "..WWWWWWWW..", "..W......W.."],
    contract: ["..WWWWWW....", "..W....WW...", "..W.KKK.WW..", "..W......W..", "..W.KKKKK.W.", "..W.......W.", "..W.KKKK..W.", "..W.......W.", "..W.KKKKK.W.", "..W....G..W.", "..W...GGG.W.", "..WWWWWWWWW."],
    coins: ["............", "...GGGGG....", "..GYYYYYG...", "..GGGGGGG...", "..GYYYYYG...", "..GGGGGGG...", ".GGGGGG.....", "GYYYYYYG....", "GGGGGGGG.GG.", "GYYYYYYGGYYG", "GGGGGGGGGGGG", "............"],
    clock: ["...WWWWWW...", "..W......W..", ".W...K....W.", "W....K.....W", "W....K.....W", "W....KKK...W", "W..........W", "W..........W", ".W........W.", "..W......W..", "...WWWWWW...", "............"],
    scale: [".....K......", "..KKKKKKK...", "..K..K..K...", ".KKK.K.KKK..", "KGGGKKKGGGK.", ".KKK.K.KKK..", ".....K......", ".....K......", ".....K......", "...KKKKK....", "..KKKKKKK...", "............"],
    hand: ["............", "..WW....WW..", ".WWWW..WWWW.", "WWWWWWWWWWWW", "WWWKWWWWKWWW", ".WWWKWWKWWW.", "..WWWKKWWW..", "...WWWWWW...", "....WWWW....", "............", "............", "............"],
    ball: ["...KKKKKK...", "..KOOKOOOK..", ".KOOOKOOOOK.", "KOOOOKOOOOOK", "KKKKKKKKKKKK", "KOOOOKOOOOOK", "KOOOOKOOOOOK", ".KOOOKOOOOK.", "..KOOKOOOK..", "...KKKKKK...", "............", "............"],
    trophy: ["GGGGGGGGGGGG", "G.GYYYYYYG.G", "G.GYYYYYYG.G", ".GGYYYYYYGG.", "...GYYYYG...", "....GYYG....", ".....GG.....", ".....GG.....", "....GGGG....", "...KKKKKK...", "...KKKKKK...", "............"],
    whistle: ["............", "............", ".KKKKKKK....", "KWWWWWWWK...", "KWWWWWWWWKKK", "KWWWWWWWWWWK", "KWWWWWWWWKKK", "KWWWWWWWK...", ".KKKKKKK....", "........G...", ".......GGG..", "............"],
    globe: ["...KKKKKK...", "..KBGBBBBK..", ".KBGGGBBBBK.", "KBBGGBBBGBBK", "KBBBBBBGGGBK", "KBBBBBBGGBBK", "KBGGBBBBBBBK", ".KBGGBBBBBK.", "..KBBBBBBK..", "...KKKKKK...", "............", "............"],
    gavel: ["....KKKKK...", "...KKKKKKK..", "...KKKKKKK..", "....KKKKK...", "......K.....", ".....K......", "....K.......", "...K........", "..K.........", ".GGGGGGG....", "GGGGGGGGG...", "............"],
    shield: ["KKKKKKKKKKKK", "KWWWWWWWWWWK", "KWWWWGWWWWWK", "KWWWGGGWWWWK", "KWWWWGWWWWWK", "KWWWWWWWWWWK", ".KWWWWWWWWK.", ".KWWWWWWWWK.", "..KWWWWWWK..", "...KWWWWK...", "....KKKK....", "............"],
  };
  const EMB_ORDER = ["ladder", "contract", "coins", "hand", "clock", "scale", "whistle", "ball", "gavel", "globe", "shield", "trophy"];
  function emblem(name, tint) {
    const rows = EMB[name] || EMB.contract;
    const pal = { W: "#F6F7EA", K: "#0B0E20", G: "#c9a24a", Y: "#FEE79F", O: "#e07a3a", B: "#3c6fb0" };
    if (tint) pal.W = tint;
    return svg(12, 12, grid(rows, pal));
  }
  function emblemFor(week) { return EMB_ORDER[(Math.max(1, week) - 1) % EMB_ORDER.length]; }
  function emblemForId(id) { const keys = EMB_ORDER.filter(k => k !== 'trophy'); return keys[hash(id) % keys.length]; }

  /* ---------- boss sprite (16x16 object monster) ---------- */
  const BOSS = [
    "....KKKKKKKK....", "...KBBBBBBBBK...", "..KBBBBBBBBBBK..", ".KBBWWBBBBWWBBK.", ".KBWKKWBBWKKWBK.", ".KBBWWBBBBWWBBK.", ".KBBBBBBBBBBBBK.", ".KBBKKKKKKKKBBK.",
    ".KBBKRRRRRRKBBK.", ".KBBBKKKKKKBBBK.", "..KBBBBBBBBBBK..", "KKKBBLLLLLLBBKKK", "KBKBBLLLLLLBBKBK", "KK.KBBBBBBBBK.KK", "...KBBK..KBBK...", "...KKKK..KKKK...",
  ];
  const BOSSC = ["#7A2333", "#3c3a7a", "#2f5a3a", "#8a4b1c", "#5b2a6e", "#1f4e6e", "#6e1f3c"];
  function boss(week, label = "Boss") {
    const pal = { K: "#0B0E20", B: BOSSC[(week - 1) % BOSSC.length], W: "#F6F7EA", R: "#FF6B6B", L: "#FEE79F" };
    return svg(16, 16, grid(BOSS, pal), "bossSprite", label);
  }

  function shieldIcon() { return emblem("shield"); }
  return { arena, avatar, emblem, emblemFor, emblemForId, boss, hash, rng, SKIN, SUIT, HAIRC, shieldIcon, parseLook };
})();
