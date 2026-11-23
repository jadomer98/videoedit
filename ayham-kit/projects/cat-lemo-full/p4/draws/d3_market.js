// D3 · 646.36–654.36 · into production and sold (NARA Ford foundry photo) → its look and price made it attractive (1971 Pinto photo)
function draw(g, t, k) {
  grade(g, k, 0.15);
  head(g, k, 'دخلت الإنتاج', C.w_1441, { until: C.w_1444 });
  say(g, k, 'وانباعت', C.w_1443, k.W - 145, 900, { size: 100, color: AMB, until: C.w_1444 });
  head(g, k, 'شكلها وسعرها', C.w_1445);
  say(g, k, 'خيار جذاب', C.w_1448, k.W - 145, 900, { size: 110, color: AMB });
}
