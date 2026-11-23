// K2 · 887.40–903.44 · sugar → dollars (a sales line that falls in red) → drinks, sweets, everyday food → carts (buying habits)
function draw(g, t, k) {
  grade(g, k, 0.5);
  const tS = Q('السكر', 892.52), tT = Q('تهديد', 889.76), tW = Q('واضح', 890.48), tIf = Q('فاذا', 898.88);
  head(g, k, 'مشكلة صحية كبيرة', Q('بمشكلة', 887.84), { until: Q('كان', 889.44) });
  head(g, k, 'تهديد واضح للمبيعات', tT, { until: tS });
  if (k.t >= tT - 0.2 && k.t < tS) {
    const out = k.clamp((tS - k.t) / 0.2), X0 = 330, X1 = 1590, Y0 = 900, H = 520;
    const P = [[0, 0.22], [0.14, 0.3], [0.28, 0.37], [0.42, 0.46], [0.56, 0.53], [0.7, 0.6]], D = [[0.7, 0.6], [0.84, 0.36], [1, 0.08]];
    const pt = (q) => [X0 + (X1 - X0) * q[0], Y0 - H * q[1]];
    const line = (pts, p, col) => { if (p <= 0) return; const n = (pts.length - 1) * p, i = Math.floor(n), f = n - i; g.strokeStyle = col; g.beginPath(); const s0 = pt(pts[0]); g.moveTo(s0[0], s0[1]);
      for (let j = 1; j <= i; j++) { const q = pt(pts[j]); g.lineTo(q[0], q[1]); }
      if (i < pts.length - 1) { const a = pt(pts[i]), b = pt(pts[i + 1]); g.lineTo(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f); } g.stroke(); };
    g.save(); g.globalAlpha = out * 0.45; g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(X0, Y0); g.lineTo(X1, Y0); g.stroke();
    g.globalAlpha = out; g.lineWidth = 9; g.lineJoin = 'round'; g.lineCap = 'round';
    line(P, k.enter(tT - 0.2, 0.7, 'out'), INK); line(D, k.enter(tW, 0.6, 'out'), RED); g.restore();
    say(g, k, 'المبيعات', tT, X0 + 230, Y0 + 60, { size: 40, color: INK, align: 'right', until: tS });
  }
  const items = [['بالمشروبات', Q('بالمشروبات', 893.44)], ['والحلويات', Q('والحلويات', 894.52)], ['وكتير منتجات كل يوم', Q('منتجات', 896.36)]];
  items.forEach((it, i) => say(g, k, it[0], it[1], k.W - 145, 330 + i * 130, { size: 78, color: i === 2 ? AMB : INK, until: tIf }));
  head(g, k, 'إذا تغيّرت سمعته', Q('تغيرت', 899.32));
  say(g, k, 'بتتغيّر عادات الشراء', Q('عادات', 901.32), k.W - 145, 900, { size: 88, color: RED });
}
