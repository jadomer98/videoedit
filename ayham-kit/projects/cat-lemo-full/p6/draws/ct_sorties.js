// CT · 1267.24–1272.60 · beside him on the free wall (X 1830, clears his cap): the totals from Soyster's testimony as reported by
// Nature 249, 402 (1974): 2,602 seeding missions (rolls in on «آلاف»), 47,409 seeding units (on «طلعات»); «على مدى السنين» word by word.
function draw(g, t, k) {
  const X = 1830, a = k.exit(0.45), t1 = Q('طلعات', 1268.0);
  g.save(); g.globalAlpha = a;
  g.fillStyle = RED; g.fillRect(X, 300, 7, 500 * k.enter(0, 0.4, 'out'));
  const roll = (v, at) => Math.round(v * k.map(k.t, at, at + 1.3 /*end*/, 0, 1, 'out'));
  const num = (v, at, y, size, col, unit) => {
    if (k.t < at) return; const p = k.enter(at, 0.25, 'out');
    g.save(); g.globalAlpha = a * p; g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 18;
    const r = k.text(g, k.num(roll(v, at)), X - 28, y, { size, weight: 800, color: col, align: 'right' });
    k.text(g, unit, X - 28, y + size * 0.72, { size: 42, weight: 700, color: INK, align: 'right' });
    g.restore();
  };
  num(2602, 0, 380, 120, INK, 'طلعة تلقيح');
  num(47409, t1, 560, 96, AMB, 'خرطوشة');
  sayW(g, k, ['على', 'مدى', 'السنين'], [Q('على', 1268.92), Q('مدى', 1269.28), Q('السنين', 1269.72)], X - 28, 712, { size: 40, weight: 600, color: INK });
  if (k.t >= Q('على', 1268.92)) { const p = k.enter(Q('على', 1268.92), 0.4, 'out'); g.globalAlpha = a * p;
    k.text(g, 'Nature 249, 402 (1974) · Senate testimony, 1974', X - 28, 766, { size: 20, weight: 500, color: '#C9CED3', align: 'right' }); }
  g.restore();
}
