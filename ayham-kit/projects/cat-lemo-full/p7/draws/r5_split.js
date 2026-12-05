// R5 · 1480.12–1490.16 · SPLIT SCREEN (Arabic reading order: right first). Right = the public way: classical columns (17257) «قدّام المحكمة»;
// left = the hidden way: a dark doorway (28237), behind a black panel that slides away on «المكتب». A red divider. Every start on its word.
function draw(g, t, k) {
  const tC = Q('المحكمة', 1482.72), tM = Q('المكتب', 1486.32);
  const op = k.enter(tM, 0.45, 'inOut'); if (op < 1) { g.fillStyle = '#0b0d10'; g.fillRect(0, 0, 958 * (1 - op), 1080); }
  g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, 760, 1920, 320);
  g.fillStyle = RED; g.fillRect(957, 0, 6, 1080);
  sayW(g, k, ['تخيّل', 'حجم', 'الفرق'], [0, Q('حجم', 1480.4), Q('الفرق', 1480.68)], 960, 120, { size: 66, align: 'center', plate: 'rgba(10,10,12,0.86)' });
  sayW(g, k, ['فيك', 'تطعن', 'بقرار', 'قدّام', 'المحكمة'], [Q('فيك', 1481.16), Q('تطعن', 1481.4), Q('بقرار', 1481.8), Q('قدام', 1482.32), tC], 1860, 900, { size: 54, color: [INK, INK, INK, INK, AMB] });
  sayW(g, k, ['والكل', 'بيعرف'], [Q('والكل', 1483.44), Q('بيعرف', 1483.88)], 1860, 990, { size: 48, color: 'rgba(244,241,234,0.8)' });
  sayW(g, k, ['تدخل', 'على', 'المكتب'], [Q('تدخل', 1485.84), Q('على', 1486.16), tM], 900, 900, { size: 54 });
  sayW(g, k, ['وتسرق', 'ورقة'], [Q('وتسرق', 1486.64), Q('ورقة', 1487.24)], 900, 990, { size: 54, color: RED });
}
