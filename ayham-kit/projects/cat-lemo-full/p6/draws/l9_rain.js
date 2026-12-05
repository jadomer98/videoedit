// L9 · 1351.88–1357.76 · RAIN-WINDOW MASK: rain on glass (stock 28236) over a dark office corridor (Pixabay photo 3744201) that comes
// into focus on «طريق» (in the live file) — the bridge to the next file (the offices). Words: «زيادة المطر بالحرب / كانت موجودة فعلاً»,
// then «بس المطر» and «طريق» on its word (the verb between is unclear in the audio: CapCut «يخبس», whisper «يخبز», so not shown); a thin red line runs down the corridor on «طريق».
function draw(g, t, k) {
  const tBut = Q('بس', 1355.16), tWay = Q('طريق', 1356.84);
  const vg = g.createRadialGradient(960, 540, 300, 960, 540, 1100); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.6)'); g.fillStyle = vg; g.fillRect(0, 0, 1920, 1080);
  headW(g, k, ['زيادة', 'المطر', 'بالحرب'], [0, Q('المطر', 1352.44), Q('بالحرب', 1353.0)], { until: tBut });
  sayW(g, k, ['كانت', 'موجودة', 'فعلاً'], [Q('كانت', 1353.8), Q('موجودة', 1354.16), Q('فعلا', 1354.64)], k.W - 145, 250, { size: 60, color: AMB, until: tBut });
  sayW(g, k, ['بس', 'المطر'], [tBut, Q('المطر', 1355.4)], 960, 960, { size: 72, align: 'center', plate: 'rgba(10,10,12,0.8)', bar: RED });
  sayW(g, k, ['طريق'], [tWay], 1010, 640, { size: 64, color: AMB, align: 'left' });
  if (k.t >= tWay) { const p = k.enter(tWay, 0.7, 'out'); g.save(); g.strokeStyle = RED; g.lineWidth = 5; g.shadowColor = 'rgba(217,58,43,0.7)'; g.shadowBlur = 14; g.beginPath(); g.moveTo(960, 470); g.lineTo(960, 470 + 380 * p); g.stroke(); g.restore(); }
}
