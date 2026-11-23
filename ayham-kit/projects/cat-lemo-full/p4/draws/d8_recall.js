// D8 · 804.44–811.72 · recall: about 1.5 million cars, two models: Pinto (right photo) and Mercury Bobcat (left photo)
function draw(g, t, k) {
  if (k.t < C.w_1727) grade(g, k, 0.5);
  else {
    const W = k.W, H = k.H, lb = g.createLinearGradient(0, H * 0.55, 0, H);
    lb.addColorStop(0, 'rgba(0,0,0,0)'); lb.addColorStop(1, 'rgba(0,0,0,0.8)'); g.fillStyle = lb; g.fillRect(0, H * 0.55, W, H * 0.45);
    g.fillStyle = '#0B0C0E'; g.fillRect(W / 2 - 4, 0, 8, H);
  }
  head(g, k, 'استدعاء', 0.1, { until: C.w_1727 });
  if (k.t >= C.w_1722 - 0.5 && k.t < C.w_1727) {
    const p = ease(k, C.w_1722 - 0.5, C.w_1724);
    k.text(g, k.num(Math.round(1500000 * p / 1000) * 1000), k.W / 2, 560, { size: 190, weight: 700, color: INK, align: 'center' });
    say(g, k, 'سيارة تقريباً', C.w_1724, k.W / 2, 720, { size: 70, color: AMB, align: 'center' });
  }
  say(g, k, 'بنتو', C.w_1727, k.W - 120, 950, { size: 90 });
  say(g, k, 'ميركوري بوبكات', C.w_1728, k.W / 2 - 120, 950, { size: 90 });
}
