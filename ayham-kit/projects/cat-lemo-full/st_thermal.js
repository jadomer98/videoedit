// st_thermal.js — Thermal Camera look (Lemo style "thermal-camera"), Canvas 2D.
// Every pixel is a temperature painted into a low-res sensor buffer (320×180), then mapped through ONE iron palette with
// sensor noise, column stripes and optics softness, upscaled to 1080p. The camera's own instruments are on screen:
// colour scale with its range (right edge), spot meter with a reading, a T+ clock (bottom left). Labels white with a dark halo.
// Thread: Arabic labels in Plex Sans Arabic; the isotherm/alarm colour is the film's one red instead of the recipe's green.
'use strict';
const TH = { TW: 320, TH: 180, lo: -5, hi: 60, red: '#D93A2B' };
STYLES.thermal = { tr: 'cut', post: (c, T) => { grain(c, T, 0.05); vignette(c, 0.45); } };
TH.LUT = (() => {
  const stops = ['#000008', '#120554', '#4D0894', '#991294', '#DB3352', '#FA7812', '#FFBF21', '#FFFADB'].map(h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)));
  const L = new Uint8ClampedArray(256 * 3);
  for (let i = 0; i < 256; i++) { const f = i / 255 * (stops.length - 1), a = Math.floor(f), b = Math.min(stops.length - 1, a + 1), u = f - a; for (let k = 0; k < 3; k++) L[i * 3 + k] = lerp(stops[a][k], stops[b][k], u); }
  return L;
})();
TH.buf = mkCanvas(TH.TW, TH.TH); TH.bx = TH.buf.getContext('2d', { willReadFrequently: true });
TH.cols = (() => { const r = rng(5); return Array.from({ length: TH.TW }, () => (r() - 0.5) * 3.2); })();
// grey level of a temperature on the current scale
TH.g = (t, a = 1) => { const v = Math.round(clamp((t - TH.lo) / (TH.hi - TH.lo)) * 255); return `rgba(${v},${v},${v},${a})`; };
// paint(tc, T): draw temperatures in 1920×1080 coordinates with TH.g(); everything is read back through the sensor
TH.render = (c, T, paint) => {
  const tc = TH.bx; tc.setTransform(1, 0, 0, 1, 0, 0); tc.filter = 'none'; tc.globalAlpha = 1; tc.clearRect(0, 0, TH.TW, TH.TH);
  tc.setTransform(TH.TW / WID, 0, 0, TH.TH / HEI, 0, 0);
  paint(tc, T);
  tc.setTransform(1, 0, 0, 1, 0, 0);
  // optics softness: one small blur pass of the buffer onto itself
  tc.filter = 'blur(0.7px)'; tc.drawImage(TH.buf, 0, 0); tc.filter = 'none';
  const id = tc.getImageData(0, 0, TH.TW, TH.TH), d = id.data, r = rng(Math.round(T * FPS) * 7 + 3);
  for (let y = 0; y < TH.TH; y++) for (let x = 0; x < TH.TW; x++) {
    const i = (y * TH.TW + x) * 4, sh = ((x - TH.TW / 2) ** 2 + (y - TH.TH / 2) ** 2) / (TH.TW * TH.TW) * 18;   // corner shading
    const v = clamp(Math.round(d[i] + (r() - 0.5) * 4 + TH.cols[x] - sh), 0, 255);
    d[i] = TH.LUT[v * 3]; d[i + 1] = TH.LUT[v * 3 + 1]; d[i + 2] = TH.LUT[v * 3 + 2]; d[i + 3] = 255;
  }
  tc.putImageData(id, 0, 0);
  c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(TH.buf, 0, 0, WID, HEI); c.restore();
};
// instruments
TH.scale = (c) => {
  const x = 1820, y0 = 210, y1 = 870, g = c.createLinearGradient(0, y1, 0, y0);
  for (let i = 0; i <= 8; i++) { const k = Math.round(i / 8 * 255) * 3; g.addColorStop(i / 8, `rgb(${TH.LUT[k]},${TH.LUT[k + 1]},${TH.LUT[k + 2]})`); }
  c.save(); c.fillStyle = g; c.fillRect(x, y0, 26, y1 - y0); c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 1.5; c.strokeRect(x, y0, 26, y1 - y0); c.restore();
  const t = (s, y) => { c.save(); c.shadowColor = 'rgba(0,0,0,0.9)'; c.shadowBlur = 6; mono(c, s, x + 13, y, { size: 24, color: '#fff', align: 'center', fam: FONT.mono, wt: 600, track: 0 }); c.restore(); };
  t(TH.hi.toFixed(1) + '°', y0 - 16); t(TH.lo.toFixed(1) + '°', y1 + 36);
};
TH.clock = (c, sec) => { c.save(); c.shadowColor = 'rgba(0,0,0,0.9)'; c.shadowBlur = 6; mono(c, 'T+' + sec.toFixed(1).padStart(4, '0') + ' s', 70, 1010, { size: 30, color: '#fff', fam: FONT.mono, wt: 600, track: 1 }); c.restore(); };
// spot meter: crosshair collapses onto (x,y) from t0, reading sits beside it and refreshes at ~6 Hz
TH.spot = (c, T, x, y, val, t0, o = {}) => {
  if (T < t0) return; const k = E.out(seg(T, t0, t0 + 0.3)), s = lerp(90, 26, k);
  c.save(); c.strokeStyle = o.col || '#fff'; c.lineWidth = 2.2; c.shadowColor = 'rgba(0,0,0,0.9)'; c.shadowBlur = 6;
  c.beginPath(); c.moveTo(x - s, y); c.lineTo(x - 8, y); c.moveTo(x + 8, y); c.lineTo(x + s, y); c.moveTo(x, y - s); c.lineTo(x, y - 8); c.moveTo(x, y + 8); c.lineTo(x, y + s); c.stroke();
  c.restore();
  if (k > 0.8) { const f = Math.floor(T * 6), jit = (rng(f * 31 + Math.round(x))() - 0.5) * 0.2; c.save(); c.shadowColor = 'rgba(0,0,0,0.95)'; c.shadowBlur = 8; mono(c, (val + jit).toFixed(1) + '°C', x + (o.left ? -40 : 40), y - 34, { size: 30, color: o.col || '#fff', align: o.left ? 'right' : 'left', fam: FONT.mono, wt: 600, track: 0 }); c.restore(); }
};
// a label on a leader (white, dark halo), Arabic written on right→left
TH.label = (c, T, str, ax, ay, lx, ly, t0, o = {}) => {
  if (T < t0) return; const p = E.out(seg(T, t0, t0 + 0.3));
  c.save(); c.strokeStyle = o.color || '#fff'; c.lineWidth = 2; c.shadowColor = 'rgba(0,0,0,0.9)'; c.shadowBlur = 6;
  c.beginPath(); c.moveTo(ax, ay); c.lineTo(lerp(ax, lx, p), lerp(ay, ly, p)); c.stroke(); c.restore();
  arText(c, T, str, lx + (o.align === 'left' ? 12 : -12), ly + 14, { size: o.size || 46, wt: 700, color: o.color || '#fff', align: o.align || 'right', times: t0 + 0.15, mode: 'scan', dur: 0.35, out: o.out, shadow: 'rgba(0,0,0,0.95)', shadowBlur: 12 });
};
// scan line that turns the frame into heat (opening move)
TH.scanEdge = (c, x) => { c.save(); c.fillStyle = '#fff'; c.fillRect(x - 1, 0, 2, HEI); const g = c.createLinearGradient(x, 0, x + 90, 0); g.addColorStop(0, 'rgba(255,190,120,0.35)'); g.addColorStop(1, 'rgba(255,190,120,0)'); c.fillStyle = g; c.fillRect(x, 0, 90, HEI); c.restore(); };
