// big year BEHIND him (approved year-behind.js look, draw with behind:true) · 1978 on «وبالف» 800.89
// CapCut has the year as words («وبالف وتسعمية وثمانية وسبعين»), so the digits are literal.
function draw(g, t, k) {
  const a = k.exit(0.5), e = k.enter(0, 0.6, 'out'), s = 1 + 0.03 * k.p;
  g.save(); g.globalAlpha = a * e; g.translate(1010, 290 + 40 * (1 - e)); g.scale(s, s);
  g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 30;
  k.text(g, '1978', 0, 0, { size: 320, weight: 800, color: INK, align: 'center' });
  g.restore(); g.globalAlpha = 1;
}
