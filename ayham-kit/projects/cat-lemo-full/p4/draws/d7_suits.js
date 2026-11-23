// D7 · 789.12–800.76 · lawsuits pile up → compensation, losses → (by published accounts) 117 family lawsuits
function draw(g, t, k) {
  grade(g, k, 0.45);
  head(g, k, 'تراكمت الدعاوى', C.w_1693, { until: C.w_1707 });
  say(g, k, 'تعويضات', C.w_1696, k.W - 145, 780, { size: 100, until: C.w_1707 });
  say(g, k, 'وخسائر مادية', C.w_1697, k.W - 145, 910, { size: 80, color: AMB, until: C.w_1707 });
  if (k.t >= C.w_1707) {   // stat card
    const a = k.enter(C.w_1707, 0.35, 'out'), x = k.W - 760, y = 300, w = 620, h = 470;
    g.save(); g.globalAlpha *= a;
    g.fillStyle = 'rgba(10,12,16,0.82)'; k.rr(g, x, y, w, h, 18); g.fill();
    g.fillStyle = RED; g.fillRect(x + w - 8, y + 40, 8, 120);
    const p = ease(k, C.w_1711 - 0.2, C.w_1713);
    k.text(g, String(Math.round(117 * p)), x + w / 2, y + 190, { size: 190, weight: 700, color: INK, align: 'center' });
    k.text(g, 'دعوى من العائلات', x + w / 2, y + 330, { size: 52, weight: 700, color: INK, align: 'center' });
    k.text(g, 'بحسب روايات منشورة', x + w / 2, y + 410, { size: 32, weight: 700, color: AMB, align: 'center' });
    g.restore();
  }
}
