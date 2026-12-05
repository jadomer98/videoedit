// BS · 1265.88–1268.92 · BEHIND him: «سرّية», the word he stresses («وإنه كانت سرّية»)
function draw(g, t, k) {
const a = k.exit(0.4), e = k.enter(0, 0.55, 'out'), s = 1 + 0.035 * k.p;
g.save(); g.globalAlpha = a * e; g.translate(990, 300 + 36 * (1 - e)); g.scale(s, s);
g.shadowColor = 'rgba(232,176,74,0.6)'; g.shadowBlur = 70;
k.text(g, 'سرّية', 0, 0, { size: 300, weight: 800, color: INK, align: 'center' });
g.restore(); g.globalAlpha = 1;
}
