// PART 4 · File 3: the Ford Pinto · 549.16–848.04 · the NEW mix (approved 2026-11-22):
//   ~50 % LIVE doc-kit windows (LV: real stock + live draw in Editnow, never rendered here),
//   ~40 % rotating animated styles for what a camera can't show: Blueprint (inside the car), Thermal (the crash test),
//   Engraving (1970s courts and company, nobody filmed), Visual Investigation (the memo, the evidence links), + one style burst.
//   Faces: names/years drawn live beside him (N1 فورد, N2 جنون البنتو, Y1 1978) + the kept tests (مارك دوي, 1977, 43→25).
// Every cue = a CapCut word start (W). Keywords: flat Arabic only (no stamps).
'use strict';
(() => {
  const X = PT.place(330, 700, 1.05);          // the car on the blueprint sheet (front bumper x 330, ground y 700)
  const XS = (v, p) => v.S(X(p));               // local car point → screen
  const testImg = IMG('p4/test_583.jpg');

  // ===================== BLUEPRINT =====================
  const bpCar = (c, v, T, t0, o = {}) => {       // the car drawing; o.draw = drafting-order times, else fully drawn
    const L = BP.carItems(X), d = o.draw;
    c.save(); c.globalAlpha = o.alpha ?? 1;
    BP.layer(c, v, T, d ? d[0] : -9, d ? d[0] + 0.6 : -8, L.centre);
    BP.layer(c, v, T, d ? d[1] : -9, d ? d[1] + 1.6 : -8, L.outline);
    BP.layer(c, v, T, d ? d[2] : -9, d ? d[2] + 1.3 : -8, L.detail);
    c.restore();
    if (o.hidden) { c.save(); c.globalAlpha = o.hiddenAlpha ?? 1; BP.layer(c, v, T, o.hidden, o.hidden + 1.0, L.hidden); c.restore(); }
  };
  const tank = (c, v, T, tRed, o = {}) => {      // the fuel tank: outline, hatch, the one red
    const P = PT.tf(PT.tank, X);
    c.save(); BP.style(c); BP.lw(c, v, 2.6); PT.stroke(c, P, o.p ?? 1, true); c.restore();
    BP.hatch(c, v, P, 10, o.hatch ?? 1);
    if (T >= tRed) { c.save(); c.globalAlpha = (o.redA ?? 0.78) * E.out(seg(T, tRed, tRed + 0.35)); c.fillStyle = BP.red; PT.path(c, P, true); c.fill(); c.restore(); }
  };

  // 561.36 · what the engineers were asked for: a small car, a fair price … and an urgent deadline
  const ask = W('المطلوب', 561.52), small = W('سيارة', 563.45), smallW = W('صغيرة', 563.97), price = W('وسعر', 564.59), two = W('هدفين', 566.54);
  const due = W('موعد', 569.77), urgent = W('مستعجل', 570.77);
  const brief = (c, T, s) => {
    const tb = E.io(seg(T, due - 0.3, due + 0.6));
    const v = BP.view(lerp(980, 1600, tb), lerp(540, 900, tb), lerp(1 + 0.03 * seg(T, s.t0, due), 1.85, tb));
    BP.sheet(c, v);
    withCam(c, v.cx, v.cy, v.z, () => {
      bpCar(c, v, T, s.t0, { draw: [s.t0, s.t0 + 0.3, s.t0 + 1.7] });
      arText(c, T, 'المشروع', 1846, 922, { size: 26, wt: 600, color: BP.ink, align: 'right', times: s.t0 + 1.0, mode: 'scan', dur: 0.3 });
      arText(c, T, 'سيارة صغيرة', 1640, 922, { size: 26, wt: 600, color: BP.ink, align: 'right', times: smallW, mode: 'scan', dur: 0.3 });
      arText(c, T, 'موعد التسليم', 1846, 988, { size: 30, wt: 600, color: BP.ink, align: 'right', times: s.t0 + 1.2, mode: 'scan', dur: 0.3 });
      if (T >= due) { c.save(); c.strokeStyle = BP.red; c.lineWidth = 3; const p = E.out(seg(T, due, due + 0.4)); PT.stroke(c, [[1380, 936], [1862, 936], [1862, 1022], [1380, 1022]], p, true); c.restore(); }
      arText(c, T, 'مستعجل', 1600, 994, { size: 44, wt: 700, color: BP.red, align: 'right', times: urgent, mode: 'scan', dur: 0.3 });
    });
    const a = 1 - tb; if (a <= 0) return;
    c.save(); c.globalAlpha = a;
    BP.label(c, T, 'المطلوب من المهندسين', 1830, 170, ask, { size: 56, wt: 700 });
    BP.balloon(c, T, 1806, 290, 1, small); BP.label(c, T, 'سيارة صغيرة', 1764, 302, small + 0.1, { size: 44 });
    BP.balloon(c, T, 1806, 380, 2, price); BP.label(c, T, 'سعر مناسب', 1764, 392, price + 0.1, { size: 44 });
    BP.tick(c, 1500, 290, 20, E.out(seg(T, two, two + 0.3))); BP.tick(c, 1500, 380, 20, E.out(seg(T, two + 0.2, two + 0.5)));
    const g0 = XS(v, [0, 0]), g1 = XS(v, [1000, 0]);
    BP.dimH(c, T, g0[0], g1[0], g0[1] + 80, g0[1] + 10, 'صغيرة', smallW, { size: 40 });
    c.restore();
  };

  // 601.28 · the fuel system → the tank → behind the rear axle
  const fsys = W('بنظام', 602.27), tankW = W('خزان', 603.53), axle = W('المحور', 605.17);
  const fuelSys = (c, T, s) => {
    const q = seg(T, s.t0, s.t1), v = BP.view(lerp(960, 1130, E.io(q)), lerp(540, 590, E.io(q)), lerp(1, 1.22, E.io(q)));
    BP.sheet(c, v);
    withCam(c, v.cx, v.cy, v.z, () => {
      bpCar(c, v, T, s.t0, { alpha: 0.5, hidden: s.t0 - 9, hiddenAlpha: 0.7 });
      const FL = PT.tf(PT.fuelLine.slice().reverse(), X);     // tracked from the engine back to the tank
      c.save(); BP.style(c); BP.lw(c, v, 3); PT.stroke(c, FL, E.io(seg(T, fsys - 0.3, fsys + 1.1))); c.restore();
      if (T >= tankW - 0.2) tank(c, v, T, tankW + 0.2, { p: E.out(seg(T, tankW - 0.2, tankW + 0.3)), hatch: E.out(seg(T, tankW, tankW + 0.5)) });
      if (T >= axle) { c.save(); BP.style(c); BP.lw(c, v, 2.4); const p = E.out(seg(T, axle, axle + 0.4)); const A = X([778, -82]); PT.stroke(c, PT.tf(PT.diff, X), p, true); c.setLineDash([22 / v.z, 7 / v.z]); c.beginPath(); c.moveTo(A[0] - 70 * p, A[1]); c.lineTo(A[0] + 70 * p, A[1]); c.moveTo(A[0], A[1] - 70 * p); c.lineTo(A[0], A[1] + 70 * p); c.stroke(); c.restore(); }
    });
    const mid = XS(v, [480, -60]); BP.leader(c, mid, [mid[0] + 40, mid[1] + 120], E.out(seg(T, fsys, fsys + 0.4))); BP.label(c, T, 'نظام الوقود', mid[0] + 60, mid[1] + 150, fsys + 0.2, { size: 46, wt: 700 });
    const tk = XS(v, [880, -138]); BP.leader(c, tk, [tk[0] + 60, tk[1] - 230], E.out(seg(T, tankW + 0.1, tankW + 0.5))); BP.label(c, T, 'خزان البنزين', tk[0] + 260, tk[1] - 255, tankW + 0.3, { size: 46, wt: 700 });
    const ax = XS(v, [778, -82]); BP.leader(c, ax, [ax[0] + 150, ax[1] + 190], E.out(seg(T, axle, axle + 0.4))); BP.label(c, T, 'المحور الخلفي', ax[0] + 360, ax[1] + 226, axle + 0.2, { size: 46, wt: 700 });
  };
  // 606.40 · close-up: a limited space between the tank and the back of the car
  const lim = W('محدودة', 607.28), rearW = W('مؤخرة', 608.59);
  const space = (c, T, s) => {
    const v = BP.view(...X([905, -112]), lerp(2.65, 2.8, seg(T, s.t0, s.t1)));
    BP.sheet(c, v, { block: false });
    withCam(c, v.cx, v.cy, v.z, () => { bpCar(c, v, T, s.t0, { hidden: s.t0 - 9 }); tank(c, v, T, s.t0 - 9); });
    const a = XS(v, [952, -60]), b = XS(v, [1000, -60]);
    BP.dimH(c, T, a[0], b[0], a[1] + 260, a[1] + 30, 'مساحة محدودة', lim - 0.25, { size: 50 });
    const bm = XS(v, [1008, -150]); BP.leader(c, bm, [bm[0] + 30, bm[1] - 210], E.out(seg(T, rearW, rearW + 0.4))); BP.label(c, T, 'مؤخرة السيارة', bm[0] + 50, bm[1] - 236, rearW + 0.2, { size: 44, wt: 700, align: 'center' });
  };
  // 610.43 · design details: bolts facing the tank → puncture or tear
  const det = W('تفاصيل', 610.43), expo = W('معرض', 612.87), punct = W('للسقط', 613.51), tear = W('التمسك', 614.51);
  const bolts = (c, T, s) => {
    const v = BP.view(...X([812, -96]), lerp(3.5, 3.7, seg(T, s.t0, s.t1)));
    BP.sheet(c, v, { block: false });
    withCam(c, v.cx, v.cy, v.z, () => {
      bpCar(c, v, T, s.t0, { hidden: s.t0 - 9 }); tank(c, v, T, s.t0 - 9);
      c.save(); BP.style(c); BP.lw(c, v, 5); PT.bolts.forEach(b => PT.stroke(c, PT.tf(b, X))); c.restore();
      if (T >= expo) PT.bolts.forEach((b, i) => {   // red puncture marks where the bolt heads meet the tank
        const P = X([812, b[1][1]]), p = E.out(seg(T, expo + i * 0.12, expo + i * 0.12 + 0.3)); c.save(); c.strokeStyle = BP.red; c.lineWidth = 3.2 / v.z * Math.pow(v.z, 0.65);
        for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; c.beginPath(); c.moveTo(P[0] + Math.cos(a) * 3 * p, P[1] + Math.sin(a) * 3 * p); c.lineTo(P[0] + Math.cos(a) * 11 * p, P[1] + Math.sin(a) * 11 * p); c.stroke(); } c.restore();
      });
    });
    PT.bolts.forEach((b, i) => { const P = XS(v, b[0]); BP.balloon(c, T, P[0] - 130, P[1] - 40 + i * 30, i + 1, det + 0.15 + i * 0.15); });
    BP.label(c, T, 'ثقب', 1780, 820, punct, { size: 76, wt: 700, color: '#fff', plate: true });
    BP.label(c, T, 'تمزّق', 1780, 950, tear, { size: 76, wt: 700, color: '#fff', plate: true });
  };
  // 615.11 · rear-end crashes: the force comes from behind
  const crashW = W('بحوادث', 615.11);
  const impact = (c, T, s) => {
    const v = BP.view(...X([700, -150]), 1.55);
    BP.sheet(c, v, { block: false });
    withCam(c, v.cx, v.cy, v.z, () => { bpCar(c, v, T, s.t0, { hidden: s.t0 - 9, hiddenAlpha: 0.8 }); tank(c, v, T, s.t0 - 9); });
    const b = XS(v, [1014, -118]);
    BP.force(c, [WID + 40, b[1]], [b[0] + 18, b[1]], E.out(seg(T, crashW - 0.1, crashW + 0.55)));
    BP.label(c, T, 'صدم من الخلف', 1830, 190, crashW + 0.2, { size: 64, wt: 700 });
  };
  // 811.72 · the recall fix: a shield between bolts and tank, less leak, less fire
  const lessW = W('تقلل', 811.72), firesW = W('والحدائق', 814.29), rearHit = W('بالصدمات', 815.09);
  const fix = (c, T, s) => {
    const v = BP.view(...X([840, -100]), lerp(2.9, 3.05, seg(T, s.t0, s.t1)));
    BP.sheet(c, v, { block: false });
    withCam(c, v.cx, v.cy, v.z, () => {
      bpCar(c, v, T, s.t0, { hidden: s.t0 - 9 });
      tank(c, v, T, s.t0 - 9, { redA: lerp(0.78, 0.18, E.io(seg(T, s.t0 + 0.6, s.t0 + 2.2))) });
      c.save(); BP.style(c); BP.lw(c, v, 5); PT.bolts.forEach(b => PT.stroke(c, PT.tf(b, X))); c.restore();
      const SH = PT.tf(PT.shield, X); c.save(); BP.style(c); BP.lw(c, v, 3); PT.stroke(c, SH, E.out(seg(T, s.t0 + 0.1, s.t0 + 0.7)), true); c.restore();
      BP.hatch(c, v, SH, 4, E.out(seg(T, s.t0 + 0.5, s.t0 + 1.0)));
    });
    const sp = XS(v, [803, -122]); BP.leader(c, sp, [sp[0] - 160, sp[1] - 150], E.out(seg(T, s.t0 + 0.4, s.t0 + 0.8))); BP.balloon(c, T, sp[0] - 184, sp[1] - 170, 1, s.t0 + 0.6);
    BP.label(c, T, 'تعديلات', 1830, 180, s.t0 + 0.05, { size: 64, wt: 700 });
    BP.label(c, T, 'تقلّل خطر التسرّب', 1830, 290, lessW + 0.1, { size: 48, wt: 700 });
    BP.label(c, T, 'والحرائق', 1830, 380, firesW, { size: 48, wt: 700 });
    const b = XS(v, [1014, -118]); c.save(); c.globalAlpha = 0.55; BP.force(c, [WID + 40, b[1]], [b[0] + 18, b[1]], E.out(seg(T, rearHit, rearHit + 0.5))); c.restore();
  };

  // ===================== THERMAL (the rear crash test) =====================
  const TX = PT.place(360, 780, 1.1);
  const hitW = W('ورا', 624.46), leakW = W('تسرب', 625.84), lotsW = W('كميات', 626.44), ignW = W('مصدر', 628.97), spreadW = W('هالتسرب', 630.05), fireW = W('لحرير', 631.55);
  const crash = (c, T, s) => {
    const shift = -34 * E.out(seg(T, hitW, hitW + 0.35)), CX = (p) => { const q = TX(p); return [q[0] + shift, q[1]]; };
    const bump = CX([1010, -118]), cartX = T < hitW ? lerp(2150, bump[0] - shift, E.in(seg(T, s.t0 + 0.5, hitW))) : bump[0] + 8 * Math.sin(seg(T, hitW, hitW + 0.4) * Math.PI);
    const pool = CX([905, 0]), pr = E.out(seg(T, leakW, lotsW + 1.4)), fire = E.in(seg(T, spreadW, fireW + 0.3));
    const scan = WID * E.io(seg(T, s.t0, s.t0 + 0.9));
    c.fillStyle = '#000'; c.fillRect(0, 0, WID, HEI);
    c.save(); c.beginPath(); c.rect(0, 0, scan, HEI); c.clip();
    TH.render(c, T, (tc) => {
      let g = tc.createLinearGradient(0, 0, 0, 780); g.addColorStop(0, TH.g(-12)); g.addColorStop(1, TH.g(-1)); tc.fillStyle = g; tc.fillRect(0, 0, WID, 780);
      tc.fillStyle = TH.g(4); tc.fillRect(0, 600, WID, 180);                                   // test-track wall
      g = tc.createLinearGradient(0, 780, 0, HEI); g.addColorStop(0, TH.g(9)); g.addColorStop(1, TH.g(14)); tc.fillStyle = g; tc.fillRect(0, 780, WID, 300);
      if (pr > 0) { tc.fillStyle = TH.g(1.5); tc.beginPath(); tc.ellipse(pool[0] - 60 * pr, pool[1] + 6, 40 + 300 * pr, 8 + 20 * pr, 0, 0, Math.PI * 2); tc.fill(); }   // fuel pool: evaporative cold
      PT.path(tc, PT.tf(PT.body, CX), true); { const b0 = CX([0, -320]), b1 = CX([0, -60]); const gb = tc.createLinearGradient(0, b0[1], 0, b1[1]); gb.addColorStop(0, TH.g(9)); gb.addColorStop(1, TH.g(17)); tc.fillStyle = gb; } tc.fill(); tc.strokeStyle = TH.g(7); tc.lineWidth = 5; PT.doors.forEach(d => { PT.path(tc, PT.tf(d, CX)); tc.stroke(); }); PT.path(tc, PT.tf(PT.belt, CX)); tc.stroke();
      [PT.glassF, PT.glassR].forEach(gl => { PT.path(tc, PT.tf(gl, CX), true); tc.fillStyle = TH.g(-3); tc.fill(); });   // glass mirrors the cold sky
      let e = CX([150, -125]), r = tc.createRadialGradient(e[0], e[1], 0, e[0], e[1], 230); r.addColorStop(0, TH.g(48, 0.95)); r.addColorStop(1, TH.g(48, 0)); tc.fillStyle = r; tc.fillRect(e[0] - 240, e[1] - 240, 480, 480);   // warm engine
      tc.strokeStyle = TH.g(32, 0.9); tc.lineWidth = 12; PT.path(tc, PT.tf([[250, -62], [930, -62]], CX)); tc.stroke();   // exhaust under the floor
      [PT.WF, PT.WR].forEach(w => { PT.path(tc, PT.tf(PT.wheel(w), CX), true); tc.fillStyle = TH.g(19); tc.fill(); PT.path(tc, PT.tf(PT.hub(w), CX), true); tc.fillStyle = TH.g(26); tc.fill(); });
      tc.fillStyle = TH.g(22); tc.fillRect(cartX, 540, 420, 240); tc.fillStyle = TH.g(12); tc.fillRect(cartX + 24, 580, 372, 60); tc.fillStyle = TH.g(30); tc.fillRect(cartX, 540, 26, 240); [[cartX + 90, 780], [cartX + 330, 780]].forEach(([x, y]) => { tc.fillStyle = TH.g(24); tc.beginPath(); tc.arc(x, y - 30, 30, 0, 6.28); tc.fill(); });   // the moving barrier
      if (T >= hitW) { const h = 1 - 0.5 * seg(T, hitW + 1, s.t1); r = tc.createRadialGradient(bump[0], bump[1], 0, bump[0], bump[1], 120); r.addColorStop(0, TH.g(36, 0.95 * h)); r.addColorStop(1, TH.g(36, 0)); tc.fillStyle = r; tc.fillRect(bump[0] - 130, bump[1] - 130, 260, 260); }
      if (pr > 0) { const tk = CX([880, -80]); tc.strokeStyle = TH.g(3, 0.9); tc.lineWidth = 6; tc.beginPath(); tc.moveTo(tk[0], tk[1]); tc.lineTo(tk[0] - 6, pool[1]); tc.stroke(); }
      if (T >= ignW) { const sp = CX([985, -18]), fl = 0.7 + 0.3 * Math.sin(T * 47); tc.fillStyle = TH.g(400); tc.beginPath(); tc.arc(sp[0], sp[1], 9 * fl + 40 * fire, 0, Math.PI * 2); tc.fill(); }
      if (fire > 0) {   // fire spreading over the pool, plume rising
        for (let k = 0; k < 26; k++) {
          const u = k / 26, rr = rng(k * 13 + 5), life = (T * (0.8 + rr() * 0.6) + rr()) % 1, x = pool[0] + 80 - (u * 520 + rr() * 60) * fire, y = pool[1] - life * 600 * fire - 20;
          const rad = (70 + rr() * 140) * fire * (1 - life * 0.5); const q = tc.createRadialGradient(x, y, 0, x, y, rad); q.addColorStop(0, TH.g(120, 0.85 * (1 - life))); q.addColorStop(1, TH.g(60, 0)); tc.fillStyle = q; tc.fillRect(x - rad, y - rad, rad * 2, rad * 2);
        }
      }
    });
    c.restore();
    if (scan < WID) TH.scanEdge(c, scan);
    TH.scale(c); TH.clock(c, Math.max(0, T - s.t0));
    // one spot meter: the tracker jumps to the newest warm/cold thing
    if (T >= ignW) TH.spot(c, T, ...CX([985, -18]), T >= spreadW ? 400 + 160 * fire : 412.0, ignW, { col: '#fff', left: true });
    else if (T >= leakW + 0.3) TH.spot(c, T, pool[0] - 80, pool[1] + 4, 1.6, leakW + 0.3);
    else if (T >= hitW + 0.1) TH.spot(c, T, bump[0], bump[1], 33.8, hitW + 0.1);
    else if (T >= s.t0 + 0.9) TH.spot(c, T, ...CX([150, -125]), 47.6, s.t0 + 0.9, { left: true });
    TH.label(c, T, 'ضربة من الخلف', bump[0] - 10, bump[1] - 50, bump[0] - 140, 330, hitW, { out: leakW });
    TH.label(c, T, 'تسرّب وقود', pool[0] - 200, pool[1] + 10, pool[0] - 420, 940, leakW + 0.1, { out: ignW });
    TH.label(c, T, 'مصدر اشتعال', CX([985, -18])[0] - 10, CX([985, -18])[1] - 40, CX([985, -18])[0] - 160, 360, ignW + 0.1, { out: fireW });
    if (T >= fireW) arText(c, T, 'حريق', 1700, 360, { size: 110, wt: 700, color: TH.red, align: 'right', times: fireW, mode: 'scan', dur: 0.3, shadow: 'rgba(0,0,0,0.95)', shadowBlur: 14 });
  };

  // ===================== ENGRAVING =====================
  const ttl = (c, T, str, times, y = 962, o = {}) => arText(c, T, str, WID / 2, y, { size: o.size || 56, fam: FONT.serif, wt: 700, color: EN.ink, align: 'center', times, mode: 'scan', dur: 0.45, edge: '#7a5a30' });
  const fordW = [W('فورد', 677.89), W('دافعت', 678.69), W('عن', 679.25), W('السيارة', 679.49)];
  const hq = (c, T, s) => { EN.sheet(c); EN.tower(c, 760, 300, 400, 560, seg(T, s.t0, s.t0 + 1.7)); ttl(c, T, 'فورد دافعت عن السيارة', fordW); };
  const stdW = W('بالمعايير', 681.23);
  const rules = (c, T, s) => {
    EN.sheet(c); EN.tower(c, 760, 300, 400, 560, 1); ttl(c, T, 'فورد دافعت عن السيارة', -9);
    EN.roundel(c, T, 1450, 500, 230, stdW - 0.45, (cc) => EN.book(cc), { fx: 960, fy: 560 });
    arText(c, T, 'المعايير المعمول فيها', 1450, 820, { size: 42, fam: FONT.serif, wt: 700, color: EN.ink, align: 'center', times: stdW, mode: 'scan', dur: 0.45 });
  };
  const suitW = W('الدعاوي', 683.36), invW = W('والتحقيقات', 684.04), openW = W('فتحت', 685.22), filesW = W('ملفات', 685.74);
  const deepW = [filesW, W('اعمق', 686.42), W('من', 687.05), W('مجرد', 687.21), W('سؤال', 687.73)];
  const files = (c, T, s) => {
    EN.sheet(c);
    const op = [suitW, invW, openW, filesW].map(t => seg(T, t, t + 0.6));
    EN.cabinet(c, 720, 300, 480, 520, op, seg(T, s.t0, s.t0 + 0.9));
    ttl(c, T, 'الدعاوى والتحقيقات', [suitW, invW], 200, { size: 54 });
    ttl(c, T, 'ملفات أعمق من مجرد سؤال', deepW, 962);
  };
  const courtW = [W('المحكمة', 764.63), W('عرضت', 765.31), W('ادلة', 765.76)];
  const court = (c, T, s) => { EN.sheet(c); EN.court(c, seg(T, s.t0, s.t0 + 1.9)); ttl(c, T, 'المحكمة عرضت أدلة', courtW); };
  const ev1 = W('عن', 766.6), resW = W('بنتائج', 768.09);
  const evid1 = (c, T, s) => {
    EN.sheet(c); c.save(); c.globalAlpha = 0.55; EN.court(c, 1); c.restore(); ttl(c, T, 'المحكمة عرضت أدلة', -9);
    EN.roundel(c, T, 520, 470, 220, ev1 + 0.1, (cc) => EN.report(cc), { fx: 960, fy: 700 });
    arText(c, T, 'نتائج اختبارات التصادم', 520, 760, { size: 42, fam: FONT.serif, wt: 700, color: EN.ink, align: 'center', times: resW, mode: 'scan', dur: 0.45 });
  };
  const modW = W('تعديلات', 770.48), cheapW = W('بكلفة', 773.46), lowW = W('قليلة', 774.06);
  const evid2 = (c, T, s) => {
    EN.sheet(c); c.save(); c.globalAlpha = 0.55; EN.court(c, 1); c.restore(); ttl(c, T, 'المحكمة عرضت أدلة', -9);
    EN.roundel(c, T, 520, 470, 220, -9, (cc) => EN.report(cc));
    arText(c, T, 'نتائج اختبارات التصادم', 520, 760, { size: 42, fam: FONT.serif, wt: 700, color: EN.ink, align: 'center', times: -9, mode: 'pop', dur: 0 });
    EN.roundel(c, T, 1400, 470, 220, modW - 0.2, (cc) => { EN.part(cc); EN.wash(cc, T, lowW, [[-150, -70], [130, -110], [160, 60], [-120, 100]], 0, 0); }, { fx: 960, fy: 700 });
    arText(c, T, 'تعديلات سلامة', 1400, 760, { size: 42, fam: FONT.serif, wt: 700, color: EN.ink, align: 'center', times: modW, mode: 'scan', dur: 0.45 });
    arText(c, T, 'بكلفة قليلة نسبياً', 1400, 830, { size: 38, fam: FONT.serif, wt: 700, color: '#8a2a1c', align: 'center', times: cheapW, mode: 'scan', dur: 0.45 });
  };
  const contW = [W('الاستمرار', 776.12), W('بالانتاج', 776.76)];
  const factory = (c, T, s) => {
    EN.sheet(c); EN.factory(c, seg(T, s.t0, s.t0 + 1.3));
    const y = 760, roof = [[300, y]]; for (let i = 0; i < 6; i++) roof.push([300 + i * 220, y - 220], [300 + i * 220 + 176, y - 330], [300 + (i + 1) * 220, y - 220]); roof.push([1620, y]);
    EN.wash(c, T, contW[1], roof, 900, 600, 'rgba(196,52,38,0.42)', 1.0);
    ttl(c, T, 'الاستمرار بالإنتاج', contW);
  };

  // ===================== VISUAL INVESTIGATION =====================
  const rearPhoto = IMG('p4/71_80_pinto_rear_6_10_23_png.jpg');
  const M = { x: 1020, y: 170, w: 780, h: 700 }, PH_ = { x: 120, y: 250, w: 840, h: 520 };
  const ring = { u: 0.30, v: 0.60, r: 90 };
  const memoCard = (c, T, o = {}) => {
    const m = VI.memo(c, M.x, M.y, M.w, M.h, { rows: 9 });
    c.save(); c.fillStyle = VI.paper; c.fillRect(m.colX(0) - m.cw, m.rowsY, m.cw, 34); c.fillRect(m.colX(1) - m.cw, m.rowsY, m.cw, 34); c.restore();
    arText(c, 0, 'تعديلات سلامة', m.colX(0), m.rowsY + 28, { size: 28, wt: 700, color: VI.pink, align: 'right', mode: 'pop', dur: 0 });
    arText(c, 0, 'وفيات وإصابات', m.colX(1), m.rowsY + 28, { size: 28, wt: 700, color: VI.pink, align: 'right', mode: 'pop', dur: 0 });
    return m;
  };
  const paperW = W('ورقة', 716.65), costW = W('للكلفة', 718.17), benW = W('والمنفعة', 718.99), numsW = W('ارقام', 719.8), safeW = W('تعديلات', 721.93), deathW = W('للوفيات', 724.4);
  const memo = (c, T, s) => {
    VI.bg(c);
    if (T >= paperW) { const m = memoCard(c, T); VI.tag(c, M.x + M.w, M.y - 12, 'وثيقة');
      VI.hl(c, T, m.colX(0) - 120, m.headY - 34, 130, 46, costW); VI.hl(c, T, m.colX(1) - 140, m.headY - 34, 150, 46, benW);
      VI.hl(c, T, m.colX(0) - m.cw, m.rowsY, m.cw, 40, safeW); VI.hl(c, T, m.colX(1) - m.cw, m.rowsY, m.cw, 40, deathW);
      VI.flash(c, T, paperW, M.x, M.y, M.w, M.h); }
    if (T >= numsW) {
      const map = VI.photo(c, rearPhoto, PH_.x, PH_.y, PH_.w, PH_.h, T, numsW, s.t1, { s: 1.05 }); VI.tag(c, PH_.x + PH_.w, PH_.y - 12, 'صورة · فورد بنتو');
      VI.flash(c, T, numsW, PH_.x, PH_.y, PH_.w, PH_.h);
      const [rx, ry] = map(ring.u, ring.v); VI.ring(c, T, rx, ry, ring.r, W('سلامة', 722.57));
      VI.link(c, [M.x + 40, M.y + 230], [rx + ring.r, ry], E.out(seg(T, deathW + 0.2, deathW + 0.9)));
    }
  };
  const anaW = W('تحليل', 747.61), stdsW = W('لمعايير', 748.92);
  const broader = (c, T, s) => {
    VI.bg(c);
    const mx = 760, my = 110, mw = 400, mh = 300;
    VI.memo(c, mx, my, mw, mh, { rows: 4, title: 'حسابات الكلفة والمنفعة' }); VI.tag(c, mx + mw, my - 12, 'وثيقة'); VI.flash(c, T, s.t0, mx, my, mw, mh);
    for (let i = 0; i < 8; i++) {
      const x0 = 150 + i * 205, X8 = PT.place(x0, 860, 0.17), t0 = anaW - 0.2 + i * 0.09, p = E.out(seg(T, t0, t0 + 0.4));
      VI.link(c, [mx + mw / 2, my + mh], [x0 + 85, 790], p, { col: VI.tick, w: 1.2, dash: [6, 6] });
      if (p > 0) { c.save(); c.globalAlpha = p; c.strokeStyle = i === 5 ? VI.text : VI.text2; c.lineWidth = i === 5 ? 2.2 : 1.4; PT.path(c, PT.tf(i === 5 ? PT.body : PT.sil(i % 4), X8), true); c.stroke();
        [PT.WF, PT.WR].forEach(w => { PT.path(c, PT.tf(PT.wheel(w), X8), true); c.stroke(); }); c.restore(); }
    }
    arText(c, T, 'تحليل أوسع', 1800, 560, { size: 76, wt: 700, color: VI.text, align: 'right', times: anaW, mode: 'pop', dur: 0.12 });
    arText(c, T, 'لمعايير سلامة الوقود', 1800, 640, { size: 42, wt: 500, color: VI.text2, align: 'right', times: stdsW, mode: 'pop', dur: 0.12 });
  };
  const billW = W('فاتورة', 751.06), recW = W('لاستدعاء', 752.5);
  const claim = (c, T, s) => {
    VI.bg(c);
    const x = 460, y = 390, w = 1000, h = 230;
    c.save(); c.fillStyle = VI.paper; c.fillRect(x, y, w, h); c.restore(); VI.tag(c, x + w, y - 12, 'الادعاء الشائع'); VI.flash(c, T, s.t0, x, y, w, h);
    arText(c, T, 'فاتورة محددة لاستدعاء البنتو', x + w / 2, y + 140, { size: 60, wt: 700, color: VI.pink, align: 'center', times: billW, mode: 'pop', dur: 0.1 });
    VI.strike(c, x + 70, x + w - 70, y + 118, E.io(seg(T, recW + 0.5, recW + 1.1)));
  };
  const critW = W('انتقدوا', 755.58), directW = W('الربط', 756.1);
  const link = (c, T, s) => {
    VI.bg(c);
    memoCard(c, T); VI.tag(c, M.x + M.w, M.y - 12, 'وثيقة');
    const map = VI.photo(c, rearPhoto, PH_.x, PH_.y, PH_.w, PH_.h, T, s.t0 - 4, s.t1, { s: 1.05 }); VI.tag(c, PH_.x + PH_.w, PH_.y - 12, 'صورة · فورد بنتو');
    VI.flash(c, T, s.t0, 0, 0, WID, HEI);
    const [rx, ry] = map(ring.u, ring.v); VI.ring(c, T, rx, ry, ring.r, -9);
    const g = E.io(seg(T, critW, critW + 0.6)), col = g < 0.5 ? VI.red : VI.tick;
    VI.link(c, [M.x + 40, M.y + 230], [rx + ring.r, ry], 1, { col, w: lerp(2.5, 2, g), dash: g < 0.5 ? [12, 8] : [5, 9] });
    const mid = [(M.x + 40 + rx + ring.r) / 2, (M.y + 230 + ry) / 2];
    arText(c, T, 'ربط مباشر؟', PH_.x + PH_.w, PH_.y + PH_.h + 80, { size: 56, wt: 700, color: VI.text, align: 'right', times: directW, mode: 'pop', dur: 0.12 });
    arText(c, T, 'باحثين انتقدوه', PH_.x + PH_.w, PH_.y + PH_.h + 140, { size: 34, wt: 500, color: VI.text2, align: 'right', times: critW, mode: 'pop', dur: 0.12 });
  };

  // ===================== STYLE BURST: one car, seven renderers, hard vertical wipes =====================
  const BX = PT.place(410, 760, 1.1);
  const bodyB = PT.tf(PT.body, BX), wheelsB = [PT.WF, PT.WR].map(w => PT.tf(PT.wheel(w), BX)), glassB = [PT.glassF, PT.glassR].map(g => PT.tf(g, BX));
  const small1 = mkCanvas(240, 135), s1x = small1.getContext('2d', { willReadFrequently: true });
  const R = [
    (c) => { const v = BP.view(960, 540, 1); BP.sheet(c, v, { block: false }); const L = BP.carItems(BX); [L.centre, L.outline, L.detail, L.hidden].forEach(l => BP.layer(c, v, 0, -9, -8, l)); c.save(); c.globalAlpha = 0.78; c.fillStyle = BP.red; PT.path(c, PT.tf(PT.tank, BX), true); c.fill(); c.restore(); },
    (c) => { EN.sheet(c); EN.hatch(c, bodyB, -0.45, 7, 2.4, 1, (x, y) => 0.25 + 0.75 * clamp((y - 400) / 380)); EN.hatch(c, bodyB, 0.6, 9, 1.8, 1, (x, y) => clamp((y - 640) / 120)); glassB.forEach(g => EN.hatch(c, g, 0.2, 5, 1.6, 1, () => 0.5));
      EN.outline(c, bodyB, 3.4); wheelsB.forEach(w => { EN.hatch(c, w, 0.9, 4, 2.2, 1); EN.outline(c, w, 3); }); EN.line(c, 140, 760, WID - 140, 760, 3); },
    (c, T) => { TH.render(c, T, (tc) => { let g = tc.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, TH.g(-10)); g.addColorStop(1, TH.g(0)); tc.fillStyle = g; tc.fillRect(0, 0, WID, 760); tc.fillStyle = TH.g(11); tc.fillRect(0, 760, WID, 320);
      PT.path(tc, bodyB, true); tc.fillStyle = TH.g(16); tc.fill(); glassB.forEach(gl => { PT.path(tc, gl, true); tc.fillStyle = TH.g(-3); tc.fill(); });
      const e = BX([150, -125]), r = tc.createRadialGradient(e[0], e[1], 0, e[0], e[1], 240); r.addColorStop(0, TH.g(52, 0.95)); r.addColorStop(1, TH.g(52, 0)); tc.fillStyle = r; tc.fillRect(e[0] - 250, e[1] - 250, 500, 500);
      wheelsB.forEach(w => { PT.path(tc, w, true); tc.fillStyle = TH.g(24); tc.fill(); }); }); TH.scale(c); },
    (c) => { c.fillStyle = '#F2ECE0'; c.fillRect(0, 0, WID, HEI);
      const dots = (col, dx, dy, tone, inside) => { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = col; for (let y = 120; y < 1000; y += 13) for (let x = 120; x < 1800; x += 13) { const t = tone(x, y); if (t <= 0.03) continue; if (inside && !inside(x, y)) continue; c.beginPath(); c.arc(x + dx, y + dy, 6.4 * Math.sqrt(t), 0, Math.PI * 2); c.fill(); } c.restore(); };
      const bp = new Path2D(); bodyB.forEach((p, i) => i ? bp.lineTo(p[0], p[1]) : bp.moveTo(p[0], p[1])); bp.closePath();
      const inB = (x, y) => c.isPointInPath(bp, x, y);
      dots('#FFE800', 0, 0, (x, y) => 0.55 * clamp(1 - Math.hypot(x - 1420, y - 300) / 520), null);
      dots('#FF48B0', 7, -5, (x, y) => 0.45 + 0.4 * clamp((y - 400) / 380), inB);
      dots('#0078BF', -6, 4, (x, y) => (wheelsB.some(w => Math.hypot(x - w[0][0] + 72 * 1.1, y - w[0][1]) < 80) ? 0.9 : 0) + (y > 760 ? 0.35 : 0) + (glassB.some(g => { const p = new Path2D(); g.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); return c.isPointInPath(p, x, y); }) ? 0.6 : 0), null); },
    (c) => { const k = 240 / WID; s1x.setTransform(1, 0, 0, 1, 0, 0); let g = s1x.createLinearGradient(0, 0, 0, 135); g.addColorStop(0, '#1a1a1a'); g.addColorStop(0.7, '#555'); g.addColorStop(1, '#333'); s1x.fillStyle = g; s1x.fillRect(0, 0, 240, 135);
      s1x.setTransform(k, 0, 0, k, 0, 0); PT.path(s1x, bodyB, true); g = s1x.createLinearGradient(0, 400, 0, 780); g.addColorStop(0, '#d0d0d0'); g.addColorStop(1, '#707070'); s1x.fillStyle = g; s1x.fill();
      glassB.forEach(gl => { PT.path(s1x, gl, true); s1x.fillStyle = '#303030'; s1x.fill(); }); wheelsB.forEach(w => { PT.path(s1x, w, true); s1x.fillStyle = '#101010'; s1x.fill(); });
      const id = s1x.getImageData(0, 0, 240, 135), d = id.data, BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
      for (let y = 0; y < 135; y++) for (let x = 0; x < 240; x++) { const i = (y * 240 + x) * 4, on = d[i] / 255 > (BAY[(y % 4) * 4 + x % 4] + 0.5) / 16; d[i] = on ? 244 : 11; d[i + 1] = on ? 241 : 12; d[i + 2] = on ? 234 : 14; }
      s1x.putImageData(id, 0, 0); c.save(); c.imageSmoothingEnabled = false; c.drawImage(small1, 0, 0, WID, HEI); c.restore(); },
    (c) => { c.fillStyle = '#0d0b10'; c.fillRect(0, 0, WID, HEI); const r = rng(77), J = ['#7a1e1e', '#1d3b7a', '#a8721c', '#1f5e3c', '#4b2266', '#8a2a1c'];
      const cell = (x, y, w, h, inside) => { const pts = [[x + r() * 14, y + r() * 14], [x + w - r() * 14, y + r() * 14], [x + w - r() * 14, y + h - r() * 14], [x + r() * 14, y + h - r() * 14]]; return pts; };
      c.save(); c.globalAlpha = 0.5; for (let y = 0; y < HEI; y += 120) for (let x = 0; x < WID; x += 140) { const P = cell(x, y, 140, 120); PT.path(c, P, true); c.fillStyle = J[Math.floor(r() * J.length)]; c.fill(); c.strokeStyle = '#050405'; c.lineWidth = 7; c.stroke(); } c.restore();
      c.save(); PT.path(c, bodyB, true); c.clip(); for (let y = 380; y < 800; y += 70) for (let x = 380; x < 1560; x += 90) { const P = cell(x, y, 90, 70); PT.path(c, P, true); c.fillStyle = ['#b3261e', '#d93a2b', '#8f1d17', '#c9452f'][Math.floor(r() * 4)]; c.fill(); c.strokeStyle = '#0a0808'; c.lineWidth = 6; c.stroke(); }
      const sw = c.createLinearGradient(400, 0, 1600, 0); sw.addColorStop(0, 'rgba(255,240,200,0)'); sw.addColorStop(0.5, 'rgba(255,240,200,0.35)'); sw.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = sw; c.fillRect(0, 0, WID, HEI); c.restore();
      glassB.forEach(g => { PT.path(c, g, true); c.fillStyle = '#6fa6c9'; c.fill(); }); c.strokeStyle = '#050405'; c.lineWidth = 12; PT.path(c, bodyB, true); c.stroke(); wheelsB.forEach(w => { PT.path(c, w, true); c.fillStyle = '#141018'; c.fill(); c.stroke(); }); },
    (c) => { c.fillStyle = '#ECE6DA'; c.fillRect(0, 0, WID, HEI);
      [[0.10, 520, 70], [0.16, 600, 90], [0.24, 690, 60]].forEach(([a, y0, amp], i) => { c.fillStyle = `rgba(40,40,44,${a})`; c.beginPath(); c.moveTo(0, HEI); for (let x = 0; x <= WID; x += 20) c.lineTo(x, y0 - amp * noise1(x / 260 + i * 4, 9 + i) - 40 * noise1(x / 60, 3 + i)); c.lineTo(WID, HEI); c.fill(); });
      c.fillStyle = 'rgba(196,58,43,0.85)'; c.beginPath(); c.arc(1500, 250, 80, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(30,30,32,0.35)'; PT.path(c, bodyB, true); c.fill(); c.fillStyle = 'rgba(30,30,32,0.25)'; c.fillRect(380, 740, 1180, 26);
      c.strokeStyle = '#151517'; c.lineCap = 'round'; for (let i = 1; i < bodyB.length; i++) { c.lineWidth = 3 + 7 * noise1(i * 0.37, 5); c.beginPath(); c.moveTo(...bodyB[i - 1]); c.lineTo(...bodyB[i]); c.stroke(); }
      wheelsB.forEach(w => { c.fillStyle = 'rgba(20,20,22,0.8)'; PT.path(c, w, true); c.fill(); }); },
  ];
  const bigW = [W('اكبر', 779.69), W('من', 779.93), W('قصة', 780.13), W('عطل', 780.49)];
  const burst = (c, T, s) => {
    const dt = (s.t1 - s.t0) / R.length, i = Math.min(R.length - 1, Math.floor((T - s.t0) / dt)), lt = T - s.t0 - i * dt;
    if (i > 0 && lt < 0.25) {
      R[i - 1](c, T); const edge = WID * (1 - E.io(lt / 0.25));
      c.save(); c.beginPath(); c.rect(edge, 0, WID - edge, HEI); c.clip(); R[i](c, T); c.restore();
      c.save(); c.fillStyle = '#fff'; c.fillRect(edge - 2, 0, 4, HEI); c.restore();
    } else R[i](c, T);
    resetCtx(c);
    arText(c, T, 'أكبر من قصة عطل', WID / 2, 1000, { size: 64, wt: 700, color: '#F4F1EA', align: 'center', times: bigW, mode: 'rise', dur: 0.25, plate: 'rgba(10,10,12,0.85)', bar: '#D93A2B' });
  };

  // ===================== the part =====================
  const testPrev = (c) => drawCover(c, testImg, 960, 540, 1);
  PART('p4', 549.16, 848.04, [
    LV(549.16, { name: 'D1', preview: LVP('D1') }),
    F(558.40, { preview: LVP('N1') }),                                   // name card «فورد» beside him (no zoom: the card sits on the wall)
    B(561.36, 'blueprint', brief),
    F(571.60, { zoom: { kind: 'push' } }),
    LV(575.72, { name: 'TEST', preview: testPrev }),                     // KEPT: watches stock + 43→25 bars (x_ip3w38, x_33504z)
    F(585.60, { zoom: { kind: 'punch', at: W('بدنا', 588.16) } }),
    LV(591.08, { name: 'D2', preview: LVP('D2') }),
    F(600.16),
    B(601.28, 'blueprint', fuelSys),
    B(W('ضمن', 606.40), 'blueprint', space),
    B(det, 'blueprint', bolts),
    B(crashW, 'blueprint', impact),
    F(617.20, { zoom: { kind: 'punch', at: W('اختبارات', 620.17) } }),
    B(621.76, 'thermal', crash),
    F(632.04, { zoom: { kind: 'push' } }),
    LV(646.36, { name: 'D3', preview: LVP('D3') }),
    F(654.36, { zoom: { kind: 'punch', at: W('مو', 657.69) } }),
    LV(662.24, { name: 'D4', preview: LVP('D4') }),
    F(672.44, { zoom: { kind: 'punch', at: W('وهل', 674.84) } }),
    B(677.76, 'engrave', hq),
    B(W('وعن', 680.19), 'engrave', rules),
    B(W('بس', 683.12), 'engrave', files),
    F(688.24, { zoom: { kind: 'punch', at: W('السؤال', 692.97) } }),
    LV(697.40, { name: 'D5', preview: LVP('D5') }),
    F(703.08, { preview: LVP('N2') }),                                   // KEPT مارك دوي 703.16 + 1977 707.44; NEW «جنون البنتو» 711.98
    B(716.64, 'vinv', memo),
    LV(726.48, { name: 'D6', preview: LVP('D6') }),
    F(738.28, { zoom: { kind: 'punch', at: W('ارخص', 742.70) } }),
    B(746.24, 'vinv', broader),
    B(W('مو', 750.86), 'vinv', claim),
    B(W('وفي', 754.78), 'vinv', link),
    F(759.64, { zoom: { kind: 'push' } }),
    B(764.44, 'engrave', court),
    B(ev1, 'engrave', evid1),
    B(W('وعن', 770.16), 'engrave', evid2),
    B(W('وعن', 775.36), 'engrave', factory),
    B(777.48, 'burst', burst),
    F(781.60, { zoom: { kind: 'push' } }),
    LV(789.12, { name: 'D7', preview: LVP('D7') }),
    F(800.76, { preview: LVP('Y1') }),                                   // 1978 big behind him
    LV(804.44, { name: 'D8', preview: LVP('D8') }),
    B(811.72, 'blueprint', fix),
    F(816.44, { zoom: { kind: 'punch', at: W('ولهيك', 822.56) } }),
    LV(827.56, { name: 'D9', preview: LVP('D9') }),
    F(836.84, { zoom: { kind: 'punch', at: W('بس', 836.95) } }),
    LV(840.04, { name: 'D10', preview: LVP('D10') }),
    F(844.48, { zoom: { kind: 'push' } }),
  ]);
})();
STYLES.burst = { tr: 'cut', post: (c, T) => grain(c, T, 0.04) };
