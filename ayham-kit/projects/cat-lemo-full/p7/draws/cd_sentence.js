// CD · 1666.36–1670.88 · the sentence beside him, on «بالسجن»: 6 Dec 1979, five years + a $10,000 fine (p7/FACTS.md)
function draw(g, t, k) {
const a = k.exit(0.45), X = 1830, Y = 300, bh = 250 * k.enter(0, 0.35, 'out'), r = k.enter(0, 0.55, 'out');
g.globalAlpha = a; g.fillStyle = RED; g.fillRect(X, Y, 7, bh);
g.save(); g.beginPath(); g.rect(X - 20 - 760 * r, Y - 30, 760 * r, 300); g.clip(); g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = 16;
k.text(g, '5 سنوات سجن', X - 28, Y + 64, { size: 72, weight: 800, color: INK, align: 'right' });
k.text(g, 'وغرامة 10,000 دولار', X - 28, Y + 140, { size: 46, weight: 700, color: '#F0B44C', align: 'right' });
k.text(g, 'ماري سو هابرد · 6 كانون الأول 1979', X - 28, Y + 212, { size: 28, weight: 500, color: 'rgba(240,236,228,0.8)', align: 'right' });
g.restore(); g.globalAlpha = 1;
}
