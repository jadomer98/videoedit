// PART 7 · File 6: Operation Snow White · 1367.76–1710.48 · built 2026-11-23 (helper agent, PLAN-p6-p9.md ## p7, MIX CUTS applied).
// ≈ 65 % B-roll. LIVE real footage in Editnow (R1 torn page Grimm 1812 → archive, R2 magnifier on a ledger, R4 «سنو وايت» word cut-out
// mask, R5 split screen, R7 map with two insets, R8 keyhole) + three /paper-desk documents (P1 Stipulation 1979 quote, P2 the Cooper case,
// P3 the 1980 sentencing memorandum + the Hubbard case) + four styles new to this film: kino-montage (K1–K4, parts/p7_a.js), one-bit-dither
// (D1–D2, parts/p7_a.js), one-line (O, the pen never lifts from the 1971 paperback to the frame-up letter), silent-film (F1 11 June 1976,
// F2 "unindicted co-conspirator"), + a style burst (one file folder: art deco, bauhaus, risograph, scratch film, pictogram, HD-2D, pen plotter).
// Faces: name cards ل. رون هابرد / ماري سو هابرد / بوليت كوبر, «مكتب الحارس» behind him, the sentence card 5 سنوات · 10,000 $.
// NO WOMEN on screen: Mary Sue Hubbard and Paulette Cooper appear only as text. No church logos/symbols, no Disney imagery.
// Every start = a CapCut word start (W); only ends run on (/*end*/). Corrected words on screen (p7/FACTS.md, CapCut corrections).
'use strict';
(() => {
  // ===================== ONE-LINE · 1542.76–1571.28: one stroke, paperback → testimony → the frame-up =====================
  const OS = (() => {
    const w = (a, b) => W(a, b), R = (x, y, ww, hh) => [[x, y], [x + ww, y], [x + ww, y + hh], [x, y + hh], [x, y + 2]];
    const book = [[3710, 1290], [3330, 1290], [3330, 760], [3710, 760], [3710, 1290], [3362, 1290], [3362, 762], [3362, 1290]];
    const mic = [[3020, 1290], [3020, 1180], [2950, 1180], [3090, 1180], [3020, 1180], [3020, 922], ...OL.arc(3020, 860, 46, 62, Math.PI * 0.5, Math.PI * 2.5, 40), [3020, 922], [3020, 1290]];
    const stack = [[2620, 1200]]; for (let i = 0; i < 9; i++) { const y = 1200 - i * 22; stack.push([2860 + (i % 2) * 6, y], [2860, y - 22], [2620 - (i % 2) * 6, y - 22]); }
    const loupe = [...OL.arc(2760, 1000, 110, 110, Math.PI * 0.75, Math.PI * 2.75, 50), [2680, 1080], [2600, 1180], [2580, 1160], [2662, 1062]];
    const court = [[2420, 1230], [2120, 1230], [2120, 820], [2370, 820], [2420, 870], [2420, 1230], [2370, 870], [2370, 820], ...OL.arc(2270, 1140, 46, 46, 0, Math.PI * 2, 30)];
    const phone = [[1990, 1210], [1690, 1210], [1730, 1020], [1950, 1020], [1990, 1210], ...OL.arc(1840, 1110, 64, 64, 0, Math.PI * 2, 36), [1904, 1110], [1960, 1000],
      [1960, 960], ...OL.arc(1840, 990, 150, 60, 0, -Math.PI, 30), [1720, 1000], [1700, 1010]];
    const scrib = []; for (let i = 0; i < 9; i++) scrib.push([1650 - i * 48, 720 + (i % 2) * 70]);
    const tw = [[1490, 1220], [1110, 1220], [1150, 1060], [1450, 1060], [1490, 1220]]; for (let i = 0; i < 7; i++) tw.push(...OL.arc(1180 + i * 40, 1150, 13, 13, 0, Math.PI * 2, 12));
    tw.push([1440, 1060], [1440, 1010], [1160, 1010], [1160, 1060], [1180, 1010], [1180, 860], [1420, 860], [1420, 1010]);
    const sheet = [[1000, 1240], [760, 1240], [760, 820], [960, 820], [1000, 860], [1000, 1240], [960, 860], [960, 822]];
    const fp = OL.spiral(880, 1060, 6, 72, 7, 1.3, 300);
    const env = [[640, 1120], [400, 1120], [400, 940], [640, 940], [640, 1120], [520, 1040], [400, 940], [640, 940]];
    const fly = []; for (let i = 0; i <= 40; i++) { const u = i / 40; fly.push([lerp(400, 40, u), 940 - Math.sin(u * Math.PI) * 260 - u * 150 + Math.sin(u * 18) * 14]); }
    const bldg = [[40, 790], [-200, 790], [-200, 560], [-80, 470], [40, 560], [40, 790], [0, 790], [0, 600], [-40, 600], [-40, 790], [-160, 790], [-160, 600], [-120, 600], [-120, 790]];
    const back = []; for (let i = 0; i <= 60; i++) { const u = i / 60; back.push([lerp(-200, 900, u), 900 + Math.sin(u * Math.PI) * 420]); }
    const ring = OL.arc(880, 1060, 150, 180, Math.PI * 0.5, Math.PI * 2.4, 50);
    return OL.build([
      { pts: book, t0: w('بكتاب', 1542.76), t1: w('فضيحة', 1544.32), w: 6 },
      { pts: mic, t0: w('شهادته', 1546.40), t1: w('وبسائق', 1547.24), w: 5 },
      { pts: stack, t0: w('وبسائق', 1547.24), t1: w('انكشفت', 1548.08), w: 5 },
      { pts: loupe, t0: w('انكشفت', 1548.08), t1: w('تعرضت', 1549.92), w: 6 },
      { pts: court, t0: w('لتعاوي', 1550.52), t1: w('ومضايقات', 1551.24), w: 5 },
      { pts: phone, t0: w('ومضايقات', 1551.24), t1: w('ومحاولات', 1552.2), w: 5 },
      { pts: scrib, t0: w('سمعتها', 1553.64), t1: w('ومن', 1554.24), w: 7 },
      { pts: tw, t0: w('لتلفيق', 1558.24), t1: w('الفكرة', 1561.0), w: 5 },
      { pts: sheet, t0: w('الورق', 1562.8), t1: w('بصمات', 1563.8), w: 5 },
      { pts: fp, t0: w('بصمات', 1563.8), t1: w('رسائل', 1565.08), w: 3.2, acc: true },
      { pts: env, t0: w('رسائل', 1565.08), t1: w('للمنظمة', 1566.12), w: 5 },
      { pts: fly, t0: w('للمنظمة', 1566.12), t1: w('نفسها', 1567.04), w: 4 },
      { pts: bldg, t0: w('نفسها', 1567.04), t1: w('يبين', 1568.08), w: 5 },
      { pts: back, t0: w('هي', 1570.04), t1: w('بعتته', 1570.52), w: 6 },
      { pts: ring, t0: w('بعتته', 1570.52), t1: w('فكر', 1571.28) /*end*/, w: 6 },
    ]);
  })();
  const oneLine = (c, T, s) => {
    const ttl = W('فضيحة', 1544.32), sci = W('الساينتولوجي', 1544.96), nm = W('لتشويه', 1552.92), yb = W('يبين', 1568.08);
    const z = 1.05 - 0.6 * E.io(seg(T, yb, yb + 2.2 /*end*/));
    let sx = 0, sy = 0, n = 0; for (let k = -1.2; k <= 0.6001; k += 0.1) { const [q] = OL.nib(OS, T + k); sx += q[0]; sy += q[1]; n++; }
    const cx = lerp(sx / n, 1700, E.io(seg(T, yb, yb + 2.2 /*end*/))), cy = lerp(sy / n - 40, 980, E.io(seg(T, yb, yb + 2.2 /*end*/)));
    c.fillStyle = OL.paper; c.fillRect(0, 0, WID, HEI);
    c.save(); c.translate(WID / 2, HEI / 2); c.scale(z, z); c.translate(-cx, -cy);
    c.drawImage(OL.paperTex(), -700, -300); c.drawImage(OL.paperTex(), 3500, -300);
    OL.title(c, 'The Scandal', 3382, 900, 50, E.out(seg(T, ttl, ttl + 0.7)));
    OL.title(c, 'of Scientology', 3382, 960, 46, E.out(seg(T, ttl, ttl + 0.9)));
    OL.title(c, 'Paulette Cooper', 3382, 1200, 30, E.out(seg(T, sci, sci + 0.6)), { it: true });
    OL.title(c, 'Tower Publications, 1971', 3382, 1240, 22, E.out(seg(T, sci, sci + 0.6)));
    OL.title(c, 'Paulette Cooper', 1250, 760, 70, E.out(seg(T, nm, nm + 0.6)), { it: true });
    const nb = OL.draw(c, OS, T, z);
    OL.pen(c, nb, 1 - seg(T, W('بعتته', 1570.52), s.t1));
    c.restore();
    // labels: his words, one by one (ink on the paper, bottom right)
    const L = [[['بكتاب', 'اسمه', '«فضيحة', 'الساينتولوجي»'], [s.t0, W('اسمه', 1543.72), ttl, sci], W('بحسب', 1545.96)],
      [['بحسب', 'شهادتها', 'ووثائق', 'انكشفت'], [W('بحسب', 1545.96), W('شهادته', 1546.4), W('وبسائق', 1547.24), W('انكشفت', 1548.08)], W('تعرضت', 1549.92)],
      [['تعرّضت', 'لدعاوى', 'ومضايقات'], [W('تعرضت', 1549.92), W('لتعاوي', 1550.52), W('ومضايقات', 1551.24)], W('ومحاولات', 1552.2)],
      [['ومحاولات', 'لتشويه', 'سمعتها'], [W('ومحاولات', 1552.2), nm, W('سمعتها', 1553.64)], W('محاولة', 1557.64)],
      [['محاولة', 'لتلفيق', 'تهديدات'], [W('محاولة', 1557.64), W('لتلفيق', 1558.24), W('تهديدات', 1559.24)], W('الورق', 1562.8)],
      [['ورق', 'عليه', 'بصماتها'], [W('الورق', 1562.8), W('عليه', 1563.44), W('بصمات', 1563.8)], W('رسائل', 1565.08)],
      [['رسائل', 'تهديد', 'للمنظمة', 'نفسها'], [W('رسائل', 1565.08), W('تهديد', 1565.6), W('للمنظمة', 1566.12), W('نفسها', 1567.04)], W('هي', 1570.04)],
      [['هي', 'اللي', 'بعتتها؟'], [W('هي', 1570.04), W('اللي', 1570.24), W('بعتته', 1570.52)], null]];
    L.forEach(([ws, ts, until]) => { if (T >= ts[0] && (until == null || T < until)) arText(c, T, ws.join(' '), 1820, 1010, { size: 62, wt: 700, color: '#1D1A17', align: 'right', times: ts, mode: 'rise', dur: 0.2 }); });
    if (T >= sci && T < W('تعرضت', 1549.92)) mono(c, 'Paulette Cooper, "The Scandal of Scientology", Tower Publications, 1971', 100, 1040, { size: 18, color: 'rgba(29,26,23,0.7)' });
    if (T >= W('رسائل', 1565.08)) arText(c, T, 'كانون الأول 1972', 1820, 920, { size: 40, wt: 600, color: '#9b2a20', align: 'right', times: W('رسائل', 1565.08), mode: 'rise', dur: 0.2 });
    if (T >= W('الورق', 1562.8)) mono(c, 'Dec. 1972: her stationery stolen; bomb-threat letters; her fingerprint on the second letter (Wikipedia «Paulette Cooper»)', 100, 1040, { size: 17, color: 'rgba(29,26,23,0.7)' });
  };

  // ===================== PAPER DESK (gavana /paper-desk): typed cards with REAL wording only =====================
  const RED_ = '#D93A2B', DESK = { k: null };
  const desk = (c) => {
    if (!DESK.k) { const k = mkCanvas(WID + 600, HEI + 600), g = k.getContext('2d'), r = rng(707); const gr = g.createLinearGradient(0, 0, 0, HEI + 600); gr.addColorStop(0, '#22170f'); gr.addColorStop(1, '#130d08'); g.fillStyle = gr; g.fillRect(0, 0, WID + 600, HEI + 600);
      for (let i = 0; i < 300; i++) { const y = r() * (HEI + 600); g.strokeStyle = `rgba(${r() < 0.5 ? '72,50,32' : '10,7,4'},${(0.2 + r() * 0.35).toFixed(2)})`; g.lineWidth = 1 + r() * 3; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= WID + 600; x += 80) g.lineTo(x, y + 6 * Math.sin(x / (200 + r() * 200) + i)); g.stroke(); }
      const lamp = g.createRadialGradient(1100, 500, 60, 1100, 500, 1100); lamp.addColorStop(0, 'rgba(255,214,160,0.18)'); lamp.addColorStop(1, 'rgba(0,0,0,0.35)'); g.fillStyle = lamp; g.fillRect(0, 0, WID + 600, HEI + 600); DESK.k = k; }
    c.drawImage(DESK.k, -300, -300);
  };
  const camKeys = (T, KC, maxD) => { let cam = KC[KC.length - 1]; for (let i = 1; i < KC.length; i++) if (T < KC[i][0]) { const a = KC[i - 1], b = KC[i], u = E.io(seg(T, a[0], a[0] + Math.min(maxD, b[0] - a[0]))); cam = [0, lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u)]; break; } return cam; };
  // a paper that lands ON its word (lifted, big) and settles 0.3 s later; body(g) draws in card px from its top-left
  const card = (c, T, at, x, y, w, h, rot, col, body) => {
    if (T < at) return; const L = E.in(seg(T, at, at + 0.3)), lift = 1 - L, dt = T - at - 0.3 /*end*/, hop = dt > 0 ? Math.exp(-dt * 14) * Math.sin(dt * 40) * 5 : 0;
    c.save(); c.translate(x - 120 * lift, y - 240 * lift - hop); c.rotate(rot + 0.18 * lift); c.scale(1 + 0.14 * lift, 1 + 0.14 * lift);
    c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 20 + 60 * lift; c.shadowOffsetX = 8 + 50 * lift; c.shadowOffsetY = 14 + 70 * lift; c.fillStyle = col; c.fillRect(-w / 2, -h / 2, w, h); c.shadowColor = 'transparent';
    c.translate(-w / 2, -h / 2); body(c); c.restore();
  };
  const serif = (c, str, x, y, size, o = {}) => { c.font = `${o.it ? 'italic ' : ''}${o.wt || 400} ${size}px Georgia, "Times New Roman", serif`; c.fillStyle = o.color || '#16181b'; c.textAlign = o.align || 'left'; c.direction = 'ltr'; c.textBaseline = 'alphabetic'; c.fillText(str, x, y); return c.measureText(str).width; };
  const monoT = (c, str, x, y, size, color) => { c.font = `400 ${size}px "PlexMono", "Courier New", monospace`; c.fillStyle = color || '#1d1d1d'; c.textAlign = 'left'; c.direction = 'ltr'; c.textBaseline = 'alphabetic'; c.fillText(str, x, y); return c.measureText(str).width; };
  const wrap = (c, str, fnt, maxW) => { c.font = fnt; const out = []; let cur = ''; str.split(' ').forEach(w => { const t = cur ? cur + ' ' + w : w; if (cur && c.measureText(t).width > maxW) { out.push(cur); cur = w; } else cur = t; }); if (cur) out.push(cur); return out; };
  const under = (c, T, at, x0, x1, y, w = 5) => { if (T < at) return; const p = E.out(seg(T, at, at + 0.45)); c.save(); c.strokeStyle = 'rgba(212,35,27,0.92)'; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + (x1 - x0) * p, y); c.stroke(); c.restore(); };
  const label = (c, T, words, times, until, o = {}) => {   // cut-out label bottom right: the spoken words, each on its word
    if (T < times[0] || (until != null && T >= until)) return;
    const L = arLayout(c, words.join(' '), 0, { size: o.size || 56, wt: 800 }), w = L.total + 80, x1 = o.x || 1820;
    c.save(); c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowBlur = 14; c.fillStyle = '#fff'; c.fillRect(x1 + 40 - w, (o.y || 1022) - 66, w, 96); c.restore();
    arText(c, T, words.join(' '), x1, o.y || 1022, { size: o.size || 56, wt: 800, color: '#111', align: 'right', times, mode: 'pop', dur: 0.2 });
  };
  const arOn = (c, T, words, times, x, y, size, color) => arText(c, T, words.join(' '), x, y, { size, wt: 700, color: color || '#16181b', align: 'right', times, mode: 'rise', dur: 0.2 });

  // P1 · 1527.20–1532.48 · the 1975 instruction (Stipulation of Evidence, 1979)
  const p1 = (c, T, s) => {
    const bt = W('بتصير', 1528.04), mk = W('المشكلة', 1528.52), ak = W('اكبر', 1529.32), mn = W('من', 1529.68), ml = W('الملف', 1529.92), ll = W('اللي', 1530.44), bd = W('بدك', 1530.8), tk = W('تخفيه', 1531.16);
    const cam = camKeys(T, [[s.t0, 960, 520, 0.95], [mk, 960, 520, 0.95], [ak, 900, 560, 1.22], [s.t1, 900, 560, 1.26]], 0.8);
    withCam(c, cam[1], cam[2], cam[3], () => {
      desk(c);
      card(c, T, s.t0, 960, 520, 1000, 560, -0.025, '#F2ECDC', (g) => {
        g.fillStyle = 'rgba(80,120,170,0.28)'; for (let y = 120; y < 540; y += 38) g.fillRect(0, y, 1000, 1.2); g.fillStyle = 'rgba(200,60,60,0.4)'; g.fillRect(0, 96, 1000, 2);
        serif(g, 'United States v. Mary Sue Hubbard et al., Crim. No. 78-401 (D.D.C.)', 40, 60, 25, { wt: 700 });
        serif(g, 'Stipulation of Evidence, October 1979 · spring 1975, to Kember and Heldt:', 40, 140, 21, { color: '#4a4d52' });
        const Q = wrap(g, '“use any method at our disposal to win the battle and gain our non-profit (tax) status”', 'italic 400 46px Georgia, "Times New Roman", serif', 900);
        Q.forEach((l, i) => serif(g, l, 40, 230 + i * 66, 46, { it: true }));
        g.font = 'italic 400 46px Georgia, "Times New Roman", serif'; const x0 = 40 + g.measureText('“use ').width, x1 = 40 + g.measureText('“use any method at our disposal').width; under(g, T, ak, x0, x1, 246);
        serif(g, 'Quoted in Wikipedia «Operation Snow White» from the 1979 Stipulation of Evidence', 40, 525, 16, { color: '#6a6d72' });
      });
    });
    label(c, T, ['المراسلات', 'بتصير', 'المشكلة', 'أكبر'], [s.t0, bt, mk, ak], mn);
    label(c, T, ['من', 'الملف', 'اللي', 'بدّك', 'تخفيه'], [mn, ml, ll, bd, tk]);
  };
  // P2 · 1585.40–1593.64 · the case against Paulette Cooper (text only)
  const p2 = (c, T, s) => {
    const wj = W('واجهت', 1586.04), it = W('اتهامات', 1586.6), wk = W('وخطر', 1587.32), ml = W('ملاحقة', 1587.96), jn = W('جنائية', 1588.64), ink = W('انكشف', 1590.0), jz = W('جزء', 1590.64), aw = W('اوسع', 1591.04);
    const cam = camKeys(T, [[s.t0, 960, 520, 0.9], [it, 960, 520, 0.9], [jn, 980, 440, 1.15], [ink, 980, 560, 1.12], [s.t1, 980, 560, 1.16]], 0.9);
    withCam(c, cam[1], cam[2], cam[3], () => {
      desk(c);
      card(c, T, it, 980, 520, 980, 520, 0.02, '#F3EEDC', (g) => {
        g.fillStyle = 'rgba(80,120,170,0.3)'; for (let y = 130; y < 500; y += 40) g.fillRect(0, y, 980, 1.2); g.fillStyle = 'rgba(200,60,60,0.45)'; g.fillRect(0, 104, 980, 2);
        const w1 = monoT(g, 'THE UNITED STATES OF AMERICA', 40, 58, 28), w2 = monoT(g, 'vs. PAULETTE MARCIA COOPER', 40, 94, 28); under(g, T, jn, 40, 40 + Math.max(w1, w2), 104, 5);
        arOn(g, T, ['17 أيار 1973: توجيه الاتهام'], [it], 940, 210, 46); monoT(g, 'May 17, 1973 — indicted', 40, 260, 20, '#4a4d52');
        if (T >= ink) { arOn(g, T, ['16 أيلول 1975: إسقاط الدعوى'], [ink], 940, 360, 46); monoT(g, 'Sept. 16, 1975 — nolle prosequi filed by the U.S. Attorney', 40, 410, 20, '#4a4d52'); }
        monoT(g, 'Source: Wikipedia «Paulette Cooper»', 40, 492, 15, '#6a6d72');
      });
    });
    label(c, T, ['كوبر', 'واجهت', 'اتهامات'], [s.t0, wj, it], wk);
    label(c, T, ['وخطر', 'ملاحقة', 'جنائية'], [wk, ml, jn], ink);
    label(c, T, ['انكشف', 'جزء', 'أوسع'], [ink, jz, aw]);
  };
  // P3 · 1650.00–1664.96 · the 1980 sentencing memorandum (verbatim) + the Hubbard case card
  const MEMO = ['Indeed, they arrogantly placed themselves above the law meting out ther personal brand of punishment to those "guilty" of opposing their selfish aims.',
    'The crimes committed by these defendants is of a breadth and scope previously unheard. No building, office, desk, or files was safe from their snooping and prying. No individual or organization was free from their despicable scheming and warped minds. The tools of their trade were miniature transmitters, lock picks, secret codes, forged credentials, and any other devices they found necessary to carry out their heinous schemes.'];
  const p3 = (c, T, s) => {
    const ws = W('وصلت', 1650.72), ld = W('لادانات', 1651.2), lm = W('لمسؤولين', 1651.92), mr = W('ماري', 1655.44), su = W('سو', 1655.96), hb = W('هابرد', 1656.36), ta = W('التامر', 1658.48), sr = W('وسرقة', 1659.28), mt = W('ممتلكات', 1659.88), hk = W('حكومية', 1660.56);
    const ar = W('وعرقلت', 1661.28), ad = W('العدالة', 1662.04), bh = W('بحسب', 1662.68), mf = W('وملفه', 1664.12);
    const cam = camKeys(T, [[s.t0, 560, 500, 1.3], [ld, 560, 500, 1.3], [lm, 1340, 520, 1.25], [bh, 1340, 520, 1.25], [mf, 640, 470, 1.3], [s.t1, 640, 470, 1.33]], 1.0);
    withCam(c, cam[1], cam[2], cam[3], () => {
      desk(c);
      card(c, T, s.t0, 560, 540, 760, 960, -0.03, '#EFE9DA', (g) => {
        monoT(g, 'SENTENCING MEMORANDUM OF THE UNITED STATES OF AMERICA', 40, 60, 17); monoT(g, 'U.S. v. Jane Kember, Morris Budlong · Criminal No. 78-401(2)&(3) · D.D.C. · 1980', 40, 88, 13, '#4a4d52');
        const fnt = '400 20px "PlexMono", "Courier New", monospace'; let y = 150, hl = null;
        MEMO.forEach((para, pi) => { const lines = wrap(g, para, fnt, 680);
          lines.forEach(l => { const w = monoT(g, l, 40, y, 20); if (pi === 1) { const a = l.indexOf('No building'), b = l.indexOf('prying.'); if (a >= 0 || b >= 0 || (hl && !hl.done)) { g.font = fnt;
            const xa = a >= 0 ? 40 + g.measureText(l.slice(0, a)).width : 40, xb = b >= 0 ? 40 + g.measureText(l.slice(0, b + 7)).width : 40 + w; (hl = hl || { seg: [] }).seg.push([xa, xb, y]); if (b >= 0) hl.done = true;
            const f = l.indexOf('files'); if (f >= 0) hl.files = [40 + g.measureText(l.slice(0, f)).width, 40 + g.measureText(l.slice(0, f + 5)).width, y]; } }
            y += 30; }); y += 26; });
        if (hl && T >= bh) { const p = E.out(seg(T, bh, bh + 0.7)), tot = hl.seg.reduce((a, q) => a + q[1] - q[0], 0); let left = tot * p;
          g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(232,90,70,0.55)'; hl.seg.forEach(([a, b, yy]) => { const L = Math.min(b - a, left); if (L > 0) g.fillRect(a - 2, yy - 20, L + 4, 27); left -= L; }); g.restore(); }
        if (hl && hl.files && T >= mf) { const [a, b, yy] = hl.files, p = E.out(seg(T, mf, mf + 0.5)); g.save(); g.strokeStyle = 'rgba(212,35,27,0.95)'; g.lineWidth = 4; g.beginPath(); g.ellipse((a + b) / 2, yy - 7, (b - a) / 2 + 16, 22, -0.03, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p); g.stroke(); g.restore(); }
        monoT(g, 'Wikisource · United States of America v. Jane Kember, Morris Budlong, Sentencing Memorandum (1980)', 40, 935, 12, '#6a6d72');
      });
      card(c, T, ld, 1360, 520, 820, 760, 0.025, '#F3EEDC', (g) => {
        g.fillStyle = 'rgba(80,120,170,0.28)'; for (let y = 150; y < 740; y += 44) g.fillRect(0, y, 820, 1.2); g.fillStyle = 'rgba(200,60,60,0.45)'; g.fillRect(0, 124, 820, 2);
        monoT(g, 'UNITED STATES v. MARY SUE HUBBARD et al.', 36, 56, 25); monoT(g, 'Crim. No. 78-401 · U.S. District Court, D.C.', 36, 96, 20, '#4a4d52');
        arOn(g, T, ['إدانات'], [ld], 780, 200, 58, '#9b2a20');
        arOn(g, T, ['11 مسؤولاً بالمنظمة'], [lm], 780, 280, 42);
        arOn(g, T, ['ماري', 'سو', 'هابرد'], [mr, su, hb], 780, 370, 52); if (T >= hb) monoT(g, 'Mary Sue Hubbard', 36, 364, 22, '#4a4d52');
        const tick = (at, y) => { if (T < at) return; const p = E.out(seg(T, at, at + 0.3)); g.save(); g.strokeStyle = RED_; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(760, y - 16); g.lineTo(lerp(760, 776, p), lerp(y - 16, y, p)); if (p > 0.5) g.lineTo(lerp(776, 800, (p - 0.5) * 2), lerp(y, y - 34, (p - 0.5) * 2)); g.stroke(); g.restore(); };
        arOn(g, T, ['التآمر'], [ta], 730, 480, 44); tick(ta, 470);
        arOn(g, T, ['سرقة', 'ممتلكات', 'حكومية'], [sr, mt, hk], 730, 560, 44); tick(sr, 550);
        arOn(g, T, ['عرقلة', 'العدالة'], [ar, ad], 730, 640, 44); tick(ar, 630);
        monoT(g, 'Conspiracy · theft of government property · obstruction of justice', 36, 716, 16, '#4a4d52');
      });
    });
    label(c, T, ['القضية', 'وصلت', 'لإدانات'], [s.t0, ws, ld], lm);
    if (T >= bh) { const a = E.out(seg(T, bh, bh + 0.3)); c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(10,10,12,0.88)'; c.fillRect(200, 930, 1660, 130); c.fillStyle = RED_; c.fillRect(1854, 930, 6, 130); c.restore();
      arText(c, T, '«لا مبنى ولا مكتب ولا طاولة ولا ملفات كانت بمأمن من تجسّسهم»', 1820, 990, { size: 44, wt: 700, color: '#F4F1EA', align: 'right', times: bh, mode: 'rise', dur: 0.25 });
      arText(c, T, 'مذكرة الحكم، الحكومة الأمريكية ضد كيمبر وبودلونغ، 1980', 1820, 1040, { size: 26, wt: 500, color: '#E8B04A', align: 'right', times: bh, mode: 'rise', dur: 0.25 }); }
  };

  // ===================== SILENT FILM · F1 1598.16–1614.96 (11 June 1976) · F2 1675.96–1683.92 =====================
  const sfCourt = IMG('p7/sf_court.jpg');
  const corridor = (g, lit) => {   // a courthouse corridor at night: one-point perspective in grey values + hatching in the darks
    g.fillStyle = '#2b2b2b'; g.fillRect(0, 0, 1440, 1080);
    const vx = 720, vy = 470; g.fillStyle = '#545454'; g.beginPath(); g.moveTo(0, 1080); g.lineTo(vx - 90, vy + 70); g.lineTo(vx + 90, vy + 70); g.lineTo(1440, 1080); g.closePath(); g.fill();   // floor
    g.fillStyle = '#3c3c3c'; g.beginPath(); g.moveTo(0, 0); g.lineTo(vx - 90, vy - 90); g.lineTo(vx + 90, vy - 90); g.lineTo(1440, 0); g.closePath(); g.fill();                               // ceiling
    g.fillStyle = lit ? '#e8e2d2' : '#151515'; g.fillRect(vx - 90, vy - 90, 180, 160);                                                                                              // the far door
    if (lit) { g.fillStyle = 'rgba(240,232,210,0.35)'; g.beginPath(); g.moveTo(vx - 90, vy + 70); g.lineTo(vx + 90, vy + 70); g.lineTo(1000, 1080); g.lineTo(440, 1080); g.closePath(); g.fill(); }
    [0.25, 0.5, 0.75].forEach(u => { [[-1], [1]].forEach(([sd]) => { const x0 = vx + sd * lerp(720, 90, u), x1 = vx + sd * lerp(720, 90, u + 0.1), y0 = lerp(0, vy - 90, u), y1 = lerp(1080, vy + 70, u);
      g.fillStyle = '#1a1a1a'; g.beginPath(); g.moveTo(x0, lerp(y0, vy - 90, 0.35)); g.lineTo(x1, lerp(lerp(0, vy - 90, u + 0.1), vy - 90, 0.35)); g.lineTo(x1, lerp(1080, vy + 70, u + 0.1)); g.lineTo(x0, y1); g.closePath(); g.fill(); }); });
    g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 1.5; for (let i = -1080; i < 1440; i += 9) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 300, 300); g.stroke(); }                       // hatching in the ceiling darks
    g.strokeStyle = '#0d0d0d'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 1080); g.lineTo(vx - 90, vy + 70); g.moveTo(1440, 1080); g.lineTo(vx + 90, vy + 70); g.moveTo(0, 0); g.lineTo(vx - 90, vy - 90); g.moveTo(1440, 0); g.lineTo(vx + 90, vy - 90); g.stroke();
  };
  const f1 = (c, T, s) => {
    const ink = W('انكشف', 1600.52), wj = W('وجود', 1601.2), sh = W('شخصين', 1601.72), dk = W('داخل', 1603.72), bw = W('بواشنطن', 1605.28), bst = W('باستخدام', 1606.48), aw = W('اوراق', 1607.28), dh = W('دخول', 1608.32), mz = W('مزورة', 1608.88);
    const hm = W('هالمواجهة', 1609.56), ft = W('فتحت', 1610.84), tq = W('لتحقيق', 1611.72), sb = W('لشبكة', 1613.36);
    SF.frame(c, T, (g, Tq) => {
      if (T < dk) { SF.card(g, T, [{ words: ['11 حزيران 1976'], times: [s.t0], y: 430, size: 110 }, { words: ['انكشف', 'وجود', 'شخصين'], times: [ink, wj, sh], y: 640, size: 92 }], { latin: 'Washington, D.C., about 7 p.m.', latinY: 790 }); return; }
      if (T < bst) {   // the U.S. Courthouse (the real building, redrawn), two men walk to the door; the iris narrows on «بواشنطن»
        const z = 1.04 + 0.08 * seg(Tq, dk, bst); g.save(); g.translate(720, 540); g.scale(z, z); g.translate(-720, -540); if (sfCourt.naturalWidth) g.drawImage(sfCourt, 0, 0, 1440, 1080); g.restore();
        g.fillStyle = 'rgba(10,14,30,0.35)'; g.fillRect(0, 0, 1440, 1080);   // night tint
        const u = seg(Tq, dk, bst); SF.man(g, lerp(250, 560, u), 1000, 1.3, Tq * 9, 1, { case: true }); SF.man(g, lerp(150, 470, u), 1010, 1.34, Tq * 9 + 1.4, 1);
        if (T >= bw) SF.iris(g, 520, 800, lerp(900, 420, E.io(seg(Tq, bw, bst))));
        return;
      }
      if (T < aw) {    // iris opens on a forged card in a man's hand (no text: we don't have the real card)
        g.fillStyle = '#4a4a4a'; g.fillRect(0, 0, 1440, 1080); g.fillStyle = '#d9d2c2'; g.save(); g.translate(720, 560); g.rotate(-0.08); roundRect(g, -300, -190, 600, 380, 18); g.fill();
        g.strokeStyle = '#111'; g.lineWidth = 4; g.stroke(); g.fillStyle = '#6a6a6a'; g.fillRect(-260, -150, 180, 230); g.fillStyle = '#1c1c1c'; g.beginPath(); g.arc(-170, -70, 52, 0, Math.PI * 2); g.fill(); g.fillRect(-235, -10, 130, 90);
        g.strokeStyle = '#333'; g.lineWidth = 6; g.beginPath(); g.arc(150, -20, 90, 0, Math.PI * 2); g.stroke(); g.restore();
        g.fillStyle = '#1e1e1e'; g.fillRect(900, 700, 600, 140); g.fillStyle = '#cfc8bb'; g.beginPath(); g.ellipse(930, 760, 70, 52, 0, 0, Math.PI * 2); g.fill();   // the cuff and the hand
        SF.iris(g, 720, 560, lerp(0, 560, E.out(seg(Tq, bst, bst + 0.6))));
        return;
      }
      if (T < hm) { SF.card(g, T, [{ words: ['أوراق', 'دخول', 'مزوّرة'], times: [aw, dh, mz], y: 560, size: 120 }]); return; }
      // the corridor: the two men stopped; the far door opens on «فتحت»; on «لشبكة» an iris-out to a network of dots
      corridor(g, T >= ft); SF.man(g, 600, 900, 1.6, 0, -1); SF.man(g, 820, 905, 1.62, 0.4, 1, { case: true });
      if (T >= sb) { const r = lerp(0, 1000, E.io(seg(Tq, sb, sb + 1.0))); g.save(); g.beginPath(); g.arc(720, 520, r, 0, Math.PI * 2); g.clip(); g.fillStyle = '#121212'; g.fillRect(0, 0, 1440, 1080);
        const rr = rng(1976), P = []; for (let i = 0; i < 34; i++) P.push([160 + rr() * 1120, 140 + rr() * 800]); const k = seg(Tq, sb, s.t1);
        g.strokeStyle = 'rgba(230,224,210,0.7)'; g.lineWidth = 2; P.forEach((p, i) => { if (i / P.length > k * 1.4) return; const q = P[(i * 7 + 3) % P.length], q2 = P[(i * 11 + 5) % P.length]; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.moveTo(p[0], p[1]); g.lineTo(q2[0], q2[1]); g.stroke(); });
        g.fillStyle = '#ECE6D8'; P.forEach((p, i) => { if (i / P.length > k * 1.4 + 0.1) return; g.beginPath(); g.arc(p[0], p[1], i % 5 ? 7 : 13, 0, Math.PI * 2); g.fill(); }); g.restore(); }
      else if (T >= tq) SF.iris(g, 720, 520, lerp(1000, 520, E.io(seg(Tq, tq, sb))));
    }, { sepia: 0.24 });
  };
  const f2 = (c, T, s) => {
    const jn = W('جنائي', 1676.48), ab = W('ابتعد', 1679.88), zh = W('الظهور', 1680.92);
    SF.frame(c, T, (g, Tq) => {
      if (T < ab) { SF.card(g, T, [{ words: ['ل. رون هابرد:'], times: [s.t0], y: 380, size: 80, color: '#bdb6a6' }, { words: ['«شريك', 'متآمر', 'غير', 'متّهم»'], times: [s.t0], y: 560, size: 104 },
        { words: ['حسب', 'الادعاء', 'الفيدرالي'], times: [jn], y: 720, size: 52, color: '#bdb6a6' }], { latin: '"unindicted co-conspirator"', latinY: 830 }); return; }
      // a man walks away down a long road at dusk; the iris closes on him from «الظهور»
      const sky = g.createLinearGradient(0, 0, 0, 600); sky.addColorStop(0, '#5d5d5d'); sky.addColorStop(1, '#bdbdbd'); g.fillStyle = sky; g.fillRect(0, 0, 1440, 600);
      g.fillStyle = '#3a3a3a'; g.fillRect(0, 600, 1440, 480); g.fillStyle = '#7a7a7a'; g.beginPath(); g.moveTo(560, 1080); g.lineTo(712, 600); g.lineTo(728, 600); g.lineTo(880, 1080); g.closePath(); g.fill();
      for (let i = 0; i < 9; i++) { const u = i / 9, x = lerp(80, 690, u), x2 = lerp(1360, 750, u), y = lerp(1000, 610, u), h = lerp(420, 30, u); g.fillStyle = '#1c1c1c'; [x, x2].forEach(xx => { g.fillRect(xx - 4 * (1 - u) - 1, y - h, 8 * (1 - u) + 2, h); g.beginPath(); g.arc(xx, y - h, 60 * (1 - u) + 6, 0, Math.PI * 2); g.fill(); }); }
      const u = seg(Tq, ab, s.t1), y = lerp(1000, 700, Math.pow(u, 0.7)), sc = lerp(1.5, 0.35, Math.pow(u, 0.7)); SF.man(g, 720, y, sc, Tq * 8, 1);
      if (T >= zh) SF.iris(g, 720, y - 110 * sc, lerp(900, 0, E.io(seg(Tq, zh, s.t1))));
    }, { sepia: 0.36 });
  };

  // ===================== STYLE BURST · 1683.92–1693.68: one file folder through 7 renderers, vertical wipes =====================
  const FX = 960, FY = 470;
  const fold = (c, s, open) => {   // the folder outline (centred, scale s), returns nothing; caller strokes/fills each path via callbacks
    const P = {}; const o = 1 - open;
    P.back = () => { c.beginPath(); c.moveTo(-330 * s, -200 * s); c.lineTo(-130 * s, -200 * s); c.lineTo(-100 * s, -240 * s); c.lineTo(70 * s, -240 * s); c.lineTo(100 * s, -200 * s); c.lineTo(330 * s, -200 * s); c.lineTo(330 * s, 220 * s); c.lineTo(-330 * s, 220 * s); c.closePath(); };
    P.paper = () => { c.beginPath(); c.rect(-290 * s, (-230 + 70 * o) * s, 560 * s, 360 * s); };
    P.front = () => { c.beginPath(); c.moveTo(-330 * s, (-110 + 80 * o) * s); c.lineTo(330 * s, (-110 + 80 * o) * s); c.lineTo(350 * s, 220 * s); c.lineTo(-350 * s, 220 * s); c.closePath(); };
    return P;
  };
  const R7 = [
    (c, T, op) => {   // art deco: black, gold sunburst, stepped double line
      c.fillStyle = '#0d0c0a'; c.fillRect(0, 0, WID, HEI); c.save(); c.translate(FX, FY + 230); for (let i = 0; i < 24; i++) { c.rotate(Math.PI / 24); c.fillStyle = i % 2 ? 'rgba(201,165,74,0.22)' : 'rgba(201,165,74,0.08)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-40, -1400); c.lineTo(40, -1400); c.closePath(); c.fill(); } c.restore();
      c.save(); c.translate(FX, FY); const P = fold(c, 1, op); c.strokeStyle = '#C9A54A'; c.fillStyle = '#0d0c0a'; c.lineWidth = 6; P.back(); c.fill(); c.stroke(); P.paper(); c.fill(); c.lineWidth = 2; c.stroke(); c.lineWidth = 6; P.front(); c.fill(); c.stroke();
      c.lineWidth = 2; for (let k = 1; k <= 3; k++) { c.beginPath(); c.moveTo(-300 + k * 14, 200 - k * 12); c.lineTo(300 - k * 14, 200 - k * 12); c.stroke(); } c.beginPath(); c.moveTo(0, -60); c.lineTo(40, 0); c.lineTo(0, 60); c.lineTo(-40, 0); c.closePath(); c.stroke(); c.restore(); },
    (c, T, op) => {   // bauhaus: cream, primary shapes
      c.fillStyle = '#EFE8D8'; c.fillRect(0, 0, WID, HEI); c.fillStyle = '#1a1a1a'; c.fillRect(0, 820, WID, 30); c.save(); c.translate(1500, 230); c.fillStyle = '#F2C230'; c.beginPath(); c.arc(0, 0, 150, 0, Math.PI * 2); c.fill(); c.restore();
      c.save(); c.translate(FX, FY); const P = fold(c, 1, op); c.fillStyle = '#C8352B'; P.back(); c.fill(); c.fillStyle = '#F7F3EA'; P.paper(); c.fill(); c.fillStyle = '#1F4E9C'; P.front(); c.fill();
      c.fillStyle = '#F2C230'; c.beginPath(); c.arc(0, 60, 70, 0, Math.PI * 2); c.fill(); c.fillStyle = '#1a1a1a'; c.fillRect(-350, 200, 700, 20); c.restore(); },
    (c, T, op) => {   // risograph: two inks (fluo pink, blue) misregistered, grain
      c.fillStyle = '#F4EFE6'; c.fillRect(0, 0, WID, HEI); c.save(); c.globalCompositeOperation = 'multiply';
      [['#FF48B0', 7, -5], ['#0078BF', -6, 6]].forEach(([col, dx, dy], i) => { c.save(); c.translate(FX + dx, FY + dy); const P = fold(c, 1, op); c.fillStyle = col; c.globalAlpha = 0.85; if (i === 0) { P.back(); c.fill(); } else { P.front(); c.fill(); P.paper(); c.lineWidth = 8; c.strokeStyle = col; c.stroke(); } c.restore(); });
      c.restore(); const r = rng(Math.floor(T * 25)); c.fillStyle = 'rgba(244,239,230,0.5)'; for (let i = 0; i < 2500; i++) c.fillRect(r() * WID, r() * HEI, 2, 2); },
    (c, T, op) => {   // scratch film: black emulsion scratched white, jitter per frame, sprockets
      c.fillStyle = '#060606'; c.fillRect(0, 0, WID, HEI); const f = Math.floor(T * 25), j = [(Math.sin(f * 12.9) * 3), (Math.cos(f * 7.1) * 3)];
      c.fillStyle = '#1b1b1b'; for (let y = 20; y < HEI; y += 110) { c.fillRect(40, y, 50, 70); c.fillRect(WID - 90, y, 50, 70); }
      c.save(); c.translate(FX + j[0], FY + j[1]); const P = fold(c, 1, op); c.strokeStyle = '#F2F0EA'; c.lineCap = 'round'; for (let k = 0; k < 3; k++) { c.lineWidth = 3 - k; c.save(); c.translate(Math.sin(f + k) * 4, Math.cos(f * 1.3 + k) * 4); P.back(); c.stroke(); P.front(); c.stroke(); P.paper(); c.stroke(); c.restore(); } c.restore();
      c.strokeStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < 4; i++) { const x = (Math.sin(f * 3.7 + i * 9) * 0.5 + 0.5) * WID; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 5, HEI); c.stroke(); } },
    (c, T, op) => {   // pictogram (isotype): flat dark shapes on white, counted row
      c.fillStyle = '#FAFAF7'; c.fillRect(0, 0, WID, HEI); c.save(); c.translate(FX, FY - 40); const P = fold(c, 0.85, op); c.fillStyle = '#26282B'; P.back(); c.fill(); c.fillStyle = '#FAFAF7'; P.paper(); c.fill(); c.fillStyle = '#26282B'; P.front(); c.fill(); c.restore();
      for (let i = 0; i < 9; i++) { c.save(); c.translate(560 + i * 100, 800); const P = fold(c, 0.11, op); c.fillStyle = i === 4 ? '#D93A2B' : '#26282B'; P.back(); c.fill(); c.restore(); } },
    (c, T, op) => {   // HD-2D: pixel art (1/8 res) + bokeh depth + bloom
      const k = mkCanvas(240, 135), g = k.getContext('2d'); g.fillStyle = '#18202b'; g.fillRect(0, 0, 240, 135); g.fillStyle = '#2c3a4a'; g.fillRect(0, 95, 240, 40);
      g.save(); g.translate(120, 59); const P = fold(g, 0.125, op); g.fillStyle = '#a8742f'; P.back(); g.fill(); g.fillStyle = '#efe6cf'; P.paper(); g.fill(); g.fillStyle = '#d39a45'; P.front(); g.fill(); g.restore();
      c.save(); c.imageSmoothingEnabled = false; c.drawImage(k, 0, 0, WID, HEI); c.restore();
      c.save(); c.globalCompositeOperation = 'screen'; c.filter = 'blur(18px)'; [[300, 260, 70, '255,190,90'], [1620, 210, 90, '120,180,255'], [1500, 820, 60, '255,150,80'], [380, 860, 80, '150,200,255']].forEach(([x, y, r, col]) => { c.fillStyle = `rgba(${col},0.55)`; c.beginPath(); c.arc(x, y + Math.sin(T * 2 + x) * 8, r, 0, Math.PI * 2); c.fill(); }); c.restore(); },
    (c, T, op) => {   // pen plotter: blue ink hatching on white
      c.fillStyle = '#FBFBF8'; c.fillRect(0, 0, WID, HEI); c.save(); c.translate(FX, FY); const P = fold(c, 1, op); c.strokeStyle = '#1F3FA8'; c.lineWidth = 1.6;
      const hatch = (path, ang, gap) => { c.save(); path(); c.clip(); c.rotate(ang); for (let x = -900; x < 900; x += gap) { c.beginPath(); c.moveTo(x, -900); c.lineTo(x, 900); c.stroke(); } c.restore(); };
      hatch(P.back, 0.8, 9); hatch(P.paper, -0.8, 22); hatch(P.front, 0.2, 7); c.lineWidth = 2.4; P.back(); c.stroke(); P.paper(); c.stroke(); P.front(); c.stroke(); c.restore(); },
  ];
  const burst = (c, T, s) => {
    const bT = [s.t0, W('مثال', 1685.36), W('منظمة', 1686.16), W('تتحكم', 1687.28), W('بالمعلومات', 1687.84), W('اختراق', 1689.88), W('حكومية', 1691.2)], adl = W('ادلة', 1692.84);
    const op = T >= adl ? 1 - E.io(seg(T, adl, adl + 0.4)) : 1;
    let i = 0; for (let q = 0; q < bT.length; q++) if (T >= bT[q]) i = q; const lt = T - bT[i];
    if (i > 0 && lt < 0.2) { R7[i - 1](c, T, op); resetCtx(c); const edge = WID * (1 - E.io(lt / 0.2)); c.save(); c.beginPath(); c.rect(edge, 0, WID - edge, HEI); c.clip(); R7[i](c, T, op); c.restore(); c.save(); c.fillStyle = '#fff'; c.fillRect(edge - 2, 0, 4, HEI); c.restore(); }
    else R7[i](c, T, op);
    resetCtx(c);
    const kw = T < bT[2] ? [['العملية', 'ضلّت', 'مثال'], [s.t0, W('ضلت', 1684.72), bT[1]]] : T < bT[5] ? [['منظمة', 'حاولت', 'تتحكم', 'بالمعلومات'], [bT[2], W('حاولت', 1686.84), bT[3], bT[4]]] : [['اختراق', 'جهات', 'حكومية', 'وإخفاء', 'أدلة'], [bT[5], W('جهات', 1690.68), bT[6], W('واخفاء', 1692.08), adl]];
    arText(c, T, kw[0].join(' '), WID / 2, 1000, { size: 64, wt: 700, color: '#F4F1EA', align: 'center', times: kw[1], mode: 'rise', dur: 0.2, plate: 'rgba(10,10,12,0.88)', bar: '#D93A2B' });
  };

  // ===================== the part =====================
  const z = (at) => ({ zoom: { kind: 'punch', at } }), push = { zoom: { kind: 'push' } };
  PART('p7', 1367.76, 1710.48, [
    LV(1367.76, { name: 'R1', preview: LVP7('R1') }),
    F(W('الساينتولوجي', 1374.52), { ...push, preview: LVP7('N1') }),                                     // name card ل. رون هابرد on «الون»
    B(W('الانتقادات', 1392.16), 'kino', P7.K1),
    LV(W('الاعفاء', 1406.2), { name: 'R2', preview: LVP7('R2') }),
    F(W('خلافات', 1416.52), z(W('استهداف', 1424.24))),
    LV(W('بالسبعينيات', 1432.16), { name: 'R4', preview: LVP7('R4') }),
    B(W('اختراق', 1446.92), 'kino', P7.K2),
    B(W('بعض', 1463.84), 'dither', P7.D1),
    LV(W('تخيل', 1480.12), { name: 'R5', preview: LVP7('R5') }),
    F(W('ممكن', 1490.16), { ...push, preview: LVP7(['BW', 'N2']) }),                                      // «مكتب الحارس» behind him, name card ماري سو هابرد
    F(W('العملية', 1506.0), z(W('وعرقلت', 1511.84))),
    B(W('ومع', 1513.76), 'dither', P7.D2),
    F(W('وهون', 1520.44), z(W('المفارقة', 1520.96))),
    B(W('المراسلات', 1527.2), 'paperdesk7', p1),
    F(W('بس', 1532.48), { ...push, preview: LVP7('N3') }),                                                // name card بوليت كوبر
    B(W('بكتاب', 1542.76), 'oneline', oneLine),
    F(W('فكر', 1571.28), z(W('بصمتك', 1575.36))),
    B(W('كوبر', 1585.4), 'paperdesk7', p2),
    F(W('وهون', 1593.64), push),
    B(W('1,976', 1598.16), 'silent', f1),
    LV(W('وبالف', 1614.96), { name: 'R7', preview: LVP7('R7') }),
    B(W('وانضبطت', 1622.36), 'kino', P7.K3),
    F(W('يعني', 1641.88), z(W('بيكشف', 1647.24))),
    B(W('القضية', 1650.0), 'paperdesk7', p3),
    F(W('مارسو', 1664.96), { ...push, preview: LVP7('CD') }),                                              // 5 سنوات · 10,000 $ beside him
    B(W('حكم', 1675.96), 'silent', f2),
    B(W('العملية', 1683.92), 'burst7', burst),
    F(W('هون', 1693.68), z(W('بصورة', 1697.36))),
    B(W('مداهمات', 1699.04), 'kino', P7.K4),
    LV(W('وباقي', 1703.2), { name: 'R8', preview: LVP7('R8') }),
    F(W('سؤال', 1708.32), push),
  ]);
})();
STYLES.paperdesk7 = { tr: 'cut', post: (c, T) => { vignette(c, 0.4); grain(c, T, 0.04); } };
STYLES.burst7 = { tr: 'cut', post: (c, T) => grain(c, T, 0.04) };
