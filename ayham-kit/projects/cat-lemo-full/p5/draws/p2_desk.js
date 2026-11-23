// P2 · 937.00–944.84 · /paper-desk, the same mat: you don't change a single number — you choose what to bring forward (yellow),
// what to call weak (red), and what to leave on the margin (one sheet slides off the edge). A handheld camera visits each sheet.
function draw(g, t, k) {
  const W = k.W, H = k.H, PAPER = '#F4F2EC', PRINT = '#151515', MRED = '#D4231B', HL = 'rgba(255,224,36,0.78)';
  const rnd = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  const tNum = Q('رقم', 938.4), tSame = Q('دراسة', 939.28), tB = Q('بس', 939.92), tHi = Q('تبرز', 940.76), tC = Q('وشو', 941.52), tWeak = Q('ضعيف', 942.4), tD = Q('وشو', 942.88), tLeave = Q('تتركه', 943.16), tMar = Q('الهامش', 943.92);
  // camera keys [t, cx, cy, z], eased between
  const K = [[0, 960, 540, 1.0], [0.55, 640, 380, 1.32], [tB, 640, 380, 1.36], [tB + 0.45, 1330, 380, 1.32], [tC, 1330, 380, 1.35], [tC + 0.45, 1330, 760, 1.32], [tD, 1330, 760, 1.34], [tD + 0.5, 800, 600, 1.0], [k.dur, 780, 600, 1.03]];
  let cam = K[K.length - 1]; for (let i = 1; i < K.length; i++) if (k.t < K[i][0]) { const a = K[i - 1], b = K[i], u = k.map(k.t, a[0], b[0], 0, 1, 'inOut'); cam = [0, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, a[3] + (b[3] - a[3]) * u]; break; }
  const roll = 0.004 * Math.sin(t * 0.8), dx = 4 * Math.sin(t * 0.6), dy = 3 * Math.sin(t * 0.47 + 1);
  g.save(); g.translate(W / 2, H / 2); g.scale(cam[3], cam[3]); g.rotate(roll); g.translate(-cam[1] + dx, -cam[2] + dy);
  const gr = g.createRadialGradient(960, 540, 200, 960, 540, 1500); gr.addColorStop(0, '#327354'); gr.addColorStop(1, '#245A40'); g.fillStyle = gr; g.fillRect(-600, -500, W + 1200, H + 1000);
  for (let x = -600; x < W + 600; x += 40) { g.strokeStyle = x % 200 === 0 ? 'rgba(236,232,180,0.26)' : 'rgba(236,232,180,0.12)'; g.lineWidth = x % 200 === 0 ? 2 : 1; g.beginPath(); g.moveTo(x, -500); g.lineTo(x, H + 500); g.stroke(); }
  for (let y = -480; y < H + 500; y += 40) { g.strokeStyle = y % 200 === 0 ? 'rgba(236,232,180,0.26)' : 'rgba(236,232,180,0.12)'; g.lineWidth = y % 200 === 0 ? 2 : 1; g.beginPath(); g.moveTo(-600, y); g.lineTo(W + 600, y); g.stroke(); }
  const bars = (x, y, w, n, step, rr, a) => { const out = []; for (let i = 0; i < n; i++) { const L = w * (i % 5 === 4 ? 0.45 : 0.82 + rr() * 0.18); g.fillStyle = 'rgba(21,21,21,' + a + ')'; let q = 0; while (q < L) { const l = Math.min(L - q, 14 + rr() * 40); g.fillRect(x + w - q - l, y + i * step, l, 8); q += l + 9; } out.push([x + w - L, y + i * step, L]); } return out; };
  const sheet = (x, y, w, h, r, seed, fill) => { g.save(); g.translate(x, y); g.rotate(r); g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 18; g.shadowOffsetX = 8; g.shadowOffsetY = 12; g.fillStyle = PAPER; g.fillRect(-w / 2, -h / 2, w, h); g.shadowColor = 'transparent';
    g.strokeStyle = 'rgba(0,0,0,0.28)'; g.lineWidth = 1.5; g.strokeRect(-w / 2, -h / 2, w, h); const rr = rnd(seed); for (let i = 0; i < 90; i++) { g.fillStyle = 'rgba(60,50,40,' + (0.05 + rr() * 0.12).toFixed(3) + ')'; g.fillRect(-w / 2 + rr() * w, -h / 2 + rr() * h, 1.5, 1.5); }
    g.translate(-w / 2, -h / 2); fill(w, h, rr); g.restore(); };
  const ring = (cx, cy, rx, ry, p) => { if (p <= 0) return; g.save(); g.strokeStyle = MRED; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); const N = 50; for (let i = 0; i <= N * 1.1 * p; i++) { const a = -2.4 + i / N * Math.PI * 2, wv = 1 + 0.05 * Math.sin(i * 0.8); const X = cx + Math.cos(a) * rx * wv, Y = cy + Math.sin(a) * ry * wv; if (i) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke(); g.restore(); };
  const write = (str, x, y, at, size) => { if (k.t < at) return; const p = k.enter(at, 0.55, 'out'); g.save(); g.font = k.font(size, 800); const w = g.measureText(str).width + 20; g.beginPath(); g.rect(x + w / 2 - w * p, y - size, w * p, size * 2); g.clip(); k.text(g, str, x, y, { size: size, weight: 800, color: MRED, align: 'center' }); g.restore(); };
  const head = (w, title) => { k.text(g, title, w - 32, 52, { size: 38, weight: 800, color: PRINT, align: 'right' }); g.fillStyle = PRINT; g.fillRect(32, 88, w - 64, 2); };
  // D: the sheet that gets left on the margin (drawn first: lowest)
  const pd = k.map(k.t, tLeave, tLeave + 0.75, 0, 1, 'inOut');
  sheet(600 - 760 * pd, 800 + 40 * pd, 400, 520, 0.05 - 0.22 * pd, 41, (w, h, rr) => { head(w, 'دراسة'); bars(32, 128, w - 64, 13, 28, rr, 0.6); });
  // A: the numbers stay the same
  sheet(640, 380, 400, 520, -0.05, 13, (w, h, rr) => { head(w, 'دراسة');
    [['12%', 170], ['31%', 270], ['8%', 370]].forEach((n) => { k.text(g, n[0], 90, n[1], { size: 64, weight: 800, color: PRINT, align: 'left' }); g.fillStyle = 'rgba(21,21,21,0.5)'; g.fillRect(200, n[1] - 4, w - 240, 8); });
    ring(110, 268, 92, 50, k.enter(tNum, 0.5, 'out')); });
  // B: what gets brought forward (yellow highlighter, right → left like the reading)
  sheet(1330, 380, 400, 520, 0.04, 23, (w, h, rr) => { head(w, 'دراسة'); const L = bars(32, 128, w - 64, 13, 28, rr, 0.6);
    [3, 4, 5].forEach((i, j) => { const p = k.enter(tHi - 0.2 + j * 0.28, 0.3, 'out'); if (p <= 0) return; const [x, y, l] = L[i], X1 = x + l + 6, X0 = X1 - (l + 12) * p;
      g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = HL; g.beginPath(); g.moveTo(X1, y - 9); g.lineTo(X0 + 8, y - 9); g.lineTo(X0, y + 17); g.lineTo(X1, y + 17); g.closePath(); g.fill(); g.restore(); }); });
  // C: what gets called weak (wavy red underline, then the word)
  sheet(1330, 780, 400, 520, -0.03, 31, (w, h, rr) => { head(w, 'دراسة'); const L = bars(32, 128, w - 64, 13, 28, rr, 0.6);
    const p = k.enter(tC + 0.2, 0.5, 'out'); if (p > 0) { const [x, y, l] = L[2]; g.save(); g.strokeStyle = MRED; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); for (let q = 0; q <= l * p; q += 6) { const X = x + l - q, Y = y + 20 + 5 * Math.sin(q / 9); if (q) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke(); g.restore(); } });
  write('نفس الأرقام', 640, 690, tSame, 54);
  write('تبرز', 1330, 70, tHi + 0.5, 58);
  write('ضعيف', 1050, 760, tWeak, 66);
  if (k.t >= tMar) { const p = k.enter(tMar, 0.4, 'out'); write('الهامش', 380, 540, tMar, 66); k.arrow(g, 300, 590, 120, 720, { p, width: 7, color: MRED }); }
  g.restore();
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.05); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.5)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
}
