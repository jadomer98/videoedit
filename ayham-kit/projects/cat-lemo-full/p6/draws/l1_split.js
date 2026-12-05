// L1 · 1108.04–1117.32 · SPLIT SCREEN. Left (drawn) = the fantasy: one switch for the whole sky (lands «بكبسة», flips «زر»).
// Right (real storm clouds 291622 under the draw) = what is real: «تحاول تزيد نسبة نزول المطر» on a dark panel, which opens on «بغيوم»;
// the fantasy half dims on «موجودة». A red divider between the two. Every start on its CapCut word.
function draw(g, t, k) {
  const tSw = Q('بكبسة', 1111.16), tZr = Q('زر', 1111.76), tOpen = Q('بغيوم', 1115.64), tDim = Q('موجودة', 1116.76);
  // ---- left: a drawn clear sky with one giant switch ----
  g.save(); g.beginPath(); g.rect(0, 0, 960, 1080); g.clip();
  const on = k.t >= tZr, flip = k.enter(tZr, 0.18, 'out');
  const sky = g.createLinearGradient(0, 0, 0, 1080); sky.addColorStop(0, on ? '#3b4a5c' : '#4f86c6'); sky.addColorStop(1, on ? '#8a96a3' : '#cfe3f2'); g.fillStyle = sky; g.fillRect(0, 0, 960, 1080);
  if (!on) { const sg = g.createRadialGradient(760, 220, 10, 760, 220, 160); sg.addColorStop(0, 'rgba(255,248,220,0.95)'); sg.addColorStop(1, 'rgba(255,248,220,0)'); g.fillStyle = sg; g.fillRect(560, 40, 400, 360); }
  else { g.strokeStyle = 'rgba(230,236,244,0.55)'; g.lineWidth = 2; const f = Math.floor(k.t * 25);
    for (let i = 0; i < 90; i++) { const x = ((i * 137 + f * 23) % 1000) - 20, y = ((i * 89 + f * 61) % 1100) - 40; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 14, y + 46); g.stroke(); } }
  g.fillStyle = 'rgba(40,52,40,0.9)'; g.beginPath(); g.moveTo(0, 1080); for (let x = 0; x <= 960; x += 40) g.lineTo(x, 900 - 40 * Math.sin(x / 170) - 18 * Math.sin(x / 47)); g.lineTo(960, 1080); g.closePath(); g.fill();
  if (k.t >= tSw) {   // the switch lands on «بكبسة» (drops in, hop), flips on «زر»
    const L = k.enter(tSw, 0.3, 'in'), y = 600 - 700 * (1 - L), d = k.t - tSw - 0.3 /*end*/, hop = d > 0 ? Math.exp(-d * 12) * Math.sin(d * 40) * 8 : 0;
    g.save(); g.translate(480, y - hop); g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 40; g.shadowOffsetY = 20;
    g.fillStyle = '#2a2d31'; k.rr(g, -170, -220, 340, 440, 28); g.fill(); g.shadowColor = 'transparent';
    g.fillStyle = '#16181b'; k.rr(g, -60, -150, 120, 300, 20); g.fill();
    const ang = -0.5 + flip; g.save(); g.rotate(ang); g.fillStyle = on ? RED : '#d9dde2'; k.rr(g, -26, -190, 52, 190, 26); g.fill(); g.restore();
    g.fillStyle = '#d9dde2'; g.beginPath(); g.arc(0, 0, 30, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  sayW(g, k, ['إنك', 'تتحكم', 'بكل', 'الجو'], [Q('انك', 1109.72), Q('تتحكم', 1109.92), Q('بكل', 1110.44), Q('الجو', 1110.76)], 900, 140, { size: 66, color: '#101418', weight: 800 });
  sayW(g, k, ['بكبسة', 'زر'], [tSw, tZr], 900, 236, { size: 66, color: RED, weight: 800 });
  if (k.t >= tDim) { g.fillStyle = 'rgba(6,8,10,' + (0.68 * k.enter(tDim, 0.35, 'out')).toFixed(3) + ')'; g.fillRect(0, 0, 960, 1080); }
  g.restore();
  // ---- right: the real clouds, behind a dark panel until «بغيوم» ----
  const op = k.enter(tOpen, 0.45, 'inOut');
  if (op < 1) { g.fillStyle = '#0d1013'; g.fillRect(960, 0, 960, 1080 * (1 - op)); }
  else grade(g, k, 0.18);
  sayW(g, k, ['وبين', 'إنك', 'تحاول', 'تزيد'], [Q('وبين', 1112.16), Q('انك', 1112.52), Q('تحاول', 1112.76), Q('تزيد', 1113.16)], 1440, 420, { size: 70, align: 'center', until: tOpen });
  sayW(g, k, ['نسبة', 'نزول', 'المطر'], [Q('نسبة', 1113.84), Q('نزول', 1114.4), Q('المطار', 1114.88)], 1440, 540, { size: 90, align: 'center', color: AMB, until: tOpen });
  sayW(g, k, ['بغيوم', 'موجودة'], [tOpen, tDim], 1840, 960, { size: 76 });
  g.fillStyle = RED; g.fillRect(957, 0, 6, 1080);
  sayW(g, k, ['في', 'فرق', 'بين'], [Q('في', 1108.88), Q('فرق', 1109.16), Q('بين', 1109.52)], 960, 1000, { size: 58, align: 'center', plate: 'rgba(10,10,12,0.86)', until: tOpen });
  if (k.t >= tOpen) { g.fillStyle = RED; g.fillRect(1846, 912, 6, 92 * k.enter(tOpen, 0.4, 'out')); }
}
