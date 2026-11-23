// Scenes 8-15: the investigation → the dividing question → intro tag → clickbait → forwarded cures →
// digging into the sources → Nature report → the publishing fight.
import { w, DURATION } from '../timeline.js';
import {
  C, F, seg, ease, pop, at, line, circle, rrect, text, label, chip, mono, virus, tumor, syringe, person,
  check, cross, stamp, rolling, rng, hexA, doc,
} from '../lib/lab.js';

// ---------- 8 · investigation (full) ----------
function magnifier(ctx, x, y, r, p = 1, color = C.ink) {
  circle(ctx, x, y, r, seg(p, 0, .6), { color, lw: 5 });
  line(ctx, [[x - r * .72, y + r * .72], [x - r * 1.6, y + r * 1.6]], seg(p, .5, .5), { color, lw: 9 });
}
function hospital(ctx, x, y, s, a) {
  at(ctx, x, y, { a, s }, () => {
    rrect(ctx, -70, -60, 140, 120, 10, { stroke: C.ink, lw: 3 });
    line(ctx, [[-90, -60], [0, -110], [90, -60]], 1);
    line(ctx, [[0, -30], [0, 30]], 1, { color: C.tumor, lw: 8 }); line(ctx, [[-30, 0], [30, 0]], 1, { color: C.tumor, lw: 8 });
  });
}
export function investigation(ctx, t) {
  const t0 = w(110) - .05;
  magnifier(ctx, 1640, 150, 46, seg(t, t0 + .1, .6), C.gold);
  label(ctx, 'تحقيق صغير', 1530, 160, t, w(114) - .2, { size: 70, weight: 700, fam: F.arHero, align: 'right' });
  mono(ctx, 'CASE · 2020 · ZAGREB', 290, 160, { align: 'left', a: seg(t, t0 + .4, .4) });
  const rows = [
    { at: w(116), n: '01', q: 'شو صار بالضبط؟' },
    { at: w(121), n: '02', q: 'كيف فيروس بيصير سلاح ضد السرطان؟' },
    { at: w(134), n: '03', q: 'ليش مو موجود بكل مستشفى؟' },
  ];
  const act = t >= w(134) ? 2 : t >= w(121) ? 1 : 0;
  rows.forEach((r, i) => {
    if (t < r.at - .05) return;
    const e = pop(t, r.at - .05, { rise: 30 }), y = 360 + i * 190, on = i === act;
    at(ctx, 0, e.dy, { a: e.a * (on ? 1 : .45) }, () => {
      rrect(ctx, 250, y - 70, 1420, 140, 24, { stroke: on ? C.ink : C.faint, fill: 'rgba(14,20,42,.85)', lw: 2, blur: on ? 10 : 0 });
      text(ctx, r.n, 1600, y + 4, { size: 54, weight: 700, fam: F.mono, color: on ? C.gold : C.dim, blur: on ? 10 : 0 });
      text(ctx, r.q, 1510, y + 4, { size: 46, weight: 600, align: 'right' });
    });
  });
  // row icons (left side of each row)
  if (t > w(116)) at(ctx, 0, 0, { a: act === 0 ? 1 : .45 }, () => syringe(ctx, 400, 360, 200, { p: seg(t, w(116), .6), fill: .7 }));
  if (t > w(121)) {
    const k = ease.inOut(seg(t, w(131) - .2, .8)), y = 550, a = act === 1 ? 1 : .45;
    at(ctx, 0, 0, { a }, () => {
      virus(ctx, 330 + 120 * k, y, 22, { spin: t * 1.5, a: seg(t, w(125), .3) });
      tumor(ctx, 520, y, 42 * (1 - .35 * seg(t, w(133), .5)), t, { a: seg(t, w(132), .3) });
      if (k > 0 && k < 1) line(ctx, [[330, y], [330 + 120 * k, y]], 1, { color: C.virus, lw: 2, dash: [4, 8], blur: 0 });
    });
  }
  if (t > w(134)) {
    hospital(ctx, 400, 760, .8, pop(t, w(136)).a);
    if (t > w(138)) cross(ctx, 400, 755, 150, seg(t, w(138), .35), { lw: 6, color: C.warn });
  }
}

// ---------- 9 · the question that split doctors in two (full) ----------
export function question(ctx, t) {
  const sp = ease.inOut(seg(t, w(151), .6));          // "قسم" → split
  const qa = seg(t, w(149) - .1, .3);
  // the question mark that splits
  at(ctx, 960 - 0, 470, { a: qa * (1 - seg(t, w(155), .4)) }, () => {
    ctx.save(); ctx.font = `700 360px "${F.arHero}"`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.shadowColor = C.ink; ctx.shadowBlur = 20; ctx.fillStyle = C.ink;
    ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, 300, 600); ctx.clip(); ctx.fillText('؟', -160 * sp, 0); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(0, -300, 300, 600); ctx.clip(); ctx.fillText('؟', 160 * sp, 0); ctx.restore();
    ctx.restore();
  });
  label(ctx, 'السؤال', 960, 160, t, w(149), { size: 40, color: C.dim, a: 1 - seg(t, w(155), .3) });
  // dividing line
  line(ctx, [[960, 60], [960, 1020]], sp, { color: C.ink, lw: 3, blur: 16 });
  if (t > w(152)) label(ctx, 'الأطباء', 1440, 200, t, w(152), { size: 44, color: C.dim });
  if (t > w(153)) label(ctx, 'العلماء', 480, 200, t, w(153), { size: 44, color: C.dim });
  // bravery vs madness
  if (t > w(158) - .1) {
    const e = pop(t, w(158) - .1, { from: .6 });
    at(ctx, 1440, 520, { s: e.s, a: e.a }, () => text(ctx, 'شجاعة', 0, 0, { size: 150, weight: 700, fam: F.arHero, color: C.gold, blur: 22 }));
  }
  if (t > w(159)) chip(ctx, 'ولا', 960, 520, { size: 40, color: C.ink, a: seg(t, w(159), .2), bg: C.bg });
  if (t > w(160) - .05) {
    const e = pop(t, w(160) - .05, { from: .6 });
    at(ctx, 480, 520, { s: e.s, a: e.a }, () => text(ctx, 'جنون', 0, 0, { size: 150, weight: 700, fam: F.arHero, color: C.tumor, blur: 22 }));
  }
}

// ---------- 10 · intro name tag (transparent overlay, bottom-left) ----------
export function nametag(ctx, t, b, sc) {
  const p = seg(t, sc.start, .5), out = seg(t, sc.end - .4, .4), a = (1 - out);
  const x = 110, y = 820;
  line(ctx, [[x, y - 70], [x, y + 70]], p, { color: C.gold, lw: 6, blur: 12 });
  at(ctx, 0, 0, { a }, () => {
    ctx.save(); ctx.beginPath(); ctx.rect(x + 10, y - 90, 700 * ease.out(seg(t, sc.start + .15, .5)), 180); ctx.clip();
    ctx.fillStyle = 'rgba(6,9,20,.55)'; ctx.fillRect(x + 10, y - 70, 520, 140);
    text(ctx, 'أيهم', x + 40, y - 18, { size: 64, weight: 700, fam: F.arHero, align: 'left', color: C.ink });
    mono(ctx, 'أول فيديو على القناة', x + 40, y + 42, { align: 'left', size: 26, color: C.gold });
    ctx.restore();
  });
}

// ---------- 11 · clickbait headline (card) ----------
export function clickbait(ctx, t, b) {
  const t0 = w(197) - .1;
  rrect(ctx, 0, 0, b.w, 64, 0, { stroke: null, fill: hexA(C.tumor, .85), blur: 0 });
  text(ctx, 'عاجل', b.w - 40, 34, { size: 30, weight: 700, align: 'right' });
  mono(ctx, 'BREAKING', 40, 34, { align: 'left', color: '#FFE3DE', size: 20 });
  if (t > w(201) - .1) {
    label(ctx, 'عالِمة اكتشفت', b.w - 50, 170, t, w(201) - .1, { size: 64, weight: 700, fam: F.arHero, align: 'right' });
    label(ctx, 'علاج السرطان', b.w - 50, 260, t, w(203) - .05, { size: 64, weight: 700, fam: F.arHero, align: 'right', color: C.gold });
  }
  if (t > w(205) - .1) label(ctx, 'والأطباء مخبّينه!', b.w - 50, 370, t, w(205) - .1, { size: 52, weight: 700, fam: F.arHero, align: 'right', color: C.tumor });
  // fake engagement row
  const ep = seg(t, t0 + .3, .5);
  mono(ctx, `▲ ${rolling(0, 2.4, seg(t, t0 + .3, 3), 1)}M مشاركة`, 40, b.h - 40, { align: 'left', a: ep, color: C.dim });
  if (t > w(205) + .5) stamp(ctx, 'مشكوك فيه', 190, 290, t, w(205) + .5, { size: 40, color: C.warn, rot: .14 });
}

// ---------- 12 · forwarded family cures (split) ----------
function bubble(ctx, x, y, wdt, h, { a = 1, fill = 'rgba(40,52,92,.95)', fwd = false } = {}, inner = null) {
  at(ctx, x, y, { a }, () => {
    rrect(ctx, -wdt / 2, -h / 2, wdt, h, 18, { stroke: null, fill, blur: 0 });
    if (fwd) mono(ctx, '↪ مُعاد توجيهه', wdt / 2 - 16, -h / 2 + 22, { align: 'right', size: 18 });
    inner && inner();
  });
}
export function forwarded(ctx, t) {
  const t0 = w(207) - .1, px = 480, py = 520, pw = 400, ph = 760;
  const e = pop(t, t0, { rise: 60 });
  at(ctx, 0, e.dy, { a: e.a }, () => {
    rrect(ctx, px - pw / 2, py - ph / 2, pw, ph, 48, { stroke: C.ink, fill: '#0D1430', lw: 4, blur: 10 });
    rrect(ctx, px - 50, py - ph / 2 + 18, 100, 14, 7, { stroke: null, fill: 'rgba(232,236,248,.25)', blur: 0 });
    mono(ctx, 'العيلة', px, py - ph / 2 + 64, { size: 22, color: C.ink });
    line(ctx, [[px + pw / 2 - 10, py - ph / 2 + 92], [px - pw / 2 + 10, py - ph / 2 + 92]], 1, { color: C.faint, lw: 1, blur: 0 });
    ctx.save(); ctx.beginPath(); ctx.roundRect(px - pw / 2 + 6, py - ph / 2 + 96, pw - 12, ph - 110, 40); ctx.clip();
    const scroll = 120 * ease.inOut(seg(t, w(222), .8)) + 140 * ease.inOut(seg(t, w(229), .8));
    ctx.translate(0, -scroll);
    // msg 1: forwarded video
    if (t > w(212)) bubble(ctx, px + 30, 330, 300, 200, { a: pop(t, w(212)).a, fwd: true }, () => {
      rrect(ctx, -130, -60, 260, 140, 12, { stroke: null, fill: '#05080F', blur: 0 });
      line(ctx, [[-14, -20], [24, 10], [-14, 40], [-14, -20]], 1, { color: C.ink, lw: 3 });
    });
    if (t > w(216)) bubble(ctx, px + 30, 560, 300, 90, { a: pop(t, w(216)).a, fwd: true }, () => text(ctx, 'شوفوا هالفيديو', 0, 14, { size: 26 }));
    if (t > w(223)) bubble(ctx, px - 20, 700, 320, 110, { a: pop(t, w(223)).a, fill: 'rgba(30,90,80,.9)' }, () => text(ctx, 'والله مجرّبة!', 0, 0, { size: 32, weight: 700 }));
    if (t > w(226)) bubble(ctx, px + 30, 860, 300, 130, { a: pop(t, w(226)).a, fwd: true }, () => {
      circle(ctx, -100, 10, 38, 1, { color: '#E8A93B', fill: hexA('#E8A93B', .5), lw: 3 });
      text(ctx, 'كركم', 125, 10, { size: 34, weight: 700, color: '#F5C35B', align: 'right' });
    });
    if (t > w(228)) bubble(ctx, px + 30, 1020, 300, 130, { a: pop(t, w(228)).a, fwd: true }, () => {
      circle(ctx, -112, 10, 30, 1, { color: '#F2E35B', fill: hexA('#F2E35B', .35), lw: 3 });
      text(ctx, 'ليمون سخن', 130, 10, { size: 28, weight: 700, color: '#F2E35B', align: 'right' });
    });
    ctx.restore();
  });
  if (t > w(218)) chip(ctx, 'كل كم شهر', 800, 170, { a: pop(t, w(218)).a, size: 26, fam: F.ar });
  if (t > w(232) - .1) {
    const e2 = pop(t, w(232) - .1, { from: .6 });
    at(ctx, 480, 960, { s: e2.s, a: e2.a }, () => {
      rrect(ctx, -330, -56, 660, 112, 56, { stroke: C.ink, fill: 'rgba(10,15,31,.92)', lw: 3 });
      text(ctx, 'بيشفي من كل شي', 0, 4, { size: 50, weight: 700, fam: F.arHero });
    });
    if (t > w(235)) line(ctx, [[160, 960], [800, 960]], seg(t, w(235), .3), { color: C.tumor, lw: 8, blur: 14 });
  }
}

// ---------- 13 · digging into the source (full) ----------
export function dig(ctx, t) {
  const t0 = w(236) - .1, deep = ease.inOut(seg(t, w(246), 1.4)), paper = ease.inOut(seg(t, w(256) - .1, .7));
  // phase A: the story document + magnifier scan
  at(ctx, 0, 0, { a: 1 - paper }, () => {
    for (let k = 3; k >= 0; k--) {
      const off = k * 70 * deep;
      doc(ctx, 760 + off * .6, 540 + off, 520, 640, { p: seg(t, t0 + k * .05, .7), a: k === 0 ? 1 : .35 * deep, lines: 8, rot: -.03 + k * .015 });
    }
    label(ctx, 'القصة من أصلها', 760, 150, t, w(239), { size: 40, color: C.dim });
    const sx = 760 + 160 * Math.sin((t - w(242)) * 2.2), sy = 470 + 120 * Math.sin((t - w(242)) * 1.3);
    if (t > w(242) - .1) {
      magnifier(ctx, sx, sy, 80, seg(t, w(242) - .1, .5), C.gold);
      label(ctx, 'وين الكذبة؟', 1380, 420, t, w(244) - .1, { size: 56, weight: 700, fam: F.arHero, color: C.gold });
    }
    if (t > w(246)) {
      line(ctx, [[1380, 560], [1380, 560 + 300 * deep]], 1, { color: C.dim, lw: 3 });
      line(ctx, [[1356, 540 + 300 * deep], [1380, 570 + 300 * deep], [1404, 540 + 300 * deep]], deep, { color: C.dim, lw: 3 });
      text(ctx, 'أعمق', 1420, 600 + 150 * deep, { size: 34, color: C.dim, align: 'left', a: deep });
    }
    if (t > w(254) - .05) stamp(ctx, 'قصة حقيقية', 1380, 620, t, w(254) - .05, { size: 64, color: C.ok, rot: -.1 });
  });
  // phase B: the published paper
  if (paper > 0) {
    at(ctx, 0, 60 * (1 - paper), { a: paper }, () => {
      doc(ctx, 1240, 560, 600, 760, { p: seg(t, w(256), .8), title: 'Vaccines · 2024', lines: 9, hi: 1, hiP: seg(t, w(264), .6) });
      mono(ctx, 'PEER-REVIEWED · CASE REPORT', 1240, 150, { size: 20 });
      label(ctx, 'ورقة علمية منشورة', 560, 380, t, w(257), { size: 52, weight: 700, fam: F.arHero, align: 'center' });
      if (t > w(260)) chip(ctx, 'مجلة Vaccines', 560, 500, { a: pop(t, w(260)).a, size: 34 });
      if (t > w(263) - .1) text(ctx, rolling(2000, 2024, seg(t, w(263) - .3, .6)), 560, 620, { size: 84, weight: 700, fam: F.mono, color: C.gold, blur: 10, a: seg(t, w(263) - .3, .2) });
      if (t > w(264)) {
        chip(ctx, 'اسمها عليها', 560, 760, { a: pop(t, w(266)).a, size: 32, color: C.gold });
        mono(ctx, 'Halassy B. · et al.', 1240, 360, { a: seg(t, w(264) + .3, .4), color: C.gold, size: 26 });
      }
    });
  }
}

// ---------- 14 · Nature report: positive for her, warning for others (split) ----------
export function nature(ctx, t) {
  const t0 = w(268) - .1, pB = seg(t, w(279), .4), pC = seg(t, w(289), .4), pD = seg(t, w(306), .4);
  // A · the journal
  at(ctx, 0, 0, { a: 1 - pB }, () => {
    text(ctx, 'Nature', 480, 330, { size: 140, weight: 700, fam: 'Georgia, serif', color: C.ink, blur: 14, a: seg(t, t0, .3) });
    line(ctx, [[220, 420], [740, 420]], seg(t, t0 + .2, .5), { color: C.faint, lw: 2, blur: 0 });
    label(ctx, 'من أكبر المجلات العلمية بالعالم', 480, 500, t, w(272) - .1, { size: 36, color: C.dim });
    if (t > w(276) - .1) {
      const e = pop(t, w(276) - .1, { rise: 50 });
      at(ctx, 480, 760 + e.dy, { a: e.a }, () => {
        rrect(ctx, -260, -110, 520, 220, 18, { stroke: C.ink, fill: 'rgba(14,20,42,.95)', lw: 2 });
        mono(ctx, 'NEWS FEATURE', 230, -70, { align: 'right', size: 18 });
        text(ctx, 'تقرير عنها', 230, -10, { size: 40, weight: 700, align: 'right' });
        for (let i = 0; i < 3; i++) line(ctx, [[230, 40 + i * 24], [-200 + i * 50, 40 + i * 24]], 1, { color: C.dim, lw: 3, blur: 0 });
      });
    }
  });
  // B · her experience: positive
  at(ctx, 0, 0, { a: pB * (1 - pC) }, () => {
    mono(ctx, 'رأيها هي', 480, 230, { size: 26 });
    check(ctx, 480, 450, 200, seg(t, w(285), .5), { lw: 12 });
    label(ctx, 'تجربة إيجابية', 480, 680, t, w(283), { size: 66, weight: 700, fam: F.arHero, color: C.ok });
    label(ctx, 'بالنسبة إلها', 480, 780, t, w(287), { size: 34, color: C.dim });
  });
  // C · other researchers: a clear warning
  at(ctx, 0, 0, { a: pC * (1 - pD) }, () => {
    person(ctx, 380, 520, 260, { p: seg(t, w(291), .6) });
    person(ctx, 580, 520, 260, { p: seg(t, w(291) + .15, .6) });
    label(ctx, 'باحثين تانيين', 480, 160, t, w(291), { size: 40, color: C.dim });
    if (t > w(293)) {
      const e = pop(t, w(293), { from: .5 });
      at(ctx, 480, 680, { s: e.s, a: e.a }, () => {
        line(ctx, [[0, -90], [95, 70], [-95, 70], [0, -90]], 1, { color: C.warn, lw: 7, blur: 16 });
        text(ctx, '!', 0, 20, { size: 80, weight: 800, fam: F.mono, color: C.warn });
      });
      label(ctx, 'حذّروا بوضوح', 480, 820, t, w(294), { size: 44, weight: 700, fam: F.arHero, color: C.warn });
    }
    if (t > w(298)) chip(ctx, 'مو شي لازم حدا تاني يعمله', 480, 930, { a: pop(t, w(298)).a, size: 30, color: C.warn });
  });
  // D · the story is split in two
  if (pD > 0) {
    const sp = ease.inOut(seg(t, w(311) - .2, .6));
    at(ctx, 0, 0, { a: pD }, () => {
      line(ctx, [[60, 540], [900, 540]], sp, { color: C.ink, lw: 3, blur: 16 });
      at(ctx, 0, -40 * sp, {}, () => {
        check(ctx, 480, 300, 120, seg(t, w(306), .5), { lw: 9 });
        text(ctx, 'نجحت معها', 480, 420, { size: 46, weight: 700, fam: F.arHero, color: C.ok, a: seg(t, w(306) + .2, .3) });
      });
      at(ctx, 0, 40 * sp, { a: seg(t, w(310), .3) }, () => {
        line(ctx, [[480, 640], [540, 740], [420, 740], [480, 640]], 1, { color: C.warn, lw: 6, blur: 12 });
        text(ctx, '!', 480, 712, { size: 50, weight: 800, fam: F.mono, color: C.warn });
        text(ctx, 'خطر تكرارها', 480, 820, { size: 46, weight: 700, fam: F.arHero, color: C.warn });
      });
      mono(ctx, 'القصة مقسومة لنصّين', 480, 980, { a: seg(t, w(311), .3), size: 24 });
    });
  }
}

// ---------- 15 · the hardest part was getting it published (card) ----------
export function rejected(ctx, t, b) {
  const t0 = w(313) - .1, pB = seg(t, w(326) - .1, .35), pin = seg(t, w(331) - .1, .4);
  at(ctx, 0, 0, { a: 1 - pB }, () => {
    label(ctx, 'أصعب جزء بالقصة', b.w / 2, 120, t, w(320) - .1, { size: 46, weight: 700, fam: F.arHero });
    if (t > w(325) - .15) {
      label(ctx, 'العلاج', b.w / 2, 280, t, w(325) - .15, { size: 84, weight: 700, fam: F.arHero, color: C.virus });
      line(ctx, [[b.w / 2 + 150, 290], [b.w / 2 - 150, 290]], seg(t, w(325) + .25, .3), { color: C.tumor, lw: 8, blur: 12 });
    }
    if (t > w(323)) mono(ctx, 'مو', b.w / 2, 190, { a: seg(t, w(323), .2), size: 30, color: C.tumor });
  });
  at(ctx, 0, 0, { a: pB * (1 - pin) }, () => {
    label(ctx, 'إنو حدا يقبل ينشرها', b.w / 2, 70, t, w(327), { size: 40, weight: 700, fam: F.arHero });
    for (let k = 0; k < 3; k++) {
      const e = pop(t, w(326) + k * .25, { rise: 40 });
      at(ctx, b.w / 2 - 140 + k * 140, 290 + e.dy, { a: e.a, rot: (k - 1) * .08 }, () => {
        rrect(ctx, -110, -140, 220, 280, 10, { stroke: C.ink, fill: 'rgba(14,20,42,.97)', lw: 2 });
        for (let i = 0; i < 6; i++) line(ctx, [[80, -90 + i * 34], [-80 + (i % 2) * 40, -90 + i * 34]], 1, { color: C.dim, lw: 3, blur: 0 });
      });
      stamp(ctx, 'مرفوض', b.w / 2 - 140 + k * 140, 300, t, w(328) + k * .3, { size: 34, color: C.tumor, rot: -.2 + k * .12 });
    }
  });
  if (pin > 0) {
    const e = pop(t, w(331) - .1, { from: .5, rise: 50 });
    at(ctx, b.w / 2, 230 + e.dy, { s: e.s, a: e.a }, () => {
      circle(ctx, 0, -40, 34, 1, { color: C.gold, lw: 5, fill: hexA(C.gold, .25) });
      line(ctx, [[0, -6], [0, 60]], 1, { color: C.gold, lw: 5 });
    });
    label(ctx, 'خلّوا هالتفصيل ببالكم', b.w / 2, 380, t, w(331), { size: 46, weight: 700, fam: F.arHero, color: C.gold });
    mono(ctx, 'راجعين لها', b.w / 2, 440, { a: seg(t, w(334), .3), size: 24 });
  }
}
