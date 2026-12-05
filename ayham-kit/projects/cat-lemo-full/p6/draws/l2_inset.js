// L2 · 1139.00–1144.84 · MAP WITH VIDEO INSET (satellite-briefing look, continues S1): the grey analyst map of the Laos panhandle is in
// the live file (Blue Marble, lon 103.2 → 110, lat 17.4 top, 282.35 px/°), with a jungle aerial (stock 191354) inset at [1060,300,720,405].
// Hairlines here sit on the same coordinates. A red cut on the trail on «بتتعطل»; an amber bypass draws on «بديل»; «بكرة» on its word.
function draw(g, t, k) {
  const P = (lo, la) => [(lo - 103.2) * 282.35, (17.4 - la) * 282.35];
  const trail = [[105.69, 18.67], [105.78, 17.67], [105.98, 17.25], [106.23, 16.68], [106.45, 16.2], [106.6, 15.6], [106.83, 14.81], [107.0, 14.0]].map(q => P(q[0], q[1]));
  const tCut = Q('بتتعطل', 1139.64), tAlt = Q('بديل', 1143.12), tTom = Q('بكرة', 1143.96);
  const hair = (pts, col, w, dash, p) => { const N = pts.length - 1, lim = N * (p == null ? 1 : p);
    [[w + 3, 'rgba(0,0,0,0.62)'], [w, col]].forEach(([lw, c]) => { g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; if (dash) g.setLineDash(dash); g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i <= N; i++) { if (i <= lim) g.lineTo(pts[i][0], pts[i][1]); else { const u = lim - (i - 1); if (u > 0) g.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u); break; } } g.stroke(); g.restore(); }); };
  hair(trail, '#F2F5F6', 2.4, [10, 7]);
  // inset frame + leader from the trail
  g.save(); g.strokeStyle = 'rgba(0,0,0,0.6)'; g.lineWidth = 5; g.strokeRect(1060, 300, 720, 405); g.strokeStyle = '#F2F5F6'; g.lineWidth = 2; g.strokeRect(1060, 300, 720, 405);
  g.beginPath(); g.moveTo(trail[4][0] + 8, trail[4][1]); g.lineTo(1000, trail[4][1]); g.lineTo(1060, 340); g.stroke(); g.restore();
  g.fillStyle = '#F2F5F6'; g.beginPath(); g.arc(trail[4][0], trail[4][1], 5, 0, Math.PI * 2); g.fill();
  if (k.t >= tCut) {   // the road breaks: a red gap + cross on the segment south of Tchepone
    const a = trail[3], b = trail[4], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], p = k.enter(tCut, 0.3, 'out');
    g.save(); g.strokeStyle = RED; g.lineWidth = 9; g.lineCap = 'round'; g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 8;
    g.beginPath(); g.moveTo(m[0] - 30 * p, m[1] - 30 * p); g.lineTo(m[0] + 30 * p, m[1] + 30 * p); g.moveTo(m[0] + 30 * p, m[1] - 30 * p); g.lineTo(m[0] - 30 * p, m[1] + 30 * p); g.stroke(); g.restore();
  }
  if (k.t >= tAlt) {   // the bypass: a new dashed track around the cut, drawn on
    const by = [trail[3], [trail[3][0] - 70, trail[3][1] + 40], [trail[3][0] - 90, trail[3][1] + 110], [trail[4][0] - 40, trail[4][1] + 20], trail[4]];
    hair(by, AMB, 3, [12, 8], k.enter(tAlt, 0.6, 'out'));
  }
  headW(g, k, ['الطريق', 'اللي', 'بتتعطل'], [0, Q('اللي', 1139.44), tCut], { x: 1775, y: 160 });
  sayW(g, k, ['فيه', 'الحركة', 'اليوم'], [Q('فيه', 1140.4), Q('الحركة', 1140.64), Q('اليوم', 1141.2)], 1775, 250, { size: 52, color: INK });
  sayW(g, k, ['بديل', 'بكرة'], [tAlt, tTom], 640, 380, { size: 64, color: AMB });
  // instruments + credit (same camera: 282.35 px per degree → 100 km = 254 px)
  g.fillStyle = 'rgba(0,0,0,0.6)'; g.fillRect(62, 994, 258, 9); g.fillStyle = '#F2F5F6'; g.fillRect(64, 996, 254, 5); g.fillRect(64, 986, 2, 16); g.fillRect(316, 986, 2, 16);
  k.text(g, '100 km', 340, 998, { size: 20, weight: 600, color: '#F2F5F6', align: 'left' });
  k.text(g, 'NASA Blue Marble (PD) · inset: stock aerial footage', 1856, 1040, { size: 15, weight: 500, color: 'rgba(220,228,232,0.75)', align: 'right' });
}
