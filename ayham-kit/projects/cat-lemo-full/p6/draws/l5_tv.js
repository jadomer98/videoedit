// L5 · 1275.52–1280.96 · OLD CRT TV: storm clouds (stock 278750) play in a 1970s set (screen [180,150,960,720] in the live file); beside
// it a wire-service sheet types Jack Anderson's line (March 1971, quoted in the 1972 Senate hearing, Source B) on «تعديل»; the Arabic
// translation lands on «بالحرب». Headline words «تقارير صحفية» each on its word.
function draw(g, t, k) {
  const sx = 180, sy = 150, sw = 960, sh = 720, tType = Q('تعديل', 1277.44), tAr = Q('بالحرب', 1278.4);
  // scanlines + glass on the screen
  g.save(); g.beginPath(); k.rr(g, sx, sy, sw, sh, 40); g.clip();
  g.fillStyle = 'rgba(0,0,0,0.22)'; for (let y = sy; y < sy + sh; y += 4) g.fillRect(sx, y, sw, 2);
  const roll = (k.t * 90) % (sh + 200) - 100; const rb = g.createLinearGradient(0, sy + roll - 60, 0, sy + roll + 60); rb.addColorStop(0, 'rgba(255,255,255,0)'); rb.addColorStop(0.5, 'rgba(255,255,255,0.05)'); rb.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rb; g.fillRect(sx, sy + roll - 60, sw, 120);
  const vg = g.createRadialGradient(sx + sw / 2, sy + sh / 2, sh * 0.3, sx + sw / 2, sy + sh / 2, sh * 0.78); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.7)'); g.fillStyle = vg; g.fillRect(sx, sy, sw, sh);
  const gl = g.createLinearGradient(sx, sy, sx + sw * 0.6, sy + sh * 0.5); gl.addColorStop(0, 'rgba(255,255,255,0.10)'); gl.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gl; g.fillRect(sx, sy, sw, sh);
  g.restore();
  // the cabinet: wood, a bezel around the rounded screen, knobs below
  g.save(); g.beginPath(); g.rect(110, 80, 1100, 920); { const r = 40; g.moveTo(sx + r, sy); g.arcTo(sx + sw, sy, sx + sw, sy + sh, r); g.arcTo(sx + sw, sy + sh, sx, sy + sh, r); g.arcTo(sx, sy + sh, sx, sy, r); g.arcTo(sx, sy, sx + sw, sy, r); g.closePath(); } const wd = g.createLinearGradient(110, 80, 1210, 1000); wd.addColorStop(0, '#3a2516'); wd.addColorStop(0.5, '#4b3020'); wd.addColorStop(1, '#2a1a0f'); g.clip('evenodd'); g.fillStyle = wd; g.fillRect(110, 80, 1100, 920);
  g.strokeStyle = 'rgba(255,220,170,0.06)'; g.lineWidth = 2; for (let i = 0; i < 40; i++) { const y = 90 + i * 23 + 6 * Math.sin(i * 1.7); g.beginPath(); g.moveTo(112, y); g.bezierCurveTo(500, y + 10 * Math.sin(i), 800, y - 8, 1208, y + 4); g.stroke(); }
  g.lineWidth = 16; g.strokeStyle = '#151210'; g.beginPath(); k.rr(g, sx - 8, sy - 8, sw + 16, sh + 16, 46); g.stroke();
  g.fillStyle = '#1b1612'; g.fillRect(160, 900, 1000, 70); [[1040, 935], [1110, 935]].forEach(([x, y]) => { g.fillStyle = '#c9c2b4'; g.beginPath(); g.arc(x, y, 22, 0, Math.PI * 2); g.fill(); g.fillStyle = '#5a5248'; g.fillRect(x - 3, y - 20, 6, 16); });
  g.restore();
  // the wire-service sheet
  const pp = k.enter(0, 0.4, 'out'); g.save(); g.translate(0, (1 - pp) * -200); g.globalAlpha = pp;
  g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 30; g.fillStyle = '#EFE8D8'; g.fillRect(1260, 120, 600, 860); g.shadowColor = 'transparent';
  g.fillStyle = 'rgba(120,100,70,0.35)'; for (let y = 140; y < 980; y += 40) { g.beginPath(); g.arc(1276, y, 5, 0, Math.PI * 2); g.arc(1844, y, 5, 0, Math.PI * 2); g.fill(); }
  g.restore();
  sayW(g, k, ['تقارير', 'صحفية'], [0, Q('صحفية', 1276.2)], 1820, 190, { size: 60, color: '#16181B' });
  sayW(g, k, ['عن', 'تعديل', 'الطقس', 'بالحرب'], [Q('عن', 1276.8), tType, Q('الطقس', 1277.92), tAr], 1820, 270, { size: 46, color: RED });
  if (k.t >= tType) {
    const q = '"Only those with top security clearance knew, until now, that nature would be assisted by the U.S. Air Force."';
    const lines = wrapL(g, k, q, 27, 600, 520), chars = Math.floor(k.map(k.t, tType, tType + 1.8 /*end*/, 0, q.length, 'linear')); let used = 0;
    lines.forEach(([l], i) => { const n = Math.max(0, Math.min(l.length, chars - used)); used += l.length + 1; if (n > 0) drawL(g, k, [[l.slice(0, n), 0]], 1300, 350 + i * 38, 27, 600, '#16181B', 38); });
    if (k.t >= tType + 1.8 /*end*/) drawL(g, k, [['— Jack Anderson, column, March 1971', 0]], 1300, 350 + lines.length * 38 + 14, 20, 500, '#5F646B', 26);
  }
  if (k.t >= tAr) { const p = k.enter(tAr, 0.35, 'out'); g.save(); g.globalAlpha = p;
    k.text(g, 'بس أصحاب التصريح الأمني العالي كانوا بيعرفوا، لحد هلّق، إنو سلاح الجو الأمريكي عم «يساعد» الطبيعة', 1820, 800, { size: 34, weight: 700, color: '#16181B', align: 'right', maxW: 520, lineH: 1.45 });
    g.restore(); }
}
