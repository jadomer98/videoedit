// st_vinv.js — Visual Investigation look (Lemo style "visual-investigation"), Canvas 2D.
// A cold investigation desk: hard-edged panels with 1 px frames on #0B0C0E, real photographs graded grey, a re-typeset
// document card, red that only POINTS (circles drawn clockwise, highlights wiped, sync links, strike-throughs).
// Elements cut in with a 3-frame white flash; only drawn things are progressive. Uncertainty is drawn: dashed grey links.
'use strict';
const VI = { ground: '#0B0C0E', panel: '#141619', hair: '#2E3238', text: '#ECEAE4', text2: '#8B9097', tick: '#4A4F57', red: '#D93A2B', paper: '#E4E0D4', pink: '#1D1D1B' };
STYLES.vinv = { tr: 'cut', post: (c) => vignette(c, 0.35) };
VI.bg = (c) => { c.fillStyle = VI.ground; c.fillRect(0, 0, WID, HEI); };
VI.panel = (c, x, y, w, h, fill = VI.panel) => { c.save(); c.fillStyle = fill; c.fillRect(x, y, w, h); c.strokeStyle = VI.hair; c.lineWidth = 1; c.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1); c.restore(); };
// source tag: 6×12 chip + short tag in the secondary colour, just above its frame (right-aligned for Arabic)
VI.tag = (c, x, y, str) => { c.save(); c.fillStyle = VI.text2; c.fillRect(x - 6, y - 14, 6, 12); c.restore(); arText(c, 0, str, x - 16, y - 2, { size: 24, wt: 500, color: VI.text2, align: 'right', mode: 'pop', dur: 0 }); };
VI.flash = (c, T, t0, x, y, w, h) => { const a = 1 - seg(T, t0, t0 + 0.13); if (T < t0 || a <= 0) return; c.save(); c.globalAlpha = a * 0.85; c.fillStyle = '#fff'; c.fillRect(x, y, w, h); c.restore(); };
VI.on = (T, t0) => T >= t0;
// photograph in a panel: greyscale grade, slow push ≤ 1.06; returns a map from image-fraction (u,v) to screen
VI.photo = (c, im, x, y, w, h, T, t0, t1, o = {}) => {
  const z = lerp(1, 1.06, seg(T, t0, t1)), k = Math.max(w / im.width, h / im.height) * z * (o.s || 1);
  const cx = x + w / 2 + (o.dx || 0), cy = y + h / 2 + (o.dy || 0), iw = im.width * k, ih = im.height * k;
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.filter = 'grayscale(1) contrast(1.22) brightness(0.94)';
  c.drawImage(im, cx - iw * (o.fx ?? 0.5), cy - ih * (o.fy ?? 0.5), iw, ih); c.filter = 'none'; c.restore();
  c.save(); c.strokeStyle = VI.hair; c.lineWidth = 1; c.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1); c.restore();
  return (u, v) => [cx - iw * (o.fx ?? 0.5) + u * iw, cy - ih * (o.fy ?? 0.5) + v * ih];
};
// red circle drawn clockwise in 0.5 s
VI.ring = (c, T, x, y, r, t0, col = VI.red) => {
  if (T < t0) return 0; const p = E.out(seg(T, t0, t0 + 0.5));
  c.save(); c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p); c.stroke(); c.restore(); return p;
};
// highlight a line on paper: red multiply, wiped right → left (Arabic)
VI.hl = (c, T, x, y, w, h, t0) => { if (T < t0) return; const p = E.out(seg(T, t0, t0 + 0.45)); c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = 0.6; c.fillStyle = VI.red; c.fillRect(x + w * (1 - p), y, w * p, h); c.restore(); };
// a link between two screen points; dashed; grey when uncertain
VI.link = (c, a, b, p, o = {}) => {
  if (p <= 0) return; c.save(); c.strokeStyle = o.col || VI.red; c.lineWidth = o.w || 2.5; c.setLineDash(o.dash || [12, 8]);
  c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(lerp(a[0], b[0], p), lerp(a[1], b[1], p)); c.stroke(); c.restore();
};
VI.strike = (c, x0, x1, y, p) => { if (p <= 0) return; c.save(); c.strokeStyle = VI.red; c.lineWidth = 5; c.beginPath(); c.moveTo(x1, y); c.lineTo(lerp(x1, x0, p), y); c.stroke(); c.restore(); };
// the document card: re-typeset transcription, two columns with headers (no fake text: typed bars stand for the lines)
VI.memo = (c, x, y, w, h, o = {}) => {
  c.save(); c.fillStyle = VI.paper; c.fillRect(x, y, w, h); c.restore();
  const r = rng(o.seed || 9), lineH = 26, cw = (w - 90) / 2;
  // heading of the card (transcription, Arabic)
  arText(c, 0, o.title || 'حسابات الكلفة والمنفعة', x + w - 40, y + 70, { size: 34, wt: 700, color: VI.pink, align: 'right', mode: 'pop', dur: 0 });
  c.save(); c.fillStyle = 'rgba(29,29,27,0.65)'; c.fillRect(x + 40, y + 96, w - 80, 2); c.restore();
  const cols = o.cols || ['الكلفة', 'المنفعة'];
  cols.forEach((name, i) => {
    const cx = x + w - 40 - i * (cw + 10);   // right column first
    arText(c, 0, name, cx, y + 150, { size: 30, wt: 700, color: VI.pink, align: 'right', mode: 'pop', dur: 0 });
    for (let k = 0; k < (o.rows || 9); k++) { const lw = cw * (0.55 + r() * 0.4); c.save(); c.fillStyle = 'rgba(29,29,27,0.42)'; c.fillRect(cx - lw, y + 190 + k * lineH * 1.45, lw, 9); c.restore(); }
  });
  return { colX: (i) => x + w - 40 - i * (cw + 10), cw, headY: y + 150, rowsY: y + 182, rowsH: (o.rows || 9) * lineH * 1.45 };
};
