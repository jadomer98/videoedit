// D1 · 549.16–558.40 · late 60s small-car market: cheaper, smaller, less fuel
function draw(g, t, k) {
  grade(g, k, 0.25);
  say(g, k, 'أواخر الستينات', C.w_1247 + 0.2, k.W - 145, 132, { size: 40, weight: 700, color: AMB, until: C.w_1249 - 0.1 });
  head(g, k, 'سوق السيارات الصغيرة', C.w_1249);
  say(g, k, 'أرخص', C.w_1257, k.W - 145, 640, { size: 110 });
  say(g, k, 'أصغر', C.w_1258, k.W - 145, 780, { size: 110 });
  say(g, k, 'بنزين أقل', C.w_1260, k.W - 145, 920, { size: 110, color: AMB });
}
