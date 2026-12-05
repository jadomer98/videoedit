// name card beside him (X 1830 clears his cap), on «الون» (1379.52); name + role from p7/FACTS.md (text only, no picture). Role on its word.
function draw(g, t, k) {
const a = k.exit(0.45), X = 1830, Y = 330, ra = 0, bh = 160 * k.enter(0, 0.35, 'out');
g.globalAlpha = a; g.fillStyle = RED; g.fillRect(X, Y, 7, bh);
const r = k.enter(0, 0.55, 'out');
g.save(); g.beginPath(); g.rect(X - 20 - 760 * r, Y - 20, 760 * r, 210); g.clip(); g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = 18;
k.text(g, 'ل. رون هابرد', X - 28, Y + 58, { size: 62, weight: 700, color: INK, align: 'right' }); g.restore();
if (k.t >= ra) { const r2 = k.enter(ra, 0.5, 'out');
g.save(); g.beginPath(); g.rect(X - 20 - 760 * r2, Y + 92, 760 * r2, 80); g.clip(); g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = 14;
k.text(g, 'مؤسس الساينتولوجي، كاتب خيال علمي', X - 28, Y + 128, { size: 34, weight: 500, color: '#F0B44C', align: 'right' }); g.restore(); }
g.globalAlpha = 1;
}
