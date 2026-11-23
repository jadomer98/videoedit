// K4 · 1031.52–1042.92 · two scientists talking (cropped) → a man reading in a library: industry steering the debate, unseen by readers
function draw(g, t, k) {
  grade(g, k, 0.48);
  const tCut = Q('بدون', 1038.48), tV = Q('توجه', 1036.96);
  head(g, k, 'محاولة صناعة', Q('محاولة', 1033.44), { until: tCut });
  say(g, k, 'لمصلحة تجارية', Q('مصلحة', 1035.16), k.W - 145, 250, { size: 60, color: AMB, until: tCut });
  if (k.t >= tV && k.t < tCut) {
    const p = k.enter(tV, 0.7, 'out'), out = k.clamp((tCut - k.t) / 0.2);
    g.save(); g.globalAlpha = out; g.strokeStyle = RED; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath();
    const N = 40; for (let i = 0; i <= N * p; i++) { const u = i / N, x = 1500 - 1000 * u, y = 520 - 260 * Math.sin(Math.PI * u); if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke();
    if (p > 0.95) k.arrow(g, 560, 470, 500, 520, { p: 1, width: 10, color: RED }); g.restore();
    say(g, k, 'توجّه النقاش العلمي', tV + 0.1, k.W / 2, 930, { size: 88, align: 'center', until: tCut });
  }
  head(g, k, 'بدون ما يكون دورها واضح', tCut + 0.1);
  say(g, k, 'للناس اللي عم يقروا النتائج', Q('للناس', 1040.4), k.W - 145, 920, { size: 76, color: AMB });
}
