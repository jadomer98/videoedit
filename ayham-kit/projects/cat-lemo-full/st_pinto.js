// st_pinto.js — ONE shape list for the 1971 Ford Pinto (side view, front LEFT, rear RIGHT), shared by every p4 style
// (blueprint, thermal, investigation board, style burst: the tudor-knight "one rig, many renderers" method).
// Local units: x 0 (front bumper) → 1000 (rear bumper), y 0 = ground, up is negative. Proportions from the real car
// (4.1 m long, 1.3 m high, 2.39 m wheelbase): wheels at x 195 / 778, r 72.
'use strict';
const PT = {};
PT.arc = (cx, cy, r, a0, a1, n = 24) => { const o = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; o.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return o; };
PT.WF = [195, -75]; PT.WR = [778, -75]; PT.WRAD = 72;
PT.body = [
  [0, -92], [2, -128], [14, -146], [60, -158], [180, -168], [300, -178], [330, -182],
  [455, -292], [520, -312], [620, -318], [700, -310], [780, -282], [880, -238], [950, -214], [985, -200],
  [998, -176], [1000, -150], [1000, -96], [992, -72], [877, -66],
  ...PT.arc(778, -75, 99, 0, -Math.PI, 20),
  [679, -66], [294, -66],
  ...PT.arc(195, -75, 99, 0, -Math.PI, 20),
  [96, -66], [20, -66], [4, -76],
];
PT.glassF = [[468, -214], [447, -284], [540, -303], [612, -305], [616, -214]];
PT.glassR = [[632, -214], [629, -304], [698, -300], [770, -276], [835, -226]];
PT.doors = [[[432, -70], [440, -214]], [[622, -70], [622, -214]]];
PT.belt = [[330, -186], [960, -206]];
PT.bumpF = [[-8, -120], [34, -120], [34, -98], [-8, -98]];
PT.bumpR = [[968, -132], [1010, -132], [1010, -104], [968, -104]];
PT.wheel = (c) => PT.arc(c[0], c[1], PT.WRAD, 0, Math.PI * 2, 36);
PT.hub = (c) => PT.arc(c[0], c[1], 30, 0, Math.PI * 2, 24);
// hidden parts (the fuel system)
PT.tank = [[812, -138], [952, -138], [952, -80], [812, -80]];
PT.diff = PT.arc(778, -82, 30, 0, Math.PI * 2, 24);
PT.bolts = [[[790, -100], [809, -100]], [[792, -82], [810, -82]], [[790, -64], [809, -64]]];
PT.neck = [[832, -138], [850, -170], [872, -198], [884, -206]];
PT.fuelLine = [[812, -92], [800, -60], [500, -60], [170, -60], [150, -96]];
PT.engine = [[60, -170], [250, -170], [250, -88], [60, -88]];
PT.floor = [[700, -142], [990, -142]];
PT.shield = [[800, -122], [806, -122], [806, -58], [800, -58]];   // the fix: a plastic shield between the bolts and the tank
// generic small-car silhouettes for "a broader analysis of all cars" (investigation board)
PT.sil = (kind) => {
  const r = [[0, -80], [10, -140], [300, -170], [440 + kind * 8, -290 - kind * 6], [700 - kind * 10, -300], [880 - kind * 20, -230 - kind * 8], [1000, -190], [1000, -80]];
  return r;
};
// polyline helpers
PT.len = (pts, closed) => { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (closed) L += Math.hypot(pts[0][0] - pts[pts.length - 1][0], pts[0][1] - pts[pts.length - 1][1]); return L; };
PT.path = (c, pts, closed, X = (p) => p) => { c.beginPath(); pts.forEach((p, i) => { const q = X(p); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); if (closed) c.closePath(); };
// stroke a polyline drawn on up to fraction p (arc length), in the current transform
PT.stroke = (c, pts, p = 1, closed = false) => {
  if (p <= 0) return;
  PT.path(c, pts, closed);
  if (p < 1) { const L = PT.len(pts, closed); c.setLineDash([L * p, L + 10]); }
  c.stroke(); c.setLineDash([]);
};
// the polyline cut at arc-length fraction p (closed shapes get their closing segment)
PT.cut = (pts, p, closed) => {
  const P = closed ? pts.concat([pts[0]]) : pts; if (p >= 1) return P;
  const L = PT.len(P) * p; let acc = 0; const o = [P[0]];
  for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (acc + d >= L) { const u = d ? (L - acc) / d : 0; o.push([lerp(P[i - 1][0], P[i][0], u), lerp(P[i - 1][1], P[i][1], u)]); return o; } acc += d; o.push(P[i]); }
  return o;
};
// the nib at the head of a drawing stroke (screen glow), returns the point
PT.headAt = (pts, p) => {
  const L = PT.len(pts) * p; let acc = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (acc + d >= L) { const u = (L - acc) / d; return [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; } acc += d; }
  return pts[pts.length - 1];
};
// place the car: local → sheet coordinates (X0 = front bumper x, Y0 = ground y, s = px per unit)
PT.place = (X0, Y0, s) => (p) => [X0 + p[0] * s, Y0 + p[1] * s];
PT.tf = (pts, X) => pts.map(X);
