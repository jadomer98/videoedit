// T1 · 1218.40–1228.12 · TELESTRATOR over real truck footage (stock 217279): live play → FREEZE on «شاحنة» (source 3.92 s, file
// frame t1_f1, shown at 1.1448× like every cutlive photo) → ring under the one truck, crossed out on «وحدة» → FREEZE 2 on «الطريق»
// (source 8.40 s): the whole track becomes red unusable space, «الطريق كله / أقل قابلية للاستخدام» word by word.
function draw(g, t, k) {
  const tF1 = Q('شاحنة', 1222.32), tOne = Q('وحدة', 1222.88), tF2 = Q('الطريق', 1224.48), tAll = Q('كله', 1224.96);
  const Z = 1.1448, S = (x, y) => [960 + (x - 960) * Z, 540 + (y - 540) * Z];
  const frozen = k.t >= tF1;
  TL.freeze(g, k, tF1, tF2); TL.freeze(g, k, tF2, 99);
  if (frozen && k.t < tF2) {
    const [cx, cy] = S(890, 712); TL.spot(g, k, cx, cy - 90, 470, 300, tF1, tF2);
    TL.ring(g, cx, cy, 330 * Z, k.enter(tF1, 0.4, 'out'), k.t, TL.Y);
    const [bx, by] = S(890, 600); TL.cross(g, bx, by, 150, k.enter(tOne, 0.35, 'out'));
  }
  if (k.t >= tF2) {
    const C = [[-60, 690], [300, 668], [620, 652], [860, 700], [1010, 800], [1120, 930], [1200, 1120]], W = [30, 34, 40, 70, 110, 150, 190];
    const L = [], R = []; C.forEach((q, i) => { const a = i < C.length - 1 ? Math.atan2(C[i + 1][1] - q[1], C[i + 1][0] - q[0]) : Math.atan2(q[1] - C[i - 1][1], q[0] - C[i - 1][0]);
      L.push(S(q[0] + Math.sin(a) * W[i], q[1] - Math.cos(a) * W[i])); R.push(S(q[0] - Math.sin(a) * W[i], q[1] + Math.cos(a) * W[i])); });
    TL.area(g, L.concat(R.reverse()), k.enter(tF2, 0.6, 'out'), -100, 1500);
    const [cx, cy] = S(1005, 706); TL.ring(g, cx, cy, 300 * Z, k.enter(tAll, 0.4, 'out'), k.t, TL.Y);
  }
  TL.bug(g, k, 'الخطة', frozen ? 'تحليل' : 'مباشر', !frozen);
  if (frozen) TL.clock(g, k, k.t < tF2 ? 3.92 : 8.4, true);
  if (k.t < tF2) TL.card(g, k, 1840, 860, ['تخيّل', 'الخطة'], [0, Q('الخطة', 1218.84)], TL.CH, 56);
  if (k.t < tF2) TL.card(g, k, 1840, 980, ['عم', 'تحاول', 'توقف', 'شاحنة', 'وحدة؟'], [Q('عم', 1221.36), Q('تحاول', 1221.56), Q('توقف', 1221.92), tF1, tOne], TL.Y, 56);
  else {
    TL.card(g, k, 1840, 860, ['الطريق', 'كله'], [tF2, tAll], TL.R, 60);
    TL.card(g, k, 1840, 980, ['أقل', 'قابلية', 'للاستخدام'], [Q('اقل', 1225.64), Q('قابلية', 1226.24), Q('للاستخدام', 1227.08)], TL.R, 56);
  }
}
