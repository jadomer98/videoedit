// LIVE doc-kit layer over a REAL stock clip placed on the timeline (no pre-render).
// Tested 2026-11-22 on cat 575.72–585.6 s over Pixabay 151868 (watches): "43 → 25 شهر".
// Steps: add_media {url: pixabay large mp4} → apply addItems {f: sec*25} → set "<id>.dur" (frames),
//        setProps {'audio.mute': true}, setMotion {on: true} → draw this over it, same at/dur.
// bindWords: [first number, label word, second number]. The grade part (first block) is reusable for any shot.
function draw(g, t, k) {
  const W = k.W, H = k.H;
  // documentary grade: darker, vignette, low band (keep for every doc-kit shot)
  g.fillStyle = 'rgba(6,8,12,0.42)'; g.fillRect(0, 0, W, H);
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.95);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.75)');
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
  const lb = g.createLinearGradient(0, H * 0.45, 0, H);
  lb.addColorStop(0, 'rgba(0,0,0,0)'); lb.addColorStop(1, 'rgba(0,0,0,0.72)');
  g.fillStyle = lb; g.fillRect(0, H * 0.45, W, H * 0.55);

  const out = k.exit(0.35);
  g.globalAlpha = out;
  const ink = '#F4F1EA', red = '#D93A2B', amber = '#E8B04A';

  // headline top-right with red bar
  const h = k.enter(0.1, 0.5, 'out');
  g.fillStyle = red; g.fillRect(W - 118, 84, 6, 92 * h);
  g.save(); g.beginPath(); g.rect(W - 140 - 900 * h, 60, 900 * h, 150); g.clip();
  g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 16;
  k.text(g, 'HEADLINE_HERE', W - 145, 132, {size: 64, weight: 700, color: ink, align: 'right'});
  g.restore();

  const v1 = parseInt(String(k.words[0]).replace(/[^0-9]/g, '')) || 0;
  const v2 = parseInt(String(k.words[2]).replace(/[^0-9]/g, '')) || 0;
  const R = W - 160, L = 300, full = R - L, bh = 58, y1 = 650, y2 = 830;
  const T1 = 2.8, T2 = 7.3; // seconds after `at` when each number is SPOKEN

  const p1 = k.map(t, T1 - 1.5, T1, 0, 1, 'out');
  g.globalAlpha = out * k.enter(T1 - 1.8, 0.4, 'out');
  g.fillStyle = 'rgba(244,241,234,0.13)'; g.fillRect(L, y1, full, bh);
  g.fillStyle = amber; g.fillRect(R - full * p1, y1, full * p1, bh);
  k.text(g, 'LABEL1_HERE', R, y1 - 30, {size: 36, weight: 600, color: ink, align: 'right'});
  if (p1 > 0.02) k.text(g, k.num(Math.round(v1 * p1)) + ' شهر', R - full * p1 - 22, y1 + 44, {size: 50, weight: 800, color: ink, align: 'right'});

  const target = v1 ? v2 / v1 : 0;
  const q = k.map(t, T2 - 2.3, T2, 0, 1, 'out');
  const p2 = target * q;
  g.globalAlpha = out * k.enter(T2 - 2.5, 0.4, 'out');
  g.fillStyle = 'rgba(244,241,234,0.13)'; g.fillRect(L, y2, full, bh);
  g.fillStyle = red; g.fillRect(R - full * p2, y2, full * p2, bh);
  k.text(g, k.words[1], R, y2 - 30, {size: 36, weight: 600, color: ink, align: 'right'});
  if (q > 0.02) k.text(g, k.num(Math.round(v2 * q)) + ' شهر', R - full * p2 - 22, y2 + 44, {size: 50, weight: 800, color: ink, align: 'right'});

  // gap, in words (a leading minus sign flips to the wrong side in Arabic)
  const d = k.enter(T2 + 0.2, 0.5, 'out');
  if (d > 0) {
    g.globalAlpha = out * d;
    const gx = L, gw = full * (1 - target) - 300;
    g.setLineDash([14, 10]); g.lineWidth = 3; g.strokeStyle = amber;
    g.strokeRect(gx + 4, y2 + 4, gw - 8, bh - 8);
    g.setLineDash([]);
    k.text(g, 'أقل بـ ' + (v1 - v2) + ' شهر', gx + gw / 2, y2 + 44, {size: 40, weight: 700, color: amber, align: 'center'});
  }
  g.globalAlpha = 1;
}
