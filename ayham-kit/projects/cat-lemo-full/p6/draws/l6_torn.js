// L6 · 1288.08–1292.52 · TORN-PAPER REVEAL: the NYT page tears away on «بالكونجرس» and under it lies the real record of the questions in
// Congress: the cover of the Senate hearings "Prohibiting Military Weather Modification", July 26 and 27, 1972 (Source B scan, in the live
// file on a desk with a slow push: screen scale 1.08 × (1 + 0.08 t/dur), as tools/cutlive.py). Marks ride the same push.
function draw(g, t, k) {
  const S = 1.08 * (1 + 0.08 * k.t / k.dur), P = (x, y) => [960 + (x - 960) * S, 540 + (y - 540) * S];
  const tEsp = Q('خصوصا', 1289.0);
  // marks on the cover (composition coords → screen)
  const ul = (x0, x1, y, at, col) => { if (k.t < at) return; const p = k.enter(at, 0.5, 'out'), a = P(x0, y), b = P(x0 + (x1 - x0) * p, y);
    g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 9; g.beginPath(); g.moveTo(a[0], a[1] + 2); g.lineTo(b[0], b[1] + 2); g.stroke();
    g.strokeStyle = col || RED; g.lineWidth = 6; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.restore(); };
  ul(770, 1157, 168, 0);
  if (k.t >= tEsp) { const c = P(973, 392), p = k.enter(tEsp, 0.5, 'out'); g.save(); g.strokeStyle = RED; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.ellipse(c[0], c[1], 160 * S, 34 * S, -0.03, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p); g.stroke(); g.restore(); }
  // the NYT page tearing away (two pieces along a jagged line), from the first frame
  const tp = k.enter(0, 0.6, 'in');
  if (tp < 1) {
    const tear = []; for (let i = 0; i <= 24; i++) { const u = i / 24; tear.push([700 + 560 * u + (i % 2 ? 18 : -14) + 9 * Math.sin(i * 2.3), -20 + 1120 * u]); }
    const page = () => { g.fillStyle = '#F6F4EE'; g.fillRect(-200, -200, 2320, 1480); g.fillStyle = '#16181B'; g.font = '700 120px Georgia, "Times New Roman", serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.direction = 'ltr';
      g.fillText('Rainmaking Is Used', 960, 420); g.fillText('As Weapon by U.S.', 960, 560); g.font = '400 40px Georgia, "Times New Roman", serif';
      g.fillText('Cloud-Seeding in Indochina Is Said to Be Aimed at', 960, 660); g.fillText('Hindering Troop Movements and Suppressing Antiaircraft Fire', 960, 712); };
    [[-1, -620, -420, -0.25], [1, 640, 520, 0.22]].forEach(([side, dx, dy, rot]) => {
      g.save(); g.translate(dx * tp, dy * tp); g.translate(960, 540); g.rotate(rot * tp); g.translate(-960, -540);
      g.beginPath(); if (side < 0) { g.moveTo(-300, -300); tear.forEach(q => g.lineTo(q[0], q[1])); g.lineTo(-300, 1400); } else { g.moveTo(2300, -300); tear.forEach(q => g.lineTo(q[0], q[1])); g.lineTo(2300, 1400); }
      g.closePath(); g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 40; g.fillStyle = '#F6F4EE'; g.fill(); g.shadowColor = 'transparent'; g.clip(); page();
      g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 7; g.beginPath(); tear.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); g.restore(); });
  }
  headW(g, k, ['بالكونجرس'], [0], { x: 1870, y: 150 });
  sayW(g, k, ['جلسات مجلس الشيوخ · تموز 1972'], [0], 1870, 236, { size: 32, color: AMB });
  sayW(g, k, ['في', 'مسؤولين', 'ما', 'كانوا', 'مطّلعين', 'عليه'], [Q('في', 1289.72), Q('مسؤولين', 1289.92), Q('ما', 1290.52), Q('كانوا', 1290.72), Q('مطلعين', 1291.12), Q('عليه', 1291.76)], 1800, 960, { size: 64, plate: 'rgba(10,10,12,0.86)', bar: RED });
  k.text(g, 'Senate hearings on S. Res. 281, July 26–27, 1972 (U.S. Government Printing Office)', 120, 1050, { size: 15, weight: 500, color: 'rgba(220,224,228,0.7)', align: 'left' });
}
