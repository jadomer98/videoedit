// st_yazan.js — the Yazan Motion Graphic look (yazan-motion-graphic skill, Downloads), rebuilt for 16:9 Canvas 2D (no After Effects here).
// Grid-paper table under a camera that never stops · B&W archival prints with white borders · scissor-cut objects with short shadows ·
// cut-paper silhouettes (no real faces) · Cairo Black words landing one by one on their CapCut word · ONE red (#E1251B) for one word per line,
// boxes, marker lines, threads and the disc behind a hero object · designed transitions only (torn-paper wipe, push-through, sheet slide).
// Every start passed in here is a CapCut word start from the part file; durations (the second number of a range) may run on.
'use strict';
const YZ = (() => {
  const RED = '#E1251B', INK = '#111111', PAPER = '#F4F3EF', KRAFT = '#C9B28D', WHITE = '#FFFFFF';
  const CAIRO = "'Cairo'", RUQAA = "'ArefRuqaa'";
  const A = n => IMG('y/' + n);
  ['paper.jpg', 'dark.jpg', 'red.jpg', 't_red.png', 't_black.png', 't_white.png', 't_kraft.png', 't_sheet.png', 't_wipe.png', 'disc.png'].forEach(A);
  ['c_cam', 'c_ticket', 'c_sack', 'c_news', 'c_pins', 'c_box', 'c_cat', 'c_phone', 'c_sugar', 'c_plane', 'c_loupe', 'c_scale', 'c_fork', 'c_book'].forEach(n => A(n + '.png'));
  ['gate', 'redw', 'lake', 'table', 'door', 'map', 'gov', 'web', 'torch', 'pinto', 'cremation1907', 'tavernier1881', 'owlshrine', 'tepee1918', 'panorama1918'].forEach(n => A('f_' + n + '.jpg'));
  const GROUND = { paper: 'paper.jpg', dark: 'dark.jpg', red: 'red.jpg' };
  const inkOn = g => g === 'paper' ? INK : WHITE;

  // ---------- camera: enters on the shot's first word, drifts, follows word-timed keys ----------
  // keys: [[t, cx, cy, z, rot]] (t = CapCut starts; the move runs from one key to the next)
  function cam(c, T, s, keys, fn, mv = 0.8) {
    let k = [960, 540, 1, 0];
    if (keys && keys.length) {
      k = [keys[0][1], keys[0][2], keys[0][3], keys[0][4] || 0];
      for (let i = 1; i < keys.length; i++) {
        const q = keys[i]; if (T < q[0]) break;
        const p = E.io(seg(T, q[0], q[0] + mv)), to = [q[1], q[2], q[3], q[4] || 0];
        k = k.map((v, j) => lerp(v, to[j], p));
      }
    }
    const ent = E.out(seg(T, s.t0, s.t0 + 0.9));
    const dz = lerp(1.09, 1, ent), dr = lerp(-0.018, 0, ent);
    const cx = k[0] + 10 * Math.sin(T * 0.45 + s.t0), cy = k[1] + 6 * Math.sin(T * 0.37 + 1.3);
    const z = k[2] * dz * (1 + 0.008 * Math.sin(T * 0.31)), rot = k[3] + dr + 0.004 * Math.sin(T * 0.23);
    withCam(c, cx, cy, z, fn, rot);
  }
  function ground(c, kind = 'paper') {
    const im = A(GROUND[kind]); c.drawImage(im, -540, -310, 3000, 1700);
  }
  // ---------- arrivals ----------
  // o: x y (centre) w (width) rot t (arrival, a word start) how ('drop'|'left'|'right'|'top'|'bottom'|'snap'|'none') d out (word start) outTo
  function motion(T, o) {
    const d = o.d ?? 0.42; let p = o.t == null ? 1 : seg(T, o.t, o.t + d);
    if (o.t != null && T < o.t) return null;
    let x = o.x, y = o.y, sc = 1, rot = o.rot || 0, al = 1, lift = 0;
    const b = E.back(p), q = E.out(p);
    switch (o.how || 'drop') {
      case 'drop': sc = lerp(1.22, 1, b); al = clamp(p * 4); lift = (1 - q) * 26; break;
      case 'left': x = lerp(o.x - 1500, o.x, b); rot += (1 - q) * -0.22; break;
      case 'right': x = lerp(o.x + 1500, o.x, b); rot += (1 - q) * 0.22; break;
      case 'top': y = lerp(o.y - 1100, o.y, b); rot += (1 - q) * 0.12; break;
      case 'bottom': y = lerp(o.y + 1100, o.y, b); rot += (1 - q) * -0.12; break;
      case 'snap': sc = lerp(0.2, 1, b); al = clamp(p * 5); break;
      case 'fade': al = q; break;
      case 'none': break;
    }
    if (o.out != null && T >= o.out) {
      const u = E.in(seg(T, o.out, o.out + 0.35));
      const to = o.outTo || 'fade';
      if (to === 'left') x -= u * 1700; else if (to === 'right') x += u * 1700; else if (to === 'up') y -= u * 1200; else if (to === 'down') y += u * 1200; else al *= 1 - u;
      if (u >= 1) return null;
    }
    rot += 0.006 * Math.sin(T * 1.1 + (o.x || 0) * 0.01);   // everything on screen keeps moving a little
    return { x, y, sc, rot, al: al * (o.alpha ?? 1), lift };
  }
  function shadowed(c, m, fn, strong = 1) {
    c.save(); c.globalAlpha = m.al; c.translate(m.x, m.y); c.rotate(m.rot); c.scale(m.sc, m.sc);
    c.shadowColor = `rgba(20,14,8,${0.34 * strong})`; c.shadowBlur = 16 + m.lift; c.shadowOffsetX = 7 + m.lift * 0.6; c.shadowOffsetY = 11 + m.lift;
    fn(); c.restore();
  }
  // a scissor-cut object (assets/y/c_<name>.png already carries its white rim)
  function obj(c, T, name, o) {
    const im = A('c_' + name + '.png'), m = motion(T, o); if (!m || !im.width) return;
    const w = o.w, h = w * im.height / im.width;
    shadowed(c, m, () => { if (o.flip) c.scale(-1, 1); c.drawImage(im, -w / 2, -h / 2, w, h); });
  }
  // a B&W print with a white border (assets/y/f_<name>.jpg). o.crop = [x0,y0,x1,y1] fractions; o.cap = small caption under the photo
  function print(c, T, name, o) {
    const im = A('f_' + name + '.jpg'), m = motion(T, o); if (!m || !im.width) return;
    const [x0, y0, x1, y1] = o.crop || [0, 0, 1, 1], sw = (x1 - x0) * im.width, sh = (y1 - y0) * im.height;
    const w = o.w, h = w * sh / sw, bd = o.border ?? Math.max(10, w * 0.03), bb = o.cap ? bd + 34 : bd;
    shadowed(c, m, () => {
      c.fillStyle = '#F7F5EF'; c.fillRect(-w / 2 - bd, -h / 2 - bd, w + bd * 2, h + bd + bb);
      c.shadowColor = 'transparent';
      if (o.dark) c.filter = `brightness(${o.dark})`;
      c.drawImage(im, x0 * im.width, y0 * im.height, sw, sh, -w / 2, -h / 2, w, h); c.filter = 'none';
      if (o.cap) { c.font = font(17, FONT.mono, 400); c.fillStyle = '#4a4640'; c.textAlign = 'left'; c.direction = 'ltr'; c.fillText(o.cap, -w / 2, h / 2 + bd + 22); }
    });
  }
  // a torn paper piece (t_red / t_black / t_white / t_kraft / t_sheet), centre x,y, size w×h
  function torn(c, T, name, o) {
    const im = A('t_' + name + '.png'), m = motion(T, o); if (!m) return;
    shadowed(c, m, () => c.drawImage(im, -o.w / 2, -o.h / 2, o.w, o.h), 0.7);
    return m;
  }
  function disc(c, T, x, y, r, t) {
    if (T < t) return; const p = E.back(seg(T, t, t + 0.5));
    c.save(); c.translate(x, y); c.rotate(T * 0.12); c.scale(p, p); c.drawImage(A('disc.png'), -r, -r, r * 2, r * 2); c.restore();
  }
  // ---------- red marker lines (drawn on over [t, t+d]) ----------
  function wob(i, s) { return Math.sin(i * 0.9 + s) * 1.6 + Math.sin(i * 2.3 + s * 2) * 0.8; }
  function stroke(c, pts, p, o = {}) {
    if (p <= 0) return; const n = Math.max(2, Math.floor(pts.length * p));
    c.save(); c.strokeStyle = o.color || RED; c.lineWidth = o.w || 9; c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = o.alpha ?? 0.92;
    c.beginPath(); pts.slice(0, n).forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.restore();
  }
  const under = (c, T, x1, x2, y, t, d = 0.35, o) => { const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([lerp(x1, x2, u), y + wob(i, x1) + u * 4]); } stroke(c, pts, E.out(seg(T, t, t + d)), o); };
  const strike = (c, T, x1, x2, y, t, d = 0.3, o) => under(c, T, x1, x2, y, t, d, { w: 12, ...o });
  function circle(c, T, cx, cy, rx, ry, t, d = 0.5, o) { const pts = []; for (let i = 0; i <= 60; i++) { const a = -Math.PI * 0.6 + i / 60 * Math.PI * 2.15; pts.push([cx + Math.cos(a) * rx * (1 + 0.04 * Math.sin(i * 0.4)), cy + Math.sin(a) * ry + wob(i, cx) ]); } stroke(c, pts, E.io(seg(T, t, t + d)), o); }
  function thread(c, T, x1, y1, x2, y2, t, d = 0.5, o = {}) {
    const sag = o.sag ?? 40, pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([lerp(x1, x2, u), lerp(y1, y2, u) + Math.sin(u * Math.PI) * sag]); }
    stroke(c, pts, E.io(seg(T, t, t + d)), { w: o.w || 4, alpha: o.alpha ?? 0.95, color: o.color });
    if (T >= t && o.pins !== false) [[x1, y1], [x2, y2]].forEach(([x, y]) => { c.save(); c.fillStyle = RED; c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 4; c.shadowOffsetY = 2; c.beginPath(); c.arc(x, y, 8, 0, 7); c.fill(); c.restore(); });
  }
  function check(c, T, x, y, s, t, d = 0.35, o) { stroke(c, [[x - s, y - s * 0.1], [x - s * 0.35, y + s * 0.55], [x + s, y - s * 0.8]], E.out(seg(T, t, t + d)), { w: 13, ...o }); }
  function cross(c, T, x, y, s, t, d = 0.35, o) {
    stroke(c, [[x - s, y - s], [x + s, y + s]], E.out(seg(T, t, t + d * 0.5)), { w: 13, ...o });
    stroke(c, [[x + s, y - s], [x - s, y + s]], E.out(seg(T, t, t + d)) * 2 - 1, { w: 13, ...o });
  }
  // ---------- type ----------
  // L = { txt: [display words], ts: [CapCut starts] }. o: x y size maxW align color red:[i] mode out lead box('red'|'black') wt
  function layout(c, L, o) {
    const size = o.size || 110; c.font = `${o.wt || 900} ${size}px ${CAIRO}`;
    const gap = size * 0.26, maxW = o.maxW || 1500, ws = L.txt.map(w => c.measureText(w).width);
    const rows = [[]]; let cur = 0;
    ws.forEach((w, i) => { if (rows[rows.length - 1].length && cur + gap + w > maxW) { rows.push([]); cur = 0; } rows[rows.length - 1].push(i); cur += (cur ? gap : 0) + w; });
    const lead = o.lead || size * 1.32, items = [];
    rows.forEach((r, ri) => {
      const tw = r.reduce((a, i) => a + ws[i], 0) + gap * (r.length - 1);
      let right = (o.align || 'center') === 'center' ? o.x + tw / 2 : (o.align === 'left' ? o.x + tw : o.x);
      r.forEach(i => { items[i] = { cx: right - ws[i] / 2, y: o.y + ri * lead, w: ws[i], row: ri }; right -= ws[i] + gap; });
    });
    return { items, rows: rows.length, size, ws };
  }
  function say(c, T, L, o) {
    if (T < L.ts[0]) return;
    const Lo = layout(c, L, o), size = Lo.size;
    let outK = 1, outY = 0;
    if (o.out != null && T >= o.out) { const u = E.in(seg(T, o.out, o.out + 0.22)); outK = 1 - u; outY = -u * 40; if (u >= 1) return; }
    const ink = o.color || INK;
    if (o.box) {   // the bar: a box opens from the right under each row, words land on it
      for (let r = 0; r < Lo.rows; r++) {
        const idx = Lo.items.map((it, i) => it.row === r ? i : -1).filter(i => i >= 0); if (!idx.length) continue;
        const t0 = L.ts[idx[0]]; if (T < t0) continue;
        const right = Lo.items[idx[0]].cx + Lo.items[idx[0]].w / 2 + size * 0.3, left = Lo.items[idx[idx.length - 1]].cx - Lo.items[idx[idx.length - 1]].w / 2 - size * 0.3;
        const k = E.out(seg(T, t0, t0 + 0.3)), y = Lo.items[idx[0]].y;
        c.save(); c.globalAlpha = outK; c.fillStyle = o.box === 'red' ? RED : INK; c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 10; c.shadowOffsetY = 6;
        c.fillRect(right - (right - left) * k, y - size * 0.98 + outY, (right - left) * k, size * 1.36); c.restore();
      }
    }
    L.txt.forEach((w, i) => {
      const t = L.ts[i]; if (T < t) return;
      const it = Lo.items[i], p = seg(T, t, t + (o.dur || 0.3));
      let a = 1, sc = 1, ty = 0;
      switch (o.mode || 'rise') {
        case 'rise': a = clamp(p * 3); ty = (1 - E.back(p)) * size * 0.45; break;
        case 'drop': a = clamp(p * 3); ty = -(1 - E.back(p)) * size * 0.5; break;
        case 'slam': sc = lerp(1.7, 1, E.back(p)); a = clamp(p * 5); break;
      }
      c.save(); c.globalAlpha = a * outK; c.translate(it.cx, it.y + ty + outY); c.scale(sc, sc);
      c.font = `${o.wt || 900} ${size}px ${CAIRO}`; c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      const isRed = (o.red || []).includes(i);
      c.fillStyle = o.box ? WHITE : (isRed ? (o.redCol || RED) : ink);
      if (o.halo) { c.shadowColor = o.halo; c.shadowBlur = 24; }
      c.fillText(w, 0, 0); c.restore();
    });
    return Lo;
  }
  // a run of lines: each from its first word until the next line's first word. pos(i) -> o overrides per line
  function lines(c, T, Ls, o, pos) {
    Ls.forEach((L, i) => { const nx = Ls[i + 1]; say(c, T, L, { ...o, ...(pos ? pos(i) : {}), out: nx ? nx.ts[0] : o.out }); });
  }
  // label: Cairo Bold white on a red box growing from the right
  function label(c, T, str, x, y, t, o = {}) {
    if (T < t) return; const size = o.size || 46, k = E.out(seg(T, t, t + 0.28));
    c.save(); c.font = `700 ${size}px ${CAIRO}`; const w = c.measureText(str).width + size * 0.8, h = size * 1.45;
    const right = o.align === 'left' ? x + w : x;
    c.globalAlpha = o.alpha ?? 1; c.fillStyle = o.bg || RED; c.shadowColor = 'rgba(0,0,0,.28)'; c.shadowBlur = 8; c.shadowOffsetY = 4;
    c.fillRect(right - w * k, y - h * 0.72, w * k, h); c.shadowColor = 'transparent';
    c.beginPath(); c.rect(right - w * k, y - h, w * k, h * 1.6); c.clip();
    c.fillStyle = o.color || WHITE; c.direction = 'rtl'; c.textAlign = 'right'; c.fillText(str, right - size * 0.4, y + size * 0.05); c.restore();
  }
  // handwritten red note, written right -> left, then a marker line under it
  function note(c, T, str, x, y, t, o = {}) {
    if (T < t) return; const size = o.size || 70;
    c.save(); c.font = `700 ${size}px ${RUQAA}`; const w = c.measureText(str).width; const k = E.out(seg(T, t, t + (o.d || 0.6)));
    c.beginPath(); c.rect(x - w * k - 10, y - size * 1.3, w * k + 20, size * 2); c.clip();
    c.fillStyle = o.color || RED; c.direction = 'rtl'; c.textAlign = 'right'; c.fillText(str, x, y); c.restore();
    if (o.line !== false) under(c, T, x, x - w, y + size * 0.32, t + (o.d || 0.6) /*end*/, 0.3);
  }
  // a typed Latin line on a document (serif or mono), revealed by a typing cursor from t (a word start)
  function typed(c, str, x, y, o = {}) {
    const t = o.t, T = o.T; if (t != null && T < t) return;
    c.save(); c.font = font(o.size || 22, o.fam || FONT.serif, o.wt || 400); c.fillStyle = o.color || '#1c1a17'; c.direction = 'ltr'; c.textAlign = o.align || 'left';
    if (t != null && o.cps) { const n = Math.floor((T - t) * o.cps); c.fillText(str.slice(0, Math.max(0, n)), x, y); }
    else c.fillText(str, x, y);
    c.restore();
  }
  // wrap a Latin paragraph, return the lines
  function wrapL(c, str, maxW, size, fam = FONT.serif, wt = 400) {
    c.save(); c.font = font(size, fam, wt); const out = []; let cur = '';
    str.split(' ').forEach(w => { const tryS = cur ? cur + ' ' + w : w; if (c.measureText(tryS).width > maxW && cur) { out.push(cur); cur = w; } else cur = tryS; });
    if (cur) out.push(cur); c.restore(); return out;
  }
  // a paper sheet (document) carrying content(c) in its local coords (0,0 = top-left)
  function sheet(c, T, o, content) {
    const m = motion(T, o); if (!m) return;
    shadowed(c, m, () => {
      c.fillStyle = o.paper || '#F6F3EA'; c.fillRect(-o.w / 2, -o.h / 2, o.w, o.h);
      c.shadowColor = 'transparent';
      c.translate(-o.w / 2, -o.h / 2); content(c);
    });
  }
  // ---------- cut-paper silhouettes (people only as black shapes, never faces) ----------
  function silPath(c, kind, h) {
    const u = h / 100; c.beginPath();
    if (kind === 'man') {        // a man in a suit, seen from behind
      c.arc(0, -88 * u, 9.5 * u, 0, Math.PI * 2);
      c.moveTo(-6 * u, -79 * u); c.lineTo(6 * u, -79 * u); c.lineTo(7 * u, -74 * u);
      c.quadraticCurveTo(22 * u, -72 * u, 24 * u, -62 * u); c.lineTo(26 * u, -22 * u); c.lineTo(19 * u, -20 * u); c.lineTo(17 * u, -50 * u);
      c.lineTo(15 * u, -18 * u); c.lineTo(13 * u, 0); c.lineTo(3 * u, 0); c.lineTo(1 * u, -38 * u); c.lineTo(-1 * u, -38 * u); c.lineTo(-3 * u, 0); c.lineTo(-13 * u, 0);
      c.lineTo(-15 * u, -18 * u); c.lineTo(-17 * u, -50 * u); c.lineTo(-19 * u, -20 * u); c.lineTo(-26 * u, -22 * u); c.lineTo(-24 * u, -62 * u);
      c.quadraticCurveTo(-22 * u, -72 * u, -7 * u, -74 * u); c.closePath();
    } else if (kind === 'hat') {  // the same man with a hat
      c.rect(-15 * u, -97 * u, 30 * u, 3 * u); c.rect(-9 * u, -108 * u, 18 * u, 12 * u);
      silPath2(c, u);
    } else if (kind === 'robe') { // a hooded robe, pointed hood
      c.moveTo(0, -112 * u); c.quadraticCurveTo(13 * u, -96 * u, 14 * u, -78 * u); c.quadraticCurveTo(26 * u, -66 * u, 28 * u, -40 * u);
      c.lineTo(31 * u, 0); c.lineTo(-31 * u, 0); c.lineTo(-28 * u, -40 * u); c.quadraticCurveTo(-26 * u, -66 * u, -14 * u, -78 * u); c.quadraticCurveTo(-13 * u, -96 * u, 0, -112 * u); c.closePath();
    }
  }
  function silPath2(c, u) { c.moveTo(0, 0); c.arc(0, -88 * u, 9.5 * u, 0, Math.PI * 2); c.moveTo(-24 * u, -62 * u); c.quadraticCurveTo(-22 * u, -74 * u, 0, -76 * u); c.quadraticCurveTo(22 * u, -74 * u, 24 * u, -62 * u); c.lineTo(26 * u, -22 * u); c.lineTo(15 * u, -18 * u); c.lineTo(13 * u, 0); c.lineTo(-13 * u, 0); c.lineTo(-15 * u, -18 * u); c.lineTo(-26 * u, -22 * u); c.closePath(); }
  function sil(c, T, kind, o) {
    const m = motion(T, o); if (!m) return;
    const walk = o.walk ? Math.sin((T - (o.t || 0)) * 7 + o.x * 0.03) * 0.035 : 0;
    shadowed(c, { ...m, rot: m.rot + walk }, () => {
      if (o.flip) c.scale(-1, 1);
      silPath(c, kind, o.h); c.lineJoin = 'round'; c.strokeStyle = o.rim || '#F7F5EF'; c.lineWidth = o.h * 0.05; c.stroke();
      c.shadowColor = 'transparent'; c.fillStyle = o.fill || '#121110'; c.fill();
    }, 0.8);
  }
  // red paper flame (cut-out look, flickering edge), base at x,y, height h
  function flame(c, T, x, y, h, t, o = {}) {
    if (T < t) return; const g = E.back(seg(T, t, t + 0.4)) * h, n = 9;
    c.save(); c.translate(x, y); c.beginPath(); c.moveTo(-g * 0.32, 0);
    for (let i = 0; i <= n; i++) { const u = i / n, a = Math.sin(u * Math.PI); const fl = noise1(T * 6 + i * 1.7 + x, 3) * 0.35 + 0.65; c.lineTo(lerp(-g * 0.32, g * 0.32, u) + Math.sin(T * 9 + i) * g * 0.03, -g * a * fl * (i % 2 ? 1 : 0.72)); }
    c.closePath(); c.strokeStyle = '#F7F5EF'; c.lineWidth = Math.max(3, h * 0.04); c.lineJoin = 'round'; c.stroke(); c.fillStyle = o.color || RED; c.fill();
    c.restore();
  }
  // ---------- transitions (designed, never a dissolve) ----------
  // torn-paper wipe: a torn page edge sweeps right -> left (Arabic reading order) and leaves the new scene behind it
  TRANS.ytear = (c, Ac, Bc, p) => {
    const k = E.io(p), x = lerp(WID + 120, -760, k);
    c.drawImage(Ac, 0, 0); c.save(); c.beginPath(); c.rect(x + 300, 0, WID, HEI); c.clip(); c.drawImage(Bc, 0, 0); c.restore();
    c.save(); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 24; c.drawImage(A('t_wipe.png'), x, -40, 380, HEI + 80); c.restore();
  };
  // push-through: the camera rushes into the old scene (zoom + roll), the new one settles from a step closer
  TRANS.ypush = (c, Ac, Bc, p) => {
    const k = E.in(clamp(p * 1.6)), q = E.out(clamp((p - 0.35) / 0.65));
    c.save(); c.translate(WID / 2, HEI / 2); c.rotate(k * 0.06); c.scale(1 + k * 1.4, 1 + k * 1.4); c.globalAlpha = 1; c.drawImage(Ac, -WID / 2, -HEI / 2); c.restore();
    if (p > 0.35) { c.save(); c.translate(WID / 2, HEI / 2); c.rotate((1 - q) * -0.05); c.scale(lerp(1.35, 1, q), lerp(1.35, 1, q)); c.drawImage(Bc, -WID / 2, -HEI / 2); c.restore(); }
  };
  // sheet slide: the new scene arrives like a sheet pushed onto the table from below, the old one slides up a little
  TRANS.yslide = (c, Ac, Bc, p) => {
    const k = E.io(p);
    c.save(); c.drawImage(Ac, 0, -k * 180); c.fillStyle = `rgba(0,0,0,${0.35 * k})`; c.fillRect(0, 0, WID, HEI); c.restore();
    c.save(); c.translate(WID / 2, HEI / 2 + (1 - k) * HEI); c.rotate((1 - k) * 0.05); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 50; c.drawImage(Bc, -WID / 2, -HEI / 2); c.restore();
  };
  STYLES.yazan = { tr: 'ytear', trd: 0.42, post: (c, T) => { vignette(c, 0.28, '20,14,8'); grain(c, T, 0.055); } };
  return { RED, INK, PAPER, KRAFT, WHITE, CAIRO, RUQAA, A, cam, ground, inkOn, motion, obj, print, torn, disc, under, strike, circle, thread, check, cross, say, lines, label, note, typed, wrapL, sheet, sil, flame, stroke };
})();
