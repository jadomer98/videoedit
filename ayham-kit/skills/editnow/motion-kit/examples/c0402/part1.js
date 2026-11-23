// Scenes 1-7: hook → Beata's story → two months later. Drawn in box-local coordinates; t = output seconds.
import { w } from '../timeline.js';
import {
  C, F, seg, ease, pop, at, line, circle, rrect, text, label, chip, mono, virus, tumor, syringe, person, bed,
  flask, check, cross, stamp, rolling, rng, hexA,
} from '../lib/lab.js';

// ---------- 1 · needle (full 1920x1080) ----------
export function needle(ctx, t) {
  const sy = 470;
  // syringe, needle pointing down-right toward the tumor
  const sp = seg(t, 0, .7), fill = ease.out(seg(t, w(2), .9));
  at(ctx, 720, 380, { rot: -Math.PI + .38 }, () => syringe(ctx, 0, 0, 760, { p: sp, fill }));
  label(ctx, 'إبرة صغيرة', 640, 170, t, .05, { size: 54, weight: 700, fam: F.arHero });
  if (fill > 0) label(ctx, 'محلول شفاف', 470, 560, t, w(2), { size: 34, color: '#A0DCFF' });
  // skin line + layers
  const skin = seg(t, w(4) - .1, .6);
  line(ctx, [[1920, 640], [140, 640]], skin, { color: C.dim, lw: 3 });
  line(ctx, [[1920, 652], [140, 652]], skin, { color: C.faint, lw: 2, blur: 0 });
  if (skin > .5) label(ctx, 'الجلد', 1800, 610, t, w(4) + .2, { size: 28, color: C.dim, align: 'right' });
  // tumor grows
  const g = ease.back(seg(t, w(4), .7));
  tumor(ctx, 1240, 800, 118 * g, t, { a: Math.min(1, g * 2) });
  if (g > 0) label(ctx, 'ورم', 1240, 800, t, w(4) + .25, { size: 40, weight: 700, color: C.tumor });
  // lemon comparison: dashed outline of same size + label
  const lp = seg(t, w(6), .5);
  if (lp > 0) {
    circle(ctx, 1560, 800, 112, lp, { color: C.gold, lw: 2.5, dash: [10, 10], blur: 6 });
    line(ctx, [[1370, 800], [1440, 800]], lp, { color: C.dim, lw: 2, blur: 0, dash: [6, 8] });
    label(ctx, 'بحجم ليمونة', 1560, 945, t, w(6), { size: 32, color: C.gold });
    mono(ctx, '≈ 6 cm', 1560, 800, { a: lp });
  }
  if (seg(t, w(7), .3) > 0) {
    line(ctx, [[1040, 760], [1110, 680]], seg(t, w(7), .3), { color: C.tumor, lw: 2, blur: 4 });
    label(ctx, 'تحت الجلد', 1020, 800, t, w(7), { size: 38, weight: 700, color: C.tumor, align: 'right' });
  }
}

// ---------- 2 · bed (split 960x1080) ----------
export function bedScene(ctx, t) {
  const gone = seg(t, w(21), .5);              // "الصورة كانت شي تاني تماماً"
  at(ctx, 0, 0, { a: 1 - .65 * gone }, () => {
    bed(ctx, 470, 640, 560, { p: seg(t, w(9), .9) });
    if (t > w(12)) chip(ctx, 'المريض', 300, 470, { a: pop(t, w(12)).a, size: 28 });
    const dp = seg(t, w(16) - .1, .9);
    person(ctx, 640, 590, 330, { p: dp, coat: true });
    if (t > w(17)) chip(ctx, 'لابس أبيض', 790, 260, { a: pop(t, w(17)).a, size: 28 });
    mono(ctx, 'المشهد المعتاد', 480, 140, { a: seg(t, w(9) + .3, .4), size: 26 });
  });
  if (gone > 0) {
    cross(ctx, 480, 520, 360, seg(t, w(23), .35), { lw: 9 });
    label(ctx, 'شي تاني تماماً', 480, 860, t, w(24), { size: 52, weight: 700, fam: F.arHero, color: C.gold });
  }
}

// ---------- 3 · same person (split) ----------
export function same(ctx, t) {
  const fp = seg(t, w(26) - .05, .8);
  const up = ease.inOut(seg(t, w(30), .6));          // figure moves up when viruses enter
  const fy = 640 - 210 * up, fs = 1 - .35 * up;
  at(ctx, 480, fy, { s: fs }, () => person(ctx, 0, 0, 380, { p: fp, coat: t > w(29) }));
  const yLab = fy - 420 * fs;
  if (t > w(26)) { chip(ctx, 'المريضة', 760, yLab + 40, { a: pop(t, w(26)).a, size: 32, color: C.tumor }); }
  if (t > w(29)) {
    chip(ctx, 'العالِمة', 200, yLab + 40, { a: pop(t, w(29)).a, size: 32, color: C.virus });
    const lp = seg(t, w(29) + .15, .4);
    line(ctx, [[690, yLab + 70], [530, fy - 300 * fs]], lp, { color: C.tumor, lw: 2, dash: [6, 8], blur: 4 });
    line(ctx, [[270, yLab + 70], [430, fy - 300 * fs]], lp, { color: C.virus, lw: 2, dash: [6, 8], blur: 4 });
    label(ctx, 'نفس الشخص', 480, yLab - 40, t, w(28) + .4, { size: 30, color: C.gold, a: 1 - up });
  }
  // viruses in the syringe
  if (t > w(30) - .1) {
    const sa = seg(t, w(30) - .1, .5);
    syringe(ctx, 520, 780, 600, { p: sa * 1.4, fill: .85 });
    const R = rng(4);
    for (let i = 0; i < 9; i++) {
      const x0 = 400 + R() * 260, y0 = 760 + R() * 40;
      virus(ctx, x0 + 8 * Math.sin(t * 2 + i), y0 + 5 * Math.cos(t * 3 + i), 9, { a: seg(t, w(30) + i * .06, .3), spin: t + i });
    }
    label(ctx, 'فيروسات', 480, 640, t, w(30) + .1, { size: 34, color: C.virus });
  }
  // grown by her own hand in the lab
  if (t > w(35)) {
    flask(ctx, 160, 990, 170, { p: seg(t, w(35), .6), fill: seg(t, w(35) + .3, .8) });
    for (let i = 0; i < 4; i++) virus(ctx, 140 + i * 14, 950 - (i % 2) * 18, 6, { a: seg(t, w(36) + i * .1, .3), spin: t * 2 });
    label(ctx, 'زرعتها بإيدها', 310, 880, t, w(36), { size: 28, color: C.virus, align: 'left' });
    if (t > w(37)) chip(ctx, 'بمختبرها', 760, 990, { a: pop(t, w(37)).a, size: 26 });
  }
}

// ---------- 4 · Zagreb (card 720x500) ----------
export function zagreb(ctx, t, b) {
  const t0 = w(47) - .12;
  mono(ctx, 'ZAGREB · CROATIA', b.w - 40, 56, { align: 'right', a: seg(t, w(52), .3) });
  const yr = seg(t, t0 + .05, .9);
  text(ctx, rolling(2000, 2020, yr), 60, 120, { size: 104, weight: 700, fam: F.mono, align: 'left', color: C.ink, blur: 12, a: seg(t, t0, .2) });
  mono(ctx, 'السنة', 66, 196, { align: 'left', a: seg(t, t0 + .3, .3) });
  if (t > w(49)) chip(ctx, 'عالِمة فيروسات', b.w - 170, 200, { a: pop(t, w(49)).a, size: 28, color: C.virus });
  // pin
  if (t > w(52) - .05) {
    const e = pop(t, w(52) - .05, { rise: 40 });
    at(ctx, b.w - 140, 330 + e.dy, { a: e.a }, () => {
      circle(ctx, 0, -40, 26, 1, { color: C.tumor, lw: 4 });
      line(ctx, [[-20, -24], [0, 10], [20, -24]], 1, { color: C.tumor, lw: 4 });
      circle(ctx, 0, 14, 18 + 22 * ((t * 1.2) % 1), 1, { color: hexA(C.tumor, .6 * (1 - (t * 1.2) % 1)), lw: 2, blur: 0 });
    });
    label(ctx, 'زغرب', b.w - 260, 320, t, w(52), { size: 44, weight: 700, fam: F.arHero, align: 'right' });
  }
  if (t > w(54) - .05) {
    line(ctx, [[b.w - 40, 400], [40, 400]], seg(t, w(54) - .05, .4), { color: C.faint, lw: 2, blur: 0 });
    label(ctx, 'بياتا هلاسي', b.w - 40, 450, t, w(54), { size: 50, weight: 700, fam: F.arHero, align: 'right', color: C.gold });
    mono(ctx, 'Beata Halassy', 40, 452, { align: 'left', a: seg(t, w(55), .3), size: 24 });
  }
}

// ---------- 5 · relapse (split) ----------
function torso(ctx, x, y, s, p) {
  at(ctx, x, y, { s }, () => {
    circle(ctx, 0, -300, 70, seg(p, 0, .35));
    line(ctx, [[-60, -215], [-210, -160], [-235, 230]], seg(p, .25, .5));
    line(ctx, [[60, -215], [210, -160], [235, 230]], seg(p, .25, .5));
    line(ctx, [[-40, -228], [40, -228]], seg(p, .2, .3), { color: C.dim, lw: 2 });
  });
}
export function relapse(ctx, t) {
  const chemo = ease.inOut(seg(t, w(66), .6));
  at(ctx, 0, 0, { a: 1 - chemo }, () => {
    torso(ctx, 480, 520 - 120 * chemo, 1 - .3 * chemo, seg(t, w(56) - .05, .9));
    const cx = 405, cy = 470 - 120 * chemo;
    if (t > w(56) + .3) circle(ctx, cx, cy, 52, seg(t, w(56) + .3, .5), { color: C.dim, lw: 2, dash: [5, 7], blur: 0 });
    if (t > w(56) + .3) mono(ctx, 'قبل', cx - 90, cy - 60, { a: seg(t, w(56) + .5, .3) });
    const g = ease.back(seg(t, w(58), .5));
    tumor(ctx, cx, cy, 40 * g, t, { a: g });
    if (g > 0) circle(ctx, cx, cy, 40 + 60 * ((t * .9) % 1), 1, { color: hexA(C.tumor, .7 * (1 - (t * .9) % 1)), lw: 2, blur: 0 });
  });
  if (chemo < .5) {
    label(ctx, 'رجع السرطان', 480, 130, t, w(56), { size: 50, weight: 700, fam: F.arHero, color: C.tumor });
    if (t > w(60)) chip(ctx, 'بنفس المكان', 700, 470, { a: pop(t, w(60)).a * (1 - chemo * 2), size: 28, color: C.tumor });
  }
  if (chemo > 0) {
    // IV bag
    const e = pop(t, w(66) + .2, { rise: 40 });
    at(ctx, 480, 520 + e.dy, { a: e.a }, () => {
      rrect(ctx, -110, -200, 220, 280, 40, { stroke: C.ink, fill: hexA('#A0DCFF', .08), lw: 3 });
      ctx.save(); ctx.beginPath(); ctx.roundRect(-104, -194, 208, 268, 36); ctx.clip();
      ctx.fillStyle = hexA('#A0DCFF', .22); ctx.fillRect(-110, -60 + 30 * seg(t, w(71), 2), 220, 220); ctx.restore();
      line(ctx, [[0, 80], [0, 150]], 1, { lw: 3 });
      line(ctx, [[0, 150], [0, 330]], seg(t, w(70), .6), { color: C.dim, lw: 2, dash: [3, 9] });
      // drips
      const d = (t * 1.4) % 1;
      circle(ctx, 0, 170 + 150 * d, 5, 1, { color: '#A0DCFF', fill: '#A0DCFF', lw: 1, blur: 8 });
      text(ctx, 'كيماوي', 0, -70, { size: 46, weight: 700, fam: F.arHero, a: seg(t, w(71), .25) });
    });
    label(ctx, 'الشي المتوقع', 480, 150, t, w(69), { size: 36, color: C.dim });
    if (t > w(72)) {
      const e2 = pop(t, w(72), { from: .5 });
      at(ctx, 720, 330, { a: e2.a, s: e2.s }, () => {
        circle(ctx, 0, 0, 62, 1, { color: C.warn, lw: 4 });
        text(ctx, '×2', 0, 4, { size: 54, weight: 700, fam: F.mono, color: C.warn });
      });
      label(ctx, 'كمان مرة', 720, 440, t, w(72) + .1, { size: 32, color: C.warn });
    }
  }
}

// ---------- 6 · lab (full) ----------
export function lab(ctx, t) {
  label(ctx, 'رجعت عالمختبر', 1500, 150, t, w(77), { size: 50, weight: 700, fam: F.arHero });
  flask(ctx, 1500, 760, 360, { p: seg(t, w(77), .8), fill: seg(t, w(80), 1.2) });
  // viruses multiply inside the flask
  const R = rng(12), n = Math.floor(2 + 14 * ease.out(seg(t, w(80), 1.4)));
  for (let i = 0; i < 16; i++) {
    const x = 1500 + (R() - .5) * 230, y = 700 - R() * 120, ph = R() * 6;
    if (i < n) virus(ctx, x + 6 * Math.sin(t * 2 + ph), y + 4 * Math.cos(t * 3 + ph), 11, { a: seg(t, w(80) + i * .07, .25), spin: t + ph });
  }
  if (t > w(81)) chip(ctx, 'حضّرت فيروسات', 1500, 860, { a: pop(t, w(81)).a, size: 30, color: C.virus });
  // colleague
  person(ctx, 960, 900, 340, { p: seg(t, w(82), .8), coat: true });
  if (t > w(85)) chip(ctx, 'زميلتها', 960, 500, { a: pop(t, w(85)).a, size: 28 });
  // tumor on the left
  const tg = ease.back(seg(t, w(86) - .4, .5));
  tumor(ctx, 420, 640, 140 * tg, t, { a: tg });
  if (tg > 0) text(ctx, 'ورمها', 420, 840, { size: 34, color: C.tumor, a: tg });
  // injection: syringe travels from colleague to the tumor, viruses stream in
  const inj = ease.inOut(seg(t, w(86), .7));
  if (t > w(84)) {
    const sx = 860 - 240 * inj, sy = 640;
    syringe(ctx, sx, sy, 300, { p: seg(t, w(84), .5), fill: .8, plunge: seg(t, w(87), .8) });
  }
  if (t > w(87)) {
    const R2 = rng(31);
    for (let i = 0; i < 12; i++) {
      const k = seg(t, w(87) + i * .08, .6), ang = R2() * Math.PI * 2, rr = 40 + R2() * 70;
      virus(ctx, 560 - (560 - (420 + Math.cos(ang) * rr)) * ease.out(k), 640 + (Math.sin(ang) * rr) * ease.out(k), 9, { a: k, spin: t * 2 + i });
    }
  }
}

// ---------- 7 · two months later (split) ----------
export function shrink(ctx, t) {
  const t0 = w(89) - .05, cut = seg(t, w(98), .6), lift = ease.inOut(seg(t, w(100), .9)), done = seg(t, w(101), .5);
  // header
  at(ctx, 0, 0, { a: 1 - done }, () => {
    text(ctx, rolling(0, 60, seg(t, t0, 1.2)), 500, 120, { size: 84, weight: 700, fam: F.mono, color: C.gold, align: 'left', blur: 10 });
    text(ctx, 'يوم', 470, 128, { size: 48, weight: 700, align: 'right', color: C.gold });
    mono(ctx, 'بعد شهرين', 480, 196, { size: 26 });
    // tissue layers
    line(ctx, [[900, 380], [60, 380]], seg(t, t0, .6), { color: C.dim, lw: 3 });
    line(ctx, [[900, 820], [60, 820]], seg(t, t0, .6), { color: C.dim, lw: 3 });
    text(ctx, 'الجلد', 880, 350, { size: 28, color: C.dim, align: 'right', a: seg(t, t0 + .3, .3) });
    text(ctx, 'العضل', 880, 860, { size: 28, color: C.dim, align: 'right', a: seg(t, t0 + .3, .3) });
    // tumor shrinks, then is lifted out
    const r = 170 - 85 * ease.out(seg(t, w(91), 1.2));
    const ty = 600 - 520 * lift;
    // attachments that let go
    const hold = 1 - seg(t, w(94), 1.0);
    if (hold > 0 && lift < .05) {
      const R = rng(7);
      for (let i = 0; i < 7; i++) {
        const x = 480 + (i - 3) * r * .3, j = R() * 10;
        line(ctx, [[x, 600 - r * .85], [x + j, 400]], 1, { color: hexA(C.tumor, .7 * hold), lw: 2, blur: 4 });
        line(ctx, [[x, 600 + r * .85], [x - j, 800]], 1, { color: hexA(C.tumor, .7 * hold), lw: 2, blur: 4 });
      }
    }
    tumor(ctx, 480, ty, r, t, { a: 1 - lift * .8 });
    if (t > w(93) && t < w(98)) chip(ctx, 'أصغر', 760, 520, { a: pop(t, w(93)).a, size: 30, color: C.ok });
    if (t > w(94) + .3 && t < w(98) + .3) chip(ctx, 'بطّل ماسك', 220, 680, { a: pop(t, w(94) + .3).a, size: 28 });
    if (cut > 0) circle(ctx, 480, ty, r + 36, cut, { color: C.ink, lw: 3, dash: [12, 10], blur: 8 });
    if (t > w(100)) chip(ctx, 'عملية', 480, 940, { a: pop(t, w(100)).a, size: 30 });
  });
  if (done > 0) {
    check(ctx, 480, 470, 240, seg(t, w(101) + .1, .5), { lw: 12 });
    label(ctx, 'ما رجعلها المرض', 480, 720, t, w(107), { size: 56, weight: 700, fam: F.arHero, color: C.ok });
    label(ctx, 'حسب آخر شي انكتب', 480, 820, t, w(103), { size: 30, color: C.dim });
  }
}
