// LIVE big year BEHIND Ayham (his head/cap in front of it). Tested 2026-11-22 on cat 707.44 s (1977).
// draw {name:'سنة <yyyy> خلفه', at:<word start>, dur:3.8, behind:true, bindWords:[<year word id>], check_at:<at+1.6>}
// CapCut writes years as "1,977": the code strips non-digits. No lines/underlines: they show across his face.
function draw(g, t, k) {
  const yr = String(k.words[0]).replace(/[^0-9]/g, '');
  const a = k.exit(0.5);
  const e = k.enter(0, 0.6, 'out');
  const s = 1 + 0.03 * k.p;
  g.save();
  g.globalAlpha = a * e;
  g.translate(1010, 290 + 40 * (1 - e));
  g.scale(s, s);
  g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 30;
  k.text(g, yr, 0, 0, {size: 320, weight: 800, color: '#F4F1EA', align: 'center'});
  g.restore();
  g.globalAlpha = 1;
}
