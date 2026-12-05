// L3 · 1144.84–1151.76 · TRIPTYCH: three real clips side by side (right → left: muddy river 143788, flooded road 302862, truck in mud
// 217278), dimmed until each one's word: «الوحل», «وارتفاع المي», «وصعوبة مرور الشاحنات». Before that: «المطر مشكلة طبيعية».
function draw(g, t, k) {
  const B = [[1272, 24, 624, 1032], [648, 24, 624, 1032], [24, 24, 624, 1032]];
  const T = [Q('الوحل', 1147.84), Q('وارتفاع', 1148.6), Q('وصعوبة', 1149.76)];
  const LAB = [[['الوحل'], [T[0]]], [['وارتفاع', 'المي'], [T[1], Q('المي', 1149.28)]], [['وصعوبة', 'مرور', 'الشاحنات'], [T[2], Q('مرور', 1150.4), Q('الشاحنات', 1150.84)]]];
  B.forEach(([x, y, w, h], i) => {
    const lit = k.enter(T[i], 0.3, 'out');
    g.fillStyle = 'rgba(8,10,12,' + (0.74 * (1 - lit)).toFixed(3) + ')'; g.fillRect(x, y, w, h);
    const lb = g.createLinearGradient(0, y + h * 0.62, 0, y + h); lb.addColorStop(0, 'rgba(0,0,0,0)'); lb.addColorStop(1, 'rgba(0,0,0,' + (0.75 * lit).toFixed(3) + ')'); g.fillStyle = lb; g.fillRect(x, y + h * 0.62, w, h * 0.38);
    if (lit > 0) { g.fillStyle = RED; g.fillRect(x, y, w * lit, 6); }
    sayW(g, k, LAB[i][0], LAB[i][1], x + w - 36, y + h - 90, { size: i === 2 ? 50 : 62, color: i ? INK : AMB });
  });
  sayW(g, k, ['المطر', 'مشكلة', 'طبيعية'], [0, Q('مشكلة', 1145.96), Q('طبيعية', 1146.36)], 960, 560, { size: 104, align: 'center', until: T[0] });
}
