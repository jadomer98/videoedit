// R2 · 1406.20–1416.52 · MAGNIFIER: a ledger (stock 5441, graded) under a loupe. The magnified circle is IN the live file (p7/cutcomp.py R2:
// r 230, ×1.8, lands at A on «الضريبي», glides to B in 12 frames from «مصاري»); this draw is the brass rim, the handle, the words.
function draw(g, t, k) {
  const tA = Q('الضريبي', 1406.84), tB = Q('مصاري', 1412.28), A = [700, 470], B = [1230, 620], r = 230;
  grade(g, k, 0.0);
  if (k.t >= tA) {
    let u = k.clamp((k.t - tB) * 25 / 12, 0, 1); u = u * u * (3 - 2 * u); const cx = A[0] + (B[0] - A[0]) * u, cy = A[1] + (B[1] - A[1]) * u;
    const rr = r * Math.min(1, ((k.t - tA) * 25 + 1) / 6);
    g.save(); g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 30; g.shadowOffsetY = 16; g.strokeStyle = '#2a2622'; g.lineWidth = 34; g.lineCap = 'round';
    g.beginPath(); g.moveTo(cx + rr * 0.72, cy + rr * 0.72); g.lineTo(cx + rr * 0.72 + 230, cy + rr * 0.72 + 230); g.stroke(); g.restore();
    g.save(); g.strokeStyle = '#B08D57'; g.lineWidth = 16; g.beginPath(); g.arc(cx, cy, rr + 6, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = 'rgba(255,240,210,0.7)'; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, Math.max(1, rr - 2), Math.PI * 1.1, Math.PI * 1.6); g.stroke(); g.restore();
  }
  headW(g, k, ['الإعفاء', 'الضريبي'], [0, tA]);
  sayW(g, k, ['جهة', 'دينية', 'غير', 'ربحية'], [Q('كجهة', 1409.4), Q('دينية', 1410.0), Q('غير', 1410.4), Q('ربحية', 1410.64)], 1800, 990, { size: 64, plate: 'rgba(10,10,12,0.86)', bar: RED, until: Q('ولا', 1411.56) });
  sayW(g, k, ['ولا', 'في', 'مصاري', 'ومصالح؟'], [Q('ولا', 1411.56), Q('في', 1411.84), tB, Q('ومصالح', 1412.92)], 1800, 990, { size: 64, plate: 'rgba(10,10,12,0.86)', bar: RED, color: [INK, INK, AMB, INK] });
  k.text(g, 'ledger: stock footage (Pixabay 5441)', 80, 1050, { size: 15, weight: 500, color: 'rgba(230,226,218,0.6)', align: 'left' });
}
