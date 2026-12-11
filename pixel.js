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
  /* shop catalog (indexes are saved in player codes: only append, never reorder) */
  const J = (name, price, c1, c2, n, lvl) => ({ name, price, kind: "jersey", c1, c2, n: n || c2, lvl });
  const ITEMS = {
    hat: [
      { name: "No hat", price: 0 },
      { name: "Red snapback", price: 80, c: "#b8312f" }, { name: "Navy snapback", price: 80, c: "#142a5c" }, { name: "White headband", price: 50, c: "#F6F7EA" },
      { name: "Purple beanie", price: 110, c: "#7C5BC8" }, { name: "Green visor", price: 90, c: "#2f8a4a" }, { name: "Bucket hat", price: 140, c: "#c8a36a" },
      { name: "Gold crown", price: 1500, c: "#FEE79F", lvl: 8 }, { name: "Black snapback", price: 80, c: "#141414" }, { name: "Red headband", price: 50, c: "#b8312f" },
      { name: "Championship hat", price: 600, c: "#F6F7EA", lvl: 6 },
    ],
    top: [
      { name: "Agency suit", price: 0, kind: "suit" },
      J("Purple & Gold", 250, "#55258b", "#FDB927"), J("Celtic Green", 250, "#007A33", "#F6F7EA"), J("Bred (red & black)", 250, "#CE1141", "#141414"),
      J("Pinstripe Black", 300, "#141414", "#F6F7EA"), J("Retro Teal", 300, "#00788C", "#6c3a9b"), J("Showtime Gold", 300, "#FDB927", "#55258b"),
      J("South Beach Black", 300, "#141414", "#F9A01B", "#d13a7a"), J("Orange & Blue", 250, "#F58426", "#006BB6"), J("Powder Blue", 250, "#7fb2e5", "#1d428a"),
      J("Red & Gold", 250, "#860038", "#FDBB30"), J("Space City Red", 250, "#CE1141", "#C4CED4"), J("Purple Desert", 300, "#1D1160", "#E56020"),
      J("Thunder Blue", 250, "#007AC1", "#EF3B24"), J("Silver & Black", 350, "#C4CED4", "#141414"), J("Gold Rings (champions)", 1200, "#FEE79F", "#7A2333", "#7A2333", 9),
      { name: "Gray hoodie", price: 150, kind: "hoodie", c1: "#8a8f9c" }, { name: "Red tracksuit", price: 220, kind: "track", c1: "#b8312f" },
      { name: "Tuxedo", price: 500, kind: "tux", c1: "#141414", lvl: 5 }, { name: "Letterman jacket", price: 400, kind: "letter", c1: "#7A2333", lvl: 3 },
      { name: "Shooting shirt", price: 180, kind: "warmup", c1: "#F6F7EA", c2: "#7C5BC8" },
    ],
    acc: [
      { name: "Nothing", price: 0 },
      { name: "Gold chain", price: 400, lvl: 4 }, { name: "Wristbands", price: 60 }, { name: "Shades", price: 180 },
      { name: "Headphones", price: 220 }, { name: "Game ball", price: 120 }, { name: "Mini trophy", price: 900, lvl: 7 },
      { name: "Arm sleeve", price: 90 }, { name: "Goggles", price: 160 }, { name: "Mic (draft night)", price: 350, lvl: 5 },
    ],
    bg: [
      { name: "No backdrop", price: 0 },
      { name: "Purple glow", price: 120 }, { name: "Sunset", price: 200 }, { name: "Ice", price: 200 }, { name: "Hall of Fame gold", price: 1000, lvl: 9 },
      { name: "Retro court", price: 250 }, { name: "Galaxy", price: 400, lvl: 6 },
    ],
    shoes: [
      { name: "Dress shoes", price: 0, c1: "#2a1a10" },
      { name: "Triple white", price: 150, c1: "#F6F7EA", c2: "#d9dbe8" }, { name: "Bred kicks", price: 220, c1: "#141414", c2: "#CE1141" },
      { name: "Gold rush", price: 300, c1: "#FEE79F", c2: "#a67c1a" }, { name: "Neon volt", price: 220, c1: "#c6f432", c2: "#141414" },
      { name: "Royal purple", price: 220, c1: "#7C5BC8", c2: "#F6F7EA" }, { name: "Cement gray", price: 260, c1: "#c4ced4", c2: "#b8312f" },
    ],
  };
  const SLOTS = ["hat", "top", "acc", "bg", "shoes"];
  const B36 = n => (n || 0).toString(36);
  function parseLook(code) {
    code = String(code || "");
    let L;
    if (code[0] === "v" && code.length >= 5) {
      const d = code.slice(1).split("").map(c => parseInt(c, 36) || 0);
      L = { s: d[0], h: d[1], c: d[2], k: d[3], hat: d[4], top: d[5], acc: d[6], bg: d[7], shoes: d[8] };
    } else {
      const m = /^s(\d)h(\d)c(\d)(?:k(\d))?([0-9a-z])?([0-9a-z])?([0-9a-z])?([0-9a-z])?$/.exec(code) || [];
      const b = x => (x ? parseInt(x, 36) : 0);
      L = { s: +(m[1] || 1), h: +(m[2] || 0), c: +(m[3] || 0), k: +(m[4] || 0), hat: b(m[5]), top: 0, acc: b(m[7]), bg: b(m[8]), shoes: 0 };
    }
    const cl = (v, n) => (Number.isFinite(v) && v >= 0 ? v % n : 0);
    return { s: cl(L.s, SKIN.length), h: cl(L.h, HAIR.length), c: cl(L.c, SUIT.length), k: cl(L.k, HAIRC.length), hat: cl(L.hat, ITEMS.hat.length), top: cl(L.top, ITEMS.top.length), acc: cl(L.acc, ITEMS.acc.length), bg: cl(L.bg, ITEMS.bg.length), shoes: cl(L.shoes, ITEMS.shoes.length) };
  }
  function lookCode(L) { return "v" + [L.s, L.h, L.c, L.k, L.hat, L.top, L.acc, L.bg, L.shoes].map(B36).join(""); }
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
    const T = ITEMS.top[L.top] || ITEMS.top[0];
    const body = T.kind === "suit" ? SUIT[L.c] : T.c1;
    const SH = ITEMS.shoes[L.shoes] || ITEMS.shoes[0];
    const pal = { H: HAIRC[L.k], S: SKIN[L.s], E: "#0B0E20", M: "#7A2333", W: "#F6F7EA", T: "#F2937A", C: body, P: "#0B0E20", B: SH.c1 };
    if (T.kind === "jersey" || T.kind === "hoodie" || T.kind === "warmup") { pal.W = body; pal.T = body; }
    if (T.kind === "tux") pal.T = "#FEE79F";
    if (T.kind === "track") pal.P = body;
    const px = (x, y, c, w = 1, h = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
    let g = "";
    const BG = L.bg;
    if (BG === 1) g += px(0, 0, "#3a2b7a", 16, 19) + px(1, 1, "#7C5BC8", 14, 17) + px(2, 2, "#3a2b7a", 12, 15);
    if (BG === 2) g += px(0, 0, "#e0662a", 16, 7) + px(0, 7, "#F2937A", 16, 6) + px(0, 13, "#7A2333", 16, 6) + px(11, 2, "#FEE79F", 3, 3);
    if (BG === 3) g += px(0, 0, "#9fd8f0", 16, 19) + px(1, 1, "#e8f7ff", 14, 17) + px(3, 3, "#c4ecfb", 2, 2) + px(12, 5, "#c4ecfb", 2, 2);
    if (BG === 4) g += px(0, 0, "#a67c1a", 16, 19) + px(1, 1, "#FEE79F", 14, 17) + px(2, 2, "#e8c75a", 12, 15) + px(1, 1, "#fff6cc", 2, 2) + px(13, 1, "#fff6cc", 2, 2);
    if (BG === 5) { g += px(0, 0, "#C98A4B", 16, 19); for (let y = 2; y < 19; y += 3) g += px(0, y, "#A86B35", 16, 1); g += px(0, 13, "#F6F7EA", 16, 1); }
    if (BG === 6) { g += px(0, 0, "#0b0e2e", 16, 19); [[1, 2], [13, 1], [3, 9], [14, 8], [12, 15], [2, 16], [7, 1], [9, 17]].forEach(([x, y]) => (g += px(x, y, "#F6F7EA"))); g += px(11, 3, "#7C5BC8", 3, 2); }
    g += grid(rows, pal);
    if (T.kind === "jersey") {
      const arms = px(1, 8, pal.S, 1, 3) + px(12, 8, pal.S, 1, 3);
      g += arms + px(2, 7, T.c2, 1, 1) + px(11, 7, T.c2, 1, 1) + px(5, 7, T.c2, 1, 1) + px(9, 7, T.c2, 1, 1) + px(6, 8, T.c2, 3, 1);
      g += px(6, 9, T.n, 1, 3) + px(8, 9, T.n, 1, 3) + px(7, 9, T.n) + px(7, 11, T.n); // number block
      g += px(3, 13, T.c2, 8, 1);
      if (/Pinstripe/.test(T.name)) g += px(3, 9, "#F6F7EA", 1, 4) + px(10, 9, "#F6F7EA", 1, 4);
    }
    if (T.kind === "hoodie") g += px(3, 3, body, 1, 4) + px(11, 3, body, 1, 4) + px(5, 11, "#6d7280", 5, 1) + px(6, 7, "#F6F7EA", 1, 2) + px(8, 7, "#F6F7EA", 1, 2);
    if (T.kind === "track") g += px(2, 7, "#F6F7EA", 1, 6) + px(11, 7, "#F6F7EA", 1, 6) + px(3, 14, "#F6F7EA", 1, 4) + px(10, 14, "#F6F7EA", 1, 4);
    if (T.kind === "tux") g += px(6, 7, "#F6F7EA", 3, 4) + px(6, 7, "#FEE79F", 3, 1) + px(7, 8, "#141414", 1, 3);
    if (T.kind === "letter") g += px(1, 8, "#F6F7EA", 2, 3) + px(11, 8, "#F6F7EA", 2, 3) + px(2, 7, "#F6F7EA", 10, 1) + px(4, 9, "#FEE79F", 2, 2);
    if (T.kind === "warmup") g += px(2, 7, T.c2, 10, 1) + px(2, 10, T.c2, 10, 1) + px(1, 8, T.c2, 1, 3) + px(12, 8, T.c2, 1, 3);
    if (SH.c2) g += px(2, 18, SH.c2, 1, 1) + px(8, 18, SH.c2, 1, 1) + px(4, 18, SH.c2, 1, 1) + px(10, 18, SH.c2, 1, 1);
    const H = ITEMS.hat[L.hat];
    if (L.hat && H) {
      const HC = H.c;
      if ([1, 2, 8].includes(L.hat)) g += px(4, 0, HC, 7, 2) + px(3, 1, HC, 9, 1) + px(9, 2, HC, 5, 1) + px(7, 0, "#F6F7EA");
      if (L.hat === 3 || L.hat === 9) g += px(3, 2, HC, 9, 1);
      if (L.hat === 4) g += px(4, 0, HC, 7, 1) + px(3, 1, HC, 9, 2) + px(3, 2, "#5b3fa0", 9, 1) + px(7, 0, "#FEE79F");
      if (L.hat === 5) g += px(3, 2, HC, 10, 1) + px(10, 3, HC, 3, 1);
      if (L.hat === 6) g += px(4, 0, HC, 7, 2) + px(2, 2, HC, 11, 1) + px(4, 1, "#a8844d", 7, 1);
      if (L.hat === 7) g += px(4, 0, HC) + px(6, 0, HC) + px(8, 0, HC) + px(10, 0, HC) + px(4, 1, HC, 7, 2) + px(6, 1, "#FF6B6B") + px(9, 1, "#5CE08A");
      if (L.hat === 10) g += px(4, 0, HC, 7, 2) + px(3, 1, HC, 9, 1) + px(3, 2, HC, 10, 1) + px(6, 0, "#FEE79F", 3, 1) + px(7, 1, "#7A2333");
    }
    const A = L.acc;
    if (A === 1) g += px(5, 7, "#FEE79F") + px(9, 7, "#FEE79F") + px(6, 8, "#FEE79F", 3, 1) + px(7, 9, "#FEE79F");
    if (A === 2) g += px(1, 11, "#F6F7EA") + px(12, 11, "#F6F7EA") + px(1, 12, "#b8312f") + px(12, 12, "#b8312f");
    if (A === 3) g += px(4, 3, "#0B0E20", 7, 1) + px(5, 3, "#3a3f5c") + px(9, 3, "#3a3f5c");
    if (A === 4) g += px(4, 6, "#0B0E20") + px(10, 6, "#0B0E20") + px(5, 7, "#0B0E20", 5, 1) + px(3, 6, "#b8312f", 1, 2) + px(11, 6, "#b8312f", 1, 2);
    if (A === 5) g += px(13, 12, "#e07a3a", 3, 3) + px(14, 12, "#0B0E20", 1, 3) + px(13, 13, "#0B0E20", 3, 1);
    if (A === 6) g += px(13, 10, "#FEE79F", 3, 2) + px(14, 12, "#FEE79F") + px(13, 13, "#a67c1a", 3, 1);
    if (A === 7) g += px(12, 8, "#141414", 1, 4);
    if (A === 8) g += px(3, 3, "#0B0E20", 9, 1) + px(4, 3, "#7fd3ff", 2, 1) + px(9, 3, "#7fd3ff", 2, 1);
    if (A === 9) g += px(13, 9, "#3a3f5c", 1, 4) + px(13, 8, "#9AA3C7", 2, 2);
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
  return { ITEMS, SLOTS, lookCode, arena, avatar, emblem, emblemFor, emblemForId, boss, hash, rng, SKIN, SUIT, HAIRC, shieldIcon, parseLook };
})();
