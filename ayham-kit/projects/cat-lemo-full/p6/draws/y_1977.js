// Y77 · year BEHIND him (draw behind:true), on the spoken «1,977»
function draw(g, t, k) {
const a = k.exit(0.5), e = k.enter(0, 0.6, 'out'), s = 1 + 0.03 * k.p;
g.save(); g.globalAlpha = a * e; g.translate(1010, 290 + 40 * (1 - e)); g.scale(s, s); g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 30;
k.text(g, '$YEAR', 0, 0, { size: 320, weight: 800, color: INK, align: 'center' }); g.restore(); g.globalAlpha = 1;
}
