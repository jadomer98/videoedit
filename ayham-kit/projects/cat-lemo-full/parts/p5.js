// PART 5 · File 4: the sugar research · 851.04–1098.52 · REDO 2026-11-23 (the first version repeated generic st_gen boards).
//   ~50 % LIVE doc-kit windows (LV: real stock + live draws, his favourite /paper-desk and /headline drawn live in Editnow),
//   ~50 % four styles NEW to this film, each for what a camera can't show:
//     Newsreel (America in the 50s–60s, real public-domain archive in a projected gate),
//     Shadow puppetry (a neutral-looking name, and the hands behind the screen: «ورا الكواليس»),
//     Archive light table (the letters found decades later; the funding missing from the published page),
//     Data physicalization (the $6,500 as real banknote bundles against its value in 2016 dollars),
//   + one style burst (a sugar cube through seven renderers on «كيف انكتبت، مين دفع، مين عرف، ومين ما عرف»).
// Faces: «أثبتت» glowing behind him, name cards (مؤسسة أبحاث السكر, جامعة هارفارد), 1967 and 2016 behind him; kept: 1965, كريستين كيرنز.
// Every cue = a CapCut word start (W). Keywords: flat Arabic only (no stamps).
'use strict';
(() => {
  const imFram = IMG('p5/nr_framingham.jpg'), imDaw = IMG('p5/nr_dawber.jpg'), imBut = IMG('p5/nr_butter.jpg'), imEgg = IMG('p5/nr_eggs.jpg'),
    imSug = IMG('p5/nr_sugarbowl.jpg'), imSacks = IMG('p5/nr_sacks.jpg'), imPile = IMG('p5/nr_sugarpile.jpg');

  // ===================== NEWSREEL: America, the 50s and 60s =====================
  const nrCard = (c, T, s) => NR.frame(c, T, (pc) => NR.deco(pc, T, s.t0, 'الخمسينيات والستينات', null, [s.t0, W('والستينات', 866.2)]));
  const pulse0 = W('القلب', 867.68);
  const nrMap = (c, T, s) => NR.frame(c, T, (pc) => NR.map(pc, T, s.t0, s.t1, { p0: pulse0, step: (W('امريكا', 869.68) - pulse0) / (USA_CITIES.length - 1) }),
    (c) => NR.place(c, T, s.t0, s.t1, 'أمراض القلب', 'كل أمريكا', { times: [s.t0, pulse0], subTimes: [W('كل', 869.44), W('امريكا', 869.68)] }));
  const tryW = W('يحاولوا', 871.92);
  const nrRes = (c, T, s) => NR.frame(c, T, (pc) => {
    if (T < tryW) NR.photo(pc, imFram, T, s.t0, tryW, { z0: 1.03, z1: 1.09, fx0: 0.5, fx1: 0.56, fy0: 0.48 });
    else NR.photo(pc, imDaw, T, tryW, s.t1 + 0.6 /*end*/, { z0: 1.12, z1: 1.17, fx0: 0.5, fy0: 0.45 });
  }, (c) => NR.place(c, T, s.t0, s.t1, 'باحثون من دراسة فرامنغهام للقلب', 'ماساتشوستس'));
  // the grid deal: one cell per word, a shutter flash each
  const BUTF = 'grayscale(1) brightness(0.78) contrast(1.55)';
  const CELL = [[972, 24], [244, 24], [972, 552], [244, 552]], CW = 704, CH = 504;
  const gT = [W('الدهون', 874.08), W('الكوليسترول', 874.8), W('السكر', 875.92), W('وعوامل', 876.52)];
  const nrGrid = (c, T, s) => {
    const last = gT.filter(t => T >= t).pop();
    NR.frame(c, T, (pc) => {
      pc.fillStyle = '#0c0b0a'; pc.fillRect(0, 0, WID, HEI);
      CELL.forEach(([x, y]) => { pc.strokeStyle = 'rgba(220,214,200,0.18)'; pc.lineWidth = 2; pc.strokeRect(x + 1, y + 1, CW - 2, CH - 2); });
      [[imBut, 0.47, 0.8, 1.9], [imEgg, 0.52, 0.5, 1.06], [imSug, 0.5, 0.55, 1.06]].forEach(([im, fx, fy, z], i) => { if (T < gT[i]) return; const [x, y] = CELL[i];
        NR.photo(pc, im, T, gT[i], s.t1 + 0.5 /*end*/, { x, y, w: CW, h: CH, z0: z, z1: z * 1.06, fx0: fx, fy0: fy, filter: i === 0 ? BUTF : null }); });
      if (T >= gT[3]) { const [x, y] = CELL[3]; pc.fillStyle = '#16140f'; pc.fillRect(x, y, CW, CH); pc.strokeStyle = '#d9d4ca'; pc.lineWidth = 2; pc.strokeRect(x + 24, y + 24, CW - 48, CH - 48);
        arText(pc, T, 'وعوامل تانية', x + CW / 2, y + CH / 2 + 30, { size: 78, fam: FONT.kufi, wt: 700, color: NR.silver(pc, 78), stroke: '#000', sw: 9, align: 'center', times: gT[3], mode: 'pop', dur: 0.25 }); }
      gT.forEach((t, i) => { if (T >= t && T < t + 0.08) { const [x, y] = CELL[i]; pc.fillStyle = 'rgba(255,255,255,0.9)'; pc.fillRect(x, y, CW, CH); } });
    }, (c) => {
      NR.place(c, T, s.t0, gT[0], 'دور الأكل', null, { times: [s.t0, W('الاكل', 873.36)] });
      NR.label(c, T, gT[0], 'الدهون', CELL[0][0] + CW / 2, CELL[0][1] + 22);
      NR.label(c, T, gT[1], 'الكوليسترول', CELL[1][0] + CW / 2, CELL[1][1] + 22);
      NR.label(c, T, gT[2], 'السكر', CELL[2][0] + CW / 2, CELL[2][1] + 22);
    }, { jolt: last });
  };
  // the split-screen duel: two camps, each panel labelled
  const fatW = W('الدهون', 881.72), othW = W('وغير', 882.52);
  const nrDuel = (c, T, s) => NR.frame(c, T, (pc) => {
    pc.fillStyle = '#0c0b0a'; pc.fillRect(0, 0, WID, HEI);
    const kR = E.out(seg(T, s.t0, s.t0 + 0.35)), kL = E.out(seg(T, othW, othW + 0.35));
    if (kR > 0) NR.photo(pc, imBut, T, s.t0, s.t1, { x: 972 + (1 - kR) * 760, y: 24, w: 704, h: 1032, z0: 1.9, z1: 2.0, fx0: 0.47, fy0: 0.8, filter: BUTF });
    if (kL > 0) NR.photo(pc, imSug, T, s.t0, s.t1, { x: 244 - (1 - kL) * 760, y: 24, w: 704, h: 1032, z0: 1.1, z1: 1.16, fx0: 0.45, fy0: 0.52 });
    pc.fillStyle = 'rgba(240,235,225,0.85)'; pc.fillRect(958, 24, 4, 1032 * E.out(seg(T, othW, othW + 0.4)));
  }, (c) => { NR.place(c, T, s.t0, s.t1, 'خلاف علمي', null, { x1: 1676 - 36, y: 900 });
    NR.label(c, T, fatW, 'الدهون', 1324, 48, { size: 48 }); NR.label(c, T, othW, 'السكر', 596, 48, { size: 48 }); });
  const nrSacks = (c, T, s) => NR.frame(c, T, (pc) => NR.photo(pc, imSacks, T, s.t0, s.t1 + 0.4 /*end*/, { z0: 1.04, z1: 1.14, fx0: 0.55, fx1: 0.62, fy0: 0.5 }),
    (c) => NR.place(c, T, W('لصناعات', 884.76), s.t1, 'صناعة السكر', null, { times: [W('لصناعات', 884.76), W('السكر', 885.48)] }));
  const nrPile = (c, T, s) => NR.frame(c, T, (pc) => { const m = NR.photo(pc, imPile, T, s.t0, s.t1, { z0: 1.02, z1: 1.02, fx0: 0.5, fy0: 0.52 }); const [x, y] = m(0.42, 0.62); NR.pencil(pc, T, s.t0, x, y, 360, 220, { lw: 8 }); },
    null, { freeze: s.t0, jolt: s.t0 });

  // ===================== SHADOW PUPPETS: the name, and who holds the rods =====================
  const K = {};
  const kit = () => {
    if (K.ok) return K;
    K.srf = PUP.plaque('مؤسسة أبحاث السكر', 92);
    K.jour = PUP.plaque('مجلة نيو إنغلاند الطبية', 72, { dye: '#5a1a0e' }); K.nm = ['ماكغاندي', 'هيغستد', 'ستير'].map(n => PUP.plaque(n, 40));
    K.schA = PUP.scholar(PUP.red); K.schB = PUP.scholar(PUP.ochre, { sleeve: PUP.red }); K.schC = PUP.scholar('#7a3b1c', { sleeve: PUP.ochre });
    K.pillar = PUP.mk(170, 420, 85, 410, (g) => { const P = PUP.P([[-80, 0], [80, 0], [56, -36], [18, -50], [14, -360], [-14, -360], [-18, -50], [-56, -36]]); PUP.fill(g, P, PUP.ochre); PUP.lattice(g, -10, 10, -330, -70, 24); PUP.coins(g, [[-40, -18], [0, -18], [40, -18]], 7); PUP.edge(g, P, 2.4); PUP.rivet(g, 0, -360); });
    K.beam = PUP.mk(600, 70, 300, 35, (g) => { const P = PUP.P([[-280, -10], [-250, -22], [250, -22], [280, -10], [280, 10], [250, 18], [-250, 18], [-280, 10]]); PUP.fill(g, P, PUP.red); PUP.coins(g, [-180, -120, -60, 60, 120, 180].map(x => [x, -2]), 8); PUP.edge(g, P, 2.2); });
    K.pan = PUP.mk(230, 240, 115, 8, (g) => { g.save(); g.fillStyle = 'rgba(60,30,12,0.95)'; [[-70, 0], [0, 0], [70, 0]].forEach(([x]) => { g.beginPath(); g.moveTo(0, 0); g.lineTo(x * 1.25, 180); g.lineWidth = 4; g.strokeStyle = 'rgba(50,22,8,0.95)'; g.stroke(); }); g.restore();
      const P = new Path2D(); P.moveTo(-105, 180); P.quadraticCurveTo(0, 250, 105, 180); P.closePath(); PUP.fill(g, P, PUP.ochre); PUP.slits(g, [[-40, 196, 0], [0, 202, 0], [40, 196, 0]], 22, 5); PUP.edge(g, P, 2); PUP.rivet(g, 0, 0); });
    K.factory = PUP.mk(600, 520, 300, 505, (g) => { const P = PUP.P([[-280, 0], [280, 0], [280, -250], [210, -330], [210, -250], [140, -330], [140, -250], [70, -330], [70, -250], [0, -330], [0, -250], [-120, -250], [-120, -470], [-170, -470], [-170, -250], [-220, -250], [-220, -420], [-262, -420], [-262, -250], [-280, -250]]);
      PUP.fill(g, P, '#5a2a12'); PUP.lattice(g, -250, 260, -220, -40, 34, (x, y) => !(x > -60 && x < 60 && y > -120)); PUP.cut(g, (k) => { k.beginPath(); k.moveTo(-50, 0); k.lineTo(-50, -110); k.arc(0, -110, 50, Math.PI, 0); k.lineTo(50, 0); k.closePath(); k.fill(); });
      PUP.slits(g, [[-145, -400, Math.PI / 2], [-241, -360, Math.PI / 2]], 60, 8); PUP.edge(g, P, 3); });
    K.smoke = PUP.mk(260, 300, 130, 290, (g) => { const P = new Path2D(); P.moveTo(-20, 0); P.bezierCurveTo(-70, -80, 40, -120, -10, -190); P.bezierCurveTo(-50, -240, 30, -280, 60, -270); P.bezierCurveTo(20, -230, 70, -170, 30, -120); P.bezierCurveTo(0, -80, 40, -40, 20, 0); P.closePath(); PUP.fill(g, P, '#3a2416'); PUP.slits(g, [[0, -60, 1.2], [10, -150, 1.0], [30, -230, 0.8]], 40, 7); PUP.edge(g, P, 2); });
    K.sack = PUP.mk(220, 260, 110, 250, (g) => { const P = new Path2D(); P.moveTo(-30, -200); P.lineTo(-18, -222); P.lineTo(18, -222); P.lineTo(30, -200); P.bezierCurveTo(110, -170, 110, -10, 80, 0); P.lineTo(-80, 0); P.bezierCurveTo(-110, -10, -110, -170, -30, -200); P.closePath();
      PUP.fill(g, P, PUP.ochre); const pts = []; for (let y = -150; y <= -30; y += 40) for (let x = -60; x <= 60; x += 40) pts.push([x + ((y / 40) % 2 ? 20 : 0), y]); PUP.coins(g, pts.filter(([x]) => Math.abs(x) < 72), 11);
      g.save(); g.strokeStyle = 'rgba(40,16,4,0.95)'; g.lineWidth = 7; g.beginPath(); g.moveTo(-34, -200); g.lineTo(34, -200); g.stroke(); g.restore(); PUP.edge(g, P, 2.4); });
    K.shield = PUP.mk(280, 340, 140, 170, (g) => { const P = new Path2D(); P.moveTo(0, -160); P.quadraticCurveTo(90, -120, 130, -140); P.quadraticCurveTo(130, 40, 0, 160); P.quadraticCurveTo(-130, 40, -130, -140); P.quadraticCurveTo(-90, -120, 0, -160); P.closePath(); PUP.fill(g, P, PUP.red);
      PUP.lattice(g, -90, 90, -110, 90, 30, (x, y) => Math.abs(x) < 100 - (y + 110) * 0.35); const B = new Path2D(); B.arc(0, -10, 34, 0, Math.PI * 2); PUP.fill(g, B, PUP.ochre); PUP.edge(g, B, 2); PUP.edge(g, P, 2.6); });
    K.env = PUP.mk(240, 170, 120, 85, (g) => { const P = PUP.P([[-100, -65], [100, -65], [100, 65], [-100, 65]]); PUP.fill(g, P, PUP.raw); PUP.slits(g, [[-50, -22, 0.5], [50, -22, -0.5]], 100, 5);
      PUP.cut(g, (k) => { k.beginPath(); k.arc(0, 18, 24, 0, Math.PI * 2); k.fill(); }); g.fillStyle = '#5a2a12'; g.fillRect(-10, 8, 20, 20); PUP.edge(g, P, 2.2); });
    K.names = PUP.mk(240, 70, 120, 35, (g) => { const P = PUP.P([[-105, -26], [105, -26], [105, 26], [-105, 26]]); PUP.fill(g, P, PUP.brown); PUP.slits(g, [[-40, 0, 0], [30, 0, 0], [80, 0, 0]], 46, 6); PUP.edge(g, P, 2); });
    K.ok = true; return K;
  };
  const scaleAt = (tc, T, x, gy, t0, tilt) => {   // the scale: pressed on tilted, settles level (neutral); tilt(T) pulls it off level later
    const st = PUP.press(T, t0); if (!st) return null; const [dx, dy] = PUP.tremor(T, 17, 2), k = kit();
    const piv = [x + dx, gy - 360 * st.s + dy], lt = T - t0, ang = 0.3 * Math.exp(-3.6 * lt) * Math.cos(8 * lt) + (tilt ? tilt(T) : 0);
    PUP.put(tc, k.pillar, x + dx, gy + dy, 0, st.s, st); PUP.put(tc, k.beam, piv[0], piv[1], ang, st.s, st);
    [-1, 1].forEach(sd => { const ex = piv[0] + Math.cos(ang) * 250 * sd * st.s, ey = piv[1] + Math.sin(ang) * 250 * sd * st.s; PUP.put(tc, k.pan, ex, ey, 0.03 * Math.sin(T * 2 + sd), st.s, st); });
    return piv;
  };
  const tName = W('الاسم', 908.44), tSci = W('بجهة', 909.92), tNeu = W('محايدة', 910.84), tLink = W('مرتبطة', 912.92), tInd = W('بصناعة', 913.52), tInt = W('مصلحة', 915.4), tDef = W('بالدفاع', 916.6);
  const sp1Scene = (T) => {
    const tc = PUP.begin(), k = kit();
    const pq = PUP.press(T, tName); if (pq) { const [dx, dy, da] = PUP.tremor(T, 21, 2); PUP.put(tc, k.srf, 960 + dx, 250 + dy, da * 0.4, pq.s, pq); PUP.rod(tc, 960 + dx, 340, 990); }
    const f = PUP.figure(tc, k.schA, T, 500, 1012, { at: tSci, face: 1, arm: -0.75, seed: 4 }); if (f) { PUP.rod(tc, f.neck[0], f.neck[1], 560); PUP.rod(tc, f.hand[0], f.hand[1], 720, { w: 3 }); }
    const piv = scaleAt(tc, T, 1180, 1012, tNeu, (t) => 0.2 * E.io(seg(t, tLink, tLink + 0.8))); if (piv) PUP.rod(tc, piv[0], piv[1], 1200);
    const fa = PUP.press(T, tInd); if (fa) { const [dx, dy] = PUP.tremor(T, 31, 1.5); PUP.put(tc, k.factory, 1640 + dx, 1012 + dy, 0, 0.78 * fa.s, fa);
      const sw = 0.08 * Math.sin(T * 2.4); PUP.put(tc, k.smoke, 1520 + dx, 640, sw, 0.8 * fa.s, fa); }
    const sk = PUP.press(T, tInt); if (sk) { const a = 0.22 * Math.exp(-2.2 * (T - tInt)) * Math.sin((T - tInt) * 6) + 0.03 * Math.sin(T * 1.7); PUP.put(tc, k.sack, 1420 + Math.sin(a) * 170, 520 + 210, a, 0.95 * sk.s, sk); PUP.rod(tc, 1420, 300, 1440, { a: 0.5 }); }
    const sh = PUP.press(T, tDef); if (sh) PUP.put(tc, k.shield, 1660, 820, -0.05, 0.9 * sh.s, sh);
  };
  const sp1front = (c, T, s) => { sp1Scene(T); const z = lerp(1, 1.04, seg(T, s.t0, s.t1)) + 0.09 * E.out(seg(T, tNeu, tNeu + 0.12)); PUP.front(c, T, { x: 960, y: 520, z }); };
  const BX = (x) => 1730 - x * 0.80208, BY = (y) => 92 + y * 0.80185;
  const sp1back = (c, T, s) => { sp1Scene(T); const z = lerp(1.0, 1.06, seg(T, s.t0, s.t1));
    PUP.back(c, T, { x: 960, y: 540, z }, (c, T) => {
      PUP.hand(c, T, BX(960) + 40, 900, BX(960), BY(340), { seed: 2 });
      PUP.hand(c, T, BX(500) + 30, 930, BX(506), BY(700), { seed: 5 });
      const up = E.out(seg(T, tLink, tLink + 0.45)); if (up > 0) { const hx = 690, hy = 860 + (1 - up) * 320;   // the sugar hand: one grip, rods to the scale and to the name
        c.save(); c.strokeStyle = '#0c0604'; c.lineWidth = 5; c.beginPath(); c.moveTo(hx, hy); c.lineTo(BX(960) + 4, BY(560)); c.stroke(); if (T >= tInt) { c.beginPath(); c.moveTo(hx + 10, hy); c.lineTo(BX(1420), BY(300)); c.stroke(); } c.restore();
        PUP.hand(c, T, hx, hy, BX(1180), BY(652), { seed: 8, sleeve: '#8a5a1c', cube: true }); }
    });
    PUP.placard(c, T, tLink, 'مرتبطة بصناعة السكر', { until: tInt, times: [tLink, tInd, W('السكر', 914.2)] });
    PUP.placard(c, T, tInt, 'مصلحة واضحة', { until: tDef, times: [tInt, W('واضحة', 915.88)] });
    PUP.placard(c, T, tDef, 'بالدفاع عنه', { times: [tDef, W('عنه', 917.4)] });
  };
  // sp2: the reader sees names and a strong journal; behind the screen, the letters
  const tRead = W('القارئ', 990.4), tNames = W('اسماء', 991.4), tJour = W('ومجلة', 992.4), tLet = W('المراسلات', 994.28), tBack = W('ورا', 996.32);
  const XS = [620, 960, 1300], EV = [W('المراسلات', 994.28), W('اللي', 995.24), W('صايرة', 995.76)], TS2 = [W('شاف', 991.12), W('اسماء', 991.4), W('باحثين', 991.84)];
  const sp2Scene = (T) => {
    const tc = PUP.begin(), k = kit();
    const jq = PUP.press(T, tJour); if (jq) { const [dx, dy, da] = PUP.tremor(T, 41, 2); PUP.put(tc, k.jour, 960 + dx, 190 + dy, da * 0.4, jq.s, jq); PUP.rod(tc, 960 + dx, 270, 1010); }
    [k.schA, k.schB, k.schC].forEach((F, i) => { const at = TS2[i], f = PUP.figure(tc, F, T, XS[i], 1012, { at, face: i === 2 ? -1 : 1, arm: 0.35 + i * 0.1, seed: 11 + i, s: 0.92 });
      if (f) { PUP.rod(tc, f.neck[0], f.neck[1], XS[i] + 30); const nq = PUP.press(T, at); if (nq) PUP.put(tc, k.nm[i], XS[i], 410, 0, nq.s, nq); } });
    EV.forEach((t0, i) => { const st = PUP.press(T, t0); if (!st) return; const p = E.io(seg(T, t0, t0 + 0.7)), x = lerp(1820, XS[2 - i] + 60, p), y = lerp(560, 640 + i * 20, p) + 20 * Math.sin(p * Math.PI) * -1;
      PUP.put(tc, k.env, x, y, 0.15 * Math.sin(T * 3 + i), 1.35 * st.s, st); PUP.rod(tc, x, y + 50, x + 60, { w: 3 }); });
  };
  const sp2front = (c, T, s) => { sp2Scene(T); PUP.front(c, T, { x: 960, y: 540, z: lerp(1, 1.035, seg(T, s.t0, s.t1)) }, { reader: lerp(0.9, 1.05, E.out(seg(T, tRead, tRead + 0.5))) }); };
  const sp2back = (c, T, s) => { sp2Scene(T);
    PUP.back(c, T, { x: 960, y: 540, z: lerp(1.0, 1.07, seg(T, s.t0, s.t1)) }, (c, T) => {
      XS.forEach((x, i) => PUP.hand(c, T, BX(x) + 30, 930 + i * 12, BX(x + (i === 2 ? -6 : 6)), BY(700), { seed: 20 + i }));
      const cur = EV.filter(t => T >= t).length - 1; if (cur >= 0) { const t0 = EV[cur], p = E.io(seg(T, t0, t0 + 0.7)), ex = lerp(1820, XS[2 - cur] + 60, p);
        PUP.hand(c, T, BX(ex + 60) - 10, 880, BX(ex + 60), BY(610), { seed: 30, sleeve: '#8a5a1c', cube: true }); }
    });
    PUP.placard(c, T, tLet, 'المراسلات', { until: tBack }); PUP.placard(c, T, tBack, 'ورا الكواليس', { times: [tBack, W('الكواليس', 996.64)] });
  };

  // ===================== ARCHIVE LIGHT TABLE: the REAL letters (p5/FACTS.md), the archive card, the published review =====================
  const SRC = 'Hegsted Papers, Countway Library, Harvard (H MS c54) · quoted in Kearns et al., JAMA Intern Med 2016';
  const OB = () => [
    { kind: 'letter', seed: 11, x: -640, y: -20, r: -0.035, w: 400, h: 540, tag: 'رسالة · 30 تموز 1965', doc: { head: ['SUGAR RESEARCH FOUNDATION, INC.'], date: 'July 30, 1965', to: ['Professor Mark Hegsted', 'Harvard School of Public Health'],
      body: '... Our particular interest had to do with that part of nutrition in which there are claims that carbohydrates in the form of sucrose make an inordinate contribution to the metabolic condition, hitherto ascribed to aberrations called fat metabolism. I will be disappointed if this aspect is drowned out in a cascade of review and general interpretation. ...', sig: ['John L. Hickson'], src: SRC } },
    { kind: 'card', seed: 23, x: -170, y: 40, r: 0.025, w: 420, h: 340, tag: 'بطاقة أرشيف · 1965–1966', doc: { head: ['HEGSTED PAPERS · H MS c54', 'LETTERS FROM J. L. HICKSON (SRF) TO D. M. HEGSTED'],
      list: ['July 30, 1965', 'October 18, 1965', 'December 10, 1965', 'March 8, 1966', 'March 22, 1966', 'September 6, 1966', 'September 19, 1966'], body: '"Most of the articles Hickson sent contained findings that could threaten sugar sales" (Kearns et al. 2016)' } },
    { kind: 'letter', seed: 37, x: 300, y: -30, r: -0.02, w: 400, h: 540, tag: 'رسالة · 6 أيلول 1966', doc: { head: ['SUGAR RESEARCH FOUNDATION, INC.'], date: 'September 6, 1966', to: ['Professor Mark Hegsted', 'Harvard School of Public Health'],
      body: '... Am I going to get another copy of the draft shortly? ...', sig: ['John L. Hickson'], src: SRC } },
    { kind: 'journal', seed: 51, x: 790, y: 20, r: 0.012, w: 440, h: 600, tag: 'المراجعة المنشورة · 1967', doc: { date: 'July 27, 1967 · Vol. 277, No. 4 · pp. 186-192', title: 'DIETARY FATS, CARBOHYDRATES AND ATHEROSCLEROTIC VASCULAR DISEASE',
      authors: 'Robert B. McGandy, D. Mark Hegsted and Fredrick J. Stare', body: 'As summarized by Kearns et al. (2016): the review concluded there was "no doubt" that the only dietary intervention required to prevent CHD was to reduce dietary cholesterol and substitute polyunsaturated fat for saturated fat in the American diet.',
      foot: '"Industry and nonindustry funding of the review authors\' experimental research was disclosed, but the SRF\'s funding and participation in the review was not." (Kearns et al. 2016)' } }];
  const LP = (ob, i) => { const sp = LT.paper(ob), b = i === 'foot' ? sp.lines.foot[0] : sp.lines[i]; return LT.op(ob, b[0] + b[2] * 0.5, b[1] + 4); };
  const aOn = W('انكشفت', 945.6), aShow = W('بينت', 946.88), aOrg = W('المؤسسة', 947.48), aSet = W('حددت', 948.48), aGive = W('وقدمت', 950.64), aMat = W('مواد', 951.32), aSaw = W('وشافت', 953.04), aDraft = W('مسوداته', 953.6),
    aFund = W('والتمويل', 955.44), aRole = W('ودور', 956.48), aMa = W('ما', 957.76);
  const al1 = (c, T, s) => {
    const O = OB(); O[0].lit = [0, aSet, 5]; O[1].lit = [0, aMat, 3]; O[2].lit = [0, aDraft, 1]; O[3].lit = ['foot', aFund];
    [0, 1, 2].forEach(i => { O[i].dim = (t) => 0.42 * E.io(seg(t, aFund, aRole)); });
    const f = Math.round(T * FPS), L = T < aOn ? (rng(f)() < 0.5 ? 0.15 : 0.7) * seg(T, s.t0, aOn) : 1;   // the table flickers on between «الوسائل» and «انكشفت»
    const cam = (() => { const k = kf(T, [[s.t0, [80, 0, 0.78]], [aShow, [60, 0, 0.8]], [aOrg, [-640, -20, 1.25]], [aGive, [-640, -20, 1.27]], [aMat, [-170, 40, 1.3]], [aSaw, [-170, 40, 1.32]], [aDraft, [300, -30, 1.25]],
      [aFund, [300, -30, 1.27]], [aRole, [330, 0, 0.74]], [s.t1, [420, 10, 0.8]]]); return { x: k[0], y: k[1], z: k[2] }; })();
    LT.view(c, T, cam, L, O);
    [[O[0], 0, aOrg, aGive], [O[1], 0, aMat, aSaw], [O[2], 0, aDraft, aFund]].forEach(([ob, li, t0, t1]) => { if (T < t0 || T >= t1 + 0.4) return; const [wx, wy] = LP(ob, li); LT.loupe(c, T, cam, L, O, { wx, wy, t0, t1, R: 250, mag: 2.4 }); });
    const rim = (ob, li) => { const [wx, wy] = LP(ob, li), [sx, sy] = LT.w2s(cam, wx, wy); return [sx + 250, sy - 40]; };
    if (T >= aSet && T < aGive) LT.read(c, T, aSet, rim(O[0], 0), 1820, 300, 'هيكسون لهيغستد · 30 تموز 1965', 'حددت أهداف للمراجعة', { until: aGive, times: [aSet, W('اهداف', 949.08), W('للمراجعة', 949.56)] });
    if (T >= aGive && T < aSaw) LT.read(c, T, aGive, null, 1820, 300, 'رسائل أرسل فيها مقالات · 1965–1966', 'قدّمت مواد', { until: aSaw, times: [aGive, aMat] });
    if (T >= aSaw && T < aFund) LT.read(c, T, aSaw, null, 1820, 300, 'هيكسون لهيغستد · 6 أيلول 1966', 'شافت المسودات قبل النشر', { until: aFund, times: [aSaw, aDraft, W('قبل', 954.56), W('النشر', 954.76)] });
    if (T >= aFund) { const [wx, wy] = LP(O[3], 'foot'), a = LT.w2s(cam, wx, wy);
      LT.read(c, T, aFund, a, 1830, 260, 'بالمراجعة المنشورة · 1967', 'التمويل ودور المؤسسة', { size: 50, times: [aFund, aRole, W('المؤسسة', 957.0)] });
      LT.read(c, T, aMa, null, 1830, 470, null, 'ما انكشفوا للقرّاء', { size: 62, color: '#F0B4A8', times: [aMa, W('انكشفوا', 958.0), W('للقراء', 958.72)] }); }
  };
  const ROW = [[-780, 0], [-260, 0], [260, 0], [800, 0]], SCAT = [[-900, -260, -0.32], [-120, 310, 0.41], [520, -280, -0.22], [880, 300, 0.27]];
  const bOn = W('بس', 1052.72), bSide = W('قراءته', 1052.92), bBaad = W('بعض', 1054.0), bDrew = W('رسمة', 1054.4), bDiff = W('صورة', 1054.8);
  const rowObjs = (T, t0, t1) => OB().map((ob, i) => { const p = t0 == null ? 1 : E.io(seg(T, t0, t1)); return { ...ob, x: lerp(SCAT[i][0], ROW[i][0], p), y: lerp(SCAT[i][1], ROW[i][1], p), r: lerp(SCAT[i][2], 0, p) }; });
  const al2 = (c, T, s) => {
    const O = rowObjs(T, bSide, bBaad), f = Math.round(T * FPS), L = T < bOn ? 0.05 : T < bSide ? (rng(f + 3)() < 0.5 ? 0.25 : 0.8) : 1;   // dark, then on between «بس» and «قراءتها»
    const cam = { x: 0, y: 0, z: lerp(0.6, 0.66, seg(T, s.t0, s.t1)) }, dl = (bDiff - bDrew) / 3;
    LT.view(c, T, cam, L, O, { world: (w) => { if (T < bDrew) return; for (let i = 0; i < 3; i++) { const p = E.out(seg(T, bDrew + i * dl, bDrew + (i + 1) * dl)); if (p <= 0) continue;   // 3 links run from «رسمت» to «صورة»
      const a = [O[i].x + O[i].w / 2 + 6, O[i].y], b = [O[i + 1].x - O[i + 1].w / 2 - 6, O[i + 1].y]; w.strokeStyle = LT.red; w.lineWidth = 6; w.beginPath(); w.moveTo(a[0], a[1]); w.lineTo(lerp(a[0], b[0], p), a[1]); w.stroke();
      w.fillStyle = LT.red; w.beginPath(); w.arc(a[0], a[1], 9, 0, Math.PI * 2); w.fill(); if (p >= 1) { w.beginPath(); w.arc(b[0], b[1], 9, 0, Math.PI * 2); w.fill(); } } } });
    LT.read(c, T, bDiff, null, 1300, 150, 'قراءتها جنب بعض', 'صورة مختلفة', { size: 62, times: [bDiff, W('مختلفة', 1055.08)] });
  };
  const cQ = [W('قد', 1081.96), W('ممكن', 1082.48), W('المصالح', 1082.76), W('المالية', 1083.28), W('تاثر', 1084.12)], cOff = cQ[4], cName = W('باسم', 1086.76);
  const al3 = (c, T, s) => {
    const O = rowObjs(T, null), cam = (() => { const k = kf(T, [[s.t0, [0, 0, 0.66]], [cOff, [200, 0, 0.7]], [cName, [800, 0, 0.98]], [s.t1, [800, 0, 1.02]]]); return { x: k[0], y: k[1], z: k[2] }; })();
    LT.view(c, T, cam, 1, O);
    const jx = LT.w2s(cam, 800, 0); LT.spot(c, jx[0], jx[1], 300 * cam.z * 1.05, E.io(seg(T, cOff, cName)));   // the table goes dark from «تأثّر» to «باسم»
    LT.read(c, T, cQ[0], null, 1830, 170, 'السؤال اللي فتحته الرسائل', 'قدّيش ممكن المصالح المالية تأثّر', { size: 50, until: cName, times: cQ });
    if (T >= cName) { const a = LT.w2s(cam, 800, -240); LT.read(c, T, cName, a, 1830, 260, 'الرسالة اللي بتوصل للناس', 'باسم العلم', { size: 78, times: [cName, W('العلم', 1087.24)] }); }
  };

  // ===================== DATA PHYSICAL: $6,500 then, its value in 2016 dollars =====================
  const dPay = W('الدفع', 960.28), dSix = W('6', 961.64), dThen = W('بوقته', 963.36), dEq = W('بيعادل', 964.4), dScale = W('بمقاييس', 966.28), dYear = W('سنة', 967.12);
  const dKan = W('كان', 960.92), dDol = W('دولار', 963.0), dDol2 = W('دولار', 965.8), nA = 13, nB = 98;
  const tA = (i) => i === 0 ? dPay : dSix + (i - 1) * (dDol - dSix) / 11, tB = (i) => dEq + i * (dDol2 - dEq) / 97;   // A lands from «6» to «دولار»; B from «بيعادل» to «دولار»
  const dp = (c, T, s) => {
    const topA = Math.min(nA, [...Array(nA).keys()].filter(i => T >= tA(i) + 0.22).length) * 11, topB = [...Array(nB).keys()].filter(i => T >= tB(i) + 0.22).length * 11;
    const k = kf(T, [[s.t0, [78, 33, 6, 3.3]], [dKan, [78, 33, 10, 3.0]], [dSix, [78, 33, 20, 2.6]], [dDol, [140, 33, 75, 1.55]], [dEq, [180, 33, 80, 1.45]], [dDol2, [290, 33, 520, 0.74]], [s.t1, [290, 33, 530, 0.72]]]);
    const cam = { x: k[0], y: k[1], z: k[2], Z: k[3] };
    DP.sweep(c);
    DP.base(c, cam, -240, 820, -110, 260, 60, (g) => { g.fillStyle = 'rgba(236,206,166,0.5)'; g.font = font(58, FONT.ar, 600); g.direction = 'rtl'; g.textAlign = 'center'; if (T >= dThen) g.fillText('1965', 78, 190); if (T >= dYear) g.fillText('2016', 498, 190); });
    DP.shadow(c, cam, 0, 0, topA); DP.shadow(c, cam, 420, 0, topB);
    DP.stack(c, cam, 0, 0, nA, (i) => seg(T, tA(i), tA(i) + 0.22));
    DP.stack(c, cam, 420, 0, nB, (i) => seg(T, tB(i), tB(i) + 0.22));
    if (T >= dKan && T < dSix + 0.2 /*end*/) {   // the unit rule, once, bracketed on the first piece
      const a = DP.P(cam, 0, 66, 11), b = DP.P(cam, 156, 66, 11), q = E.out(seg(T, dKan, dKan + 0.4)) * (1 - seg(T, dSix, dSix + 0.2 /*end*/));
      c.save(); c.globalAlpha = q; c.strokeStyle = DP.ink; c.lineWidth = 2; c.beginPath(); c.moveTo(a[0], a[1] + 30); c.lineTo(b[0], b[1] + 30); c.stroke(); c.restore();
      arText(c, T, 'رزمة = 500 دولار', (a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 120, { size: 58, wt: 600, color: DP.ink, align: 'center', times: dKan, mode: 'rise', dur: 0.3, alpha: q });
    }
    const nAl = [...Array(nA).keys()].filter(i => T >= tA(i) + 0.22).length, nBl = [...Array(nB).keys()].filter(i => T >= tB(i) + 0.22).length;
    if (T >= dSix) { const p = DP.P(cam, 78, 33, topA + 2); DP.read(c, T, dSix, p[0], p[1], p[0] - 70, p[1] - 90, T >= dThen ? 'سنة 1965' : 'المبلغ', k3(nAl * 500), { size: T < dEq ? 110 : 84 }); }
    if (T >= dEq) { const p = DP.P(cam, 498, 33, topB + 2), done = nBl >= nB; DP.read(c, T, dEq, p[0], p[1], p[0] + 90, Math.max(p[1] - 30, 300), T >= dYear ? 'بدولارات 2016' : 'بيعادل', done ? '≈ 48,900 $' : k3(nBl * 500), { size: 96, left: true, col: DP.red }); }
    DP.source(c, T, dSix, 'المصدر: Kearns وزملاؤها، JAMA Internal Medicine، 2016 · رزمة = 500 دولار');
  };
  const k3 = (v) => v.toLocaleString('en-US') + ' $';

  // ===================== STYLE BURST: one sugar cube, seven renderers =====================
  const CB = { top: [[960, 250], [1230, 405], [960, 560], [690, 405]], left: [[690, 405], [960, 560], [960, 870], [690, 715]], right: [[960, 560], [1230, 405], [1230, 715], [960, 870]] };
  const grains = (() => { const r = rng(64), g = []; for (let i = 0; i < 26; i++) { const a = r() * Math.PI, d = 340 + r() * 260; g.push([960 + Math.cos(a) * d * 1.25, 860 + Math.sin(a) * 90 - r() * 30, 8 + r() * 16]); } return g; })();
  const facets = (() => { const r = rng(7), f = []; for (let i = 0; i < 90; i++) { const face = ['top', 'left', 'right'][i % 3], P = CB[face], u = 0.1 + r() * 0.8, v = 0.1 + r() * 0.8;
    const p = [lerp(lerp(P[0][0], P[1][0], u), lerp(P[3][0], P[2][0], u), v), lerp(lerp(P[0][1], P[1][1], u), lerp(P[3][1], P[2][1], u), v)]; f.push([face, p, 6 + r() * 14, r() * 3]); } return f; })();
  const path = (c, P) => { c.beginPath(); P.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); };
  const inPoly = (P, x, y) => { let s = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) s = !s; } return s; };
  const shadeAt = (x, y) => inPoly(CB.top, x, y) ? 0.95 : inPoly(CB.left, x, y) ? 0.62 : inPoly(CB.right, x, y) ? 0.36 : -1;
  const hatch = (c, P, ang, gap, lw, col) => { c.save(); path(c, P); c.clip(); c.strokeStyle = col; c.lineWidth = lw; const ca = Math.cos(ang), sa = Math.sin(ang);
    for (let d = -1400; d < 1400; d += gap) { c.beginPath(); c.moveTo(960 + ca * -1400 - sa * d, 560 + sa * -1400 + ca * d); c.lineTo(960 + ca * 1400 - sa * d, 560 + sa * 1400 + ca * d); c.stroke(); } c.restore(); };
  const small = mkCanvas(128, 72), sx = small.getContext('2d', { willReadFrequently: true });
  const R5 = [
    (c) => {   // woodcut: black block with white gouges above, cut cube in black ink on cream
      c.fillStyle = '#ece3cf'; c.fillRect(0, 0, WID, HEI); c.fillStyle = '#111'; c.fillRect(0, 0, WID, 620);
      c.strokeStyle = '#ece3cf'; c.lineCap = 'round'; for (let y = 40; y < 600; y += 34) { c.lineWidth = 3 + 5 * noise1(y * 0.05, 2); c.beginPath(); for (let x = 0; x <= WID; x += 40) c.lineTo(x, y + 10 * Math.sin(x / 140 + y)); c.stroke(); }
      [['top', '#ece3cf'], ['left', '#ece3cf'], ['right', '#ece3cf']].forEach(([f, col]) => { path(c, CB[f]); c.fillStyle = col; c.fill(); });
      hatch(c, CB.left, 0.5, 16, 5, '#111'); hatch(c, CB.right, -0.5, 9, 6, '#111'); hatch(c, CB.top, 0.05, 40, 3, '#111');
      c.strokeStyle = '#111'; c.lineWidth = 12; c.lineJoin = 'round'; ['top', 'left', 'right'].forEach(f => { path(c, CB[f]); c.stroke(); });
      grains.forEach(([x, y, s]) => { c.fillStyle = '#111'; c.fillRect(x - s / 2, y - s / 2, s, s); }); },
    (c) => {   // comic halftone: amber field, red Ben-Day dots, heavy black line
      c.fillStyle = '#F2B134'; c.fillRect(0, 0, WID, HEI);
      c.fillStyle = '#C8321F'; for (let y = 0; y < HEI; y += 22) for (let x = (y / 22 % 2) * 11; x < WID; x += 22) { const d = Math.hypot(x - 960, y - 560) / 900; c.beginPath(); c.arc(x, y, 7 * clamp(d), 0, Math.PI * 2); c.fill(); }
      c.strokeStyle = '#111'; c.lineWidth = 6; for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; c.beginPath(); c.moveTo(960 + Math.cos(a) * 560, 560 + Math.sin(a) * 430); c.lineTo(960 + Math.cos(a) * 1300, 560 + Math.sin(a) * 1000); c.stroke(); }
      ['top', 'left', 'right'].forEach(f => { path(c, CB[f]); c.fillStyle = '#FFF8EA'; c.fill(); });
      [['left', 5.5], ['right', 8.5]].forEach(([f, r]) => { c.save(); path(c, CB[f]); c.clip(); c.fillStyle = '#C8321F'; for (let y = 200; y < 900; y += 16) for (let x = 680 + (y / 16 % 2) * 8; x < 1240; x += 16) { c.beginPath(); c.arc(x, y, r * 0.6, 0, Math.PI * 2); c.fill(); } c.restore(); });
      c.strokeStyle = '#111'; c.lineWidth = 14; c.lineJoin = 'round'; ['top', 'left', 'right'].forEach(f => { path(c, CB[f]); c.stroke(); });
      c.fillStyle = '#fff'; c.beginPath(); c.ellipse(900, 360, 70, 26, -0.5, 0, Math.PI * 2); c.fill(); },
    (c) => {   // Roman mosaic: tesserae on dark grout
      c.fillStyle = '#2a2420'; c.fillRect(0, 0, WID, HEI); const r = rng(91), S = 24;
      for (let y = 0; y < HEI; y += S) for (let x = 0; x < WID; x += S) { const cx = x + S / 2, cy = y + S / 2, sh = shadeAt(cx, cy); let col;
        if (sh < 0) { const border = cy > 930 || cy < 60; col = border ? ['#1d2a3a', '#243245'][Math.floor(r() * 2)] : ['#a8532c', '#b8673a', '#94462a', '#c27a45'][Math.floor(r() * 4)]; }
        else { const v = Math.round(255 * sh * (0.9 + r() * 0.1)); col = `rgb(${v},${Math.round(v * 0.97)},${Math.round(v * 0.92)})`; }
        c.fillStyle = col; c.save(); c.translate(cx + (r() - 0.5) * 3, cy + (r() - 0.5) * 3); c.rotate((r() - 0.5) * 0.18); c.fillRect(-S / 2 + 2.2, -S / 2 + 2.2, S - 4.4, S - 4.4); c.restore(); } },
    (c) => {   // chalkboard
      c.fillStyle = '#1e2925'; c.fillRect(0, 0, WID, HEI); const r = rng(55);
      for (let i = 0; i < 40; i++) { const x = r() * WID, y = r() * HEI, R = 120 + r() * 300, g = c.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, 'rgba(220,230,225,0.05)'); g.addColorStop(1, 'rgba(220,230,225,0)'); c.fillStyle = g; c.fillRect(x - R, y - R, 2 * R, 2 * R); }
      const chalk = (P, lw) => { for (let k = 0; k < 2; k++) { c.strokeStyle = `rgba(240,240,232,${k ? 0.5 : 0.85})`; c.lineWidth = lw - k * 2; c.beginPath(); P.concat([P[0]]).forEach(([x, y], i) => { const jx = (r() - 0.5) * 6, jy = (r() - 0.5) * 6; i ? c.lineTo(x + jx, y + jy) : c.moveTo(x + jx, y + jy); }); c.stroke(); } };
      ['top', 'left', 'right'].forEach(f => chalk(CB[f], 7)); hatch(c, CB.right, -0.9, 20, 3, 'rgba(240,240,232,0.55)'); hatch(c, CB.left, 0.9, 38, 2.5, 'rgba(240,240,232,0.4)');
      c.strokeStyle = 'rgba(240,220,150,0.85)'; c.lineWidth = 6; c.beginPath(); c.moveTo(1450, 300); c.quadraticCurveTo(1380, 220, 1260, 330); c.stroke(); c.beginPath(); c.moveTo(1260, 330); c.lineTo(1290, 290); c.moveTo(1260, 330); c.lineTo(1305, 335); c.stroke();
      arText(c, 0, 'سكر', 1540, 300, { size: 70, wt: 600, color: 'rgba(240,240,232,0.9)', align: 'center', mode: 'pop', dur: 0 }); },
    (c) => {   // paper cut: stacked paper layers with real drop shadows
      const L = ['#3a2416', '#5a2a12', '#8a3a1c', '#b4301c']; L.forEach((col, i) => { c.save(); c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.lineTo(WID, 0); c.lineTo(WID, HEI);
        for (let x = WID; x >= 0; x -= 60) c.lineTo(x, 640 + i * 90 + 40 * Math.sin(x / 210 + i * 1.7)); c.closePath(); if (i === 0) { c.fillRect(0, 0, WID, HEI); } else { c.beginPath(); c.moveTo(0, HEI); for (let x = 0; x <= WID; x += 60) c.lineTo(x, 640 + i * 90 + 40 * Math.sin(x / 210 + i * 1.7)); c.lineTo(WID, HEI); c.closePath(); c.fill(); } c.restore(); });
      [['right', '#d9cbb0', 10], ['left', '#efe4cc', 6], ['top', '#fff8ea', 2]].forEach(([f, col, o]) => { c.save(); c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 20; c.shadowOffsetX = o; c.shadowOffsetY = o; path(c, CB[f]); c.fillStyle = col; c.fill(); c.restore(); });
      grains.forEach(([x, y, s], i) => { c.save(); c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 6; c.shadowOffsetY = 3; c.fillStyle = '#efe4cc'; c.translate(x, y); c.rotate(i); c.fillRect(-s / 2, -s / 2, s, s); c.restore(); }); },
    (c) => {   // ASCII terminal (amber phosphor)
      sx.setTransform(1, 0, 0, 1, 0, 0); sx.fillStyle = '#000'; sx.fillRect(0, 0, 128, 72); sx.setTransform(128 / WID, 0, 0, 72 / HEI, 0, 0);
      [['top', '#f0f0f0'], ['left', '#9a9a9a'], ['right', '#545454']].forEach(([f, col]) => { path(sx, CB[f]); sx.fillStyle = col; sx.fill(); });
      grains.forEach(([x, y, s]) => { sx.fillStyle = '#888'; sx.fillRect(x - s, y - s, s * 2, s * 2); });
      const d = sx.getImageData(0, 0, 128, 72).data, CH = ' .:-=+*#%@';
      c.fillStyle = '#070604'; c.fillRect(0, 0, WID, HEI); c.font = font(16, FONT.mono, 600); c.textAlign = 'center'; c.direction = 'ltr'; c.fillStyle = '#E8B04A'; c.shadowColor = 'rgba(232,176,74,0.6)'; c.shadowBlur = 8;
      for (let y = 0; y < 72; y++) for (let x = 0; x < 128; x++) { const v = d[(y * 128 + x) * 4] / 255; if (v < 0.05) continue; c.fillText(CH[Math.min(9, Math.floor(v * 10))], x * 15 + 7.5, y * 15 + 12); }
      c.shadowBlur = 0; c.fillStyle = 'rgba(0,0,0,0.25)'; for (let y = 0; y < HEI; y += 4) c.fillRect(0, y, WID, 2); },
    (c) => {   // firefly pointillism: dots of warm light on night
      c.fillStyle = '#06070b'; c.fillRect(0, 0, WID, HEI); const r = rng(303); c.save(); c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 5200; i++) { const x = 600 + r() * 720, y = 220 + r() * 680, sh = shadeAt(x, y); if (sh < 0) continue; const R = 2 + r() * 4.5, a = sh * (0.35 + r() * 0.5);
        const g = c.createRadialGradient(x, y, 0, x, y, R * 3); g.addColorStop(0, `rgba(255,${Math.round(200 + 40 * sh)},${Math.round(120 + 90 * sh)},${a.toFixed(3)})`); g.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = g; c.fillRect(x - R * 3, y - R * 3, R * 6, R * 6); }
      for (let i = 0; i < 260; i++) { const x = r() * WID, y = r() * HEI; if (shadeAt(x, y) >= 0) continue; c.fillStyle = `rgba(232,176,74,${(0.15 + r() * 0.3).toFixed(2)})`; c.beginPath(); c.arc(x, y, 1 + r() * 2.2, 0, Math.PI * 2); c.fill(); }
      c.restore(); },
  ];
  const bT = [W('كانت', 1066.96), W('كيف', 1067.76), W('ومين', 1068.96), W('يدفع', 1069.84), W('ومين', 1070.6), W('ومين', 1071.56), W('عرف', 1072.24)];
  const KW = [[bT[1], ['كيف', 'انكتبت؟'], [W('كيف', 1067.76), W('انكتبت', 1068.16)]], [bT[2], ['مين', 'كان', 'عم', 'يدفع؟'], [bT[2], W('كان', 1069.32), W('عم', 1069.6), W('يدفع', 1069.84)]],
    [bT[4], ['مين', 'عرف؟'], [bT[4], W('عرف', 1071.04)]], [bT[5], ['ومين', 'ما', 'عرف؟'], [bT[5], W('ما', 1071.96), W('عرف', 1072.24)]]];
  const burst = (c, T, s) => {
    let i = 0; for (let k = 0; k < bT.length; k++) if (T >= bT[k]) i = k; const lt = T - bT[i];
    if (i > 0 && lt < 0.2) { R5[i - 1](c, T); const edge = WID * (1 - E.io(lt / 0.2)); c.save(); c.beginPath(); c.rect(edge, 0, WID - edge, HEI); c.clip(); R5[i](c, T); c.restore(); c.save(); c.fillStyle = '#fff'; c.fillRect(edge - 2, 0, 4, HEI); c.restore(); }
    else R5[i](c, T);
    resetCtx(c);
    const kw = KW.filter(([t]) => T >= t).pop(); if (kw) arText(c, T, kw[1].join(' '), WID / 2, 1010, { size: 64, wt: 700, color: '#F4F1EA', align: 'center', times: kw[2], mode: 'rise', dur: 0.22, plate: 'rgba(10,10,12,0.86)', bar: '#D93A2B' });
  };

  // ===================== the part =====================
  PART('p5', 851.04, 1098.52, [
    F(851.04, { preview: LVP5('BW', 'p5/face_853.jpg') }),                     // «أثبتت» glowing BEHIND him (live)
    LV(W('خصوصا', 855.6), { name: 'K1', preview: LVP5('K1') }),
    F(W('مين', 862.48), { zoom: { kind: 'punch', at: W('مول', 862.84) } }),
    B(W('بالخمسينيات', 865.28), 'newsreel', nrCard),
    B(W('امراض', 867.2), 'newsreel', nrMap, { tr: 'iris', trd: 0.4 }),
    B(W('والباحثين', 870.36), 'newsreel', nrRes, { tr: 'diag', trd: 0.35 }),
    B(W('دور', 873.04), 'newsreel', nrGrid),
    F(W('كان', 877.96), { zoom: { kind: 'punch', at: W('خلاف', 878.4) } }),
    B(W('بعض', 880.12), 'newsreel', nrDuel),
    B(W('وبالنسبة', 884.32), 'newsreel', nrSacks, { tr: 'blinds', trd: 0.35 }),
    B(W('منتجه', 886.72), 'newsreel', nrPile),
    LV(W('يرتبط', 887.4), { name: 'K2', preview: LVP5('K2') }),
    F(W('وهون', 903.44), { preview: LVP5('NS', 'p5/face_907.jpg') }),          // name card «مؤسسة أبحاث السكر» beside him
    B(tName, 'puppet', sp1front),
    B(W('بس', 911.52), 'puppet', sp1back, { tr: 'turn', trd: 0.4 }),
    F(W('عام', 918.04), { preview: LVP5('NH', 'p5/face_924.jpg') }),          // KEPT 1965 behind him (x_xamuhz) + NEW «جامعة هارفارد»
    LV(W('هي', 926.68), { name: 'P1', preview: LVP5('P1') }),
    F(W('وهاد', 931.32), { zoom: { kind: 'punch', at: W('مهمين', 935.2) } }),
    LV(W('ممكن', 937.0), { name: 'P2', preview: LVP5('P2') }),
    B(W('الوسائل', 944.84), 'lighttable', al1),
    B(dPay, 'dataphys', dp),
    F(W('وبعام', 968.48), { preview: LVP5('Y67', 'p5/face_970.jpg') }),       // 1967 big behind him
    LV(W('نشرت', 971.68), { name: 'H1', preview: LVP5('H1') }),
    F(W('وبحسب', 983.48), { zoom: { kind: 'push' } }),
    B(W('طبعا', 990.16), 'puppet', sp2front),
    B(W('ما', 993.76), 'puppet', sp2back, { tr: 'turn', trd: 0.4 }),
    F(W('وهي', 997.6), { zoom: { kind: 'punch', at: W('الحساسة', 998.92) } }),
    LV(W('ومع', 1007.28), { name: 'K3', preview: LVP5('K3') }),
    F(W('بس', 1019.36), { zoom: { kind: 'push' } }),
    LV(W('اللي', 1031.52), { name: 'K4', preview: LVP5('K4') }),
    F(W('مرت', 1042.92)),                                                      // KEPT name card «كريستين كيرنز» (x_dwdfyn)
    B(W('اوراق', 1050.16), 'lighttable', al2),
    F(W('وبعام', 1056.08), { preview: LVP5('Y16', 'p5/face_1057.jpg') }),     // 2016 big behind him
    LV(W('فجاة', 1061.68), { name: 'H2', preview: LVP5('H2') }),
    B(bT[0], 'burst5', burst),
    F(W('الجهة', 1072.76), { zoom: { kind: 'punch', at: W('بس', 1079.12) } }),
    B(W('قد', 1081.96), 'lighttable', al3),
    F(W('واذا', 1087.72), { zoom: { kind: 'punch', at: W('الحرب', 1094.64) } }),
    LV(W('من', 1095.4), { name: 'K5', preview: LVP5('K5') }),
  ]);
})();
STYLES.burst5 = { tr: 'cut', post: (c, T) => grain(c, T, 0.04) };
