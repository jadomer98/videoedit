// BW · 1498.48–1502.60 · BEHIND him (draw behind:true): «مكتب الحارس» (the Guardian's Office), each word on its own word
function draw(g, t, k) {
const a = k.exit(0.4), s = 1 + 0.035 * k.p;
g.save(); g.globalAlpha = a; g.translate(990, 300); g.scale(s, s); g.shadowColor = 'rgba(232,176,74,0.6)'; g.shadowBlur = 70;
sayW(g, k, ['مكتب', 'الحارس'], [0, Q('الحارس', 1499.28)], 0, 0, { size: 230, weight: 800, align: 'center' });
g.restore(); g.globalAlpha = 1;
}
