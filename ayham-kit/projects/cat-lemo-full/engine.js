// engine.js — ONE shared engine for the whole cat video (Lemo-Opuscar look, Canvas 2D).
// Every time here is a TIMELINE second of the studio project (25 fps). Cues come only from
// CapCut word starts (words.json = words_v2.json), snapped to the frame grid.
'use strict';
const FPS = 25, WID = 1920, HEI = 1080;
const Q = new URLSearchParams(location.search);
const CANVAS = document.getElementById('c');
const CX = CANVAS.getContext('2d');
const mkCanvas = (w = WID, h = HEI) => { const k = document.createElement('canvas'); k.width = w; k.height = h; return k; };
const BUF = [mkCanvas(), mkCanvas()];

// ---------------- math ----------------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, p) => a + (b - a) * p;
const E = {
  lin: p => p, out: p => 1 - Math.pow(1 - p, 3), in: p => p * p * p,
  io: p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2,
  sine: p => 0.5 - 0.5 * Math.cos(Math.PI * p),
  back: p => { const c = 1.3; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); },
};
// keyframes: kf(T, [[t, v], ...]) with v a number or an array of numbers
function kf(T, keys, ease = E.io) {
  if (T <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (T < keys[i][0]) {
      const [t0, a] = keys[i - 1], [t1, b] = keys[i], p = (keys[i][2] || ease)(seg(T, t0, t1));
      return Array.isArray(a) ? a.map((v, k) => lerp(v, b[k], p)) : lerp(a, b, p);
    }
  }
  return keys[keys.length - 1][1];
}
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const noise1 = (x, seed = 1) => { const i = Math.floor(x), f = x - i, h = n => { const r = rng(n * 7919 + seed * 104729); return r(); }; const u = f * f * (3 - 2 * f); return lerp(h(i), h(i + 1), u); };

// ---------------- CapCut words ----------------
const WORDS = (() => { const r = new XMLHttpRequest(); r.open('GET', 'words.json', false); r.send(); return JSON.parse(r.responseText); })();
const norm = s => s.replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[ً-ْـ]/g, '').replace(/[؟?!.,،:"«»]/g, '');
// snap to the frame the STUDIO shows the word on: an exact half frame rounds DOWN (865.30 → 865.28), like Editnow does
const snap = s => Math.ceil(s * FPS - 0.5 - 1e-6) / FPS;
function wordIndex(text, near, win = 2.5) {
  const n = norm(text); let best = -1, bd = 1e9;
  WORDS.forEach((w, i) => { if (norm(w.t) !== n) return; const d = Math.abs(w.s - near); if (d <= win && d < bd) { bd = d; best = i; } });
  if (best < 0) throw new Error(`CapCut word not found: «${text}» near ${near}s`);
  return best;
}
// W('word', approxSecond) -> exact CapCut start of that word, on the frame grid
const W = (text, near, win) => snap(WORDS[wordIndex(text, near, win)].s);
// PH('spoken words', approxSecond) -> starts of consecutive spoken words (checked one by one)
function PH(spoken, near) {
  const ws = spoken.split(/\s+/), i0 = wordIndex(ws[0], near);
  return ws.map((w, k) => {
    const x = WORDS[i0 + k];
    if (!x || norm(x.t) !== norm(w)) throw new Error(`phrase «${spoken}» breaks at «${w}» (CapCut has «${x && x.t}»)`);
    return snap(x.s);
  });
}
const WEND = (text, near) => snap(WORDS[wordIndex(text, near)].e);

// ---------------- type ----------------
const FONT = { ar: "'PlexAr'", serif: "'Amiri'", mono: "'PlexMono'", inter: "'Inter'" };
const font = (size, fam = FONT.ar, wt = 400) => `${wt} ${size}px ${fam}`;
// Arabic text: one fillText per WORD (letters stay joined), laid out right to left.
// o: size fam wt color align('right'|'center'|'left') times(number|array) mode dur gap plate stroke shadow alpha
function arLayout(c, str, x, o) {
  const words = str.split(' ');
  c.font = font(o.size, o.fam || FONT.ar, o.wt || 600);
  const gap = (o.gap ?? 0.28) * o.size;
  const ws = words.map(w => c.measureText(w).width);
  const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1);
  const align = o.align || 'center';
  let right = align === 'center' ? x + total / 2 : align === 'left' ? x + total : x;
  const left = right - total;
  const items = words.map((w, i) => { const cx = right - ws[i] / 2; right -= ws[i] + gap; return { w, cx, width: ws[i] }; });
  return { items, total, left, right: left + total };
}
function arText(c, T, str, x, y, o = {}) {
  o = { size: 56, color: '#fff', mode: 'pop', dur: 0.35, ...o };
  const L = arLayout(c, str, x, o);
  const times = o.times ?? 0;
  const tOf = i => Array.isArray(times) ? times[Math.min(i, times.length - 1)] : times;
  if (T < tOf(0)) return L;
  const out = o.out != null ? 1 - seg(T, o.out, o.out + 0.25) : 1;
  if (out <= 0) return L;
  if (o.plate) {   // dark plate grows with the words shown so far
    let shownLeft = L.right;
    L.items.forEach((it, i) => { if (T >= tOf(i)) shownLeft = it.cx - it.width / 2; });
    const pad = o.size * 0.35;
    c.save(); c.globalAlpha = (o.alpha ?? 1) * out * clamp((T - tOf(0)) / 0.12);
    c.fillStyle = o.plate; roundRect(c, shownLeft - pad, y - o.size * 1.0, L.right - shownLeft + pad * 2, o.size * 1.45, 8); c.fill();
    if (o.bar) { c.fillStyle = o.bar; c.fillRect(L.right + pad - 3, y - o.size * 1.0, 3, o.size * 1.45); }
    c.restore();
  }
  L.items.forEach((it, i) => {
    const ti = tOf(i); if (T < ti) return;
    const p = seg(T, ti, ti + o.dur);
    c.save();
    c.translate(it.cx, y);
    let a = 1, s = 1, ty = 0;
    switch (o.mode) {
      case 'pop': s = lerp(0.55, 1, E.back(p)); a = clamp(p * 3); ty = (1 - E.out(p)) * 22; break;
      case 'rise': a = E.out(p); ty = (1 - E.out(p)) * 14; break;
      case 'stamp': s = lerp(1.6, 1, E.out(p)); a = clamp(p * 4); break;
      case 'develop': a = E.out(p); if (p < 1) c.filter = `blur(${((1 - p) * 9).toFixed(2)}px)`; break;
      case 'scan': {   // written by a scan bar moving right -> left (Arabic reading order)
        const w = it.width + 8, k = E.out(p);
        c.beginPath(); c.rect(w / 2 - w * k, -o.size * 1.2, w * k + 1, o.size * 1.8); c.clip();
        break;
      }
    }
    c.globalAlpha = a * out * (o.alpha ?? 1);
    c.translate(0, ty); c.scale(s, s);
    c.font = font(o.size, o.fam || FONT.ar, o.wt || 600);
    c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    if (o.shadow) { c.shadowColor = o.shadow; c.shadowBlur = o.shadowBlur ?? 18; }
    if (o.stroke) { c.lineJoin = 'round'; c.strokeStyle = o.stroke; c.lineWidth = o.sw || 6; c.strokeText(it.w, 0, 0); }
    c.fillStyle = Array.isArray(o.color) ? o.color[i] : o.color;
    c.fillText(it.w, 0, 0);
    c.restore();
    if (o.mode === 'scan' && p < 1) {   // the bright leading edge
      const w = it.width + 8, ex = it.cx + w / 2 - w * E.out(p);
      c.save(); c.globalAlpha = (1 - p) * out; c.fillStyle = o.edge || '#ffffff'; c.fillRect(ex, y - o.size * 1.05, 1.5, o.size * 1.4); c.restore();
    }
  });
  return L;
}
// Latin / machine text, optionally written by a left->right scan bar from t0
function mono(c, str, x, y, o = {}) {
  const { size = 18, color = '#C4CED8', align = 'left', fam = FONT.mono, wt = 400, track = 1.5, T, t0, dur = 0.3, alpha = 1 } = o;
  c.save(); c.font = font(size, fam, wt); c.fillStyle = color; c.textAlign = align; c.textBaseline = 'alphabetic'; c.direction = 'ltr';
  c.letterSpacing = track + 'px'; c.globalAlpha = alpha;
  if (t0 != null) {
    if (T < t0) { c.restore(); return; }
    const w = c.measureText(str).width + 4, x0 = align === 'left' ? x : align === 'right' ? x - w : x - w / 2, k = E.out(seg(T, t0, t0 + dur));
    c.beginPath(); c.rect(x0 - 2, y - size * 1.3, w * k, size * 1.8); c.clip();
    c.fillText(str, x, y);
    if (k < 1) { c.fillStyle = '#fff'; c.fillRect(x0 + w * k, y - size, 1.5, size * 1.3); }
  } else c.fillText(str, x, y);
  c.restore();
}
function roundRect(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }

// ---------------- camera & post ----------------
function withCam(c, cx, cy, z, fn, rot = 0) { c.save(); c.translate(WID / 2, HEI / 2); if (rot) c.rotate(rot); c.scale(z, z); c.translate(-cx, -cy); fn(); c.restore(); }
const GRAIN = [0, 1, 2, 3].map(k => {
  const g = mkCanvas(256, 256), gc = g.getContext('2d'), id = gc.createImageData(256, 256), r = rng(77 + k);
  for (let i = 0; i < id.data.length; i += 4) { const v = r() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
  gc.putImageData(id, 0, 0); return g;
});
function grain(c, T, amt = 0.06) {
  const f = Math.round(T * FPS), g = GRAIN[f % 4], r = rng(f * 13 + 1), ox = -Math.floor(r() * 256), oy = -Math.floor(r() * 256);
  c.save(); c.globalAlpha = amt; c.globalCompositeOperation = 'overlay';
  for (let x = ox; x < WID; x += 256) for (let y = oy; y < HEI; y += 256) c.drawImage(g, x, y);
  c.restore();
}
function vignette(c, k = 0.5, col = '0,0,0') {
  const g = c.createRadialGradient(WID / 2, HEI / 2, HEI * 0.35, WID / 2, HEI / 2, HEI * 1.05);
  g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(1, `rgba(${col},${k})`);
  c.save(); c.fillStyle = g; c.fillRect(0, 0, WID, HEI); c.restore();
}

// ---------------- assets ----------------
const IMGS = {};
function IMG(name) { if (!IMGS[name]) { const im = new Image(); im.src = 'assets/' + name; IMGS[name] = im; } return IMGS[name]; }
function drawCover(c, im, cx, cy, s, filter) {   // image centred at cx,cy, scale s relative to "cover 1920x1080"
  const k = Math.max(WID / im.width, HEI / im.height) * s;
  c.save(); if (filter) c.filter = filter; c.drawImage(im, cx - im.width * k / 2, cy - im.height * k / 2, im.width * k, im.height * k); c.restore();
}

// ---------------- parts, shots, blocks ----------------
const STYLES = {};
const PARTS = {};
// B(t, style, draw, opts): a B-roll shot from timeline second t (a CapCut word start). F(t, opts): his face.
const B = (t, style, draw, o = {}) => ({ t, style, draw, ...o });
const F = (t, o = {}) => ({ t, face: true, ...o });
// LV(t, spec): a LIVE doc-kit window (real stock + live draw in Editnow). Never rendered here: it splits blocks like a face;
// on contact sheets it shows the stock frame + the live draw code (spec.preview).
const LV = (t, o = {}) => ({ t, face: true, live: true, ...o });
function PART(id, start, end, list) { PARTS[id] = { id, start, end, list }; }
function buildPart(P) {
  const L = P.list.slice().sort((a, b) => a.t - b.t);
  if (Math.abs(L[0].t - P.start) > 1e-6) throw new Error(`part ${P.id}: first shot must start at ${P.start}`);
  L.forEach((s, i) => { s.t0 = s.t; s.t1 = i < L.length - 1 ? L[i + 1].t : P.end; s.d = s.t1 - s.t0; s.prev = i ? L[i - 1] : null; s.i = i; if (s.d <= 0) throw new Error(`shot ${i} has no length`); });
  const blocks = []; let cur = null;
  for (const s of L) { if (s.face) { cur = null; continue; } if (!cur) { cur = { t0: s.t0, t1: s.t1, shots: [] }; blocks.push(cur); } cur.t1 = s.t1; cur.shots.push(s); }
  P.shots = L; P.blocks = blocks; return P;
}
const TRANS = {
  cut: (c, A, Bc) => c.drawImage(Bc, 0, 0),
  // X-ray: the next picture comes in behind a scan line moving the belt's way (right -> left)
  xsweep: (c, A, Bc, p) => {
    const x = WID * (1 - E.io(p));
    c.drawImage(A, 0, 0); c.save(); c.beginPath(); c.rect(x, 0, WID - x, HEI); c.clip(); c.drawImage(Bc, 0, 0); c.restore();
    c.save(); c.fillStyle = 'rgba(160,210,255,0.9)'; c.fillRect(x - 1, 0, 2, HEI); c.fillStyle = 'rgba(160,210,255,0.18)'; c.fillRect(x - 14, 0, 28, HEI); c.restore();
  },
  // Radar: scan wipe, the next view written behind a 1px bright edge (left -> right)
  scan: (c, A, Bc, p) => {
    const x = WID * E.io(p);
    c.drawImage(A, 0, 0); c.save(); c.beginPath(); c.rect(0, 0, x, HEI); c.clip(); c.drawImage(Bc, 0, 0); c.restore();
    const g = c.createLinearGradient(x - 120, 0, x, 0); g.addColorStop(0, 'rgba(179,219,255,0)'); g.addColorStop(1, 'rgba(179,219,255,0.35)');
    c.save(); c.fillStyle = g; c.fillRect(x - 120, 0, 120, HEI); c.fillStyle = '#fff'; c.fillRect(x - 1, 0, 1.5, HEI); c.restore();
  },
  // Keynote: the next shot expands out of a UI card
  expand: (c, A, Bc, p) => {
    const k = E.out(p), w = lerp(WID * 0.28, WID, k), h = lerp(HEI * 0.28, HEI, k), r = lerp(28, 0, k);
    c.drawImage(A, 0, 0); c.save(); c.fillStyle = `rgba(0,0,0,${0.6 * k})`; c.fillRect(0, 0, WID, HEI);
    roundRect(c, (WID - w) / 2, (HEI - h) / 2, w, h, r); c.clip(); c.drawImage(Bc, 0, 0); c.restore();
  },
  // Keynote: slide, the next view pushes in from the left (RTL reading order)
  slide: (c, A, Bc, p) => {
    const k = E.io(p);
    c.save(); c.globalAlpha = 1 - 0.5 * k; c.drawImage(A, WID * 0.35 * k, 0); c.restore();
    c.save(); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 50; c.drawImage(Bc, -WID * (1 - k), 0); c.restore();
  },
  // Double exposure: screen-blend dissolve
  screen: (c, A, Bc, p) => {
    c.drawImage(A, 0, 0); c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = clamp(p * 1.6); c.drawImage(Bc, 0, 0);
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = E.in(p); c.drawImage(Bc, 0, 0); c.restore();
  },
};
function resetCtx(c) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.filter = 'none'; c.shadowBlur = 0; c.shadowColor = 'transparent'; }
function paintShot(c, s, T) { resetCtx(c); c.clearRect(0, 0, WID, HEI); s.draw(c, T, s); resetCtx(c); }
function drawFace(c, s, T) {   // only seen on contact sheets: his real face plays here on the timeline
  if (s.preview) { s.preview(c, T, s); return; }
  c.fillStyle = '#26282b'; c.fillRect(0, 0, WID, HEI);
  arText(c, T, 'وجه أيهم', WID / 2, 560, { size: 110, color: '#8d939a', mode: 'pop', dur: 0 });
  const z = s.zoom ? (s.zoom.kind === 'punch' ? `PUNCH-IN @ ${s.zoom.at.toFixed(2)}s` : 'SLOW PUSH-IN') : 'NO ZOOM';
  mono(c, `FACE ${s.t0.toFixed(2)}–${s.t1.toFixed(2)}  ·  ${z}`, WID / 2, 660, { size: 26, color: '#8d939a', align: 'center' });
}
let PARTNOW, FROM = 0, TO = 1;
function setupPart() {
  const P = buildPart(PARTS[Q.get('part')]);
  PARTNOW = P;
  const b = Q.get('block');
  if (b != null) { FROM = P.blocks[+b].t0; TO = P.blocks[+b].t1; }
  else { FROM = Q.has('from') ? +Q.get('from') : P.start; TO = Q.has('to') ? +Q.get('to') : P.end; }
  window.DUR = +(TO - FROM).toFixed(4);
  window.EV = P.blocks.map((bk, i) => ({ t: 0, type: 'block', i, from: bk.t0, to: bk.t1 }))
    .concat(P.shots.filter(s => s.face && !s.live).map(s => ({ t: 0, type: 'face', from: s.t0, to: s.t1, zoom: s.zoom || null })))
    .concat(P.shots.filter(s => s.live).map(s => ({ t: 0, type: 'live', from: s.t0, to: s.t1, name: s.name || null })));
}
window.render = t => {
  const T = FROM + t + 1e-4;
  const P = PARTNOW, L = P.shots;
  let s = L[L.length - 1];
  for (const x of L) if (T >= x.t0 && T < x.t1) { s = x; break; }
  resetCtx(CX);
  if (s.face) { drawFace(CX, s, T); return; }
  const st = STYLES[s.style] || {};
  const tr = s.tr ?? st.tr ?? 'cut', trd = s.trd ?? st.trd ?? 0.3, lt = T - s.t0;
  if (tr !== 'cut' && s.prev && !s.prev.face && lt < trd) {
    const a = BUF[0].getContext('2d'), b = BUF[1].getContext('2d');
    paintShot(a, s.prev, T); paintShot(b, s, T);
    resetCtx(CX); CX.fillStyle = '#000'; CX.fillRect(0, 0, WID, HEI);
    TRANS[tr](CX, BUF[0], BUF[1], lt / trd);
  } else { CX.fillStyle = '#000'; CX.fillRect(0, 0, WID, HEI); paintShot(CX, s, T); }
  resetCtx(CX);
  if (st.post) st.post(CX, T, s);
};
// call once every style and part file is loaded
async function boot(fontSpecs) {
  setupPart();
  await Promise.all(fontSpecs.map(f => document.fonts.load(f, 'ابجد هوز Abc 123')));
  await Promise.all(Object.values(IMGS).map(im => im.complete && im.naturalWidth ? 0 : new Promise((res, rej) => { im.onload = res; im.onerror = () => rej(new Error('image failed: ' + im.src)); })));
  window.READY = true;
}
