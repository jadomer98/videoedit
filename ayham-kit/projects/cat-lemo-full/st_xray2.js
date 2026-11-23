// st_xray2.js — X-ray material helpers and props (people, bench, van, taxi, embassy, folder, money, mouse, wool, dragonflies).
'use strict';
XR.GREY = false;   // true = grey preview palette (before the curtain)
XR.col = cls => XR.GREY ? ({ org: [150, 156, 164], mix: [190, 194, 200], met: [215, 218, 222], opq: [40, 44, 50] })[cls] : (cls === 'opq' ? [4, 6, 12] : XR[cls]);
XR.rr = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
XR.el = (x, y, rx, ry, rot = 0) => { const p = new Path2D(); p.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); return p; };
// a piece of matter: organic/mixed = light fill + bright edge; dense metal or opaque = dark core with a rim
XR.mat = (c, path, cls, o = {}) => {
  const col = XR.col(cls), dens = o.dens ?? 0.5;
  if ((cls === 'met' && dens > 0.6) || cls === 'opq') {
    c.fillStyle = cls === 'opq' ? 'rgba(2,4,10,0.97)' : (XR.GREY ? 'rgba(90,94,100,0.95)' : 'rgba(6,14,40,0.96)'); c.fill(path);
    c.strokeStyle = rgba(cls === 'opq' ? XR.col('met') : col, 0.95); c.lineWidth = o.lw ?? 4; c.stroke(path);
  } else {
    c.fillStyle = rgba(col, o.alpha ?? (0.55 + dens * 0.35)); c.fill(path);
    c.strokeStyle = rgba(col.map(v => Math.min(255, v + 60)), 0.9); c.lineWidth = o.lw ?? 2.5; c.stroke(path);
  }
};
XR.line = (c, pts, cls, w = 6, a = 0.9, dash) => { c.save(); c.strokeStyle = rgba(XR.col(cls), a); c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; if (dash) c.setLineDash(dash); c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); c.restore(); };
XR.at = (c, x, y, s, fn, flip) => { c.save(); c.translate(x, y); c.scale(flip ? -s : s, s); c.lineCap = 'round'; c.lineJoin = 'round'; fn(); c.restore(); };

// a man, facing left, feet on y=0, ~1000 tall at s=1. o.pose 'stand'|'sit'; o.phase walk; o.recorder hides a recorder + wire
XR.man = (c, x, y, s, o = {}) => XR.at(c, x, y, s, () => {
  const sit = o.pose === 'sit', ph = o.phase || 0, sw = sit ? 0 : Math.sin(ph) * 0.35;
  const hipY = sit ? -470 : -520;
  const legs = sit ? [[[-10, hipY], [-230, hipY - 10], [-240, 0]], [[20, hipY], [-200, hipY + 5], [-200, 0]]]
    : [[[0, hipY], [Math.sin(sw) * 260, hipY + Math.cos(sw) * 260], [Math.sin(sw) * 300, 0]], [[0, hipY], [-Math.sin(sw) * 260, hipY + Math.cos(sw) * 260], [-Math.sin(sw) * 300, 0]]];
  const arms = [[[0, -800], [-60 - sw * 80, -620], [-110 - sw * 120, sit ? -520 : -450]], [[10, -800], [40 + sw * 80, -620], [60 + sw * 120, -450]]];
  legs.forEach(L => XR.line(c, L, 'org', 120, 0.72)); arms.forEach(L => XR.line(c, L, 'org', 70, 0.72));
  XR.mat(c, XR.rr(-95, -880, 190, 420, 70), 'org', { dens: 0.7 });
  XR.mat(c, XR.el(-20, -950, 78, 92), 'org', { dens: 0.6 });
  const b = (pts, w = 12) => XR.line(c, pts, 'mix', w, 0.85);
  legs.forEach(L => b(L, 14)); arms.forEach(L => b(L, 10));
  b([[0, -870], [5, hipY]], 14);
  c.save(); c.strokeStyle = rgba(XR.col('mix'), 0.75); c.lineWidth = 6;
  for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(0, -820 + i * 42, 80, 18, 0, 0.1, Math.PI - 0.1); c.stroke(); }
  c.lineWidth = 9; c.globalAlpha = 1.2; c.beginPath(); c.ellipse(-20, -955, 62, 74, 0, 0, 7); c.stroke(); c.beginPath(); c.ellipse(0, hipY + 10, 75, 35, 0, 0, 7); c.stroke(); c.restore();
  if (o.recorder) { XR.mat(c, XR.rr(-70, -720, 70, 46, 6), 'met', { dens: 0.9 }); XR.line(c, [[-35, -720], [-30, -860], [-60, -930]], 'met', 3, 0.95); }
}, o.flip);
// a cat drawn facing RIGHT (mirror of XR.cat)
XR.catR = (c, x, y, s, o) => { c.save(); c.translate(x, 0); c.scale(-1, 1); c.translate(-x, 0); XR.cat(c, x, y, s, o); c.restore(); };
XR.bench = (c, x, y, s) => XR.at(c, x, y, s, () => {
  for (let i = 0; i < 4; i++) XR.mat(c, XR.rr(-420, -460 + i * 34, 840, 22, 4), 'org', { dens: 0.4 });
  for (let i = 0; i < 3; i++) XR.mat(c, XR.rr(-420, -700 + i * 50, 840, 26, 4), 'org', { dens: 0.4 });
  [-380, 380].forEach(u => { XR.line(c, [[u, -720], [u, -440], [u - 30, 0]], 'met', 14); XR.line(c, [[u, -440], [u + 40, 0]], 'met', 14); });
});
XR.van = (c, x, y, s) => XR.at(c, x, y, s, () => {
  const shell = XR.rr(-460, -520, 920, 420, 40);
  XR.mat(c, shell, 'mix', { dens: 0.3, alpha: 0.3 }); c.save(); c.strokeStyle = rgba(XR.col('met'), 0.9); c.lineWidth = 10; c.stroke(shell); c.restore();
  XR.mat(c, XR.rr(-440, -500, 140, 140, 10), 'mix', { dens: 0.2, alpha: 0.25 });
  for (let i = 0; i < 3; i++) XR.mat(c, XR.rr(-120 + i * 150, -420, 120, 200, 8), 'met', { dens: 0.9 });
  XR.mat(c, XR.rr(-300, -330, 120, 120, 8), 'org', { dens: 0.6 });
  [-280, 280].forEach(u => { XR.mat(c, XR.el(u, -90, 95, 95), 'opq'); XR.mat(c, XR.el(u, -90, 40, 40), 'met', { dens: 0.9 }); });
  XR.line(c, [[200, -520], [200, -600]], 'met', 10); c.save(); c.strokeStyle = rgba(XR.col('met'), 0.95); c.lineWidth = 8; c.beginPath(); c.ellipse(200, -640, 90, 40, -0.3, Math.PI, 0); c.stroke(); c.restore();
});
XR.car = (c, x, y, s) => XR.at(c, x, y, s, () => {
  const body = new Path2D(); body.moveTo(-560, -110); body.lineTo(-560, -260); body.lineTo(-340, -300); body.lineTo(-210, -440); body.lineTo(200, -440); body.lineTo(320, -300); body.lineTo(560, -270); body.lineTo(560, -110); body.closePath();
  XR.mat(c, body, 'mix', { dens: 0.2, alpha: 0.3 }); c.save(); c.strokeStyle = rgba(XR.col('met'), 0.9); c.lineWidth = 10; c.stroke(body); c.restore();
  XR.mat(c, XR.rr(-540, -270, 200, 140, 10), 'opq');
  [-200, 60].forEach(u => XR.mat(c, XR.rr(u, -270, 160, 120, 20), 'org', { dens: 0.4 }));
  [-360, 360].forEach(u => { XR.mat(c, XR.el(u, -100, 100, 100), 'opq'); XR.mat(c, XR.el(u, -100, 45, 45), 'met', { dens: 0.9 }); });
  XR.mat(c, XR.rr(-60, -480, 120, 40, 6), 'mix', { dens: 0.5 });   // roof sign
});
XR.folder = (c, x, y, s, n = 5) => XR.at(c, x, y, s, () => {
  for (let i = 0; i < n; i++) XR.mat(c, XR.rr(-300 + i * 6, -200 + i * 6, 600, 400, 6), 'org', { dens: 0.15, alpha: 0.28 });
  for (let i = 0; i < 9; i++) XR.line(c, [[-240, -130 + i * 34], [180 - (i % 3) * 60, -130 + i * 34]], 'org', 5, 0.55);
  XR.line(c, [[-270, -230], [-270, -150], [-240, -150], [-240, -210]], 'met', 6, 0.95);
});
XR.money = (c, x, y, s, n = 6) => XR.at(c, x, y, s, () => {
  for (let i = 0; i < n; i++) { const u = (i % 3) * 230 - 230, v = -Math.floor(i / 3) * 110; XR.mat(c, XR.rr(u - 105, v - 100, 210, 95, 6), 'org', { dens: 0.75 }); XR.mat(c, XR.rr(u - 20, v - 104, 40, 103, 3), 'mix', { dens: 0.6 }); }
});
XR.mouse = (c, x, y, s, ph = 0) => XR.at(c, x, y, s, () => {
  XR.line(c, [[90, -40], [170, -30 + Math.sin(ph) * 15], [250, -60]], 'org', 8, 0.8);
  XR.mat(c, XR.el(0, -50, 100, 48), 'org', { dens: 0.6 }); XR.mat(c, XR.el(-95, -60, 45, 35), 'org', { dens: 0.6 });
  XR.mat(c, XR.el(-90, -100, 20, 18), 'org', { dens: 0.4 });
  XR.line(c, [[-120, -60], [80, -55]], 'mix', 5, 0.85); for (let i = 0; i < 4; i++) XR.line(c, [[-60 + i * 40, -40], [-60 + i * 40 + Math.sin(ph + i) * 15, 0]], 'mix', 5, 0.85);
});
XR.wool = (c, x, y, s, rot = 0) => XR.at(c, x, y, s, () => {
  c.rotate(rot); XR.mat(c, XR.el(0, 0, 120, 120), 'org', { dens: 0.55 });
  c.save(); c.strokeStyle = rgba(XR.col('org').map(v => Math.min(255, v + 50)), 0.6); c.lineWidth = 4;
  for (let i = 0; i < 9; i++) { c.save(); c.rotate(i * 0.7); c.beginPath(); c.ellipse(0, 0, 115, 40 + i * 6, 0, 0, 7); c.stroke(); c.restore(); }
  c.restore();
  XR.line(c, [[110, 40], [220, 90], [330, 60], [420, 120]], 'org', 7, 0.75);
});
XR.building = (c, x, y, s) => XR.at(c, x, y, s, () => {
  c.save(); c.strokeStyle = rgba(XR.col('met'), 0.9); c.lineWidth = 12; c.strokeRect(-500, -620, 1000, 620); c.restore();
  for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) XR.mat(c, XR.rr(-450 + j * 130, -580 + i * 140, 90, 100, 4), 'mix', { dens: 0.2, alpha: 0.3 });
  XR.line(c, [[-500, -620], [0, -760], [500, -620]], 'met', 12); XR.line(c, [[0, -760], [0, -900]], 'met', 6); XR.mat(c, XR.rr(0, -900, 110, 60, 2), 'org', { dens: 0.3 });
});
// spy briefcase with its kit; returns nothing (boxes are placed by the shot)
XR.briefcase = (c, x, y, s) => XR.at(c, x, y, s, () => {
  const shell = XR.rr(-300, -360, 600, 360, 18);
  XR.mat(c, shell, 'mix', { dens: 0.2, alpha: 0.28 }); c.save(); c.strokeStyle = rgba(XR.col('mix'), 0.95); c.lineWidth = 14; c.stroke(shell); c.restore();
  XR.line(c, [[-70, -360], [-70, -420], [70, -420], [70, -360]], 'met', 12);
  XR.mat(c, XR.rr(-270, -330, 250, 170, 6), 'org', { dens: 0.3, alpha: 0.4 });                 // papers
  for (let i = 0; i < 5; i++) XR.line(c, [[-250, -300 + i * 28], [-60, -300 + i * 28]], 'org', 4, 0.6);
  XR.mat(c, XR.rr(20, -320, 150, 80, 8), 'met', { dens: 0.95 }); XR.mat(c, XR.el(130, -280, 28, 28), 'mix', { dens: 0.5 });   // camera
  XR.mat(c, XR.rr(-250, -140, 230, 110, 8), 'met', { dens: 0.9 }); XR.line(c, [[-30, -140], [60, -230]], 'met', 4);           // radio
  c.save(); c.strokeStyle = rgba(XR.col('met'), 0.9); c.lineWidth = 8; c.beginPath(); c.arc(140, -90, 80, Math.PI, 0); c.stroke(); c.restore();   // headphones
  XR.mat(c, XR.el(60, -80, 30, 40), 'met', { dens: 0.9 }); XR.mat(c, XR.el(220, -80, 30, 40), 'met', { dens: 0.9 });
});
// dragonfly: o.robot = metal body, motor, glassy wings; real = organic body, veined wings. o.wing = flap phase
XR.dragonfly = (c, x, y, s, o = {}) => XR.at(c, x, y, s, () => {
  const flap = Math.cos(o.wing || 0), robot = !!o.robot;
  c.scale(o.turn ?? 1, 1);
  [[-60, -1], [-20, -1], [-60, 1], [-20, 1]].forEach(([u, side], i) => {
    const len = i % 2 ? 300 : 340;
    c.save(); c.translate(u, -14); c.scale(1, side * (0.35 + 0.65 * Math.abs(flap))); c.rotate(-0.12 - i * 0.04);
    XR.mat(c, XR.el(-10, -len / 2, 34, len / 2), 'mix', { dens: 0.1, alpha: robot ? 0.3 : 0.2 });
    if (!robot) for (let k = 1; k < 7; k++) XR.line(c, [[-30, -k * len / 7], [30, -k * len / 7 + 8]], 'mix', 2, 0.6);
    c.restore();
  });
  if (robot) {
    XR.mat(c, XR.rr(-140, -28, 560, 30, 14), 'met', { dens: 0.5 });
    XR.mat(c, XR.el(-80, -14, 70, 46), 'met', { dens: 0.95 });   // motor
    XR.mat(c, XR.el(-185, -14, 40, 36), 'mix', { dens: 0.6 });   // head / mic
    XR.line(c, [[-80, -14], [300, -14]], 'met', 3, 0.95); XR.mat(c, XR.rr(120, -24, 60, 20, 4), 'met', { dens: 0.9 });
  } else {
    XR.mat(c, XR.el(-80, -14, 70, 40), 'org', { dens: 0.6 }); XR.mat(c, XR.el(-175, -14, 42, 40), 'org', { dens: 0.6 });
    for (let k = 0; k < 9; k++) XR.mat(c, XR.el(10 + k * 46, -14, 26, 15), 'org', { dens: 0.5 });
  }
});
// sound waves heading dir (-1 left, +1 right)
XR.waves = (c, T, t0, x, y, dir = -1, col = XR.pale) => {
  if (T < t0) return;
  for (let k = 0; k < 4; k++) { const p = ((T - t0) * 1.3 + k / 4) % 1; c.save(); c.strokeStyle = col; c.globalAlpha = (1 - p) * 0.9; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 20 + p * 140, dir < 0 ? Math.PI * 0.75 : -Math.PI * 0.25, dir < 0 ? Math.PI * 1.25 : Math.PI * 0.25); c.stroke(); c.restore(); }
};
// (no verdict stamps: he rejected tilted English stamp badges on 2026-11-22)
XR.big = (c, T, t0, str, x, y, size = 220, col = '#EAF2FA') => { if (T < t0) return; const k = E.out(seg(T, t0, t0 + 0.3)); c.save(); c.font = font(size, FONT.inter, 200); c.textAlign = 'center'; c.fillStyle = col; c.globalAlpha = k; c.fillText(str, x, y + (1 - k) * 20); c.restore(); };
// draw a scene twice through the scan curtain: colour left of cx, grey preview right of it
XR.scanned = (c, cx, fn) => XR.curtain(c, cx, () => { XR.GREY = false; fn(); }, () => { XR.GREY = true; fn(); XR.GREY = false; });
// pale machine annotation (rulers, tracks, plans)
XR.hair = (c, pts, a = 0.8, dash) => { c.save(); c.strokeStyle = `rgba(143,200,255,${a})`; c.lineWidth = 2; if (dash) c.setLineDash(dash); c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); c.restore(); };
