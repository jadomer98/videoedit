// ---- p5+ helpers: every word on screen appears on ITS OWN CapCut word start (times = [Q('w1', s), Q('w2', s), ...]) ----
// sayW: Arabic words laid out right → left; word i rises in on times[i] (the last time repeats for extra words).
function sayW(g, k, words, times, x, y, o) {
  o = o || {};
  if (k.t < times[0] || (o.until != null && k.t >= o.until)) return;
  const size = o.size || 64, wt = o.weight || 700, al = o.align || 'right', out = o.until != null ? k.clamp((o.until - k.t) / 0.2) : 1;
  g.save(); g.font = k.font(size, wt);
  const gap = size * 0.28, ws = words.map(w => g.measureText(w).width), tot = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1);
  let R = al === 'right' ? x : al === 'center' ? x + tot / 2 : x + tot;
  if (o.plate) { const first = times[0]; g.globalAlpha = out * k.enter(first, 0.15, 'out'); g.fillStyle = o.plate; g.fillRect(R - tot - size * 0.45, y - size * 0.85, tot + size * 0.9, size * 1.7); if (o.bar) { g.fillStyle = o.bar; g.fillRect(R + size * 0.45 - 5, y - size * 0.85, 5, size * 1.7); } }
  g.shadowColor = o.plate ? 'transparent' : 'rgba(0,0,0,0.6)'; g.shadowBlur = o.plate ? 0 : 16;
  words.forEach((w, i) => {
    const t0 = times[Math.min(i, times.length - 1)], cx = R - ws[i] / 2; R -= ws[i] + gap;
    if (k.t < t0) return; const p = k.enter(t0, 0.22, 'out');
    g.globalAlpha = out * p; k.text(g, w, cx, y + (1 - p) * 14, { size: size, weight: wt, color: Array.isArray(o.color) ? o.color[i] : (o.color || INK), align: 'center' });
  });
  g.restore();
}
// headW: the headline top-right with the red bar, word by word
function headW(g, k, words, times, o) {
  o = o || {};
  if (k.t < times[0] || (o.until != null && k.t >= o.until)) return;
  const x = o.x || k.W - 145, y = o.y || 132, h = k.enter(times[0], 0.45, 'out'), out = o.until != null ? k.clamp((o.until - k.t) / 0.2) : 1;
  g.save(); g.globalAlpha *= out; g.fillStyle = RED; g.fillRect(x + 27, y - 46, 6, 92 * h); g.restore();
  sayW(g, k, words, times, x, y, { size: o.size || 64, color: o.color, until: o.until });
}
// wrapL: split a (Latin) string into lines that fit maxW at this size/weight (deterministic, measured in-frame)
function wrapL(g, k, str, size, wt, maxW) {
  g.save(); g.font = k.font(size, wt); const out = []; let cur = '';
  str.split(' ').forEach(w => { const t = cur ? cur + ' ' + w : w; if (cur && g.measureText(t).width > maxW) { out.push(cur); cur = w; } else cur = t; });
  if (cur) out.push(cur); const ws = out.map(l => g.measureText(l).width); g.restore(); return out.map((l, i) => [l, ws[i]]);
}
// drawL: draw wrapped Latin lines left-aligned from (x, y), line height lh; returns their boxes [x, y, w]
function drawL(g, k, lines, x, y, size, wt, color, lh) {
  return lines.map(([l, w], i) => { const yy = y + i * (lh || size * 1.32); g.save(); g.font = k.font(size, wt); g.fillStyle = color; g.textAlign = 'left'; g.textBaseline = 'middle'; g.direction = 'ltr'; g.fillText(l, x, yy); g.restore(); return [x, yy, w]; });
}
