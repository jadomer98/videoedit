// st_oneline.js — One-line Drawing (Lemo style "one-line"), Canvas 2D. Used by cat p7 (O1 the 1971 paperback, O2 the frame-up).
// ONE continuous line on warm paper: the pen never lifts for the whole block. Chapters (objects) are point lists in paper coordinates,
// each drawn inside its own time window that starts on its CapCut word; connectors fill the gaps so the stroke stays one. Width = voice ×
// pen pressure (fast = thin, slow = fat: 0.66 + 0.8·exp(−v/300)) × fine noise; a light ink bleed; pooling where the pen slows; a soft
// pen shadow at the nib (the pen itself is never drawn). One accent colour, used ONCE (the fingerprint, red). The camera follows the
// nib with lag + anticipation (−0.55…+0.4 s average), composed per chapter by a follow weight.
'use strict';
const OL = { paper: '#F4EFE4', ink: '29,26,23', acc: '192,40,30' };
STYLES.oneline = { tr: 'cut', post: (c, T) => { vignette(c, 0.22, '90,70,40'); grain(c, T, 0.025); } };
OL.tex = null; OL.base = 1300;
OL.paperTex = () => {   // 2× frame procedural paper (mottling, long fibres, tooth); anchored to paper coords, moves with the camera
  if (OL.tex) return OL.tex; const w = 4200, h = 2400, k = mkCanvas(w, h), g = k.getContext('2d'), r = rng(1971);
  g.fillStyle = OL.paper; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 380; i++) { const x = r() * w, y = r() * h, R = 80 + r() * 300, gr = g.createRadialGradient(x, y, 0, x, y, R);
    gr.addColorStop(0, `rgba(${r() < 0.5 ? '150,125,90' : '255,252,244'},${(0.025 + r() * 0.035).toFixed(3)})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - R, y - R, 2 * R, 2 * R); }
  for (let i = 0; i < 2600; i++) { const x = r() * w, y = r() * h, a = r() * Math.PI, L = 18 + r() * 70; g.strokeStyle = `rgba(120,100,70,${(0.04 + r() * 0.06).toFixed(3)})`; g.lineWidth = 0.6;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); }
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(100,80,55,${(0.04 + r() * 0.1).toFixed(3)})`; g.fillRect(r() * w, r() * h, 1.2, 1.2); }
  return (OL.tex = k);
};
// ---- shape builders (paper coords) → dense point lists ----
OL.dense = (pts, step = 6) => { const out = [pts[0]]; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step)); for (let j = 1; j <= n; j++) out.push([lerp(a[0], b[0], j / n), lerp(a[1], b[1], j / n)]); } return out; };
OL.arc = (cx, cy, rx, ry, a0, a1, n = 40) => { const o = []; for (let i = 0; i <= n; i++) { const a = lerp(a0, a1, i / n); o.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return o; };
OL.spiral = (cx, cy, r0, r1, turns, sq = 1, n = 260) => { const o = []; for (let i = 0; i <= n; i++) { const u = i / n, a = u * turns * Math.PI * 2, r = lerp(r0, r1, u); o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * sq]); } return o; };
OL.wob = (pts, amp, seed) => pts.map((p, i) => [p[0] + amp * Math.sin(i * 0.37 + seed), p[1] + amp * Math.cos(i * 0.29 + seed * 1.7)]);
// build(chapters): [{pts, t0, t1, w (voice width), acc (bool)}] → one stroke with a time per point. Time inside a chapter ∝ arc length ×
// (1 + 2.2·turn) (corners take longer); the connector from one chapter to the next runs in the gap (or the first 0.12 s of the next one)
OL.build = (ch) => {
  const P = [], TT = [], WV = [], AC = [];
  ch.forEach((c, ci) => {
    let pts = OL.dense(c.pts, 5);
    if (P.length) {   // connector: a soft curve from the last point to this chapter's first, timed in the gap
      // the connector runs along a ground line (OL.base) so it reads as the floor the objects stand on, never across a drawing
      const a = P[P.length - 1], b = pts[0], by = OL.base, con = OL.dense(Math.hypot(b[0] - a[0], b[1] - a[1]) < 300 ? [a, b] : [a, [a[0], by], [b[0], by], b], 8).slice(1);
      const ta = TT[TT.length - 1], tb = Math.max(ta + 0.06, c.t0);
      con.forEach((q, i) => { P.push(q); TT.push(lerp(ta, tb, (i + 1) / con.length)); WV.push(c.w || 5); AC.push(false); });
    }
    const wts = pts.map((q, i) => { if (!i) return 0; const d = Math.hypot(q[0] - pts[i - 1][0], q[1] - pts[i - 1][1]); let turn = 0;
      if (i > 1) { const a1 = Math.atan2(pts[i - 1][1] - pts[i - 2][1], pts[i - 1][0] - pts[i - 2][0]), a2 = Math.atan2(q[1] - pts[i - 1][1], q[0] - pts[i - 1][0]); turn = Math.abs(Math.atan2(Math.sin(a2 - a1), Math.cos(a2 - a1))); }
      return d * (1 + 2.2 * Math.min(1.2, turn)); });
    const tot = wts.reduce((s, v) => s + v, 0) || 1; let acc = 0;
    const t0 = P.length ? Math.max(c.t0, TT[TT.length - 1]) : c.t0;
    pts.forEach((q, i) => { acc += wts[i]; P.push(q); TT.push(lerp(t0, c.t1, acc / tot)); WV.push(c.w || 5); AC.push(!!c.acc); });
  });
  return { P, TT, WV, AC };
};
// nib position at T (interpolated) and the index reached
OL.nib = (S, T) => { const { P, TT } = S; if (T <= TT[0]) return [P[0], 0]; let i = 1; while (i < TT.length && TT[i] < T) i++; if (i >= TT.length) return [P[P.length - 1], P.length - 1];
  const u = (T - TT[i - 1]) / Math.max(1e-6, TT[i] - TT[i - 1]); return [[lerp(P[i - 1][0], P[i][0], u), lerp(P[i - 1][1], P[i][1], u)], i - 1]; };
// draw the stroke up to T in paper coords (the caller sets the camera transform); zw = camera zoom (for the width clamp)
OL.draw = (c, S, T, zw = 1) => {
  const { P, TT, WV, AC } = S; const [nb, n] = OL.nib(S, T); if (T < TT[0]) return nb;
  const seg = (i, j, w, col, a) => { c.strokeStyle = `rgba(${col},${a})`; c.lineWidth = w; c.beginPath(); c.moveTo(P[i][0], P[i][1]); c.lineTo(j < 0 ? nb[0] : P[j][0], j < 0 ? nb[1] : P[j][1]); c.stroke(); };
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  const wOf = (i) => { const dt = Math.max(1e-3, TT[i + 1] - TT[i]), v = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]) / dt;
    const pr = 0.66 + 0.8 * Math.exp(-v / 300), nz = 1 + 0.08 * Math.sin(i * 1.7) * Math.cos(i * 0.31); return WV[i] * pr * nz / Math.max(0.6, Math.min(1, zw)); };
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i < n; i++) {   // pass 0 = bleed (wider, faint), pass 1 = the ink
    const w = wOf(i), col = AC[i] ? OL.acc : OL.ink; if (pass === 0) seg(i, i + 1, w * 1.9, col, 0.13); else seg(i, i + 1, w, col, 0.93);
    if (pass === 1 && w > WV[i] * 1.25 && i % 3 === 0) { c.fillStyle = `rgba(${col},0.5)`; c.beginPath(); c.arc(P[i][0], P[i][1], w * 0.75, 0, Math.PI * 2); c.fill(); }   // pooling
  }
  if (n < P.length - 1) { const w = wOf(n); seg(n, -1, w, AC[n] ? OL.acc : OL.ink, 0.93); }
  c.restore(); return nb;
};
// the pen's shadow at the nib (soft wedge toward the lower right) + a tiny contact dot; fades when the line is finished
OL.pen = (c, nb, a = 1) => { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(nb[0], nb[1]);
  const g = c.createLinearGradient(0, 0, 220, 160); g.addColorStop(0, 'rgba(40,30,20,0.28)'); g.addColorStop(1, 'rgba(40,30,20,0)'); c.fillStyle = g;
  c.beginPath(); c.moveTo(6, 4); c.lineTo(240, 120); c.lineTo(205, 190); c.closePath(); c.filter = 'blur(6px)'; c.fill(); c.filter = 'none';
  c.fillStyle = 'rgba(29,26,23,0.9)'; c.beginPath(); c.arc(0, 0, 2.2, 0, Math.PI * 2); c.fill(); c.restore(); };
// camera: average nib over [T−0.55, T+0.4] (lag + anticipation), blended with a composed centre by follow weight fw
OL.cam = (S, T, comp, fw) => { let sx = 0, sy = 0, n = 0; for (let k = -0.55; k <= 0.4001; k += 0.05) { const [q] = OL.nib(S, T + k); sx += q[0]; sy += q[1]; n++; }
  return [lerp(comp[0], sx / n, fw), lerp(comp[1], sy / n, fw)]; };
// a handwritten-looking Latin title revealed left → right by p (thin ink serif)
OL.title = (c, str, x, y, size, p, o = {}) => { if (p <= 0) return; c.save(); c.font = `${o.it ? 'italic ' : ''}400 ${size}px Amiri, Georgia, serif`; const w = c.measureText(str).width;
  c.beginPath(); c.rect(x - 4, y - size * 1.2, (w + 8) * p, size * 1.7); c.clip(); c.fillStyle = `rgba(${o.col || OL.ink},0.92)`; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.direction = 'ltr'; c.fillText(str, x, y); c.restore(); };
