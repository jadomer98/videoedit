// name card beside him (approved name-card.js look) · the article title «جنون البنتو» on جنون 711.98
function draw(g, t, k) {
  const a = k.exit(0.45), X = 1650, Y = 330, bh = 160 * k.enter(0, 0.35, 'out');
  g.globalAlpha = a; g.fillStyle = RED; g.fillRect(X, Y, 7, bh);
  const r = k.enter(0.12, 0.55, 'out');
  g.save(); g.beginPath(); g.rect(X - 20 - 560 * r, Y - 20, 560 * r, 210); g.clip();
  g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = 18;
  k.text(g, 'جنون البنتو', X - 28, Y + 58, { size: 60, weight: 700, color: INK, align: 'right' });
  g.restore();
  const r2 = k.enter(0.45, 0.5, 'out');
  g.save(); g.beginPath(); g.rect(X - 20 - 560 * r2, Y + 92, 560 * r2, 80); g.clip();
  g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = 14;
  k.text(g, 'عنوان تحقيق مارك دوي', X - 28, Y + 128, { size: 34, weight: 500, color: '#F0B44C', align: 'right' });
  g.restore(); g.globalAlpha = 1;
}
