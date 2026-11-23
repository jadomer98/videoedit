// PART 3 · File 2: the iPhone slowdown (batterygate) · 322.76–546.16 · Dark Keynote look throughout.
// Every cue = a CapCut word start (W / PH). Face blocks = his real footage. Keywords: flat Arabic, word by word.
'use strict';
(() => {
  const RX = 1780;   // right edge of the Arabic label column
  const ST = (c, T) => KN.stage(c, { gx: -T * 6 });
  const cam = (c, T, s, fn, o = {}) => withCam(c, o.cx ?? 960, o.cy ?? 540, kf(T, [[s.t0, o.z0 ?? 1], [s.t1, o.z1 ?? 1.035]], E.lin), fn);
  const L = (c, T, str, times, y, o = {}) => KN.ar(c, T, str, times, o.x ?? RX, y, { align: 'right', ...o });
  const spawnIn = (c, T, t0, fn, dy = 30) => { const sp = KN.spawn(T, t0); if (!sp) return; c.save(); c.globalAlpha *= sp.a; c.translate(0, (1 - sp.k) * dy); fn(); c.restore(); };
  const hair = (c, pts, a = 0.5, col = '#F2F4F7', lw = 1.5, dash) => { c.save(); c.globalAlpha *= a; c.strokeStyle = col; c.lineWidth = lw; if (dash) c.setLineDash(dash); c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.stroke(); c.restore(); };

  // 1a · years with the same phone
  const mob = [W('موبايل', 323.63), W('لسنين', 323.95)], feel = PH('بتعرف هالشعور', 324.66);
  const years = (c, T, s) => {
    ST(c, T);
    const batt = kf(T, [[s.t0, 1], [feel[1], 0.62]]);
    cam(c, T, s, () => KN.phone(c, 640, 560, 760, (sx, sy, sw, sh) => { KN.status(c, sx, sy, sw, batt); KN.icons(c, sx, sy + 40, sw, sh - 40); }));
    const yr = 2014 + Math.floor(clamp(seg(T, mob[1], feel[1] + 0.3)) * 3.999);
    if (T >= mob[1]) c.save(), c.globalAlpha = clamp((T - mob[1]) / 0.15), mono(c, String(yr), RX, 640, { size: 150, fam: FONT.inter, wt: 600, color: KN.t1, align: 'right', track: -2 }), c.restore();
    L(c, T, 'موبايل لسنين', mob, 420);
    L(c, T, 'بتعرف هالشعور', feel, 760, { size: 46, color: KN.t2, wt: 400 });
  };
  // 1b · you tap an app, wait, tap again: no answer
  const app = W('تطبيق', 326.23), wait = W('وبتستنى', 326.79), again = PH('تكبس مرة ثانية', 327.79), noAns = PH('ما استجاب', 329.65);
  const tapWait = (c, T, s) => {
    ST(c, T);
    let ico;
    cam(c, T, s, () => KN.phone(c, 640, 560, 860, (sx, sy, sw, sh) => {
      KN.status(c, sx, sy, sw, 0.58);
      ico = KN.icons(c, sx, sy + 40, sw, sh - 40, { hi: T >= app ? 5 : -1, alpha: T >= app ? 0.55 : 1 });
      if (T >= wait) { c.save(); c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(sx, sy, sw, sh); c.restore(); KN.spinner(c, sx + sw / 2, sy + sh / 2, 34, T); }
    }), { z0: 1.0, z1: 1.06, cx: 700 });
    if (T >= wait) {   // waiting timer (problem red once it is clearly too long)
      const el = T - wait, red = T >= noAns[0];
      mono(c, el.toFixed(1) + 's', 1180, 600, { size: 64, fam: FONT.inter, wt: 600, color: red ? KN.problem : KN.t2, align: 'left', track: 0 });
    }
    L(c, T, 'وبتستنى', [wait], 380, { size: 54, color: KN.t2, wt: 400 });
    L(c, T, 'تكبس مرة ثانية', again, 520);
    L(c, T, 'ما استجاب', noAns, 820, { color: KN.problem });
  };
  // 1c · suddenly everything opens at once
  const sud = W('وفجاة', 330.59), opens = W('بيفتح', 331.07), allAt = PH('كل شيء سوا', 331.71);
  const burst = (c, T, s) => {
    ST(c, T);
    cam(c, T, s, () => {
      for (let i = 0; i < 6; i++) {
        const t0 = opens + i * 0.08; if (T < t0) continue;
        const k = E.out(seg(T, t0, t0 + 0.45)), x = lerp(960, 300 + i * 270, k), y = lerp(560, 430 + (i % 2) * 170, k), w = lerp(80, 360, k), h = w * 1.25;
        c.save(); c.globalAlpha = clamp((T - t0) / 0.1); KN.panel(c, x - w / 2, y - h / 2, w, h, { r: 14 + 8 * k });
        c.fillStyle = KN.ICONC[i % 6]; roundRect(c, x - w * 0.36, y - h * 0.4, w * 0.72, h * 0.28, 8); c.fill();
        for (let j = 0; j < 4; j++) { c.fillStyle = 'rgba(255,255,255,0.10)'; c.fillRect(x - w * 0.36, y + j * h * 0.11, w * 0.72 * (1 - j * 0.15), 8); }
        c.restore();
      }
      if (T < opens) KN.phone(c, 960, 560, 700, (sx, sy, sw, sh) => { KN.icons(c, sx, sy + 40, sw, sh - 40, { hi: 5, alpha: 0.55 }); KN.spinner(c, sx + sw / 2, sy + sh / 2, 34, T); });
    }, { z0: 1.06, z1: 1.0 });
    KN.ar(c, T, 'وفجأة', [sud], WID / 2, 180, { size: 54, color: KN.t2, wt: 400 });
    KN.ar(c, T, 'كل شي سوا', allAt, WID / 2, 930, { size: 84, wt: 700 });
  };
  // 2a · the users' theory: slow it down so people buy a new phone
  const comp = W('الشركة', 339.49), buy = PH('لحتى يشتروا جهاز جديد', 340.78);
  const theory = (c, T, s) => {
    ST(c, T);
    cam(c, T, s, () => {
      KN.phone(c, 1240, 560, 520, (sx, sy, sw, sh) => { KN.status(c, sx, sy, sw, 0.4); KN.icons(c, sx, sy + 40, sw, sh - 40, { alpha: 0.4 }); KN.spinner(c, sx + sw / 2, sy + sh / 2, 26, T); });
      if (T >= buy[1]) { const k = E.io(seg(T, buy[1], buy[1] + 0.5)); hair(c, [[1060, 560], [lerp(1060, 820, k), 560]], 0.6, KN.t2, 2, [10, 8]); }
      spawnIn(c, T, buy[2], () => {
        c.save(); c.shadowColor = KN.accent; c.shadowBlur = 50 * clamp((T - buy[2]) / 0.4); c.strokeStyle = KN.accent; c.lineWidth = 2;
        roundRect(c, 470, 300, 300, 520, 26); c.stroke(); c.restore();
        KN.phone(c, 620, 560, 440, (sx, sy, sw, sh) => { KN.status(c, sx, sy, sw, 1); KN.icons(c, sx, sy + 40, sw, sh - 40); });
      });
    });
    KN.txt(c, 'نظرية المستخدمين', WID / 2, 150, { size: 30, color: KN.t3 });
    L(c, T, 'الشركة', [comp], 300, { x: 1700, size: 50, color: KN.t2, wt: 400 });
    KN.ar(c, T, 'لحتى يشتروا جهاز جديد', buy, WID / 2, 950, { size: 70 });
  };
  // 2b · but the feeling alone is no proof
  const nop = PH('الشعور لحاله مو دليل', 342.93);
  const proof = (c, T, s) => {
    ST(c, T);
    const k = E.out(seg(T, nop[2], nop[2] + 0.5));
    c.save(); c.strokeStyle = 'rgba(255,255,255,0.12)'; c.lineWidth = 2; c.beginPath(); c.arc(WID / 2, 520, 300 + 20 * k, 0, 7); c.stroke(); c.restore();
    KN.ar(c, T, 'الشعور لحاله', nop.slice(0, 2), WID / 2, 500, { size: 120, wt: 700 });
    KN.ar(c, T, 'مو دليل', nop.slice(2), WID / 2, 650, { size: 80, color: KN.accent, wt: 600 });
  };
  // 2c · three normal reasons: phones age, apps change, batteries weaken
  const r1 = PH('الموبايلات بتقدم', 344.53), r2 = PH('والتطبيقات بتتغير', 345.86), r3 = PH('والبطارية بتضعف', 347.09);
  const reasons = (c, T, s) => {
    ST(c, T);
    const card = (i, t0, title, times, icon) => spawnIn(c, T, t0, () => {
      const x = 1290 - i * 560, y = 300, w = 480, h = 500;
      KN.panel(c, x, y, w, h);
      icon(x + w / 2, y + 190);
      arText(c, T, title, x + w / 2, y + 420, { size: 46, wt: 600, color: KN.t1, mode: 'rise', dur: 0.2, times });
    });
    card(0, r1[0], 'الموبايلات بتقدم', r1, (x, y) => {   // a calendar flipping
      const n = 2014 + Math.min(3, Math.floor((T - r1[0]) * 3));
      c.save(); c.fillStyle = KN.s3; roundRect(c, x - 110, y - 100, 220, 200, 18); c.fill(); c.fillStyle = '#3A404C'; c.fillRect(x - 110, y - 100, 220, 46); c.restore();
      mono(c, String(n), x, y + 50, { size: 56, fam: FONT.inter, wt: 600, color: KN.t1, align: 'center', track: 0 });
    });
    card(1, r2[0], 'التطبيقات بتتغير', r2, (x, y) => {   // app size growing
      const k = E.io(seg(T, r2[0], r2[1] + 0.6));
      [0.35, 0.55, 0.8].forEach((v, j) => { c.save(); c.fillStyle = KN.s3; roundRect(c, x - 120 + j * 90, y + 90 - 180, 60, 180, 10); c.fill(); c.fillStyle = '#5A6272'; const hh = 180 * v * lerp(0.6, 1.2, k); roundRect(c, x - 120 + j * 90, y + 90 - Math.min(180, hh), 60, Math.min(180, hh), 10); c.fill(); c.restore(); });
      mono(c, Math.round(lerp(80, 240, k)) + ' MB', x, y + 140, { size: 22, color: KN.t3, align: 'center' });
    });
    card(2, r3[0], 'البطارية بتضعف', r3, (x, y) => {
      const k = kf(T, [[r3[0], 1], [r3[1] + 0.6, 0.55]]);
      KN.battery(c, x - 130, y - 55, 240, 110, k, k > 0.7 ? KN.t1 : KN.t2);
    });
  };
  // 3a · 2017: the question gets much bigger
  const y17 = W('2,000', 352.7), bigger = [W('صار', 353.77), W('هالسؤال', 354.05), W('اكبر', 354.57)];
  const q2017 = (c, T, s) => {
    ST(c, T);
    const yr = T < y17 ? null : 2014 + Math.floor(clamp(seg(T, y17, y17 + 0.4)) * 3.999);
    if (yr) mono(c, String(yr), WID / 2, 560, { size: 260, fam: FONT.inter, wt: 600, color: KN.t1, align: 'center', track: -4 });
    if (T >= bigger[2]) {
      const k = E.back(seg(T, bigger[2], bigger[2] + 0.5));
      c.save(); c.translate(1500, 470); c.scale(lerp(0.4, 1.6, k), lerp(0.4, 1.6, k));
      c.strokeStyle = KN.accent; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 70, 0, 7); c.stroke();
      c.font = font(100, FONT.ar, 700); c.fillStyle = KN.accent; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('؟', 0, 6); c.restore();
    }
    KN.ar(c, T, 'صار السؤال أكبر', bigger, WID / 2, 800, { size: 64 });
  };
  // 3b · users complain: slowness on old phones
  const comp2 = PH('مستخدمين اشتكوا', 355.6), slow = W('بطء', 357.28), old = PH('باجهزة قديمة', 357.67);
  const complaints = (c, T, s) => {
    ST(c, T);
    const post = (i, t0, kw, kwt) => spawnIn(c, T, t0, () => {
      const x = 260, y = 220 + i * 260, w = 900, h = 210;
      KN.panel(c, x, y, w, h, { r: 16 });
      c.save(); c.beginPath(); c.arc(x + w - 70, y + 70, 34, 0, 7); c.fillStyle = KN.s3; c.fill(); c.restore();
      KN.phone(c, x + w - 70, y + 70, 46, null);
      for (let j = 0; j < 3; j++) { c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(x + 60 + j * 60, y + 60 + j * 40, w - 260 - j * 120, 12); }
      if (kw) arText(c, T, kw, x + w - 140, y + 150, { size: 46, wt: 700, color: KN.problem, mode: 'rise', dur: 0.2, times: kwt, align: 'right' });
    }, 40);
    post(0, comp2[0], 'بطء', [slow]);
    post(1, comp2[1], 'أجهزة قديمة', old);
    post(2, slow, null);
    L(c, T, 'مستخدمين اشتكوا', comp2, 540);
  };
  // 3c · a phone dies suddenly while the screen still shows charge
  const off = PH('تطفي فجاة', 359.81), scr = W('الشاشة', 361.21), charge = PH('في شحن', 362.53);
  const dies = (c, T, s) => {
    ST(c, T);
    const isOff = T >= off[0], k = seg(T, off[0], off[0] + 0.25);
    cam(c, T, s, () => {
      const P = KN.phone(c, 620, 560, 820, (sx, sy, sw, sh) => {
        KN.status(c, sx, sy, sw, 0.31); KN.icons(c, sx, sy + 40, sw, sh - 40);
        if (isOff) { c.fillStyle = `rgba(0,0,0,${clamp(k * 1.4)})`; c.fillRect(sx, sy, sw, sh); if (k < 1) { c.fillStyle = `rgba(255,255,255,${0.6 * (1 - k)})`; c.fillRect(sx, sy + sh / 2 - 2 + sh * 0.5 * (1 - k) * 0, sw, 3); } }
      });
      if (T >= scr) {   // the frozen reading, magnified
        const a = clamp((T - scr) / 0.25);
        c.save(); c.globalAlpha = a; hair(c, [[P.sx + P.sw - 50, P.sy + 26], [1120, 330]], 0.5, KN.t2, 1.5, [6, 6]); c.restore();
        spawnIn(c, T, scr, () => { KN.panel(c, 1120, 230, 420, 200); mono(c, '31%', 1200, 360, { size: 84, fam: FONT.inter, wt: 600, color: KN.t1 }); KN.battery(c, 1380, 300, 110, 52, 0.31, KN.t1); });
      }
    }, { z0: 1.0, z1: 1.04 });
    L(c, T, 'تطفي فجأة', off, 620, { color: KN.problem, size: 72, wt: 700 });
    L(c, T, 'لسه في شحن', [scr, ...charge], 820, { size: 56, color: KN.t1 });
  };
  // 4a · people changed the battery and the phone got faster
  const chg = [W('غيروا', 367.06), W('بطارية', 367.58)], better = PH('تحسن بالاداء', 369.31);
  const swap = (c, T, s) => {
    ST(c, T);
    cam(c, T, s, () => {
      // the phone opened: outline only, battery bay
      c.save(); c.strokeStyle = 'rgba(242,244,247,0.35)'; c.lineWidth = 2; roundRect(c, 300, 180, 400, 760, 60); c.stroke();
      c.setLineDash([6, 8]); roundRect(c, 370, 330, 260, 470, 16); c.stroke(); c.restore();
      const outK = E.io(seg(T, chg[0], chg[0] + 0.5)), inK = E.out(seg(T, chg[1], chg[1] + 0.55));
      const cell = (x, y, col, worn) => { c.save(); c.fillStyle = KN.s2; roundRect(c, x - 120, y - 225, 240, 450, 14); c.fill(); c.strokeStyle = col; c.lineWidth = 3; roundRect(c, x - 120, y - 225, 240, 450, 14); c.stroke(); KN.battery(c, x - 60, y - 22, 110, 44, worn ? 0.35 : 1, col); c.restore(); };
      cell(lerp(500, -700, outK), 565, KN.problem, true);
      if (T >= chg[1]) cell(lerp(-200, 500, inK), 565, KN.t1, false);
      // performance meter
      KN.panel(c, 860, 360, 520, 300, { r: 18 });
      const p = kf(T, [[better[0], 0.38], [better[0] + 0.6, 0.95, E.back]]);
      KN.bar(c, 910, 520, 420, 22, T >= better[0] ? p : 0.38, T >= better[0] ? KN.accent : KN.problem);
      KN.txt(c, 'الأداء', 1330, 470, { align: 'right', size: 30 });
    }, { cx: 840 });
    L(c, T, 'غيّروا البطارية', chg, 300);
    L(c, T, 'تحسّن بالأداء', better, 860, { color: KN.accent });
  };
  // 4b · John Poole, founder of the company behind Geekbench
  const jp = PH('جون بول', 371.73), founder = PH('مؤسس الشركة', 372.53), prog = W('برنامج', 374.56);
  const poole = (c, T, s) => {
    ST(c, T);
    cam(c, T, s, () => spawnIn(c, T, jp[0] - 0.4, () => {
      KN.panel(c, 460, 280, 1000, 480, { r: 22 });
      KN.avatar(c, 1290, 520, 120);
      arText(c, T, 'جون بول', 1110, 500, { size: 96, wt: 700, color: KN.t1, mode: 'rise', dur: 0.2, times: jp, align: 'right' });
      arText(c, T, 'مؤسس الشركة', 1110, 590, { size: 44, wt: 400, color: KN.t2, mode: 'rise', dur: 0.2, times: founder, align: 'right' });
      mono(c, 'JOHN POOLE  ·  PRIMATE LABS', 520, 340, { size: 16, color: KN.t3, track: 2.5, T, t0: jp[0], dur: 0.4 });
      if (T >= prog) { const sp = KN.spawn(T, prog); c.save(); c.globalAlpha = sp.a; c.fillStyle = KN.s3; roundRect(c, 560, 650, 330, 64, 32); c.fill(); c.restore(); mono(c, 'Geekbench', 725, 693, { size: 28, fam: FONT.inter, wt: 600, color: KN.accent, align: 'center', track: 0, alpha: sp.a }); }
    }));
  };
  // 4c · the benchmark app running
  const bench = PH('اختبار الاداء', 375.0), gb = W('جيك', 376.29);
  const running = (c, T, s) => {
    ST(c, T);
    cam(c, T, s, () => {
      KN.panel(c, 560, 200, 800, 680, { title: 'GEEKBENCH 4  ·  CPU' });
      const k = E.io(seg(T, bench[0], s.t1 + 0.6));
      KN.ring(c, 960, 560, 190, k, KN.accent, 16);
      mono(c, Math.round(k * 100) + '%', 960, 590, { size: 80, fam: FONT.inter, wt: 600, color: KN.t1, align: 'center', track: 0 });
    }, { z0: 1.05, z1: 1.0 });
    L(c, T, 'اختبار الأداء', bench, 380, { size: 56 });
    if (T >= gb) mono(c, 'Geekbench', RX, 520, { size: 48, fam: FONT.inter, wt: 600, color: KN.accent, align: 'right', track: 0, alpha: clamp((T - gb) / 0.15) });
  };
  // 5a · the score: below what was expected
  const less = PH('اقل من المتوقع', 382.23);
  const lower = (c, T, s) => {
    ST(c, T);
    KN.panel(c, 300, 300, 1320, 420, { r: 22 });
    const exp = 1000, got = 1000 * E.out(seg(T, s.t0, less[0])) * 0.58;
    c.save(); c.setLineDash([10, 8]); c.strokeStyle = KN.t2; c.lineWidth = 2; roundRect(c, 400, 400, exp, 56, 28); c.stroke(); c.restore();
    KN.txt(c, 'المتوقع', 1520, 380, { align: 'right', size: 30 });
    c.save(); c.fillStyle = T >= less[0] ? KN.problem : KN.t2; if (T >= less[0]) { c.shadowColor = KN.problem; c.shadowBlur = 18; } roundRect(c, 400, 560, Math.max(56, got), 56, 28); c.fill(); c.restore();
    KN.txt(c, 'النتيجة', 1520, 540, { align: 'right', size: 30 });
    if (T >= less[0]) hair(c, [[400 + got, 540], [400 + got, 640]], 0.8, KN.problem, 2);
    KN.ar(c, T, 'أقل من المتوقع', less, WID / 2, 880, { size: 72, color: KN.problem, wt: 700 });
  };
  // 5c · he went to the numbers: iPhone test results
  const nums = W('الارقام', 387.04), res = PH('نتائج اختبارات اجهزة ايفون', 388.11);
  const table = (c, T, s) => {
    ST(c, T);
    cam(c, T, s, () => {
      KN.panel(c, 200, 160, 1000, 780, { r: 18 });
      ['iPhone 6', 'iPhone 6s', 'iPhone 7'].forEach((m, j) => mono(c, m, 290 + j * 320, 230, { size: 22, fam: FONT.inter, wt: 600, color: KN.t2 }));
      c.fillStyle = 'rgba(255,255,255,0.06)'; c.fillRect(200, 260, 1000, 1);
      const r = rng(31), n = Math.floor(clamp(seg(T, nums, s.t1)) * 13);
      for (let i = 0; i < 13; i++) {
        const v = [1500 + r() * 700, 1700 + r() * 900, 2200 + r() * 1300].map(Math.round);
        if (i >= n) continue;
        v.forEach((x, j) => mono(c, String(x), 290 + j * 320, 310 + i * 48, { size: 24, color: i === n - 1 ? KN.t1 : KN.t3 }));
      }
    }, { cx: 700, z0: 1.0, z1: 1.05 });
    L(c, T, 'الأرقام', [nums], 420, { size: 110, wt: 700, color: KN.accent });
    L(c, T, 'نتائج اختبارات', res.slice(0, 2), 580, { size: 50 });
    L(c, T, 'أجهزة آيفون', res.slice(2), 680, { size: 50, color: KN.t2, wt: 400 });
  };
  // 5d · comparing iOS versions
  const diff = [W('الفرق', 390.81), W('بين', 391.31), W('اصدارات', 391.59), W('نظام', 393.01), W('التشغيل', 393.37)], diffd = W('مختلفة', 392.23);
  const versions = (c, T, s) => {
    ST(c, T);
    const col = (i, t0, v) => spawnIn(c, T, t0, () => {
      const x = 1330 - i * 470, y = 240;
      KN.panel(c, x, y, 410, 440, { r: 18 });
      mono(c, v, x + 205, y + 70, { size: 30, fam: FONT.inter, wt: 600, color: KN.t1, align: 'center', track: 0 });
      const r = rng(5 + i);
      for (let j = 0; j < 40; j++) { c.save(); c.globalAlpha = 0.7; c.fillStyle = KN.t2; c.beginPath(); c.arc(x + 40 + r() * 330, y + 140 + r() * 260, 4, 0, 7); c.fill(); c.restore(); }
    });
    col(0, s.t0, 'iOS 10.2'); col(1, diff[2], 'iOS 10.2.1'); col(2, diffd, 'iOS 11.2');
    KN.ar(c, T, 'الفرق بين إصدارات نظام التشغيل', diff, WID / 2, 860, { size: 62 });
  };
  // 6a · the results start to gather in groups (dots -> clusters, same x as the next chart)
  const PEAKS = [[1460, 0.4], [1190, 0.26], [880, 0.2], [600, 0.14]];   // x of each cluster/peak, share of dots
  const DOTS = (() => { const r = rng(9), out = []; let acc = 0; PEAKS.forEach(([x, sh], pi) => { const n = Math.round(sh * 260); for (let i = 0; i < n; i++) out.push({ x0: 260 + r() * 1400, y0: 200 + r() * 560, x1: x + (r() - 0.5) * 120 * (1 + r()), y1: 760 - Math.pow(r(), 0.7) * 380 * sh * 2.2, p: pi, d: r() * 0.4 }); }); return out; })();
  const data = W('البيانات', 401.01), gather = [W('النتائج', 403.19), W('عم', 403.75), W('تتجمع', 403.91)];
  const dots = (c, T, s) => {
    ST(c, T);
    DOTS.forEach((d, i) => {
      const a = clamp((T - data - (i / DOTS.length) * 0.8) / 0.15); if (a <= 0) return;
      const k = E.io(seg(T, gather[2] + d.d * 0.5, gather[2] + d.d * 0.5 + 0.55));
      c.save(); c.globalAlpha = a * 0.85; c.fillStyle = KN.t2; c.beginPath(); c.arc(lerp(d.x0, d.x1, k), lerp(d.y0, d.y1, k), 4, 0, 7); c.fill(); c.restore();
    });
    hair(c, [[240, 780], [1680, 780]], 0.3);
    L(c, T, 'النتائج عم تتجمع', gather, 160, { size: 58 });
  };
  // 6b · histogram: lower peaks appear after certain updates
  const lvl = [W('اداء', 405.18), W('اقل', 405.74)], after = PH('بعد تحديثات معينة', 406.21), lvlS = W('مستويات', 404.55);
  const histo = (c, T, s) => {
    ST(c, T);
    cam(c, T, s, () => {
      hair(c, [[240, 780], [1680, 780]], 0.4);
      [1000, 1500, 2000, 2500].forEach((v, i) => mono(c, String(v), 600 + i * 287, 820, { size: 18, color: KN.t3, align: 'center' }));
      mono(c, 'SINGLE-CORE SCORE', 240, 860, { size: 15, color: KN.t3, track: 2.5 });
      PEAKS.forEach(([x, sh], i) => {
        const low = i > 0, t0 = low ? lvl[0] + (i - 1) * 0.18 : s.t0, k = E.out(seg(T, t0, t0 + 0.5)), h = 520 * sh * 2 * k;
        if (k <= 0) return;
        const col = low && T >= lvl[1] ? KN.problem : KN.t2;
        c.save(); c.fillStyle = col; c.globalAlpha = 0.85; if (col === KN.problem) { c.shadowColor = col; c.shadowBlur = 14; }
        c.beginPath(); c.moveTo(x - 110, 780); c.bezierCurveTo(x - 50, 780, x - 40, 780 - h, x, 780 - h); c.bezierCurveTo(x + 40, 780 - h, x + 50, 780, x + 110, 780); c.fill(); c.restore();
      });
      if (T >= lvlS) hair(c, [[1460, 230], [1460, 760]], 0.35, KN.t2, 1.5, [6, 6]);
      KN.txt(c, 'الطبيعي', 1460, 210, { size: 26, color: KN.t3 });
      const tag = (x, y, str, t0) => spawnIn(c, T, t0, () => { c.save(); c.fillStyle = KN.s2; roundRect(c, x - 95, y - 34, 190, 50, 25); c.fill(); c.strokeStyle = KN.problem; c.lineWidth = 1.5; roundRect(c, x - 95, y - 34, 190, 50, 25); c.stroke(); c.restore(); mono(c, str, x, y, { size: 22, fam: FONT.inter, wt: 600, color: KN.t1, align: 'center', track: 0 }); });
      tag(1190, 330, 'iOS 10.2.1', after[1]); tag(740, 250, 'iOS 11.2', after[2]);
    }, { z0: 1.0, z1: 1.04 });
    L(c, T, 'أداء أقل', lvl, 160, { size: 58, color: KN.problem });
    KN.ar(c, T, 'بعد تحديثات معينة', after, WID / 2, 960, { size: 52, color: KN.t1 });
  };
  // 6c · a pattern, not one user's feeling or one broken phone
  const patt = [W('النمط', 408.16), W('اوضح', 409.12)], one = [W('من', 409.52), W('بشعور', 410.71), W('مستخدم', 411.51)];
  const pattern = (c, T, s) => {
    ST(c, T);
    const cols = 14, rows = 6, r = rng(44);
    cam(c, T, s, () => {
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const x = 230 + i * 76, y = 270 + j * 108, hit = r() < 0.45, wave = patt[0] + (cols - i) * 0.04 + j * 0.03;
        const lit = hit && T >= wave, single = i === 3 && j === 2;
        c.save(); c.globalAlpha = T >= one[2] && !single ? 0.35 : 1;
        c.strokeStyle = single && T >= one[2] ? KN.t1 : 'rgba(242,244,247,0.3)'; c.lineWidth = single && T >= one[2] ? 2.5 : 1.5; roundRect(c, x, y, 40, 78, 7); c.stroke();
        if (lit) { c.fillStyle = KN.problem; c.fillRect(x + 9, y + 50, 22, 6); }
        c.restore();
      }
    }, { cx: 960, z0: 1.0, z1: 1.05 });
    L(c, T, 'النمط أوضح', patt, 440, { size: 76, wt: 700 });
    L(c, T, 'من شعور مستخدم', one, 580, { size: 48, color: KN.t2, wt: 400 });
  };
  // 7a · end of 2017: he published his analysis
  const pub = PH('نشر تحليله', 417.51);
  const article = (c, T, s) => {
    ST(c, T);
    cam(c, T, s, () => spawnIn(c, T, s.t0, () => {
      KN.panel(c, 380, 170, 900, 760, { r: 18 });
      mono(c, 'GEEKBENCH BLOG  ·  DEC 18, 2017', 440, 240, { size: 16, color: KN.t3, track: 2.5 });
      mono(c, 'iPhone Performance and Battery Age', 440, 310, { size: 38, fam: FONT.inter, wt: 600, color: KN.t1, track: 0 });
      for (let j = 0; j < 4; j++) { c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(440, 370 + j * 34, 780 - j * 90, 12); }
      c.save(); c.fillStyle = KN.s3; roundRect(c, 440, 540, 780, 330, 12); c.fill(); c.restore();
      PEAKS.forEach(([x, sh], i) => { const xx = 440 + (x - 240) / 1440 * 780, h = 260 * sh * 2; c.save(); c.fillStyle = i ? KN.problem : KN.t2; c.globalAlpha = 0.8; c.beginPath(); c.moveTo(xx - 60, 850); c.bezierCurveTo(xx - 25, 850, xx - 20, 850 - h, xx, 850 - h); c.bezierCurveTo(xx + 20, 850 - h, xx + 25, 850, xx + 60, 850); c.fill(); c.restore(); });
    }, 60), { z0: 1.0, z1: 1.06, cx: 830, cy: 520 });
    L(c, T, 'نشر تحليله', pub, 540, { size: 72, wt: 700 });
  };
  // 7b · the system limits performance when battery health drops below a level
  const limits = PH('النظام صار يحد من الاداء', 419.55), when = [W('لما', 421.66), W('البطارية', 422.41), W('تنزل', 423.44), W('تحت', 423.88), W('مستوى', 424.16), W('معين', 424.68)];
  const throttle = (c, T, s) => {
    ST(c, T);
    cam(c, T, s, () => {
      // battery health column (right)
      KN.panel(c, 900, 170, 300, 720, { r: 18 });
      const hpc = kf(T, [[when[0], 0.96], [when[3], 0.74, E.io]]), below = hpc < 0.8;
      c.save(); c.fillStyle = KN.s3; roundRect(c, 990, 260, 120, 540, 16); c.fill();
      c.fillStyle = below ? KN.problem : KN.t2; const hh = 540 * hpc; roundRect(c, 990, 800 - hh, 120, hh, 16); c.fill(); c.restore();
      const ty = 800 - 540 * 0.8; if (T >= when[4]) hair(c, [[930, ty], [1170, ty]], 0.9, KN.accent, 2, [8, 6]);
      mono(c, Math.round(hpc * 100) + '%', 1050, 240, { size: 26, fam: FONT.inter, wt: 600, color: KN.t1, align: 'center', track: 0 });
      KN.txt(c, 'البطارية', 1050, 860, { size: 28 });
      // performance column (left), capped once the battery is under the line
      KN.panel(c, 520, 170, 300, 720, { r: 18 });
      const cap = below ? lerp(1, 0.55, E.out(seg(T, when[3], when[3] + 0.5))) : 1, perf = Math.min(0.92 + 0.04 * Math.sin(T * 5), cap);
      c.save(); c.fillStyle = KN.s3; roundRect(c, 610, 260, 120, 540, 16); c.fill();
      c.fillStyle = below ? KN.problem : KN.accent; roundRect(c, 610, 800 - 540 * perf, 120, 540 * perf, 16); c.fill(); c.restore();
      if (T >= limits[3]) { const cy = 800 - 540 * cap; c.save(); c.globalAlpha = clamp((T - limits[3]) / 0.2); c.fillStyle = KN.t1; c.fillRect(590, cy - 3, 160, 6); c.restore(); }
      KN.txt(c, 'الأداء', 670, 860, { size: 28 });
    }, { cx: 1060, z0: 1.0, z1: 1.04 });
    L(c, T, 'النظام صار يحد من الأداء', limits, 330, { size: 52 });
    L(c, T, 'لما البطارية تنزل تحت مستوى معين', when, 760, { size: 40, color: KN.t2, wt: 400 });
  };
  // 8 · Apple: to lower the chance of a sudden shutdown
  const lowr = [W('لتقليل', 431.46), W('احتمالات', 432.22)], shut = [W('انه', 433.53), W('ينطفي', 433.93), W('فجاة', 435.77)];
  const gauge = (c, T, s) => {
    ST(c, T);
    const v = kf(T, [[lowr[0], 0.86], [lowr[1] + 0.4, 0.18, E.io]]), x = 760, y = 700, R = 360;
    cam(c, T, s, () => {
      KN.panel(c, x - 470, y - 470, 940, 640, { r: 22, title: 'APPLE STATEMENT  ·  DEC 2017' });
      c.save(); c.lineWidth = 34; c.lineCap = 'butt';
      for (let i = 0; i < 40; i++) { const a0 = Math.PI + i / 40 * Math.PI, a1 = a0 + Math.PI / 40 - 0.012; c.strokeStyle = i > 28 ? 'rgba(255,75,75,0.55)' : 'rgba(255,255,255,0.08)'; c.beginPath(); c.arc(x, y, R, a0, a1); c.stroke(); }
      c.restore();
      const an = Math.PI + v * Math.PI, red = v > 0.7;
      c.save(); c.strokeStyle = red ? KN.problem : KN.t1; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(an) * (R - 60), y + Math.sin(an) * (R - 60)); c.stroke();
      c.fillStyle = KN.t1; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill(); c.restore();
      KN.txt(c, 'احتمال الانطفاء المفاجئ', x, y + 90, { size: 30, color: KN.t3 });
    }, { cx: 860, z0: 1.0, z1: 1.04 });
    L(c, T, 'لتقليل احتمال', lowr, 420, { size: 60 });
    L(c, T, 'إنه ينطفي فجأة', shut, 540, { size: 52, color: KN.t2, wt: 400 });
  };
  // 9b · the old battery cannot give the power the phone needs at a peak moment
  const same = PH('نفس القوة', 442.49), peak = PH('بلحظة ضغط', 445.58);
  const demand = (c, T, s) => {
    ST(c, T);
    const capY = 520, x0 = 220, x1 = 1600;
    cam(c, T, s, () => {
      hair(c, [[x0, 800], [x1, 800]], 0.35);
      hair(c, [[x0, capY], [x1, capY]], 0.9, KN.accent, 2.5);
      KN.txt(c, 'قدرة البطارية القديمة', x1, capY - 24, { size: 28, align: 'right', color: KN.accent });
      const f = u => { const sp = Math.exp(-Math.pow((u - 0.72) / 0.05, 2)); return 700 - 90 * noise1(u * 14, 3) - sp * 330 * clamp((T - peak[1]) / 0.25); };
      const k = clamp(seg(T, s.t0, s.t1 - 0.3)), n = 240;
      c.save(); c.lineWidth = 4; c.lineJoin = 'round'; c.strokeStyle = KN.t1; c.beginPath();
      for (let i = 0; i <= n * k; i++) { const u = i / n, X = lerp(x0, x1, u), Y = f(u); i ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke(); c.restore();
      if (T >= peak[1]) { const X = lerp(x0, x1, 0.72); c.save(); c.globalAlpha = clamp((T - peak[1]) / 0.2); c.fillStyle = 'rgba(255,75,75,0.14)'; c.fillRect(X - 90, f(0.72) - 20, 180, capY - f(0.72) + 20); c.strokeStyle = KN.problem; c.lineWidth = 2; c.strokeRect(X - 90, f(0.72) - 20, 180, capY - f(0.72) + 20); c.restore(); }
      KN.txt(c, 'اللي بيحتاجه الجهاز', x0 + 340, 860, { size: 28, color: KN.t2 });
    }, { cx: 910, z0: 1.0, z1: 1.04 });
    L(c, T, 'نفس القوة', same, 230, { size: 60 });
    L(c, T, 'بلحظة ضغط', peak, 330, { size: 60, color: KN.problem, wt: 700 });
  };
  // 9c · like a full water tank with a pipe that no longer lets enough through
  const tank = PH('خزان مي', 448.57), pipe = [W('الانبوب', 449.54), W('ما', 450.14), W('عاد', 450.22), W('يمرر', 450.38)], fast = W('بسرعة', 451.81);
  const WATER = '#6F8FB8';
  const water = (c, T, s) => {
    ST(c, T);
    cam(c, T, s, () => {
      const tx = 380, ty = 170, tw = 360, th = 440, lvl = 0.82;
      c.save(); c.fillStyle = 'rgba(111,143,184,0.35)'; c.fillRect(tx, ty + th * (1 - lvl) + Math.sin(T * 3) * 4, tw, th * lvl); c.restore();
      c.save(); c.strokeStyle = 'rgba(242,244,247,0.55)'; c.lineWidth = 3; c.beginPath(); c.moveTo(tx, ty); c.lineTo(tx, ty + th); c.lineTo(tx + tw, ty + th); c.lineTo(tx + tw, ty); c.stroke(); c.restore();
      const narrow = E.io(seg(T, pipe[1], pipe[3] + 0.4)), pw = lerp(44, 10, narrow), py = ty + th - 60;
      c.save(); c.fillStyle = T >= pipe[1] ? KN.problem : 'rgba(242,244,247,0.55)'; c.fillRect(tx + tw, py - pw / 2 - 3, 560, pw + 6); c.fillStyle = 'rgba(111,143,184,0.8)'; c.fillRect(tx + tw, py - pw / 2, 560, pw); c.restore();
      if (T >= pipe[0] && T < pipe[1] + 0.2) { c.save(); c.globalAlpha = 0.6; c.strokeStyle = KN.accent; c.lineWidth = 2; c.strokeRect(tx + tw - 10, py - 40, 580, 80); c.restore(); }
      // drops at the end of the pipe: fewer once narrowed
      const rate = lerp(10, 2, narrow); for (let i = 0; i < rate; i++) { const p = ((T * 1.6) + i / rate) % 1; c.save(); c.fillStyle = WATER; c.globalAlpha = 1 - p; c.beginPath(); c.arc(tx + tw + 575, py + p * 200, 7, 0, 7); c.fill(); c.restore(); }
      // the device needs a fast fill: dashed target cup
      c.save(); c.setLineDash([8, 8]); c.strokeStyle = 'rgba(242,244,247,0.4)'; c.lineWidth = 2; c.strokeRect(tx + tw + 500, py + 220, 150, 150); c.restore();
      const fill = clamp(seg(T, s.t0, s.t1)) * (1 - 0.7 * narrow) * 0.6; c.save(); c.fillStyle = 'rgba(111,143,184,0.6)'; c.fillRect(tx + tw + 502, py + 368 - 146 * fill, 146, 146 * fill); c.restore();
    }, { cx: 820, z0: 1.0, z1: 1.04 });
    L(c, T, 'خزان مي', tank, 260, { size: 64 });
    L(c, T, 'الأنبوب ما عاد يمرر', pipe, 380, { size: 52, color: KN.problem });
    L(c, T, 'بسرعة', [fast], 480, { size: 46, color: KN.t2, wt: 400 });
  };
  // 9d · the system trims what the phone asks for so it does not die
  const trim = [W('بيخفف', 454.0), W('المتطلبات', 455.3)], noDie = PH('لحتى ما يطفي فجاة', 457.0);
  const trims = (c, T, s) => {
    ST(c, T);
    const capY = 480, base = 820, H = [0.55, 0.9, 0.4, 1.0, 0.7, 0.95, 0.5, 0.8];
    cam(c, T, s, () => {
      hair(c, [[200, capY], [1640, capY]], 0.9, KN.accent, 2.5);
      KN.txt(c, 'قدرة البطارية', 1640, capY - 24, { size: 26, align: 'right', color: KN.accent });
      H.forEach((h0, i) => {
        const top = base - h0 * 520, over = top < capY, t0 = trim[0] + i * ((trim[1] - trim[0]) / 7);
        const k = over ? E.io(seg(T, t0, t0 + 0.4)) : 0, y = lerp(top, capY + 12, k);
        c.save(); c.fillStyle = over && k < 1 ? KN.problem : '#5A6272'; if (over && k >= 1) c.fillStyle = KN.t2;
        roundRect(c, 240 + i * 150, y, 100, base - y, 10); c.fill(); c.restore();
      });
      if (T >= noDie[0]) spawnIn(c, T, noDie[0], () => KN.phone(c, 1600, 680, 300, (sx, sy, sw, sh) => { KN.status(c, sx, sy, sw, 0.3); KN.icons(c, sx, sy + 30, sw, sh - 30); }));
    }, { cx: 900, z0: 1.0, z1: 1.03 });
    L(c, T, 'بيخفف المتطلبات', trim, 230, { size: 60 });
    KN.ar(c, T, 'لحتى ما يطفي فجأة', noDie, 760, 960, { size: 50, color: KN.t1 });
  };
  // 10a · it shows when opening apps
  const openA = PH('بفتح التطبيقات', 463.5);
  const launch = (c, T, s) => {
    ST(c, T);
    KN.panel(c, 260, 300, 1400, 400, { r: 22 });
    const row = (y, label, len, col, t0) => { KN.txt(c, label, 1580, y + 12, { align: 'right', size: 32 }); const k = E.lin(seg(T, t0, t0 + len)); c.save(); c.fillStyle = KN.s3; roundRect(c, 340, y - 14, 1000, 28, 14); c.fill(); c.fillStyle = col; roundRect(c, 340, y - 14, Math.max(28, 1000 * k), 28, 14); c.fill(); c.restore(); };
    row(420, 'بطارية جديدة', 0.5, KN.t2, openA[0]);
    row(580, 'بطارية قديمة', 2.6, KN.problem, openA[0]);
    KN.ar(c, T, 'بفتح التطبيقات', openA, WID / 2, 880, { size: 72 });
  };
  // 10b · in how smooth things move, and the phone's speed overall
  const smooth = PH('بسلاسة الحركة', 466.2), overall = [W('اداء', 468.11), W('الجهاز', 468.51), W('بشكل', 468.87), W('عام', 469.23)];
  const stutter = (c, T, s) => {
    ST(c, T);
    cam(c, T, s, () => {
      KN.panel(c, 200, 230, 1100, 600, { r: 18, title: 'FRAME TIME' });
      const n = 90, k = clamp(seg(T, s.t0, s.t1));
      for (let i = 0; i < n * k; i++) {
        const r = rng(i * 3 + 1), bad = T >= smooth[1] && i > n * 0.35 && r() < 0.22, h = bad ? 120 + r() * 180 : 50 + r() * 14;
        c.fillStyle = bad ? KN.problem : '#5A6272'; c.fillRect(250 + i * 11.5, 780 - h, 7, h);
      }
      hair(c, [[240, 720], [1260, 720]], 0.5, KN.t2, 1.5, [6, 6]);
    }, { cx: 960 });
    L(c, T, 'بسلاسة الحركة', smooth, 380, { size: 60 });
    L(c, T, 'أداء الجهاز بشكل عام', overall, 520, { size: 44, color: KN.t2, wt: 400 });
  };
  // 10c · so yes: the throttling existed
  const thr = [W('تقييد', 470.69), W('الاداء', 471.21)], existed = [W('كان', 471.81), W('موجود', 472.01)];
  const yes = (c, T, s) => {
    ST(c, T);
    KN.ar(c, T, 'تقييد الأداء', thr, WID / 2 + 120, 520, { size: 120, wt: 700 });
    KN.ar(c, T, 'كان موجود', existed, WID / 2 + 120, 660, { size: 64, color: KN.t2, wt: 400 });
    if (T >= existed[1]) {   // a flat tick drawn once
      const k = E.out(seg(T, existed[1], existed[1] + 0.35)), P = [[470, 560], [530, 620], [650, 470]], seg1 = Math.min(1, k * 2), seg2 = clamp(k * 2 - 1);
      c.save(); c.strokeStyle = KN.accent; c.lineWidth = 12; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(...P[0]); c.lineTo(lerp(P[0][0], P[1][0], seg1), lerp(P[0][1], P[1][1], seg1)); if (seg2 > 0) c.lineTo(lerp(P[1][0], P[2][0], seg2), lerp(P[1][1], P[2][1], seg2)); c.stroke(); c.restore();
    }
  };
  // 11a · the big problem: the information never reached the user
  const prob = [W('المشكلة', 480.41), W('الكبيرة', 480.89)], info = [W('بالمعلومة', 481.83), W('ما', 482.95), W('وصلت', 483.15)];
  const notReached = (c, T, s) => {
    ST(c, T);
    cam(c, T, s, () => {
      KN.panel(c, 1180, 380, 400, 300, { r: 18 });
      KN.battery(c, 1290, 470, 150, 64, 0.3, KN.problem);
      KN.txt(c, 'السبب: البطارية', 1380, 620, { size: 32, color: KN.t1 });
      KN.phone(c, 420, 540, 640, (sx, sy, sw, sh) => {
        KN.status(c, sx, sy, sw, 0.3); KN.icons(c, sx, sy + 40, sw, sh - 40, { alpha: 0.5 });
        c.save(); c.setLineDash([6, 6]); c.strokeStyle = 'rgba(242,244,247,0.45)'; c.lineWidth = 2; roundRect(c, sx + 14, sy + 50, sw - 28, 90, 14); c.stroke(); c.restore();
      });
      // the message travels, then fades and stops half way
      if (T >= info[0]) {
        const k = E.out(seg(T, info[0], info[2])), x = lerp(1170, 760, k), a = 1 - E.in(seg(T, info[2], info[2] + 0.5));
        hair(c, [[1170, 530], [x, 530]], 0.6 * a, KN.t2, 2, [10, 8]);
        c.save(); c.globalAlpha = a; c.fillStyle = KN.accent; roundRect(c, x - 40, 505, 80, 50, 10); c.fill(); c.restore();
        if (T >= info[2]) { c.save(); c.globalAlpha = clamp((T - info[2]) / 0.2); c.strokeStyle = KN.problem; c.lineWidth = 4; c.beginPath(); c.moveTo(760, 490); c.lineTo(760, 570); c.stroke(); c.restore(); }
      }
    }, { cx: 900, z0: 1.0, z1: 1.04 });
    L(c, T, 'المشكلة الكبيرة', prob, 210, { size: 56, color: KN.t2, wt: 400 });
    KN.ar(c, T, 'المعلومة ما وصلت', info, WID / 2, 950, { size: 68 });
  };
  // 11b · decision tree: knows -> changes the battery / does not know -> thinks the whole phone is old
  const isBatt = [W('المشكلة', 486.83), W('بطارية', 487.36)], change = [W('بتغيير', 488.52), W('البطارية', 489.09)];
  const notKnow = [W('ما', 490.01), W('بيعرف', 490.17)], oldAll = [W('الجهاز', 491.73), W('كله', 492.09), W('صار', 492.33), W('قديم', 492.53)];
  const tree = (c, T, s) => {
    ST(c, T);
    const pan = E.io(seg(T, notKnow[0] - 0.3, notKnow[0] + 0.4));
    withCam(c, lerp(1180, 740, pan), 560, 1.05, () => {
      const node = (x, y, str, times, col = KN.t1, w = 520) => { if (T < (Array.isArray(times) ? times[0] : times)) return; spawnIn(c, T, Array.isArray(times) ? times[0] : times, () => { KN.panel(c, x - w / 2, y - 70, w, 130, { r: 18 }); arText(c, T, str, x, y + 18, { size: 46, wt: 600, color: col, mode: 'rise', dur: 0.2, times }); }); };
      const edge = (a, b, t0) => { if (T < t0) return; const k = E.io(seg(T, t0, t0 + 0.35)); hair(c, [a, [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]], 0.55, KN.t2, 2); };
      node(960, 220, 'الجهاز بطيء', s.t0, KN.t1, 420);
      edge([1000, 290], [1300, 420], isBatt[0]); edge([920, 290], [620, 420], notKnow[0]);
      node(1320, 490, 'المشكلة بطارية', isBatt); node(1320, 780, 'تغيير البطارية', change, KN.accent);
      edge([1320, 560], [1320, 710], change[0]);
      node(600, 490, 'ما بيعرف', notKnow); node(600, 780, 'الجهاز كله صار قديم', oldAll, KN.problem, 600);
      edge([600, 560], [600, 710], oldAll[0]);
    });
  };
  // 12a · lawsuits in different countries
  const suits = [W('دعاوي', 498.92), W('وقضايا', 499.43)], lands = [W('ببلدان', 499.95), W('مختلفة', 500.59)], push = W('ودفعة', 501.09);
  const lawsuits = (c, T, s) => {
    ST(c, T);
    const C = ['أمريكا', 'كندا', 'فرنسا', 'إيطاليا', 'كوريا الجنوبية'], times = [suits[0], suits[1], lands[0], lands[1], push];
    cam(c, T, s, () => C.forEach((n, i) => spawnIn(c, T, times[i], () => {
      const x = 1180 - (i % 3) * 400 - (i >= 3 ? -200 : 0), y = 280 + Math.floor(i / 3) * 300;
      KN.panel(c, x, y, 360, 240, { r: 18 });
      c.save(); c.strokeStyle = 'rgba(242,244,247,0.35)'; c.lineWidth = 2; roundRect(c, x + 270, y + 40, 52, 66, 6); c.stroke();
      for (let j = 0; j < 3; j++) c.fillRect(x + 280, y + 56 + j * 14, 32, 2); c.restore();
      KN.txt(c, n, x + 320, y + 180, { size: 40, wt: 600, color: KN.t1, align: 'right' });
    })), { z0: 1.03, z1: 1.0, cx: 960 });
    KN.ar(c, T, 'دعاوى وقضايا', suits, WID / 2, 150, { size: 64 });
    KN.ar(c, T, 'ببلدان مختلفة', lands, WID / 2, 960, { size: 52, color: KN.t2, wt: 400 });
  };
  // 12c · class settlement (USA, 2020): up to 500 million dollars, limited conditions
  const m500 = [W('لخمسمية', 509.59), W('1,000,000$', 510.31)], terms = PH('ضمن شروط محدودة', 512.7);
  const settlement = (c, T, s) => {
    ST(c, T);
    cam(c, T, s, () => {
      KN.panel(c, 330, 200, 1260, 620, { r: 24 });
      KN.txt(c, 'تسوية جماعية  ·  أمريكا  ·  2020', 1530, 280, { size: 32, align: 'right', color: KN.t2 });
      KN.txt(c, 'لحد', 1530, 470, { size: 40, align: 'right', color: KN.t3 });
      if (T >= m500[0]) {
        const k = E.out(seg(T, m500[0], m500[1] + 0.3)), v = Math.round(500e6 * k / 1e6) * 1e6;
        mono(c, '$' + v.toLocaleString('en-US'), 960, 600, { size: 150, fam: FONT.inter, wt: 700, color: T >= m500[1] ? KN.accent : KN.t1, align: 'center', track: -2 });
      }
      if (T >= terms[0]) { c.save(); c.globalAlpha = clamp((T - terms[0]) / 0.2) * 0.6; c.fillStyle = KN.t3; for (let j = 0; j < 3; j++) c.fillRect(560, 700 + j * 22, 800 - j * 160, 6); c.restore(); }
    }, { z0: 1.0, z1: 1.05 });
    KN.ar(c, T, 'خمسمية مليون دولار', [m500[0], m500[1], m500[1]], WID / 2, 950, { size: 58 });
    L(c, T, 'ضمن شروط محدودة', terms, 160, { size: 40, color: KN.t2, wt: 400 });
  };
  // 13a · clear demands for transparency: the frosted panel clears
  const dem = [W('مطالب', 521.37), W('واضحة', 521.85)], clear = W('وشفافية', 523.0);
  const glass = (c, T, s) => {
    ST(c, T);
    const b = lerp(18, 0, E.io(seg(T, clear, clear + 0.5)));
    c.save(); if (b > 0.3) c.filter = `blur(${b.toFixed(1)}px)`;
    KN.battery(c, 1120, 420, 260, 110, 0.74, KN.t1);
    KN.ring(c, 700, 475, 110, 0.62, KN.accent, 14);
    hair(c, [[1080, 475], [830, 475]], 0.6, KN.t2, 2, [8, 8]);
    c.restore();
    c.save(); c.fillStyle = `rgba(200,210,230,${0.08 * b / 18})`; roundRect(c, 460, 240, 1000, 470, 26); c.fill(); c.strokeStyle = 'rgba(255,255,255,0.16)'; c.lineWidth = 1.5; roundRect(c, 460, 240, 1000, 470, 26); c.stroke(); c.restore();
    KN.ar(c, T, 'مطالب واضحة', dem, WID / 2, 860, { size: 56, color: KN.t2, wt: 400 });
    KN.ar(c, T, 'شفافية', [clear], WID / 2, 990, { size: 84, color: KN.accent, wt: 700 });
  };
  // 13b · explain the link between battery and performance
  const link = [W('وتوضيح', 523.84), W('العلاقة', 524.52)], nB = W('البطارية', 525.58), nP = W('والاداء', 526.18);
  const relation = (c, T, s) => {
    ST(c, T);
    cam(c, T, s, () => {
      spawnIn(c, T, s.t0, () => { KN.panel(c, 1080, 330, 420, 300, { r: 22 }); KN.battery(c, 1180, 430, 200, 86, 0.74, KN.t1); });
      spawnIn(c, T, s.t0 + 0.1, () => { KN.panel(c, 420, 330, 420, 300, { r: 22 }); KN.ring(c, 630, 480, 90, 0.62, KN.accent, 14); });
      if (T >= link[1]) { const k = E.io(seg(T, link[1], link[1] + 0.5)); hair(c, [[1080, 480], [lerp(1080, 840, k), 480]], 0.9, KN.accent, 3); }
      KN.ar(c, T, 'البطارية', [nB], 1290, 720, { size: 48 });
      KN.ar(c, T, 'الأداء', [nP], 630, 720, { size: 48 });
    }, { z0: 1.0, z1: 1.05 });
    KN.ar(c, T, 'توضيح العلاقة', link, WID / 2, 200, { size: 64 });
  };
  // 13c · iPhone settings now show battery health
  const sets = [W('اعدادات', 527.97), W('الايفون', 528.44)], health = [W('صحة', 530.28), W('البطارية', 530.74)];
  const settings = (c, T, s) => {
    ST(c, T);
    const z = kf(T, [[s.t0, 1.0], [health[0], 1.0], [health[0] + 0.7, 1.35, E.io], [s.t1, 1.4]]);
    withCam(c, lerp(760, 760, 0), lerp(540, 470, clamp((z - 1) / 0.35)), z, () => KN.phone(c, 760, 540, 900, (sx, sy, sw, sh) => {
      c.fillStyle = '#000'; c.fillRect(sx, sy, sw, sh); KN.status(c, sx, sy, sw, 0.74);
      const R = sx + sw - 24;
      arText(c, 1e9, 'صحة البطارية', R, sy + 110, { size: 34, wt: 700, color: KN.t1, mode: 'pop', dur: 0, align: 'right' });
      c.fillStyle = '#1C1C1E'; roundRect(c, sx + 14, sy + 150, sw - 28, 170, 14); c.fill();
      arText(c, 1e9, 'السعة القصوى', R - 10, sy + 200, { size: 24, wt: 400, color: KN.t1, mode: 'pop', dur: 0, align: 'right' });
      mono(c, '79%', sx + 40, sy + 200, { size: 24, fam: FONT.inter, wt: 600, color: KN.t1, track: 0 });
      c.fillStyle = '#3A3A3C'; roundRect(c, sx + 40, sy + 230, sw - 80, 10, 5); c.fill(); c.fillStyle = T >= health[0] ? KN.accent : '#8E8E93'; roundRect(c, sx + 40 + (sw - 80) * 0.21, sy + 230, (sw - 80) * 0.79, 10, 5); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(sx + 40, sy + 270, sw - 120, 8);
      c.fillStyle = '#1C1C1E'; roundRect(c, sx + 14, sy + 350, sw - 28, 200, 14); c.fill();
      arText(c, 1e9, 'قدرة الأداء القصوى', R - 10, sy + 400, { size: 24, wt: 400, color: KN.t1, mode: 'pop', dur: 0, align: 'right' });
      for (let j = 0; j < 4; j++) { c.fillStyle = 'rgba(255,255,255,0.10)'; c.fillRect(sx + 40 + j * 20, sy + 440 + j * 24, sw - 120 - j * 40, 8); }
    }));
    L(c, T, 'إعدادات الآيفون', sets, 380, { size: 58 });
    L(c, T, 'صحة البطارية', health, 500, { size: 64, color: KN.accent, wt: 700 });
  };
  // 14 · the story is about broken trust
  const story = [W('القصة', 537.1), W('موها', 537.41), W('القصة', 537.78)], trust = W('ثقة', 538.22), broke = W('انكسرت', 538.58);
  const CRACK = (() => { const r = rng(21), out = []; for (let i = 0; i < 14; i++) { let a = r() * Math.PI * 2, x = 0, y = 0; const pts = [[0, 0]]; for (let j = 0; j < 6; j++) { a += (r() - 0.5) * 0.7; const l = 40 + r() * 90; x += Math.cos(a) * l; y += Math.sin(a) * l; pts.push([x, y]); } out.push(pts); } return out; })();
  const cracked = (c, T, s) => {
    ST(c, T);
    c.save(); c.fillStyle = 'rgba(200,210,230,0.05)'; roundRect(c, 460, 230, 1000, 560, 26); c.fill(); c.strokeStyle = 'rgba(255,255,255,0.16)'; c.lineWidth = 1.5; roundRect(c, 460, 230, 1000, 560, 26); c.stroke(); c.restore();
    KN.ar(c, T, 'القصة مو هالقصة', story, WID / 2, 180, { size: 44, color: KN.t2, wt: 400 });
    const sh = T >= broke ? E.out(seg(T, broke, broke + 0.12)) : 0;
    c.save(); if (sh > 0) c.translate((1 - sh) * 6 * Math.sin(T * 90), 0);
    KN.ar(c, T, 'ثقة', [trust], WID / 2, 580, { size: 220, wt: 700 });
    c.restore();
    if (T >= broke) {
      const k = E.out(seg(T, broke, broke + 0.35));
      c.save(); roundRect(c, 460, 230, 1000, 560, 26); c.clip(); c.translate(1080, 470); c.strokeStyle = 'rgba(242,244,247,0.85)'; c.lineWidth = 2; c.lineJoin = 'round';
      CRACK.forEach(p => { c.beginPath(); const n = Math.max(1, Math.round((p.length - 1) * k)); c.moveTo(...p[0]); for (let j = 1; j <= n; j++) c.lineTo(...p[j]); c.stroke(); });
      c.restore();
      KN.ar(c, T, 'انكسرت', [broke], WID / 2, 900, { size: 72, color: KN.problem, wt: 700 });
    }
  };

  PART('p3', 322.76, 546.16, [
    B(322.76, 'keynote', years),
    B(W('بتفتح', 325.82), 'keynote', tapWait, { tr: 'cut' }),
    B(sud, 'keynote', burst),
    F(W('والسنين', 332.65), { zoom: { kind: 'push' } }),
    B(W('وان', 339.21), 'keynote', theory),
    B(W('بس', 342.56), 'keynote', proof, { tr: 'slide', trd: 0.35 }),
    B(W('الموبايلات', 344.53), 'keynote', reasons),
    F(W('السؤال', 348.62)),
    B(W('عام', 352.34), 'keynote', q2017),
    B(comp2[0], 'keynote', complaints, { tr: 'slide', trd: 0.35 }),
    B(W('ممكن', 359.57), 'keynote', dies),
    F(W('وسط', 363.21)),
    B(W('في', 366.38), 'keynote', swap),
    B(W('وهون', 370.65), 'keynote', poole, { tr: 'slide', trd: 0.35 }),
    B(bench[0], 'keynote', running),
    F(W('حتى', 377.34), { zoom: { kind: 'punch', at: W('بطيء', 379.85) } }),
    B(W('بالاختبار', 381.06), 'keynote', lower),
    F(W('بدل', 383.74)),
    B(W('راح', 386.65), 'keynote', table),
    B(W('ودرس', 390.21), 'keynote', versions, { tr: 'slide', trd: 0.35 }),
    F(W('الاختبارات', 394.44)),
    B(W('ولما', 400.25), 'keynote', dots),
    B(lvlS, 'keynote', histo, { tr: 'cut' }),
    B(patt[0], 'keynote', pattern),
    F(W('او', 412.36)),
    B(pub[0], 'keynote', article),
    B(W('انه', 419.27), 'keynote', throttle, { tr: 'slide', trd: 0.35 }),
    F(W('هون', 425.44), { zoom: { kind: 'punch', at: W('ابل', 428.09) } }),
    B(lowr[0], 'keynote', gauge),
    F(W('او', 436.28)),
    B(W('يعني', 442.25), 'keynote', demand),
    B(W('مثل', 448.37), 'keynote', water, { tr: 'slide', trd: 0.35 }),
    B(W('شو', 453.01), 'keynote', trims),
    F(W('وبحسب', 458.7)),
    B(W('هالشي', 462.13), 'keynote', launch),
    B(W('او', 465.33), 'keynote', stutter, { tr: 'slide', trd: 0.35 }),
    B(W('يعني', 469.97), 'keynote', yes),
    F(W('بس', 472.49), { zoom: { kind: 'push' } }),
    B(prob[0], 'keynote', notReached),
    B(W('يعني', 484.86), 'keynote', tree, { tr: 'slide', trd: 0.35 }),
    F(W('لهيك', 494.13)),
    B(W('اجت', 498.56), 'keynote', lawsuits),
    F(W('تسويات', 502.61)),
    B(W('انت', 509.04), 'keynote', settlement),
    F(W('مو', 513.93), { zoom: { kind: 'punch', at: W('اعتراف', 517.3) } }),
    B(W('بس', 519.77), 'keynote', glass),
    B(link[0], 'keynote', relation, { tr: 'slide', trd: 0.35 }),
    B(W('وبعدها', 526.9), 'keynote', settings),
    F(W('وقدرته', 531.38)),
    B(story[0], 'keynote', cracked),
    F(W('تفسير', 540.72), { zoom: { kind: 'punch', at: W('حق', 543.57) } }),
  ]);
})();
