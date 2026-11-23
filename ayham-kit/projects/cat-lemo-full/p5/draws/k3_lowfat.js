// K3 · 1007.28–1019.36 · cheese counter → yogurt → syrup: «قليلة الدسم» spreads; a label where fat shrinks and added sugar grows
function draw(g, t, k) {
  grade(g, k, 0.5);
  head(g, k, 'الأطعمة قليلة الدسم', Q('الاطعمة', 1008.28));
  say(g, k, 'صارت منتشرة', Q('منتشرة', 1010.48), k.W - 145, 260, { size: 64, color: AMB, until: Q('خيار', 1016.0) });
  say(g, k, 'خيار أفضل؟', Q('خيار', 1016.0), k.W - 145, 260, { size: 64, color: AMB });
  const tL = Q('منتجات', 1011.6); if (k.t < tL) return;
  const e = k.enter(tL, 0.45, 'out'), X = 150, Y = 420, W = 640, Hh = 440;
  g.save(); g.globalAlpha = e; g.translate(0, 30 * (1 - e));
  g.fillStyle = 'rgba(10,11,14,0.82)'; g.fillRect(X, Y, W, Hh); g.fillStyle = INK; g.fillRect(X, Y, W, 6); g.fillRect(X, Y + 96, W, 3);
  k.text(g, 'على الملصق', X + W - 36, Y + 54, { size: 42, weight: 800, color: INK, align: 'right' });
  const fat = 0.82 - 0.6 * k.enter(Q('تخفيف', 1014.12), 0.8, 'inOut'), sug = 0.12 + 0.76 * k.enter(Q('سكر', 1017.6), 0.8, 'inOut');
  [['دهون', fat, AMB, 190], ['سكر مضاف', sug, RED, 330]].forEach((r) => {
    k.text(g, r[0], X + W - 36, Y + r[3] - 46, { size: 38, weight: 700, color: INK, align: 'right' });
    g.fillStyle = 'rgba(244,241,234,0.12)'; g.fillRect(X + 36, Y + r[3] - 12, W - 72, 40); g.fillStyle = r[2]; g.fillRect(X + W - 36 - (W - 72) * r[1], Y + r[3] - 12, (W - 72) * r[1], 40); });
  g.restore();
  const tb = Q('قليلة', 1009.2), b = k.enter(tb, 0.4, 'back');
  if (k.t >= tb) { g.save(); g.translate(X + W - 40, Y - 70); g.scale(b, b); g.fillStyle = AMB; g.beginPath(); g.arc(0, 0, 92, 0, Math.PI * 2); g.fill();
    k.text(g, 'قليل', 0, -18, { size: 40, weight: 800, color: '#14100a', align: 'center' }); k.text(g, 'الدسم', 0, 30, { size: 40, weight: 800, color: '#14100a', align: 'center' }); g.restore(); }
}
