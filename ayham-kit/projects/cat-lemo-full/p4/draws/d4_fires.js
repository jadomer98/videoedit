// D4 · 662.24–672.44 · crashes and fires → hit from behind → fuel leak → fire → victims and families
function draw(g, t, k) {
  grade(g, k, 0.35);
  say(g, k, 'حوادث', C.w_1472, k.W - 145, 820, { size: 130, until: C.w_1476 });
  say(g, k, 'وحرائق', C.w_1473, k.W - 600, 820, { size: 130, color: RED, until: C.w_1476 });
  const y = 880, xs = [k.W - 145, k.W - 760, k.W - 1290];
  say(g, k, 'ضربة من ورا', C.w_1477, xs[0], y, { size: 70, until: C.w_1484 });
  if (k.t >= C.w_1480 - 0.3 && k.t < C.w_1484) k.arrow(g, xs[0] - 450, y, xs[1] + 30, y, { p: ease(k, C.w_1480 - 0.3, C.w_1480), width: 6, color: AMB });
  say(g, k, 'تسرّب البنزين', C.w_1480, xs[1], y, { size: 70, color: AMB, until: C.w_1484 });
  if (k.t >= C.w_1483 - 0.3 && k.t < C.w_1484) k.arrow(g, xs[1] - 460, y, xs[2] + 30, y, { p: ease(k, C.w_1483 - 0.3, C.w_1483), width: 6, color: RED });
  say(g, k, 'حريق', C.w_1483, xs[2], y, { size: 90, color: RED, until: C.w_1484 });
  say(g, k, 'ضحايا وعائلات', C.w_1484, k.W / 2, 860, { size: 110, align: 'center' });
}
