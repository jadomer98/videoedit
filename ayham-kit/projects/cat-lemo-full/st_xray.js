// st_xray.js — Security X-ray look (Lemo style "security-xray"), Canvas 2D.
// Colour code: organic orange, mixed/bone green, metal blue, opaque black. Machine text English mono; operator labels Arabic.
'use strict';
const XR = {
  belt: '#080F1A', belt2: '#0E1B2E', chrome: '#9FB3C8', chromeD: '#5D7088',
  org: [255, 133, 26], mix: [115, 235, 51], met: [46, 122, 255],
  amber: 'rgb(255,178,58)', red: 'rgb(255,74,64)', green: 'rgb(96,232,140)', pale: '#8FC8FF',
  IMG: { x: 70, y: 118, w: 1780, h: 790 },
};
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
STYLES.xray = { tr: 'xsweep', trd: 0.35, post: (c, T) => { grain(c, T, 0.05); vignette(c, 0.35); } };

// console chrome around the image (never moves)
XR.console = (c, T, o = {}) => {
  const I = XR.IMG;
  c.fillStyle = XR.belt; c.fillRect(0, 0, WID, HEI);
  c.fillStyle = XR.belt2; c.fillRect(I.x, I.y, I.w, I.h);
  // belt rollers hint
  c.save(); c.globalAlpha = 0.25; c.strokeStyle = '#1a2b44'; c.lineWidth = 1;
  const off = ((o.beltX || 0) % 60 + 60) % 60;
  for (let x = I.x - 60 + off; x < I.x + I.w; x += 60) { c.beginPath(); c.moveTo(x, I.y + I.h - 26); c.lineTo(x, I.y + I.h); c.stroke(); }
  c.restore();
  c.strokeStyle = '#22364f'; c.lineWidth = 1; c.strokeRect(I.x + 0.5, I.y + 0.5, I.w - 1, I.h - 1);
  // top bar
  const clock = 2 * 3600 + 14 * 60 + 7 + Math.floor(T);
  const hh = String(Math.floor(clock / 3600)).padStart(2, '0'), mm = String(Math.floor(clock / 60) % 60).padStart(2, '0'), ss = String(clock % 60).padStart(2, '0');
  mono(c, `LANE 03   BELT ${o.belt ?? '0.20'} m/s   BAG ${o.bag ?? '0417'}`, I.x, 70, { size: 20, color: XR.chrome });
  mono(c, `${hh}:${mm}:${ss}`, I.x + I.w, 76, { size: 44, color: '#DCE6F0', align: 'right', wt: 300, track: 2 });
  if (o.status) mono(c, o.status, I.x + I.w / 2, 76, { size: 30, color: o.statusColor || XR.pale, align: 'center', wt: 600, track: 4 });
  // legend
  const L = [['ORGANIC', XR.org], ['MIXED', XR.mix], ['METAL', XR.met], ['OPAQUE', [0, 0, 0]]];
  L.forEach(([n, col], i) => {
    const x = I.x + i * 190, y = HEI - 70;
    c.fillStyle = rgba(col, 1); c.fillRect(x, y - 16, 22, 22); c.strokeStyle = '#3a4d66'; c.strokeRect(x + 0.5, y - 15.5, 21, 21);
    mono(c, n, x + 34, y + 2, { size: 17, color: XR.chromeD });
  });
  mono(c, o.keys || 'F1 EDGE   F2 HI-PEN   F3 ORG   F4 MET   F5 ZOOM', I.x + I.w, HEI - 68, { size: 17, color: XR.chromeD, align: 'right' });
  if (o.stamp) mono(c, o.stamp, I.x + 16, I.y + I.h - 16, { size: 16, color: '#6f86a3' });
};
// clip to the image area, then draw
XR.inImage = (c, fn) => { const I = XR.IMG; c.save(); c.beginPath(); c.rect(I.x, I.y, I.w, I.h); c.clip(); fn(); c.restore(); };
// scan curtain: left of x is in colour, right of x is the grey preview (belt moves right -> left)
XR.curtain = (c, x, drawColour, drawGrey) => {
  const I = XR.IMG;
  c.save(); c.beginPath(); c.rect(I.x, I.y, x - I.x, I.h); c.clip(); drawColour(); c.restore();
  c.save(); c.beginPath(); c.rect(x, I.y, I.x + I.w - x, I.h); c.clip(); drawGrey(); c.restore();
  c.save(); c.fillStyle = 'rgba(143,200,255,0.85)'; c.fillRect(x - 1, I.y, 2, I.h); c.fillStyle = 'rgba(143,200,255,0.12)'; c.fillRect(x - 10, I.y, 20, I.h); c.restore();
};

// ---- the cat, side view facing LEFT, local units (body ~800 long), paws on y=170 ----
// o: grey (preview palette), phase (walk), tail (sway), head (tilt radians, + = nose up), implant (bool)
XR.cat = (c, x, y, s, o = {}) => {
  const grey = !!o.grey || !!XR.GREY, ph = o.phase || 0;
  const ORG = grey ? [150, 156, 164] : XR.org, BONE = grey ? [190, 194, 200] : XR.mix, MET = grey ? [215, 218, 222] : XR.met;
  c.save(); c.translate(x, y); c.scale(s, s);
  c.lineCap = 'round'; c.lineJoin = 'round';
  // legs: [hipX, hipY, phaseOffset, far]
  const legs = [[230, -30, Math.PI, 1], [-190, -20, 0, 1], [230, -30, 0, 0], [-190, -20, Math.PI, 0]];
  const leg = (hx, hy, off, far, pass) => {
    const a = Math.sin(ph + off) * 0.38, lift = Math.max(0, Math.cos(ph + off)) * 26;
    const kx = hx + Math.sin(a) * 95, ky = hy + Math.cos(a) * 95 - lift * 0.4;
    const px = kx + Math.sin(a * 0.5) * 100, py = 170 - lift;
    if (pass === 'flesh') {
      c.strokeStyle = rgba(ORG, far ? 0.55 : 0.85);
      c.lineWidth = far ? 52 : 62; c.beginPath(); c.moveTo(hx, hy - 20); c.lineTo(kx, ky); c.stroke();   // thigh
      c.lineWidth = far ? 26 : 32; c.beginPath(); c.moveTo(kx, ky); c.lineTo(px, py - 6); c.stroke();     // shin
      c.fillStyle = rgba(ORG, far ? 0.55 : 0.85); c.beginPath(); c.ellipse(px - 12, py - 4, 30, 15, 0, 0, 7); c.fill();   // paw
    } else {
      c.strokeStyle = rgba(BONE, far ? 0.5 : 0.85); c.lineWidth = 9;
      c.beginPath(); c.moveTo(hx, hy); c.lineTo(kx, ky); c.lineTo(px, py - 8); c.stroke();
      c.fillStyle = rgba(BONE, 0.8); [[kx, ky], [px, py - 8]].forEach(([u, v]) => { c.beginPath(); c.arc(u, v, 8, 0, 7); c.fill(); });
    }
  };
  const sway = o.tail || 0;
  const tail = [[290, -110], [400, -150 + sway * 30], [430 + sway * 40, -300], [380 + sway * 70, -400]];
  const tailPath = () => { c.beginPath(); c.moveTo(...tail[0]); c.bezierCurveTo(...tail[1], ...tail[2], ...tail[3]); };
  // body path (no head)
  const body = new Path2D();
  body.moveTo(-250, -150); body.bezierCurveTo(-120, -175, 150, -170, 280, -140);
  body.bezierCurveTo(330, -110, 330, 10, 250, 30); body.bezierCurveTo(120, 55, -120, 55, -220, 30);
  body.bezierCurveTo(-300, 10, -310, -110, -250, -150); body.closePath();
  // head (tilts around the neck)
  const hd = o.head || 0;
  const head = new Path2D();
  head.moveTo(-250, -150); head.bezierCurveTo(-270, -200, -300, -230, -330, -235);
  head.lineTo(-345, -320); head.lineTo(-385, -240);   // far ear
  head.lineTo(-420, -310); head.lineTo(-440, -225);    // near ear
  head.bezierCurveTo(-480, -200, -500, -160, -505, -130); head.lineTo(-480, -100);
  head.bezierCurveTo(-440, -70, -360, -60, -300, -80); head.bezierCurveTo(-260, -95, -245, -120, -250, -150); head.closePath();
  const withHead = fn => { c.save(); c.translate(-280, -120); c.rotate(-hd); c.translate(280, 120); fn(); c.restore(); };
  // FLESH (organic): far legs, tail, body, head, near legs
  legs.filter(l => l[3]).forEach(l => leg(...l, 'flesh'));
  c.strokeStyle = rgba(ORG, 0.8); c.lineWidth = 40; tailPath(); c.stroke();
  const fillOrg = (p, cx, cy, r) => {
    const g = c.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
    g.addColorStop(0, rgba(ORG.map(v => v * 0.55), 0.95)); g.addColorStop(0.6, rgba(ORG, 0.9)); g.addColorStop(1, rgba(ORG.map(v => Math.min(255, v * 1.12)), 0.75));
    c.fillStyle = g; c.fill(p);
    c.strokeStyle = rgba(ORG.map(v => Math.min(255, v + 60)), 0.9); c.lineWidth = 3; c.stroke(p);   // EDGE enhancement
  };
  fillOrg(body, 20, -60, 320);
  withHead(() => fillOrg(head, -380, -160, 150));
  legs.filter(l => !l[3]).forEach(l => leg(...l, 'flesh'));
  // BONES (mixed / green): spine, ribs, pelvis, skull, legs, tail
  c.strokeStyle = rgba(BONE, 0.85); c.fillStyle = rgba(BONE, 0.8);
  for (let i = 0; i < 16; i++) { const u = i / 15, bx = lerp(-240, 290, u), by = -125 - Math.sin(u * Math.PI) * 18; c.fillRect(bx - 11, by - 7, 22, 14); }
  c.lineWidth = 6; for (let i = 0; i < 9; i++) { const bx = -170 + i * 26; c.beginPath(); c.moveTo(bx, -128); c.quadraticCurveTo(bx - 30, -50, bx - 10, 10); c.stroke(); }
  c.lineWidth = 10; c.beginPath(); c.moveTo(200, -120); c.lineTo(250, -40); c.lineTo(200, -10); c.stroke();
  legs.forEach(l => leg(...l, 'bone'));
  c.setLineDash([12, 9]); c.lineWidth = 10; tailPath(); c.stroke(); c.setLineDash([]);
  withHead(() => {
    c.strokeStyle = rgba(BONE, 0.9); c.lineWidth = 7;
    c.beginPath(); c.ellipse(-380, -165, 92, 62, -0.15, 0, 7); c.stroke();
    c.beginPath(); c.moveTo(-470, -120); c.lineTo(-330, -105); c.stroke();   // jaw
    c.fillStyle = 'rgba(0,0,0,0.55)'; c.beginPath(); c.ellipse(-420, -175, 22, 18, 0, 0, 7); c.fill();   // eye socket
  });
  // IMPLANT (metal / blue): mic in the ear, transmitter at the skull base, wire along the spine, antenna in the tail, battery in the chest
  if (o.implant !== false) {
    c.strokeStyle = rgba(MET, 0.95); c.lineWidth = 4;
    c.beginPath(); c.moveTo(-395, -265); c.lineTo(-330, -200); c.quadraticCurveTo(-250, -165, -150, -150); c.lineTo(280, -150); c.stroke();
    c.lineWidth = 3; tailPath(); c.stroke();
    withHead(() => { c.fillStyle = rgba(MET, 1); c.beginPath(); c.arc(-398, -262, 13, 0, 7); c.fill(); });
    const blk = (bx, by, bw, bh) => {
      const g = c.createLinearGradient(bx, by, bx, by + bh); g.addColorStop(0, rgba(MET, 0.95)); g.addColorStop(0.5, 'rgba(6,14,40,0.98)'); g.addColorStop(1, rgba(MET, 0.95));
      c.fillStyle = g; roundRect(c, bx, by, bw, bh, 6); c.fill(); c.strokeStyle = rgba(MET.map(v => Math.min(255, v + 80)), 1); c.lineWidth = 2; c.stroke();
    };
    blk(-300, -190, 58, 34);      // transmitter
    blk(-210, -70, 110, 56);      // battery
    c.strokeStyle = rgba(MET, 0.9); c.lineWidth = 3; c.beginPath(); c.moveTo(-155, -70); c.lineTo(-160, -150); c.stroke();
  }
  c.restore();
};
// geometry of the implant parts in SCREEN space for a cat drawn at (x, y, s), head tilt ignored
XR.catPt = (x, y, s, px, py) => [x + px * s, y + py * s];

// operator box dragged open from a corner in 0.28 s
XR.box = (c, T, t0, x, y, w, h, col = XR.amber, label) => {
  if (T < t0) return;
  const k = E.out(seg(T, t0, t0 + 0.28));
  c.save(); c.strokeStyle = col; c.lineWidth = 3; c.setLineDash([]);
  c.strokeRect(x, y, w * k, h * k);
  const L = 18; c.lineWidth = 5;
  [[x, y, 1, 1], [x + w * k, y, -1, 1], [x, y + h * k, 1, -1], [x + w * k, y + h * k, -1, -1]].forEach(([u, v, a, b]) => { c.beginPath(); c.moveTo(u + a * L, v); c.lineTo(u, v); c.lineTo(u, v + b * L); c.stroke(); });
  if (label && k >= 1) mono(c, label, x, y - 10, { size: 16, color: col, wt: 600 });
  c.restore();
};
// operator label: Arabic bold on a dark plate with a white bar, words land on their CapCut starts
XR.label = (c, T, str, times, x, y, o = {}) => arText(c, T, str, x, y, { size: 44, wt: 700, color: '#F4F7FA', mode: 'rise', dur: 0.2, plate: 'rgba(3,8,16,0.88)', bar: o.bar || '#ffffff', align: o.align || 'right', times, ...o });
XR.leader = (c, T, t0, x1, y1, x2, y2, col = '#F4F7FA') => {
  if (T < t0) return; const k = E.out(seg(T, t0, t0 + 0.22));
  c.save(); c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.moveTo(x1, y1); c.lineTo(lerp(x1, x2, k), lerp(y1, y2, k)); c.stroke();
  c.fillStyle = col; c.beginPath(); c.arc(x1, y1, 5, 0, 7); c.fill(); c.restore();
};
