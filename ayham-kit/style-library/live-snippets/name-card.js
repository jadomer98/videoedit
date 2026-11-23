// LIVE name card beside Ayham (Editnow draw tool). Tested 2026-11-22 on cat 703.1 s (مارك دوي).
// draw {name:'اسم: <name>', at:<word start>, dur:3.9, bindWords:[<name word ids>], check_at:<at+2>}
// Free wall space in his room: x 1200..1650 at head height (y 300..520). Curtain starts ~x 1670.
// Redrawing with id DROPS the binding unless you pass bindWords again.
function draw(g, t, k) {
  const a = k.exit(0.45);
  const X = 1650, Y = 330;
  const bh = 160 * k.enter(0, 0.35, 'out');
  g.globalAlpha = a;
  g.fillStyle = '#D93A2B';
  g.fillRect(X, Y, 7, bh);
  const r = k.enter(0.12, 0.55, 'out');
  g.save();
  g.beginPath(); g.rect(X - 20 - 520 * r, Y - 20, 520 * r, 210); g.clip();
  g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = 18;
  k.text(g, k.words.join(' '), X - 28, Y + 58, {size: 70, weight: 700, color: '#F4F1EA', align: 'right'});
  g.restore();
  const r2 = k.enter(0.45, 0.5, 'out');
  g.save();
  g.beginPath(); g.rect(X - 20 - 520 * r2, Y + 92, 520 * r2, 80); g.clip();
  g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = 14;
  k.text(g, 'ROLE_HERE', X - 28, Y + 128, {size: 34, weight: 500, color: '#F0B44C', align: 'right'}); // e.g. صحفي استقصائي
  g.restore();
  g.globalAlpha = 1;
}
