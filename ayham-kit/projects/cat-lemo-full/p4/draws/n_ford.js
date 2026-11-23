// name card beside him (approved name-card.js look) · «فورد» on وفورد 558.52 (CapCut writes «وفورد», so the name is literal)
function draw(g, t, k) {
  const a = k.exit(0.45), X = 1650, Y = 330, bh = 160 * k.enter(0, 0.35, 'out');
  g.globalAlpha = a; g.fillStyle = RED; g.fillRect(X, Y, 7, bh);
  const r = k.enter(0.12, 0.55, 'out');
  g.save(); g.beginPath(); g.rect(X - 20 - 520 * r, Y - 20, 520 * r, 210); g.clip();
  g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = 18;
  k.text(g, 'فورد', X - 28, Y + 58, { size: 70, weight: 700, color: INK, align: 'right' });
  g.restore();
  const r2 = k.enter(0.45, 0.5, 'out');
  g.save(); g.beginPath(); g.rect(X - 20 - 520 * r2, Y + 92, 520 * r2, 80); g.clip();
  g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = 14;
  k.text(g, 'شركة سيارات أمريكية', X - 28, Y + 128, { size: 34, weight: 500, color: '#F0B44C', align: 'right' });
  g.restore(); g.globalAlpha = 1;
}
