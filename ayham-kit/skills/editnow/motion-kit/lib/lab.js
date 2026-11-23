// "Night lab" visual kit for C0402: dark navy panels, thin glowing line art, whole-word Arabic labels.
// Every function depends only on its arguments (deterministic frames). Arabic: whole words, RTL, no tracking.
import { clamp01, easeOutCubic } from './arabic.js';

export const C = {
  bg: '#0A0F1F', bg2: '#121A35', ink: '#E8ECF8', dim: '#8A93B5', faint: 'rgba(232,236,248,.14)',
  virus: '#4FE3C1', tumor: '#FF6B5A', gold: '#FFD27A', ok: '#7CE38B', warn: '#FFB547',
};
export const F = { ar: 'Alexandria', arHero: 'Alexandria', mono: 'JetBrains Mono' };
export const font = (w, s, fam = F.ar) => `${w} ${s}px "${fam}", "${F.ar}", sans-serif`;

export const seg = (t, a, d) => clamp01((t - a) / d);
export const ease = {
  out: easeOutCubic,
  inOut: u => { u = clamp01(u); return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; },
  back: u => { u = clamp01(u) - 1; const s = 1.7; return 1 + (s + 1) * u * u * u + s * u * u; },
  expo: u => (u >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp01(u))),
};
export function rng(seed = 1) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
// pop-in: returns {a, s, dy}
export function pop(t, at, { dur = .35, from = .85, rise = 24 } = {}) {
  const p = seg(t, at, dur);
  return { p, a: clamp01(p * 2.2), s: from + (1 - from) * ease.back(p), dy: rise * (1 - ease.out(p)) };
}
export function at(ctx, x, y, { s = 1, a = 1, rot = 0 } = {}, fn) {
  if (a <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); if (rot) ctx.rotate(rot); if (s !== 1) ctx.scale(s, s); fn(); ctx.restore();
}

// ---------- background ----------
let grain = null;
function grainTile() {
  if (grain) return grain;
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'), img = g.createImageData(256, 256), r = rng(9);
  for (let i = 0; i < img.data.length; i += 4) { const v = r() < .5 ? 0 : 255; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = Math.round(r() * 12); }
  g.putImageData(img, 0, 0); return (grain = c);
}
export function panelBg(ctx, x, y, w, h, { glow = [0.5, 0.42], r = 0 } = {}) {
  ctx.save();
  if (r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.clip(); }
  const g = ctx.createRadialGradient(x + w * glow[0], y + h * glow[1], 0, x + w * glow[0], y + h * glow[1], Math.max(w, h) * .75);
  g.addColorStop(0, C.bg2); g.addColorStop(1, C.bg);
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  // faint dot grid
  ctx.fillStyle = 'rgba(138,147,181,.10)';
  for (let yy = y + 30; yy < y + h; yy += 48) for (let xx = x + 30; xx < x + w; xx += 48) ctx.fillRect(xx, yy, 2, 2);
  ctx.fillStyle = ctx.createPattern(grainTile(), 'repeat'); ctx.fillRect(x, y, w, h);
  ctx.restore();
}

// ---------- strokes ----------
export function glow(ctx, color, blur = 14) { ctx.shadowColor = color; ctx.shadowBlur = blur; }
export function line(ctx, pts, p = 1, { color = C.ink, lw = 3, blur = 10, dash = null } = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; glow(ctx, color, blur);
  if (dash) ctx.setLineDash(dash);
  let total = 0; const L = [];
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); total += d; }
  let left = total * clamp01(p);
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length && left > 0; i++) {
    const k = Math.min(1, left / L[i - 1]);
    ctx.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k);
    left -= L[i - 1];
  }
  ctx.stroke(); ctx.restore();
}
export function circle(ctx, x, y, r, p = 1, { color = C.ink, lw = 3, blur = 10, fill = null, start = -Math.PI / 2, dash = null } = {}) {
  if (p <= 0) return;
  ctx.save(); glow(ctx, color, blur);
  if (fill) { ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
  ctx.strokeStyle = color; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); ctx.arc(x, y, r, start, start + Math.PI * 2 * clamp01(p)); ctx.stroke(); ctx.restore();
}
export function rrect(ctx, x, y, w, h, r, { stroke = C.ink, fill = null, lw = 3, blur = 8, p = 1 } = {}) {
  ctx.save(); glow(ctx, stroke || fill, blur);
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke && p > 0) {
    ctx.strokeStyle = stroke; ctx.lineWidth = lw;
    if (p < 1) { const per = 2 * (w + h); ctx.setLineDash([per * p, per]); }
    ctx.stroke();
  }
  ctx.restore();
}

// ---------- text ----------
export function text(ctx, s, x, y, { size = 40, weight = 600, color = C.ink, align = 'center', fam = F.ar, a = 1, blur = 0, base = 'middle' } = {}) {
  if (a <= 0.001 || !s) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.direction = /[؀-ۿ]/.test(s) ? 'rtl' : 'ltr';
  ctx.textAlign = align; ctx.textBaseline = base; ctx.font = font(weight, size, fam);
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  if (blur) glow(ctx, color, blur);
  ctx.fillStyle = color; ctx.fillText(s, x, y); ctx.restore();
}
// whole-word label pop
export function label(ctx, s, x, y, t, t0, o = {}) {
  const e = pop(t, t0, { rise: 16 });
  at(ctx, x, y + e.dy, { a: e.a * (o.a ?? 1) }, () => text(ctx, s, 0, 0, o));
}
// small pill tag
export function chip(ctx, s, x, y, { size = 30, color = C.ink, bg = 'rgba(18,26,53,.9)', border = C.faint, fam = F.ar, weight = 600, a = 1, s: sc = 1 } = {}) {
  if (a <= 0.001) return;
  ctx.save(); ctx.font = font(weight, size, fam);
  const w = ctx.measureText(s).width + size * 1.1, h = size * 1.75;
  at(ctx, x, y, { a, s: sc }, () => {
    rrect(ctx, -w / 2, -h / 2, w, h, h / 2, { stroke: border, fill: bg, lw: 2, blur: 0 });
    text(ctx, s, 0, 2, { size, color, fam, weight });
  });
  ctx.restore();
  return w;
}
// small mono caption like "SCALE · 10^-9 m"
export function mono(ctx, s, x, y, o = {}) { text(ctx, s, x, y, { size: 22, weight: 500, color: C.dim, fam: F.mono, ...o }); }

// ---------- icons ----------
// virus: core circle + spikes. spin in radians.
export function virus(ctx, x, y, r, { a = 1, spin = 0, color = C.virus, n = 10 } = {}) {
  if (a <= 0.001) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(spin); glow(ctx, color, r * .6);
  ctx.strokeStyle = color; ctx.lineWidth = Math.max(1.5, r * .12);
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const q = i / n * Math.PI * 2, c = Math.cos(q), s = Math.sin(q);
    ctx.beginPath(); ctx.moveTo(c * r, s * r); ctx.lineTo(c * r * 1.45, s * r * 1.45); ctx.stroke();
    ctx.beginPath(); ctx.arc(c * r * 1.55, s * r * 1.55, r * .13, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha *= .35; ctx.beginPath(); ctx.arc(0, 0, r * .45, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
// tumor: wobbly coral blob
export function tumor(ctx, x, y, r, t, { a = 1, color = C.tumor, seed = 3, fillA = .22 } = {}) {
  if (a <= 0.001 || r <= 0) return;
  const R = rng(seed), k = [R(), R(), R(), R()];
  ctx.save(); ctx.globalAlpha *= a; glow(ctx, color, 18);
  ctx.beginPath();
  for (let i = 0; i <= 64; i++) {
    const q = i / 64 * Math.PI * 2;
    const rr = r * (1 + .07 * Math.sin(q * 3 + k[0] * 6 + t * 1.3) + .05 * Math.sin(q * 5 + k[1] * 6 - t * .9));
    const px = x + Math.cos(q) * rr, py = y + Math.sin(q) * rr * .9;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = hexA(color, fillA); ctx.fill();
  ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
}
export function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`;
}
// syringe pointing left (needle at left). p = draw progress, fill = liquid 0..1
export function syringe(ctx, x, y, L, { p = 1, fill = 0, liquid = 'rgba(160,220,255,.35)', a = 1, plunge = 0 } = {}) {
  at(ctx, x, y, { a }, () => {
    const bw = L * .55, bh = L * .13, bx = -bw / 2, by = -bh / 2;
    if (fill > 0) { ctx.save(); ctx.fillStyle = liquid; glow(ctx, '#A0DCFF', 12); ctx.fillRect(bx + 4, by + 4, (bw - 8) * fill * (1 - plunge * .9), bh - 8); ctx.restore(); }
    line(ctx, [[bx, by], [bx + bw, by], [bx + bw, by + bh], [bx, by + bh], [bx, by]], seg(p, 0, .5) );
    // needle
    line(ctx, [[bx, 0], [bx - L * .32, 0]], seg(p, .45, .3), { lw: 2 });
    // plunger
    const px = bx + bw - (bw - 10) * plunge;
    line(ctx, [[px + L * .22, -bh * .35], [px + L * .22, bh * .35]], seg(p, .7, .3));
    line(ctx, [[px, 0], [px + L * .22, 0]], seg(p, .7, .3));
    line(ctx, [[bx + bw, -bh * .9], [bx + bw, bh * .9]], seg(p, .55, .25));
    // ticks
    for (let i = 1; i < 6; i++) line(ctx, [[bx + bw * i / 6, by], [bx + bw * i / 6, by + bh * .3]], seg(p, .6, .3), { lw: 1.5, blur: 4, color: C.dim });
  });
}
// simple stick figure (head + body), standing. h = total height
export function person(ctx, x, y, h, { p = 1, color = C.ink, coat = false, a = 1 } = {}) {
  at(ctx, x, y, { a }, () => {
    const hr = h * .1;
    circle(ctx, 0, -h + hr, hr, seg(p, 0, .3), { color });
    line(ctx, [[0, -h + hr * 2], [0, -h * .42]], seg(p, .2, .25), { color });
    line(ctx, [[-h * .17, -h * .55], [0, -h * .72], [h * .17, -h * .55]], seg(p, .35, .25), { color });
    line(ctx, [[-h * .12, 0], [0, -h * .42], [h * .12, 0]], seg(p, .5, .3), { color });
    if (coat) line(ctx, [[-h * .14, -h * .74], [-h * .2, -h * .3], [h * .2, -h * .3], [h * .14, -h * .74]], seg(p, .6, .4), { color: '#FFFFFF', lw: 2.5 });
  });
}
// lying figure on a bed
export function bed(ctx, x, y, w, { p = 1, a = 1, patient = 1 } = {}) {
  at(ctx, x, y, { a }, () => {
    line(ctx, [[-w / 2, 0], [w / 2, 0]], seg(p, 0, .4));
    line(ctx, [[-w / 2, -w * .18], [-w / 2, w * .16]], seg(p, .2, .3));
    line(ctx, [[w / 2, -w * .08], [w / 2, w * .16]], seg(p, .25, .3));
    if (patient > 0) {
      circle(ctx, -w * .36, -w * .07, w * .055, seg(p, .45, .3) * patient);
      line(ctx, [[-w * .29, -w * .05], [w * .38, -w * .05]], seg(p, .55, .35) * patient);
    }
  });
}
export function flask(ctx, x, y, h, { p = 1, a = 1, fill = 0, color = C.ink } = {}) {
  at(ctx, x, y, { a }, () => {
    const w = h * .8, n = h * .22;
    if (fill > 0) {
      ctx.save(); ctx.beginPath(); ctx.moveTo(-n / 2, -h * .55); ctx.lineTo(-w / 2, 0); ctx.lineTo(w / 2, 0); ctx.lineTo(n / 2, -h * .55); ctx.closePath(); ctx.clip();
      ctx.fillStyle = hexA(C.virus, .18); ctx.fillRect(-w / 2, -h * .5 * fill, w, h); ctx.restore();
    }
    line(ctx, [[-n / 2, -h], [-n / 2, -h * .55], [-w / 2, 0], [w / 2, 0], [n / 2, -h * .55], [n / 2, -h]], p, { color });
    line(ctx, [[-n * .8, -h], [n * .8, -h]], seg(p, .7, .3), { color });
  });
}
export function check(ctx, x, y, s, p, { color = C.ok, lw = 7 } = {}) {
  line(ctx, [[x - s * .5, y], [x - s * .12, y + s * .38], [x + s * .55, y - s * .42]], p, { color, lw, blur: 14 });
}
export function cross(ctx, x, y, s, p, { color = C.tumor, lw = 7 } = {}) {
  line(ctx, [[x - s / 2, y - s / 2], [x + s / 2, y + s / 2]], seg(p, 0, .5), { color, lw, blur: 14 });
  line(ctx, [[x + s / 2, y - s / 2], [x - s / 2, y + s / 2]], seg(p, .5, .5), { color, lw, blur: 14 });
}
// rubber stamp (whole word), slams in at t0
export function stamp(ctx, s, x, y, t, t0, { size = 64, color = C.tumor, rot = -.12 } = {}) {
  const p = seg(t, t0, .25); if (p <= 0) return;
  size *= 1;
  const sc = 1.6 - .6 * ease.expo(p), shake = p < 1 ? 0 : Math.max(0, 1 - (t - t0 - .25) / .15) * 3 * Math.sin((t - t0) * 90);
  at(ctx, x + shake, y, { s: sc, a: clamp01(p * 3), rot }, () => {
    ctx.save(); ctx.font = font(800, size, F.arHero);
    const w = ctx.measureText(s).width + size * .9, h = size * 1.55; ctx.restore();
    rrect(ctx, -w / 2, -h / 2, w, h, 12, { stroke: color, lw: 5, blur: 12 });
    text(ctx, s, 0, 4, { size, weight: 800, color, fam: F.arHero, blur: 10 });
  });
}
export function rolling(from, to, p, d = 0) { const v = from + (to - from) * ease.out(p); return v.toFixed(d); }
// document card with lines
export function doc(ctx, x, y, w, h, { p = 1, a = 1, title = '', lines = 6, rot = 0, hi = -1, hiP = 0 } = {}) {
  at(ctx, x, y, { a, rot }, () => {
    rrect(ctx, -w / 2, -h / 2, w, h, 14, { stroke: C.ink, fill: 'rgba(14,20,42,.95)', lw: 2.5, blur: 8, p });
    if (title) text(ctx, title, 0, -h / 2 + 46, { size: 30, weight: 700, a: seg(p, .5, .3), fam: /[A-Za-z]/.test(title) ? F.mono : F.ar });
    for (let i = 0; i < lines; i++) {
      const yy = -h / 2 + 100 + i * ((h - 140) / lines), ww = w * (i % 3 === 2 ? .5 : .78);
      if (i === hi && hiP > 0) { ctx.save(); ctx.fillStyle = hexA(C.gold, .28); ctx.fillRect(-ww / 2 - 8, yy - 12, (ww + 16) * ease.out(hiP), 24); ctx.restore(); }
      line(ctx, [[ww / 2, yy], [-ww / 2, yy]], seg(p, .4 + i * .05, .3), { color: i === hi && hiP > 0 ? C.gold : C.dim, lw: 4, blur: 2 });
    }
  });
}
