// D6 · 726.48–738.28 · the two numbers that spread: ≈137 million $ for the fixes vs ≈50 million $ estimated damages
function draw(g, t, k) {
  grade(g, k, 0.55);
  head(g, k, 'الرقمين اللي انتشروا', C.w_1582);
  const base = 900, Hmax = 470, bw = 300;
  function col(cx, val, at, lab, labAt, color) {
    if (k.t < at - 0.6) return;
    const p = ease(k, at - 0.6, at + 1.0), full = Hmax * val / 137, h = full * p;
    g.fillStyle = 'rgba(244,241,234,0.10)'; g.fillRect(cx - bw / 2, base - full, bw, full);
    g.fillStyle = color; g.fillRect(cx - bw / 2, base - h, bw, h);
    k.text(g, 'حوالي', cx, base - h - 128, { size: 32, weight: 700, color: INK, align: 'center', alpha: 0.75 });
    k.text(g, Math.round(val * p) + ' مليون دولار', cx, base - h - 70, { size: 62, weight: 700, color: INK, align: 'center' });
    say(g, k, lab, labAt, cx, base + 64, { size: 46, color: color, align: 'center' });
  }
  col(k.W - 520, 137, C.w_1587, 'للتعديلات', C.w_1588, AMB);
  col(620, 50, C.w_1591, 'للأضرار المقدّرة', C.w_1592, RED);
}
