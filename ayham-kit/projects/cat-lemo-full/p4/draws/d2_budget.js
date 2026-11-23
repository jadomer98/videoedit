// D2 · 591.08–600.16 · what you can cut (meetings, organising) vs what you must not (tests, fixing defects)
function draw(g, t, k) {
  grade(g, k, 0.5);
  head(g, k, 'ممكن تختصر', C.w_1329);
  const segs = [['اجتماعات', C.w_1331, AMB], ['تنظيم', C.w_1334, AMB], ['اختبارات', C.w_1338, RED], ['تصحيح العيوب', C.w_1340, RED]];
  const R = k.W - 160, sw = 360, gap = 16, y = 600, bh = 96;
  const show = k.enter(0.15, 0.4, 'out');
  segs.forEach(function (s, i) {
    const lab = s[0], at = s[1], col = s[2];
    const x1 = R - i * (sw + gap), p = ease(k, at, at + 0.55), w = sw * (1 - 0.55 * p);
    g.save(); g.globalAlpha *= show;
    g.fillStyle = 'rgba(244,241,234,0.16)'; g.fillRect(x1 - sw, y, sw, bh);            // the time it had
    g.fillStyle = p > 0 ? col : 'rgba(244,241,234,0.55)'; g.fillRect(x1 - w, y, w, bh); // what is left
    if (p > 0) { g.setLineDash([12, 9]); g.lineWidth = 3; g.strokeStyle = col; g.strokeRect(x1 - sw + 3, y + 3, sw - w - 9, bh - 6); g.setLineDash([]); }
    k.text(g, lab, x1 - 6, y - 38, { size: 40, weight: 700, color: p > 0 && col === RED ? RED : INK, align: 'right' });
    g.restore();
  });
  say(g, k, 'خطرة', C.w_1345, k.W / 2, 870, { size: 120, color: RED, align: 'center' });
}
