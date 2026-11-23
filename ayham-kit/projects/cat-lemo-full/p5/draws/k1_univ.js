// K1 · 855.60–862.48 · university stock: «جامعة مشهورة» word by word; the headline turns upside down on «يقلب»
function draw(g, t, k) {
  grade(g, k, 0.45);
  const tf = Q('يقلب', 860.84), fl = k.map(k.t, tf, tf + 0.5, 0, 1, 'inOut');
  g.save(); g.translate(0, 132); g.scale(1, Math.cos(fl * Math.PI)); g.translate(0, -132);
  headW(g, k, ['جامعة', 'مشهورة'], [Q('جامعة', 857.84), Q('مشهورة', 858.24)]);
  g.restore();
  sayW(g, k, ['بس', 'في', 'سؤال'], [Q('بس', 859.2), Q('في', 859.36), Q('سؤال', 859.56)], k.W - 145, 800, { size: 84, color: AMB });
  sayW(g, k, ['ممكن', 'يقلب', 'فهمك'], [Q('ممكن', 860.44), Q('يقلب', 860.84), Q('فهمك', 861.4)], k.W - 145, 930, { size: 84 });
}
