// PART 6 · File 5: Operation Popeye (rain as a weapon) · 1101.52–1364.76 · REBUILT 2026-11-23 (the first version used generic boards).
// Plan: lemo-full/PLAN-p6-p9.md (## p6, MIX CUTS applied). Facts: p6/FACTS.md (every number, quote, date on screen comes from there).
//   ~60 % LIVE (real footage / real documents drawn live in Editnow: split screen, map + inset, triptych, film strip, telestrator,
//   old CRT TV, /headline, torn-paper reveal, magnifier on ENMOD, rain-window) and two /paper-desk scenes with the REAL 1974 hearing scans,
//   ~40 % four styles new to this film: satellite-briefing (real Blue Marble / Sentinel-2 plates, analyst hairlines), microscope (real
//   micrographs: Bentley ca. 1905, USDA LT-SEM; silver iodide model), ink-wash (the rain, the mud, the border), + a style burst (one storm
//   cloud through stained glass, ukiyo-e, low-poly, origami, pixel art, silkscreen, crystal glass). Faces: «فيتنام» and «سرّية» glowing
//   behind him, name card فينسنت شيفر, the sortie counter, 1971 and 1977 behind him.
// Every start = a CapCut word start (W / PH); only ends run on (/*end*/). Keywords: flat Arabic, word by word, corrected words.
'use strict';
(() => {
  ['p6/bm_region.jpg', 'p6/s2_detail.jpg'].forEach(f => IMG(f));   // preload: the plates are read lazily by SB.plate
  // ===================== SATELLITE BRIEFING =====================
  const CRED = 'NASA Blue Marble NG (public domain) · Sentinel-2 cloudless 2016 by EOX (CC BY 4.0; contains modified Copernicus Sentinel data 2016) · borders: Natural Earth';
  const TRAIL = [[105.69, 18.67], [105.78, 17.67], [105.98, 17.25], [106.23, 16.68], [106.45, 16.2], [106.6, 15.6], [106.83, 14.81], [107.0, 14.0]];
  const onTrail = (lat) => { for (let i = 1; i < TRAIL.length; i++) { const a = TRAIL[i - 1], b = TRAIL[i]; if (lat <= a[1] && lat >= b[1]) { const u = (a[1] - lat) / (a[1] - b[1]); return [lerp(a[0], b[0], u), lat]; } } return TRAIL[0]; };
  const icon = (c, kind, x, y, s) => {   // hairline pictograms (white) on a dark tile with an amber edge
    c.save(); c.translate(x, y); c.fillStyle = 'rgba(7,11,14,0.82)'; roundRect(c, -s, -s, s * 2, s * 2, 8); c.fill(); c.strokeStyle = SB.acc; c.lineWidth = 2; c.stroke();
    c.strokeStyle = SB.mark; c.lineWidth = 2.6; c.lineJoin = 'round'; c.lineCap = 'round'; const u = s / 22; c.scale(u, u); c.beginPath();
    if (kind === 0) { c.rect(-16, -6, 20, 12); c.moveTo(4, -2); c.lineTo(12, -2); c.lineTo(16, 3); c.lineTo(16, 6); c.lineTo(4, 6); c.moveTo(-7, 9); c.arc(-10, 9, 3, 0, Math.PI * 2); c.moveTo(13, 9); c.arc(10, 9, 3, 0, Math.PI * 2); }
    else if (kind === 1) { roundRect(c, -10, -12, 20, 24, 5); c.moveTo(-10, -2); c.lineTo(10, -2); c.moveTo(-6, -12); c.quadraticCurveTo(0, -20, 6, -12); }
    else if (kind === 2) { c.moveTo(-12, -6); c.quadraticCurveTo(-16, 12, 0, 13); c.quadraticCurveTo(16, 12, 12, -6); c.closePath(); c.moveTo(-6, -10); c.lineTo(6, -10); c.moveTo(-8, -6); c.lineTo(8, -6); }
    else { c.moveTo(-16, 4); c.lineTo(14, -6); c.moveTo(-16, 4); c.lineTo(-12, 10); c.moveTo(-2, 0); c.lineTo(0, 6); }
    c.stroke(); c.restore();
  };
  const s1 = (c, T, s) => {
    const tNet = W('بشبكة', 1124.72), tRoad = W('طرق', 1125.36), tSup = W('الامداد', 1125.84), tForce = W('قوات', 1127.36), tNorth = W('الشمال', 1127.72);
    const tDive = W('طرق', 1128.2), tAreas = W('مناطق', 1130.0), tJ = W('غابات', 1131.08);
    const tI = [W('الشاحنات', 1132.36), W('والشنوط', 1133.04), W('والاكل', 1133.92), W('والسلاح', 1134.52)];
    const cam = SB.cam(T, [[s.t0, 105.4, 16.0, 100], [tDive, 105.6, 16.2, 104], [tAreas, 106.15, 16.68, 540], [tJ, 106.2, 16.7, 560], [tJ + 1.0 /*end*/, 106.2, 16.7, 3300]], s.t0, s.t1);
    const greyK = T < tJ ? E.io(seg(T, tNet, tNet + 0.8)) : 1 - 0.8 * E.io(seg(T, tJ, tJ + 0.8));
    SB.ground(c, cam, greyK, { plates: ['region', 'detail'], detailA: T >= tJ ? 1 : 0, scanKey: 'detail', scanP: T >= tJ ? seg(T, tJ, tJ + 0.7) : null });
    SB.borders(c, cam, 0.42 * (1 - seg(T, tJ, tJ + 0.5)));
    const nm = 1 - seg(T, tDive, tDive + 0.6);
    if (nm > 0) { c.save(); c.globalAlpha = nm; [['لاوس', 103.4, 19.1], ['تايلاند', 101.2, 15.6], ['كمبوديا', 104.9, 12.9], ['فيتنام', 108.3, 13.6]].forEach(([n, lo, la]) => SB.place(c, cam, T, s.t0, n, lo, la)); c.restore(); }
    SB.line(c, cam, TRAIL, seg(T, tRoad, tRoad + 1.4 /*end*/), { dash: [10, 7], w: 2.4 });
    if (T < tDive) {
      const [tx, ty] = SB.xy(cam, 105.98, 17.25);
      SB.tag(c, T, tx, ty, -150, -70, ['طرق', 'الإمداد'], [tRoad, tSup], { mono: 'HO CHI MINH TRAIL', monoT: tSup });
      const [hx, hy] = SB.xy(cam, 105.85, 21.03); SB.ring(c, hx, hy, 26, T, tForce);
      SB.tag(c, T, hx, hy, 170, -10, ['قوات', 'الشمال'], [tForce, tNorth], { color: SB.acc });
    }
    if (T >= tDive && T < tJ) { const [rx, ry] = SB.xy(cam, 106.2, 16.7); SB.ring(c, rx, ry, 60, T, tDive); }
    SB.brief(c, T, ['طرق', 'ومسارات', 'عبر', 'مناطق', 'مليانة', 'غابات'], [tDive, W('ومسارات', 1128.64), W('عبر', 1129.64), tAreas, W('مليانة', 1130.48), tJ], 140);
    if (T >= tJ) mono(c, 'Sentinel-2 · 2016 · near Tchepone, Laos panhandle', WID - 96, 230, { size: 18, color: '#B9C2C8', align: 'right', T, t0: tJ, dur: 0.5 });
    const LAB = ['الشاحنات', 'والشنوط', 'والأكل', 'والسلاح'], LAT = [16.82, 16.74, 16.64, 16.57];
    tI.forEach((ti, i) => { if (T < ti) return; const [lo, la] = onTrail(LAT[i]), [x, y] = SB.xy(cam, lo, la), p = E.back(seg(T, ti, ti + 0.3)), side = i % 2 ? 1 : -1;
      c.save(); c.translate(x, y); c.scale(p, p); c.translate(-x, -y); c.fillStyle = SB.acc; c.beginPath(); c.arc(x, y, 7, 0, Math.PI * 2); c.fill();
      c.strokeStyle = SB.acc; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + side * 90, y); c.stroke(); icon(c, i, x + side * 130, y, 34); c.restore();
      arText(c, T, LAB[i], x + side * 190, y + 14, { size: 46, wt: 700, color: SB.mark, align: side < 0 ? 'right' : 'left', times: ti, mode: 'rise', dur: 0.22, shadow: 'rgba(0,0,0,0.9)', shadowBlur: 10 }); });
    SB.instruments(c, T, cam, CRED);
  };
  const udorn = [102.79, 17.41];
  const s2 = (c, T, s) => {
    const tSec = W('سر', 1192.28), tOp = W('عملية', 1193.92), tPop = W('بوباي', 1194.6), tTest = W('اختبارات', 1195.28), t60 = W('بالستينات', 1196.32), tCont = W('استمرت', 1197.8), t70 = W('السبعينيات', 1201.24), tPl = W('طائرات', 1202.28);
    const cam = SB.cam(T, [[s.t0, 105.3, 16.35, 215], [s.t1, 105.3, 16.35, 215]], s.t0, s.t1);
    SB.ground(c, cam, 1, { plates: ['region'] }); SB.borders(c, cam, 0.42);
    [['لاوس', 103.3, 18.6], ['تايلاند', 102.0, 15.4], ['فيتنام الشمالية', 106.3, 18.6], ['فيتنام الجنوبية', 108.4, 14.5]].forEach(([n, lo, la]) => SB.place(c, cam, T, s.t0, n, lo, la, { size: 30 }));
    SB.line(c, cam, TRAIL, 1, { dash: [10, 7], w: 2, alpha: 0.7 });
    if (T >= tTest) {   // the test area, Laos panhandle (claim layer: map blue, printed behind a scan front N → S)
      const ring = INDOCHINA.laos[0].filter(q => q[1] < 17.9 && q[0] > 104.3), yF = lerp(-40, HEI + 40, E.io(seg(T, tTest, tTest + 0.8)));
      c.save(); c.beginPath(); c.rect(0, 0, WID, yF); c.clip(); c.beginPath(); ring.forEach(([lo, la], i) => { const [x, y] = SB.xy(cam, lo, la); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath();
      c.fillStyle = 'rgba(46,112,206,0.30)'; c.fill(); c.setLineDash([8, 6]); c.strokeStyle = SB.claim; c.lineWidth = 2.5; c.stroke(); c.restore();
      const [x, y] = SB.xy(cam, 106.0, 16.0); SB.tag(c, T, x, y, -260, 90, ['اختبارات'], [tTest], { mono: 'Laos Panhandle · October 1966', monoT: tTest, color: '#9CC3FF' });
    }
    SB.brief(c, T, ['برنامج', 'سرّي'], [s.t0, tSec], 140);
    SB.brief(c, T, ['عملية', 'بوباي'], [tOp, tPop], 250, { size: 76, bar: SB.red, mono: 'OPERATION POPEYE', monoT: tPop });
    if (T >= t60) {   // the operational years on a ruler (screen space): 20 Mar 1967 → 5 Jul 1972, monsoon seasons Mar–Nov
      const X = (yr) => 300 + (yr - 1966) * 210, Y = 930, a = E.out(seg(T, t60, t60 + 0.4));
      c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(7,11,14,0.78)'; c.fillRect(250, Y - 70, 1420, 130); c.fillStyle = SB.mark; c.fillRect(X(1966), Y, X(1973) - X(1966), 2);
      for (let yr = 1966; yr <= 1973; yr++) { c.fillRect(X(yr), Y - 8, 2, 16); mono(c, String(yr), X(yr), Y + 34, { size: 18, color: '#B9C2C8', align: 'center' }); }
      if (T >= tCont) for (let yr = 1967; yr <= 1972; yr++) { const k = clamp((T - tCont) * 4 - (yr - 1967)), e = yr === 1972 ? (6 / 12 + 4 / 365) : 11 / 12; c.fillStyle = 'rgba(255,190,85,0.55)'; c.fillRect(X(yr + 2 / 12), Y - 26, (X(yr + e) - X(yr + 2 / 12)) * k, 18); }
      c.restore();
      const m0 = X(1967 + 79 / 365); SB.ring(c, m0, Y - 17, 12, T, t60, { color: SB.acc });
      arText(c, T, '20 آذار 1967', m0 - 18, Y - 42, { size: 30, wt: 700, color: SB.acc, align: 'left', times: t60, mode: 'rise', dur: 0.25 });
      if (T >= tCont) arText(c, T, 'كل موسم أمطار: آذار ← تشرين الثاني', X(1969.6), Y - 42, { size: 26, wt: 600, color: SB.mark, align: 'center', times: tCont, mode: 'rise', dur: 0.25 });
      const m1 = X(1972 + 186 / 365); SB.ring(c, m1, Y - 17, 12, T, t70, { color: SB.acc });
      arText(c, T, '5 تموز 1972', m1 + 18, Y - 42, { size: 30, wt: 700, color: SB.acc, align: 'right', times: t70, mode: 'rise', dur: 0.25 });
      mono(c, 'Senate hearing, 20 March 1974 (Lt. Col. Ed Soyster)', 1650, Y + 50, { size: 15, color: '#9AA4AA', align: 'right' });
    }
    if (T >= tPl) {
      const [ux, uy] = SB.xy(cam, udorn[0], udorn[1]); SB.ring(c, ux, uy, 22, T, tPl, { color: SB.acc });
      [[106.0, 16.5, SB.acc], [106.4, 15.85, SB.acc], [105.75, 16.95, SB.mark]].forEach(([lo, la, col], i) => {
        const [x, y] = SB.xy(cam, lo, la), p = E.io(seg(T, tPl, tPl + 0.9 /*end*/)), mx = (ux + x) / 2, my = Math.min(uy, y) - 120 - 40 * i;
        c.save(); c.setLineDash([4, 6]); c.lineCap = 'round'; c.strokeStyle = SB.halo; c.lineWidth = 5; c.beginPath(); const N = 30; for (let j = 0; j <= N * p; j++) { const u = j / N, qx = (1 - u) * (1 - u) * ux + 2 * u * (1 - u) * mx + u * u * x, qy = (1 - u) * (1 - u) * uy + 2 * u * (1 - u) * my + u * u * y; j ? c.lineTo(qx, qy) : c.moveTo(qx, qy); } c.stroke();
        c.strokeStyle = col; c.lineWidth = 2.4; c.stroke(); c.restore(); });
      SB.tag(c, T, ux, uy, 40, -170, ['طائرات', 'كانت', 'تطلع'], [tPl, W('كانت', 1203.0), W('تطلع', 1203.36)], { mono: 'Udorn RTAFB, Thailand · 2 × WC-130 + 1 × RF-4C a day', monoT: tPl, color: SB.acc });
    }
    SB.instruments(c, T, cam, 'NASA Blue Marble NG (public domain) · borders: Natural Earth');
  };

  // ===================== MICROSCOPE =====================
  const imDry = IMG('p6/dryice.jpg'), imBent = IMG('p6/bentley.jpg'), imSem = IMG('p6/snow_ltsem.jpg'), imAgi = IMG('p6/agi_model.png');
  const UMPX = 300 / 546;   // the LT-SEM file's own scale bar: 300 µm = 546 px (measured on the 1920-px file)
  const m2 = (c, T, s) => {
    const tB = W('بلورات', 1170.64), tC = W('ضمن', 1172.2), tCond = W('ظروف', 1172.72), tOk = W('مناسبة', 1173.12), tWhat = W('شو', 1173.68);
    const tD = W('مواد', 1176.08), tCl = W('بسحابة', 1177.08), tEnc = W('تشجع', 1179.0), tE = W('ينزل', 1182.28);
    MS.bench(c, T);
    let credit = '';
    if (T < tB) {
      const cam = MS.cam(T, [[s.t0, 960, 540, 0.62], [s.t0 + 1.4 /*end*/, 960, 540, 0.98]]);
      MS.view(c, cam, (g) => MS.specimen(g, imDry, 960, 540, 960, { slide: true }), MS.rack(T, s.t0) + MS.breath(T, tB));
      MS.card(c, T, 1840, 150, ['الجليد', 'الجاف'], [s.t0, s.t0], { mono: ['"dry ice (frozen carbon dioxide)" — The New York Times, 1972', 'Vincent J. Schaefer · General Electric · 13 Nov 1946'], monoLines: 2, minW: 640 });
      credit = 'photo: Steve Jurvetson, CC BY 2.0';
    } else if (T < tC) {
      const cam = MS.cam(T, [[tB, 960, 540, 0.82], [tC, 960, 560, 1.45]]);
      MS.view(c, cam, (g) => MS.specimen(g, imBent, 960, 540, 760, { slide: true }), MS.breath(T, tB) + MS.breath(T, tC));
      MS.card(c, T, 1840, 150, ['بلورات', 'الجليد'], [tB, W('الجليد', 1171.36)], { mono: '"billions of glistening ice crystals" — The New York Times, 1972', minW: 600 });
      credit = 'Wilson A. Bentley, photomicrograph of a snow crystal, ca. 1905 (public domain)';
    } else if (T < tD) {
      const cam = MS.cam(T, [[tC, 940, 640, 0.72], [tD, 960, 620, 0.98]]), Z = cam.z;
      MS.view(c, cam, (g) => g.drawImage(imSem, 0, 0, 1920, 1280), MS.breath(T, tC));
      const sx = (x) => WID / 2 + (x - cam.x) * Z, sy = (y) => HEI / 2 + (y - cam.y) * Z;
      MS.ring(c, sx(940), sy(640), 610 * Z, E.out(seg(T, tCond, tCond + 0.5)));
      MS.dim(c, sx(400), sy(1000), sx(1573), sy(1000), E.out(seg(T, tOk, tOk + 0.45)), '≈ 0.6 mm', T, tOk);
      MS.card(c, T, 1840, 150, ['ضمن', 'ظروف', 'مناسبة'], [tC, tCond, tOk], { until: tWhat });
      MS.card(c, T, 1840, 150, ['شو', 'يعني', 'هالحكي؟'], [tWhat, W('يعني', 1173.88), W('هالحكي', 1174.04)]);
      MS.instruments(c, T, UMPX / Z, { mag: [tC, 'LT-SEM'] });
      credit = 'USDA-ARS, low-temperature SEM of a snow crystal (public domain) · scale from the image’s own 300 µm bar';
    } else if (T < tE) {
      const cam = MS.cam(T, [[tD, 960, 620, 0.98], [tCl, 1520, 640, 0.52]]), Z = cam.z;
      MS.view(c, cam, (g) => { g.drawImage(imSem, 0, 0, 1920, 1280); g.fillStyle = '#0d0f12'; g.fillRect(2000, 80, 1100, 1120); MS.specimen(g, imAgi, 2550, 640, 1000); }, MS.breath(T, tD, 8));
      const sx = (x) => WID / 2 + (x - cam.x) * Z, sy = (y) => HEI / 2 + (y - cam.y) * Z;
      MS.ring(c, sx(940), sy(640), 520 * Z, E.out(seg(T, tEnc, tEnc + 0.5)));
      MS.ring(c, sx(2550), sy(640), 470 * Z, E.out(seg(T, tEnc, tEnc + 0.5)), MS.acc);
      if (T >= tCl) { mono(c, 'ice crystal (LT-SEM)', sx(940), sy(1240), { size: 22, color: MS.cream, align: 'center', T, t0: tCl, dur: 0.4 }); mono(c, 'AgI · silver iodide (crystal model)', sx(2550), sy(1240), { size: 22, color: MS.cream, align: 'center', T, t0: tCl, dur: 0.4 }); }
      MS.card(c, T, 1840, 150, ['مواد', 'معينة'], [tD, W('معينة', 1176.52)], { until: tCl });
      MS.card(c, T, 1840, 150, ['بسحابة', 'موجودة'], [tCl, W('موجودة', 1177.88)], { until: W('لحتى', 1178.56) });
      MS.card(c, T, 1840, 150, ['لحتى', 'تشجع'], [W('لحتى', 1178.56), tEnc], { mono: ['"its crystals are similar to those of ice"', '— The New York Times, 3 July 1972'], monoLines: 2, minW: 600 });
      credit = 'ice: USDA-ARS LT-SEM (public domain) · silver iodide model: Ben Mills (public domain)';
    } else {
      const cam = MS.cam(T, [[tE, 960, 640, 0.6], [s.t1, 960, 640, 0.5]]), fall = 980 * E.in(seg(T, tE, s.t1 + 0.3 /*end*/));
      MS.view(c, cam, (g) => { g.save(); g.translate(960, 640 + fall); g.rotate(0.25 * seg(T, tE, s.t1)); g.drawImage(imSem, -960, -640, 1920, 1280); g.restore(); }, MS.breath(T, tE, 8) + 2.5 * seg(T, tE, s.t1));
      MS.card(c, T, 1840, 150, ['ينزل', 'المطر'], [tE, W('المطر', 1182.96)]);
      credit = 'USDA-ARS LT-SEM (public domain)';
    }
    if (credit) mono(c, credit, WID / 2, HEI - 28, { size: 15, color: 'rgba(230,232,236,0.65)', align: 'center' });
  };

  // ===================== INK WASH =====================
  const k01 = (x) => clamp(x);
  const ROAD1 = [[2300, 740], [1900, 760], [1500, 800], [1100, 790], [700, 820], [300, 860], [-300, 880]];
  const truckInk = (c, x, y, p, sink) => {   // xieyi truck: a pale body mass + loaded strokes, burnt-ink wheels; steps on twos
    c.save(); c.translate(x, y + sink);
    IW.wash(c, 0, -40, 150, 50, { tone: IW.tone.dan, p: clamp(p * 2), seed: 41, n: 8 });
    IW.stroke(c, [[-170, -10], [-170, -80], [40, -80], [40, -10]], { w: 12, tone: IW.tone.nong, dry: 0.35, seed: 42, p: clamp(p * 1.6), bristles: 14, loaded: true });
    IW.stroke(c, [[50, -10], [50, -70], [110, -70], [150, -30], [150, -10]], { w: 11, tone: IW.tone.jiao, dry: 0.25, seed: 43, p: clamp(p * 1.6 - 0.3), bristles: 12, loaded: true });
    if (p > 0.6) { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(176,46,34,0.85)'; c.fillRect(-120, -74, 70, 26); c.restore(); }   // the one vermilion: a tarp on the cargo
    [[-120, 0], [100, 0]].forEach(([wx, wy], i) => { if (p < 0.7 + i * 0.1) return; c.save(); c.globalCompositeOperation = 'multiply'; c.strokeStyle = 'rgba(20,18,16,0.92)'; c.lineWidth = 10; c.beginPath(); c.arc(wx, wy, 26, 0, Math.PI * 2); c.stroke(); c.restore(); });
    c.restore();
  };
  const i1 = (c, T, s) => {
    const tRoad = s.t0, tStay = W('يضل', 1213.64), tGround = W('الارض', 1214.12), tMud = W('وحل', 1214.56), tTruck = W('الشاحنات', 1216.28), tGoods = W('والمؤن', 1217.08), tHard = W('صعب', 1217.92);
    const camX = 260 - 46 * (T - s.t0);
    IW.paperDraw(c, camX);
    c.save(); c.translate(-camX * 0.35, 0); IW.ridge(c, -300, 2600, 430, 170, { seed: 11, tone: IW.tone.qing, mist: 220 }); IW.ridge(c, -600, 2800, 560, 120, { seed: 13, tone: IW.tone.dan * 0.8, mist: 160 }); c.restore();
    c.save(); c.translate(-camX, 0);
    IW.wash(c, 1300, 960, 1300, 140, { tone: IW.tone.qing, p: 1, seed: 21, n: 18 });
    IW.stroke(c, ROAD1, { w: 46, tone: IW.tone.zhong, dry: 0.7, seed: 7, p: E.out(seg(T, tRoad, tRoad + 0.9)), bristles: 30 });
    if (T >= tGround) ROAD1.slice(1, -1).forEach((q, i) => IW.wash(c, q[0], q[1] + 20, 180, 30, { tone: IW.tone.dan, p: seg(T, tGround, tGround + 0.8), seed: 60 + i, n: 6 }));
    if (T >= tMud) ROAD1.slice(1, -1).forEach((q, i) => IW.wash(c, q[0] + 40, q[1] + 10, 210, 38, { tone: IW.tone.zhong, p: seg(T, tMud, tMud + 1.3), seed: 80 + i, n: 9 }));
    if (T >= tTruck) { const p = Math.floor(seg(T, tTruck, tTruck + 0.6) * 12) / 12, sink = 34 * E.in(seg(T, tGoods, tHard + 0.5 /*end*/));
      truckInk(c, 1050, 770, p, sink);
      if (T >= tGoods) IW.wash(c, 1060, 800, 260, 40 + sink * 0.8, { tone: IW.tone.nong, p: seg(T, tGoods, tGoods + 0.6), seed: 99, n: 8 }); }
    c.restore();
    IW.rain(c, T, 0, WID, -80, HEI, seg(T, tStay, tStay + 0.5));
    arText(c, T, 'طرق الإمداد', 1800, 260, { size: 110, fam: FONT.serif, wt: 700, color: 'rgba(20,18,16,0.9)', align: 'right', times: [s.t0, W('الامداد', 1211.4)], mode: 'develop', dur: 0.35, out: tGround });
    if (T >= tGround) IW.word(c, T, ['الأرض', 'وحل'], [tGround, tMud], 1800, 260, { size: 130 });
    IW.word(c, T, ['صعب'], [tHard], 700, 330, { size: 150 });
  };
  const PADDY = (c, p) => { for (let i = 0; i < 7; i++) { const y = 840 + i * 30, pts = []; for (let x = 80; x <= 860; x += 40) pts.push([x, y + 10 * Math.sin(x / 90 + i)]); IW.stroke(c, pts, { w: 4, tone: IW.tone.zhong, dry: 0.5, seed: 300 + i, bristles: 6, p }); } };
  const i3 = (c, T, s) => {
    const tSign = W('لوحة', 1314.08), tBord = W('حدود', 1315.36), tCountry = W('دولة', 1315.8), tLand = W('والارض', 1316.36), tAgri = W('الزراعية', 1316.88), tRoad = W('طريق', 1319.24), tMil = W('العسكري', 1319.64);
    const camX = 120 - 30 * (T - s.t0);
    IW.paperDraw(c, camX + 900);
    c.save(); c.translate(-camX * 0.4, 0); IW.ridge(c, -200, 2400, 470, 200, { seed: 31, tone: IW.tone.qing, mist: 260 }); c.restore();
    c.save(); c.translate(-camX, 0);
    PADDY(c, 1);
    if (T >= tAgri) IW.wash(c, 470, 930, 430, 120, { tone: IW.tone.dan, p: seg(T, tAgri, tAgri + 0.9), seed: 51, n: 16 });
    if (T >= tBord) IW.stroke(c, [[1050, 380], [1040, 560], [1060, 760], [1045, 1100]], { w: 10, tone: IW.tone.nong, dry: 0.75, seed: 71, p: E.out(seg(T, tBord, tBord + 0.6)), bristles: 12 });
    if (T >= tSign) { IW.stroke(c, [[1150, 960], [1150, 700]], { w: 12, tone: IW.tone.jiao, dry: 0.2, seed: 81, p: E.out(seg(T, tSign, tSign + 0.3)), bristles: 10 });
      IW.stroke(c, [[1060, 640], [1250, 640], [1250, 720], [1060, 720], [1060, 640]], { w: 7, tone: IW.tone.nong, dry: 0.3, seed: 82, p: E.out(seg(T, tSign, tSign + 0.45)), bristles: 8 }); }
    if (T >= tRoad) IW.stroke(c, [[200, 1010], [700, 990], [1300, 1000], [1900, 980]], { w: 26, tone: IW.tone.zhong, dry: 0.65, seed: 91, p: E.out(seg(T, tRoad, tRoad + 0.5)), bristles: 20 });
    if (T >= tMil) { const p = k01(seg(T, tMil, tMil + 0.3)); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgba(176,46,34,${(0.9 * p).toFixed(3)})`; c.fillRect(760, 968, 46, 22); c.restore(); }
    if (T >= tBord) arText(c, T, 'حدود دولة', 1155, 694, { size: 40, fam: FONT.serif, wt: 700, color: 'rgba(20,18,16,0.9)', align: 'center', times: [tBord, tCountry], mode: 'develop', dur: 0.3 });
    c.restore();
    const cx = 1750 - 150 * (T - s.t0);   // the rain cloud drifts right → left, across the border: it doesn't stop
    IW.wash(c, cx, 300, 420, 130, { tone: IW.tone.dan, p: 1, seed: 17, n: 22 }); IW.wash(c, cx - 140, 250, 240, 90, { tone: IW.tone.qing, p: 1, seed: 18, n: 12 });
    IW.rain(c, T, cx - 330, cx + 330, 360, 1080, 0.9, { slant: 0.15 });
    IW.word(c, T, ['المطر', 'ما', 'بيوقف'], [s.t0, W('ما', 1313.04), W('بيوقف', 1313.2)], 1840, 150, { size: 96 });
    IW.word(c, T, ['والأرض', 'الزراعية'], [tLand, tAgri], 880, 760, { size: 70 });
  };

  // ===================== PAPER DESK (gavana /paper-desk, the REAL scans) =====================
  const RED_ = '#D93A2B';
  const sc103 = IMG('p6/scan_93_p106.jpg'), scCont = IMG('p6/scan_93_p2.jpg'), sc109 = IMG('p6/scan_93_p112.jpg'), scCov = IMG('p6/scan_93_p0.jpg');
  const DESK = { k: null };
  const desk = (c) => {
    if (!DESK.k) { const k = mkCanvas(WID + 400, HEI + 400), g = k.getContext('2d'), r = rng(404); const gr = g.createLinearGradient(0, 0, 0, HEI + 400); gr.addColorStop(0, '#2a1d14'); gr.addColorStop(1, '#1a120c'); g.fillStyle = gr; g.fillRect(0, 0, WID + 400, HEI + 400);
      for (let i = 0; i < 260; i++) { const y = r() * (HEI + 400); g.strokeStyle = `rgba(${r() < 0.5 ? '70,48,30' : '12,8,5'},${(0.2 + r() * 0.35).toFixed(2)})`; g.lineWidth = 1 + r() * 3; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= WID + 400; x += 80) g.lineTo(x, y + 6 * Math.sin(x / (200 + r() * 200) + i)); g.stroke(); }
      DESK.k = k; }
    c.drawImage(DESK.k, -200, -200);
  };
  // a sheet with weight: appears ON its word (lifted, big), lands 0.3 s later; marks(c) draw in page px
  const sheet = (c, T, im, x, y, w, rot, at, marks) => {
    if (T < at || !im.naturalWidth) return; const L = E.in(seg(T, at, at + 0.3)), lift = 1 - L, dt = T - at - 0.3 /*end*/;
    const hop = dt > 0 ? Math.exp(-dt * 14) * Math.sin(dt * 40) * 5 : 0, rr = rot + 0.2 * lift, s = 1 + 0.15 * lift, h = w * im.naturalHeight / im.naturalWidth, sc = w / im.naturalWidth;
    c.save(); c.translate(x - 120 * lift, y - 260 * lift - hop); c.rotate(rr); c.scale(s, s);
    c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 18 + 70 * lift; c.shadowOffsetX = 8 + 60 * lift; c.shadowOffsetY = 12 + 80 * lift; c.fillStyle = '#d9c9a6'; c.fillRect(-w / 2, -h / 2, w, h); c.shadowColor = 'transparent';
    c.drawImage(im, -w / 2, -h / 2, w, h); c.translate(-w / 2, -h / 2); c.scale(sc, sc); if (marks) marks(c); c.restore();
  };
  const redLine = (c, T, at, x0, x1, y, w = 5) => { if (T < at) return; const p = E.out(seg(T, at, at + 0.45)); c.save(); c.strokeStyle = 'rgba(212,35,27,0.92)'; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + (x1 - x0) * p, y); c.stroke(); c.restore(); };
  const redBox = (c, T, at, x, y, w, h) => { if (T < at) return; const p = E.out(seg(T, at, at + 0.5)); c.save(); c.strokeStyle = 'rgba(212,35,27,0.92)'; c.lineWidth = 5; c.beginPath(); c.ellipse(x + w / 2, y + h / 2, w / 2 + 18, h / 2 + 14, -0.02, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p); c.stroke(); c.restore(); };
  const label = (c, T, words, times, until, o = {}) => {   // the cut-out label at the bottom: the spoken words, each on its word
    if (T < times[0] || (until != null && T >= until)) return;
    const L = arLayout(c, words.join(' '), 0, { size: o.size || 54, wt: 800 }), w = L.total + 80, x1 = o.x || 1650;
    c.save(); c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowBlur = 14; c.fillStyle = '#fff'; c.fillRect(x1 + 40 - w, 956, w, 96); c.restore();
    arText(c, T, words.join(' '), x1, 1022, { size: o.size || 54, wt: 800, color: o.color || '#111', align: 'right', times, mode: 'pop', dur: 0.2 });
  };
  const camKeys = (T, KC, maxD) => { let cam = KC[KC.length - 1]; for (let i = 1; i < KC.length; i++) if (T < KC[i][0]) { const a = KC[i - 1], b = KC[i], u = E.io(seg(T, a[0], a[0] + Math.min(maxD, b[0] - a[0]))); cam = [0, lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u)]; break; } return cam; };
  const p1 = (c, T, s) => {
    const tLand = W('التدخل', 1244.28), tDocs = W('الوثائق', 1245.44), tDoubt = W('شكوك', 1250.12), tEff = W('الفعالية', 1251.36), tSide = W('والاثار', 1252.36), tQd = W('وقد', 1242.52), tEven = W('حتى', 1245.16);
    const cam = camKeys(T, [[s.t0, 960, 560, 0.86], [tLand, 960, 560, 0.86], [tDocs, 1000, 330, 1.55], [tDoubt, 1000, 330, 1.6], [tEff, 980, 420, 1.85], [s.t1, 990, 430, 1.9]], 1.1);
    const dj = T - tLand - 0.3 /*end*/, jolt = dj > 0 ? Math.exp(-dj * 12) * Math.sin(dj * 50) * 4 : 0;
    withCam(c, cam[1], cam[2] + jolt, cam[3], () => {
      desk(c);
      sheet(c, T, scCont, 520, 560, 560, -0.06, s.t0);
      sheet(c, T, sc103, 1010, 600, 700, 0.015, tLand, (g) => {
        redBox(g, T, tDocs, 340, 128, 200, 26);
        redLine(g, T, tDoubt, 130, 640, 186);
        redLine(g, T, tEff, 265, 795, 276); redLine(g, T, tEff + 0.45 /*end*/, 115, 622, 296);
      });
    });
    label(c, T, ['قدّ', 'إيش', 'المطر', 'كان', 'راح', 'ينزل', 'أصلاً'], [s.t0, W('ايش', 1240.32), W('المطر', 1240.76), W('كان', 1241.28), W('راح', 1241.48), W('ينزل', 1241.68), W('اصلا', 1242.08)], tQd);
    label(c, T, ['وقدّ', 'إيش', 'زاد', 'بسبب', 'التدخل؟'], [tQd, W('ايش', 1242.88), W('زاد', 1243.2), W('بسبب', 1243.8), tLand], tEven);
    label(c, T, ['حتى', 'الوثائق', 'الحكومية'], [tEven, tDocs, W('الحكومية', 1246.0)], tDoubt);
    label(c, T, ['شكوك', 'وأسئلة', 'عن', 'الفعالية'], [tDoubt, W('واسئلة', 1250.64), W('عن', 1251.12), tEff], tSide);
    label(c, T, ['والآثار', 'الجانبية'], [tSide, W('الجانبية', 1253.36)]);
    if (T >= tEff) { const a = E.out(seg(T, tEff, tEff + 0.3)); c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(10,10,12,0.86)'; c.fillRect(1180, 120, 680, 150); c.fillStyle = RED_; c.fillRect(1854, 120, 6, 150); c.restore();
      arText(c, T, 'المطر زاد «لحد 30%» فوق المتوقع', 1830, 182, { size: 44, wt: 700, color: '#E8B04A', align: 'right', times: tEff, mode: 'rise', dur: 0.25 });
      mono(c, 'Defense Intelligence Agency estimate · Senate hearing 1974, p. 103', 1830, 238, { size: 17, color: '#C9CED3', align: 'right', T, t0: tEff, dur: 0.4 }); }
    mono(c, 'Weather Modification · Hearings, U.S. Senate, Jan 25 & Mar 20, 1974 (scans: govinfo / KSU Libraries)', 60, 40, { size: 15, color: 'rgba(240,236,228,0.65)' });
  };
  const p2 = (c, T, s) => {
    const tDen = W('انكرت', 1295.08), tThen = W('وبعدين', 1297.68), tAdm = W('اقرار', 1298.56), tOff = W('رسمي', 1299.12), tSes = W('وجلسات', 1300.52), tNq = W('نائشة', 1301.52);
    const cam = camKeys(T, [[s.t0, 820, 520, 1.15], [tAdm, 820, 520, 1.15], [tOff, 1180, 700, 1.25], [tSes, 1000, 560, 0.85], [s.t1, 1000, 560, 0.9]], 0.9);
    withCam(c, cam[1], cam[2], cam[3], () => {
      desk(c);
      {   // the typeset index card: Laird's own words, 18 April 1972 (as quoted in his letter of 28 Jan 1974)
        const L = E.in(seg(T, s.t0, s.t0 + 0.3)), lift = 1 - L; c.save(); c.translate(780 - 100 * lift, 500 - 220 * lift); c.rotate(-0.03 + 0.15 * lift); c.scale(1 + 0.12 * lift, 1 + 0.12 * lift);
        c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 20 + 60 * lift; c.shadowOffsetY = 14 + 60 * lift; c.fillStyle = '#F3EEDC'; c.fillRect(-420, -230, 840, 460); c.shadowColor = 'transparent';
        c.fillStyle = 'rgba(80,120,170,0.35)'; for (let y = -150; y < 220; y += 34) c.fillRect(-420, y, 840, 1.2); c.fillStyle = 'rgba(200,60,60,0.45)'; c.fillRect(-420, -176, 840, 2);
        c.font = '700 24px Georgia, "Times New Roman", serif'; c.fillStyle = '#1b1d20'; c.textAlign = 'left'; c.direction = 'ltr'; c.textBaseline = 'alphabetic'; c.fillText('Melvin R. Laird, Secretary of Defense', -390, -196);
        c.font = '400 20px Georgia, "Times New Roman", serif'; c.fillStyle = '#4a4d52'; c.fillText('Senate Foreign Relations Committee · April 18, 1972', -390, -140);
        c.font = 'italic 400 38px Georgia, "Times New Roman", serif'; c.fillStyle = '#16181b'; ['“We have never engaged in that', 'type of activity over North', 'Vietnam.”'].forEach((l, i) => c.fillText(l, -390, -40 + i * 62));
        if (T >= tDen) { const p = E.out(seg(T, tDen, tDen + 0.45)); const x0 = -390 + c.measureText('“We have ').width, w = c.measureText('never engaged').width;
          c.strokeStyle = 'rgba(212,35,27,0.92)'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, -26); c.lineTo(x0 + w * p, -26); c.stroke(); }
        c.font = '400 15px Georgia, "Times New Roman", serif'; c.fillStyle = '#6a6d72'; c.fillText('quoted in Secretary Laird’s letter of January 28, 1974 (Senate hearing 1974, p. 109)', -390, 205); c.restore();
      }
      sheet(c, T, sc109, 1240, 380, 760, 0.02, tAdm, (g) => {
        redBox(g, T, tAdm, 420, 940, 360, 50);
        redLine(g, T, tOff, 112, 800, 1200); redLine(g, T, tOff + 0.45 /*end*/, 112, 290, 1218);
      });
      sheet(c, T, scCov, 1000, 560, 640, -0.025, tSes, (g) => { redLine(g, T, tNq, 112, 768, 942, 6); });
    });
    label(c, T, ['تصريحات', 'حكومية', 'سابقة'], [s.t0, W('حكومية', 1293.2), W('سابقة', 1294.12)], tDen);
    label(c, T, ['أنكرت', 'أو', 'قلّلت', 'من', 'هالقصص'], [tDen, W('او', 1295.76), W('قللت', 1296.08), W('من', 1296.52), W('هالقصص', 1296.64)], tThen);
    label(c, T, ['وبعدين', 'صار', 'في', 'إقرار', 'رسمي', 'بالعمليات'], [tThen, W('صار', 1298.12), W('في', 1298.32), tAdm, tOff, W('بالعمليات', 1299.72)], tSes);
    label(c, T, ['وجلسات', 'نقاش'], [tSes, tNq]);
    if (T >= tOff && T < tSes) { const a = E.out(seg(T, tOff, tOff + 0.3)); c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(10,10,12,0.88)'; c.fillRect(60, 90, 900, 190); c.fillStyle = RED_; c.fillRect(954, 90, 6, 190); c.restore();
      arText(c, T, 'ليرد بـ1974: «تبلّغت إنو هالعمليات صارت', 930, 140, { size: 32, wt: 700, color: '#F4F1EA', align: 'right', times: tOff, mode: 'rise', dur: 0.25 });
      arText(c, T, 'فوق فيتنام الشمالية بـ1967 ومرة تانية بـ1968»', 930, 196, { size: 32, wt: 700, color: '#F4F1EA', align: 'right', times: tOff, mode: 'rise', dur: 0.25 });
      mono(c, 'Letter, Melvin Laird to Sen. J. W. Fulbright, January 28, 1974', 930, 240, { size: 17, color: '#C9CED3', align: 'right', T, t0: tOff, dur: 0.4 }); }
    if (T >= tNq) mono(c, '[Top Secret hearing held on March 20, 1974; made public on May 19, 1974]', 1860, 60, { size: 18, color: '#E8B04A', align: 'right', T, t0: tNq, dur: 0.6 });
  };

  // ===================== STYLE BURST: one storm cloud, seven renderers =====================
  const CL = [[-300, 60, 150], [-140, -30, 200], [70, -80, 210], [250, 0, 170], [380, 70, 120], [-30, 70, 190]], CX0 = 960, CY0 = 420;
  const cloudPath = (c, sx = 1, ox = CX0, oy = CY0) => { c.beginPath(); CL.forEach(([x, y, r]) => { c.moveTo(ox + x * sx + r * sx, oy + y * sx); c.arc(ox + x * sx, oy + y * sx, r * sx, 0, Math.PI * 2); }); c.rect(ox - 300 * sx, oy + 40 * sx, 680 * sx, 120 * sx); };
  const inCloud = (x, y) => CL.some(([cx, cy, r]) => (x - CX0 - cx) ** 2 + (y - CY0 - cy) ** 2 < r * r) || (x > CX0 - 300 && x < CX0 + 380 && y > CY0 + 40 && y < CY0 + 160);
  const rainLines = (c, T, col, w, n = 46, len = 90) => { c.save(); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; const f = Math.floor(T * 12); for (let i = 0; i < n; i++) { const x = CX0 - 320 + ((i * 97) % 700), y = CY0 + 190 + ((i * 53 + f * 37) % 420); c.beginPath(); c.moveTo(x, y); c.lineTo(x - len * 0.25, y + len); c.stroke(); } c.restore(); };
  const PTS = (() => { const r = rng(55), p = []; for (let i = 0; i < 140; i++) { const x = CX0 - 460 + r() * 1000, y = CY0 - 300 + r() * 480; if (inCloud(x, y)) p.push([x, y]); } return p; })();
  const nearest = (x, y) => { let b = 0, bd = 1e9; PTS.forEach((q, i) => { const d = (q[0] - x) ** 2 + (q[1] - y) ** 2; if (d < bd) { bd = d; b = i; } }); return b; };
  let VOR = null;
  const vor = () => { if (VOR) return VOR; const k = mkCanvas(WID, HEI), g = k.getContext('2d'), id = g.createImageData(WID, HEI), cols = PTS.map((_, i) => [[34, 58, 96], [52, 84, 128], [24, 40, 70], [70, 96, 140], [96, 120, 160], [40, 70, 110]][i % 6]);
    for (let y = CY0 - 320; y < CY0 + 200; y += 2) for (let x = CX0 - 480; x < CX0 + 540; x += 2) { if (!inCloud(x, y)) continue; const a = nearest(x, y), c0 = cols[a]; for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) { const o = ((y + dy) * WID + x + dx) * 4; id.data[o] = c0[0]; id.data[o + 1] = c0[1]; id.data[o + 2] = c0[2]; id.data[o + 3] = 255; } }
    g.putImageData(id, 0, 0); return (VOR = k); };
  const TRI = (() => { const r = rng(77), pts = []; for (let gy = 0; gy <= 9; gy++) for (let gx = 0; gx <= 16; gx++) pts.push([CX0 - 480 + gx * 64 + (r() - 0.5) * 40, CY0 - 330 + gy * 56 + (r() - 0.5) * 36]); const t = []; for (let gy = 0; gy < 9; gy++) for (let gx = 0; gx < 16; gx++) { const a = gy * 17 + gx; t.push([pts[a], pts[a + 1], pts[a + 17]], [pts[a + 1], pts[a + 18], pts[a + 17]]); } return t; })();
  const R6 = [
    (c, T) => {   // stained glass: lead lines between jewel-blue cells, light through the panes
      c.fillStyle = '#0b1020'; c.fillRect(0, 0, WID, HEI);
      for (let y = 0; y < HEI; y += 135) for (let x = 0; x < WID; x += 160) { c.fillStyle = `rgba(${30 + (x * y) % 40},${40 + (x + y) % 50},${70 + (x * 3 + y) % 60},0.9)`; c.fillRect(x + 4, y + 4, 152, 127); }
      c.save(); cloudPath(c); c.clip(); c.drawImage(vor(), 0, 0); const g = c.createRadialGradient(CX0 - 100, CY0 - 120, 20, CX0, CY0, 520); g.addColorStop(0, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, WID, HEI); c.restore();
      c.strokeStyle = '#08090c'; c.lineWidth = 6; for (let y = 0; y < HEI; y += 135) { c.beginPath(); c.moveTo(0, y); c.lineTo(WID, y); c.stroke(); } for (let x = 0; x < WID; x += 160) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, HEI); c.stroke(); }
      c.save(); cloudPath(c); c.clip(); c.lineWidth = 5; PTS.forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 3, 0, Math.PI * 2); c.stroke(); }); c.restore();
      c.lineWidth = 9; cloudPath(c); c.stroke();
      c.save(); c.globalAlpha = 0.9; rainLines(c, T, '#8fb7e8', 6, 30, 80); c.restore();
    },
    (c, T) => {   // ukiyo-e: Prussian blue band, cream cloud with dark outline and curls, fine Hiroshige rain
      c.fillStyle = '#efe3c8'; c.fillRect(0, 0, WID, HEI); const g = c.createLinearGradient(0, 0, 0, 380); g.addColorStop(0, '#1d3b6a'); g.addColorStop(1, 'rgba(29,59,106,0)'); c.fillStyle = g; c.fillRect(0, 0, WID, 380);
      c.fillStyle = '#e9dcc0'; cloudPath(c); c.fill(); c.strokeStyle = '#2a2420'; c.lineWidth = 6; cloudPath(c); c.stroke();
      c.lineWidth = 4; CL.forEach(([x, y, r]) => { c.beginPath(); c.arc(CX0 + x, CY0 + y, r * 0.55, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); });
      c.fillStyle = '#5b6f86'; c.fillRect(0, 760, WID, 320); c.strokeStyle = '#2a2420'; c.lineWidth = 3; for (let x = 0; x < WID; x += 60) { c.beginPath(); c.arc(x, 770, 30, Math.PI, 0); c.stroke(); }
      c.save(); c.strokeStyle = 'rgba(30,34,40,0.75)'; c.lineWidth = 1.6; const f = Math.floor(T * 12); for (let i = 0; i < 260; i++) { const x = (i * 131 + f * 17) % 2100 - 100, y = (i * 71 + f * 43) % 1100; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 40, y + 160); c.stroke(); } c.restore();
    },
    (c, T) => {   // low-poly: flat-shaded triangles, light from the top left
      const g = c.createLinearGradient(0, 0, 0, HEI); g.addColorStop(0, '#10141b'); g.addColorStop(1, '#232a35'); c.fillStyle = g; c.fillRect(0, 0, WID, HEI);
      TRI.forEach(tr => { const mx = (tr[0][0] + tr[1][0] + tr[2][0]) / 3, my = (tr[0][1] + tr[1][1] + tr[2][1]) / 3; if (!inCloud(mx, my)) return; const l = 110 + 110 * clamp(1 - (my - (CY0 - 300)) / 480) + 30 * Math.sin(mx * 0.05 + my * 0.03);
        c.fillStyle = `rgb(${Math.round(l * 0.82)},${Math.round(l * 0.88)},${Math.round(l)})`; c.beginPath(); c.moveTo(tr[0][0], tr[0][1]); c.lineTo(tr[1][0], tr[1][1]); c.lineTo(tr[2][0], tr[2][1]); c.closePath(); c.fill(); c.strokeStyle = 'rgba(0,0,0,0.12)'; c.lineWidth = 1; c.stroke(); });
      const f = Math.floor(T * 12); c.fillStyle = '#7d9cc4'; for (let i = 0; i < 40; i++) { const x = CX0 - 320 + ((i * 97) % 700), y = CY0 + 190 + ((i * 53 + f * 37) % 420); c.beginPath(); c.moveTo(x, y); c.lineTo(x + 8, y + 30); c.lineTo(x - 8, y + 30); c.closePath(); c.fill(); }
    },
    (c, T) => {   // origami: a few big folded faces, crease lines, paper strips for rain
      c.fillStyle = '#26282c'; c.fillRect(0, 0, WID, HEI);
      const F = [[[660, 470], [760, 260], [900, 400]], [[760, 260], [960, 200], [900, 400]], [[960, 200], [1180, 260], [900, 400]], [[1180, 260], [1340, 470], [900, 400]], [[660, 470], [900, 400], [1340, 470]], [[660, 470], [1340, 470], [1260, 580]], [[660, 470], [1260, 580], [720, 580]]];
      F.forEach((f, i) => { const l = [232, 214, 246, 200, 224, 190, 208][i]; c.fillStyle = `rgb(${l},${l - 4},${l - 14})`; c.beginPath(); c.moveTo(f[0][0], f[0][1]); c.lineTo(f[1][0], f[1][1]); c.lineTo(f[2][0], f[2][1]); c.closePath(); c.fill(); c.strokeStyle = 'rgba(0,0,0,0.18)'; c.lineWidth = 1.5; c.stroke(); });
      const f2 = Math.floor(T * 12); for (let i = 0; i < 18; i++) { const x = 720 + (i * 37) % 560, y = 620 + ((i * 61 + f2 * 23) % 360); c.save(); c.translate(x, y); c.rotate(0.25); c.fillStyle = i % 2 ? '#9db6d6' : '#c9d6e6'; c.fillRect(-6, 0, 12, 60); c.fillStyle = 'rgba(0,0,0,0.15)'; c.fillRect(0, 0, 6, 60); c.restore(); }
    },
    (c, T) => {   // pixel art: the cloud at 96 × 54, a 6-colour palette, nearest-neighbour
      const k = mkCanvas(96, 54), g = k.getContext('2d'); g.fillStyle = '#1a1c2c'; g.fillRect(0, 0, 96, 54); g.save(); g.scale(0.05, 0.05);
      g.fillStyle = '#566c86'; cloudPath(g, 1, CX0, CY0 + 30); g.fill(); g.fillStyle = '#94b0c2'; cloudPath(g, 0.86, CX0 - 20, CY0 - 10); g.fill(); g.fillStyle = '#f4f4f4'; cloudPath(g, 0.5, CX0 - 80, CY0 - 60); g.fill(); g.restore();
      const f = Math.floor(T * 8); g.fillStyle = '#41a6f6'; for (let i = 0; i < 26; i++) { const x = 34 + (i * 7) % 34, y = 30 + (i * 5 + f * 3) % 24; g.fillRect(x, y, 1, 2); }
      c.save(); c.imageSmoothingEnabled = false; c.drawImage(k, 0, 0, WID, HEI); c.restore();
    },
    (c, T) => {   // silkscreen poster: cream paper, a red pass and a black halftone pass slightly off register
      c.fillStyle = '#efe6d2'; c.fillRect(0, 0, WID, HEI);
      c.save(); c.translate(14, 10); c.fillStyle = '#D93A2B'; cloudPath(c); c.fill(); c.restore();
      c.save(); cloudPath(c); c.clip(); c.fillStyle = '#141414'; for (let y = CY0 - 330; y < CY0 + 200; y += 16) for (let x = CX0 - 480; x < CX0 + 540; x += 16) { const r = 7 * clamp((y - (CY0 - 300)) / 460); c.beginPath(); c.arc(x + (y / 16 % 2) * 8, y, r, 0, Math.PI * 2); c.fill(); } c.restore();
      c.fillStyle = '#141414'; for (let i = 0; i < 14; i++) c.fillRect(CX0 - 300 + i * 50, CY0 + 210 + (i % 3) * 30, 14, 260);
    },
    (c, T) => {   // crystal glass: facets with refraction gradients, white edges, black ground
      c.fillStyle = '#04050a'; c.fillRect(0, 0, WID, HEI);
      c.save(); cloudPath(c); c.clip();
      TRI.forEach((tr, i) => { const g = c.createLinearGradient(tr[0][0], tr[0][1], tr[2][0], tr[2][1]); g.addColorStop(0, `rgba(170,220,255,${(0.15 + 0.5 * Math.abs(Math.sin(i * 1.7 + T))).toFixed(2)})`); g.addColorStop(1, 'rgba(20,40,80,0.2)');
        c.fillStyle = g; c.beginPath(); c.moveTo(tr[0][0], tr[0][1]); c.lineTo(tr[1][0], tr[1][1]); c.lineTo(tr[2][0], tr[2][1]); c.closePath(); c.fill(); c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 1.2; c.stroke(); });
      c.restore(); c.strokeStyle = 'rgba(230,245,255,0.9)'; c.lineWidth = 3; cloudPath(c); c.stroke();
      rainLines(c, T, 'rgba(190,230,255,0.8)', 3, 40, 70);
    },
  ];
  const bT = [W('لهيك', 1254.24), W('سيطروا', 1254.96), W('الطقس', 1255.56), W('عبارة', 1256.24), W('كثير', 1257.0), W('صحيحة', 1257.64), W('100', 1258.12)];
  const burst = (c, T, s) => {
    let i = 0; for (let q = 0; q < bT.length; q++) if (T >= bT[q]) i = q; const lt = T - bT[i];
    if (i > 0 && lt < 0.2) { R6[i - 1](c, T); resetCtx(c); const edge = WID * (1 - E.io(lt / 0.2)); c.save(); c.beginPath(); c.rect(edge, 0, WID - edge, HEI); c.clip(); R6[i](c, T); c.restore(); c.save(); c.fillStyle = '#fff'; c.fillRect(edge - 2, 0, 4, HEI); c.restore(); }
    else R6[i](c, T);
    resetCtx(c);
    const tFog = W('الغموض', 1260.12), tSame = W('نفس', 1259.84), tStrike = W('بالمية', 1258.36);
    if (T >= tFog) { const p = E.out(seg(T, tFog, tFog + 0.8)); const g = c.createLinearGradient(0, 0, WID, 0); g.addColorStop(0, `rgba(200,204,210,${(0.85 * p).toFixed(3)})`); g.addColorStop(1, `rgba(200,204,210,${(0.55 * p).toFixed(3)})`); c.fillStyle = g; c.fillRect(0, 0, WID, HEI); }
    const kw = [[bT[1], ['«سيطروا', 'على', 'الطقس»'], [bT[1], W('على', 1255.44), bT[2]]], [W('ما', 1256.84), ['ما', 'كتير', 'صحيحة'], [W('ما', 1256.84), bT[4], bT[5]]], [bT[6], ['100%'], [bT[6]]], [tSame, ['نفس', 'الغموض؟'], [tSame, tFog]]].filter(q => T >= q[0]).pop();
    if (kw) arText(c, T, kw[1].join(' '), WID / 2, 1000, { size: 68, wt: 700, color: '#F4F1EA', align: 'center', times: kw[2], mode: 'rise', dur: 0.22, plate: 'rgba(10,10,12,0.88)', bar: '#D93A2B' });
    if (kw && kw[1][0] === '100%' && T >= tStrike) { const p = E.out(seg(T, tStrike, tStrike + 0.3)); c.save(); c.fillStyle = '#D93A2B'; c.fillRect(WID / 2 - 100, 978, 200 * p, 8); c.restore(); }
  };

  // ===================== the part =====================
  PART('p6', 1101.52, 1364.76, [
    F(1101.52, { zoom: { kind: 'push' } }),
    LV(W('خيالية', 1108.04), { name: 'L1', preview: LVP6('L1') }),
    F(W('اصلا', 1117.32), { zoom: { kind: 'punch', at: W('لنفهم', 1119.56) }, preview: LVP6('BW') }),   // «فيتنام» glowing behind him on «لبنان» (CapCut)
    B(W('مشكلة', 1124.16), 'satbrief', s1),
    F(W('كل', 1135.68), { zoom: { kind: 'punch', at: W('بسيطة', 1137.88) } }),
    LV(W('الطريق', 1139.0), { name: 'L2', preview: LVP6('L2') }),
    LV(W('المطر', 1144.84), { name: 'L3', preview: LVP6('L3') }),
    F(W('وهون', 1151.76), { zoom: { kind: 'punch', at: W('ليش', 1155.52) } }),
    F(W('تلقيح', 1160.92), { zoom: { kind: 'push' }, preview: LVP6('NS') }),                        // name card فينسنت شيفر at «فينسنت»
    B(W('الجاف', 1168.12), 'microscope', m2),
    F(W('بس', 1183.68), { zoom: { kind: 'push' } }),
    B(W('برنامج', 1191.68), 'satbrief', s2),
    LV(W('مواد', 1204.12), { name: 'L4', preview: LVP6('L4') }),
    B(W('طرق', 1210.96), 'inkwash', i1),
    LV(W('تخيل', 1218.4), { name: 'T1', preview: LVP6('T1') }),
    F(W('بس', 1228.12), { zoom: { kind: 'push' } }),
    B(W('قد', 1240.08), 'paperdesk6', p1),
    B(W('لهيك', 1254.24), 'burst6', burst),
    F(W('انه', 1261.2), { zoom: { kind: 'punch', at: W('سرية', 1265.88) }, preview: LVP6(['BS', 'CT', 'Y71']) }),
    LV(W('تقارير', 1275.52), { name: 'L5', preview: LVP6('L5') }),
    LV(W('نيويورك', 1280.96), { name: 'H1', preview: LVP6('H1') }),
    LV(W('بالكونجرس', 1288.08), { name: 'L6', preview: LVP6('L6') }),
    B(W('تصريحات', 1292.52), 'paperdesk6', p2),
    F(W('هون', 1302.32), { zoom: { kind: 'punch', at: W('حدود', 1311.28) } }),
    B(W('المطر', 1312.6), 'inkwash', i3),
    F(W('دهك', 1320.36), { zoom: { kind: 'push' }, preview: LVP6('Y77') }),
    LV(W('دولية', 1325.24), { name: 'L7', preview: LVP6('L7') }),
    F(W('اما', 1336.68), { zoom: { kind: 'push' } }),
    F(W('فالقصة', 1344.64), { zoom: { kind: 'punch', at: W('ريموت', 1347.12) } }),
    LV(W('زيادة', 1351.88), { name: 'L9', preview: LVP6('L9') }),
    F(W('الجاية', 1357.76), { zoom: { kind: 'push' } }),
  ]);
})();
STYLES.paperdesk6 = { tr: 'cut', post: (c, T) => { vignette(c, 0.4); grain(c, T, 0.04); } };
STYLES.burst6 = { tr: 'cut', post: (c, T) => grain(c, T, 0.04) };
