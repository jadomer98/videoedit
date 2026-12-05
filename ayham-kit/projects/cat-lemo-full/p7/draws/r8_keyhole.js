// R8 · 1703.20–1708.32 · KEYHOLE: black; «الملف الأخير» on its words; on «يغابي» a keyhole opens onto night redwoods (283015, night grade);
// on «بمويه» the clip inside cuts to an owl (18244). The next file (p8) is Bohemian Grove: a forest and an owl statue.
function draw(g, t, k) {
  const tF = Q('يغابي', 1705.12), tT = Q('وتمثال', 1706.0), tO = Q('بمويه', 1707.04);
  g.fillStyle = '#030304'; g.fillRect(0, 0, k.W, k.H);
  if (k.t >= tF) {
    const s = 0.2 + 0.8 * k.enter(tF, 0.6, 'out') + 0.06 * (k.t - tF) / (k.dur - tF);
    const hole = () => { g.beginPath(); g.arc(0, -120, 200, 0, Math.PI * 2); g.moveTo(-120, 20); g.lineTo(120, 20); g.lineTo(210, 430); g.lineTo(-210, 430); g.closePath(); };
    g.save(); g.translate(960, 420); g.scale(s, s); g.globalCompositeOperation = 'destination-out'; hole(); g.fill(); g.restore();
    g.save(); g.translate(960, 420); g.scale(s, s); g.strokeStyle = 'rgba(232,176,74,0.55)'; g.lineWidth = 4 / s; hole(); g.stroke(); g.restore();
  }
  sayW(g, k, ['الملف', 'الأخير'], [Q('الملف', 1703.6), Q('الاخير', 1704.0)], 960, 560, { size: 110, align: 'center', until: tF });
  sayW(g, k, ['غابة'], [tF], 1800, 980, { size: 70, plate: 'rgba(10,10,12,0.86)', bar: RED, until: tT });
  sayW(g, k, ['وتمثال', 'بومة'], [tT, tO], 1800, 980, { size: 70, plate: 'rgba(10,10,12,0.86)', bar: RED });
}
