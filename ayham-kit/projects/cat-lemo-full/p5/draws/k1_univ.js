// K1 · 855.60–862.48 · university stock: «جامعة مشهورة», then the headline turns upside down on «يقلب»
function draw(g, t, k) {
  grade(g, k, 0.45);
  const tf = Q('يقلب', 860.84), fl = k.map(k.t, tf, tf + 0.5, 0, 1, 'inOut');
  g.save(); g.translate(0, 132); g.scale(1, Math.cos(fl * Math.PI)); g.translate(0, -132);
  head(g, k, 'جامعة مشهورة', Q('جامعة', 857.84));
  g.restore();
  say(g, k, 'بس في سؤال', Q('بس', 859.2), k.W - 145, 800, { size: 84, color: AMB });
  say(g, k, 'ممكن يقلب فهمك', Q('ممكن', 860.44), k.W - 145, 930, { size: 84 });
}
