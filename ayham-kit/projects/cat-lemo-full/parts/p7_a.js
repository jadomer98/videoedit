// PART 7 shots, file A: kino-montage K1–K4 and one-bit-dither D1–D2 (the part list is in parts/p7.js). Facts: p7/FACTS.md.
// Every start = a CapCut word (W). Only ends run on (/*end*/ or the second argument of seg / KM.slam). Corrected words on screen.
'use strict';
const P7 = {};
(() => {
  const im = n => IMG('p7/' + n);
  const kIRS = im('km_irs.jpg'), kDOJ = im('km_doj.jpg'), kLED = im('km_ledger.jpg'), kBOX = im('km_boxes.jpg'), kFIL = im('km_files.jpg'), kCRD = im('km_cards.jpg');
  const ax = (d) => [Math.cos(KM.ang) * d, Math.sin(KM.ang) * d];   // offset along the axis
  const slideIn = (T, at, dist, d = 0.16) => ax(dist * (1 - KM.slam(T, at, d)));
  const shk = (c, T, hits, amp) => { const [dx, dy] = KM.shake(T, hits, amp); c.translate(dx, dy); };
  // a paper file folder in the kino print (paper body, ink outline, red tab with a label); x,y centre, s scale, rot
  const folder = (c, x, y, s, rot, tab, o = {}) => {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.lineJoin = 'round';
    c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(-300, -170, 620, 400);
    c.fillStyle = KM.paper; c.strokeStyle = KM.ink; c.lineWidth = 7;
    c.beginPath(); c.moveTo(-310, -180); c.lineTo(-120, -180); c.lineTo(-95, -215); c.lineTo(60, -215); c.lineTo(85, -180); c.lineTo(310, -180); c.lineTo(310, 200); c.lineTo(-310, 200); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#E2D7BF'; c.beginPath(); c.moveTo(-310, -120); c.lineTo(310, -120); c.lineTo(310, 200); c.lineTo(-310, 200); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = o.tabBg || KM.red; c.fillRect(-90, -210, 145, 30);
    if (tab) { arText(c, 999, tab, -10, 40, { size: o.tabSize || 74, wt: 900, color: KM.ink, align: 'center', times: 0, mode: 'pop', dur: 0 }); }
    if (o.latin) { c.font = font(22, FONT.mono, 600); c.fillStyle = KM.ink; c.textAlign = 'center'; c.direction = 'ltr'; c.fillText(o.latin, 0, 130); }
    c.restore();
  };

  // ===================== K1 · criticism, the state looks at the money · 1392.16–1406.20 =====================
  P7.K1 = (c, T, s) => {
    const ant = s.t0, khl = W('والخلافات', 1392.96), aad = W('اعضاء', 1393.92), qad = W('قديمين', 1394.44), hku = W('حكوا', 1395.36), an = W('عن', 1396.16), dg = W('ضغوط', 1396.52), mm = W('وممارسات', 1397.08), dk = W('داخلية', 1397.88);
    const jh = W('وجهات', 1398.56), hk = W('حكومية', 1399.12), sr = W('صارت', 1399.68), td = W('تطقق', 1400.04), bw = W('بوضع', 1401.08), ml = W('المالي', 1401.96), wb = W('وبطريقة', 1402.68), am = W('عمله', 1403.4), mlf = W('الملفات', 1404.48), hs = W('الحساسة', 1405.12);
    c.save();
    if (T < aad) {          // A · paper: two ink counter-wedges close in, the red band underlines the conflict
      KM.ground(c, KM.paper); shk(c, T, [ant, khl], 12);
      KM.wedge(c, [WID + 40, -40], [180, 420], [520, 1160], KM.slam(T, ant, 0.18), KM.ink);
      KM.wedge(c, [-60, HEI + 40], [1500, 520], [1260, -80], KM.slam(T, khl, 0.18), KM.ink);
      KM.band(c, 960, 600, 2600, 210, KM.slam(T, ant, 0.2), KM.red, { dir: 1 });
      KM.block(c, T, ['الانتقادات', 'والخلافات'], [ant, khl], 960, 610, { size: 128, bg: KM.ink, fg: KM.paper });
    } else if (T < jh) {    // B · ink: who spoke (former members) and what about
      KM.ground(c, KM.ink); shk(c, T, [aad, an], 9);
      KM.wedge(c, [WID, HEI], [WID, 0], [700, HEI], KM.slam(T, aad, 0.2), KM.red);
      KM.band(c, 960, 380, 2600, 150, KM.slam(T, aad, 0.16), KM.paper, { dir: -1 });
      KM.block(c, T, ['أعضاء', 'قديمين', 'حكوا'], [aad, qad, hku], 900, 395, { size: 104, bg: KM.paper, fg: KM.ink });
      KM.block(c, T, ['عن', 'ضغوط', 'وممارسات', 'داخلية'], [an, dg, mm, dk], 1010, 740, { size: 96, bg: KM.red, fg: KM.paper, from: -1 });
    } else if (T < bw) {    // C · paper: the state arrives (the heaviest hit of the block)
      KM.ground(c, KM.paper); shk(c, T, [jh, hk], 16);
      KM.band(c, 960, 520, 2800, 330, KM.slam(T, jh, 0.14), KM.red, { dir: -1 });
      KM.block(c, T, ['جهات', 'حكومية'], [jh, hk], 960, 545, { size: 170, bg: KM.ink, fg: KM.paper });
      KM.block(c, T, ['صارت', 'تدقّق'], [sr, td], 1320, 860, { size: 84, bg: KM.red, fg: KM.paper, from: -1 });
    } else if (T < mlf) {   // D · ink: the money (a ledger, stock photo, in a slanted window; jump-in on «وبطريقة»)
      KM.ground(c, KM.ink); shk(c, T, [bw, ml, wb], 10);
      const jump = T >= wb ? 1.2 : 1, z = jump * (1 + 0.05 * seg(T, bw, s.t1)), fl = T >= wb ? 0.65 * (1 - seg(T, wb, wb + 0.08)) : 0;
      KM.win(c, kLED, 1060, 470, 1320, 640, { z, fx: 0.45, fy: 0.4, slide: slideIn(T, bw, 1500), flash: fl });
      KM.band(c, 900, 900, 2400, 120, KM.slam(T, ml, 0.14), KM.red, { dir: 1 });
      KM.block(c, T, ['بوضعها', 'المالي'], [bw, ml], 760, 905, { size: 104, bg: KM.paper, fg: KM.ink });
      if (T >= am) KM.tab(c, 'LEDGER · STOCK PHOTO (PIXABAY 1428230)', 1840, 1020, { size: 16, align: 'right' });
    } else {                // E · paper: the files
      KM.ground(c, KM.paper); shk(c, T, [mlf, hs], 12);
      KM.wedge(c, [-40, 1120], [1300, -40], [1920, 260], KM.slam(T, mlf, 0.2), KM.ink);
      KM.win(c, kFIL, 900, 430, 1100, 560, { z: 1 + 0.06 * seg(T, mlf, s.t1), fx: 0.5, fy: 0.5, slide: slideIn(T, mlf, -1500), frame: KM.ink });
      KM.block(c, T, ['الملفات', 'الحساسة'], [mlf, hs], 1100, 860, { size: 120, bg: KM.red, fg: KM.paper });
    }
    c.restore();
  };

  // ===================== K2 · the break-ins: IRS + Justice · 1446.92–1463.84 =====================
  P7.K2 = (c, T, s) => {
    const ikh = s.t0, lmk = W('لمكاتب', 1447.48), hk = W('حكومية', 1448.16), wsr = W('وسرقة', 1448.96), wth = W('وسائل', 1449.6), jht = W('الجهات', 1452.8), mst = W('المستهدفة', 1453.32);
    const msl = W('مصلحة', 1454.04), dr = W('الضرائب', 1454.48), wz = W('ووزارة', 1455.56), adl = W('العدل', 1456.16), mlf = W('الملف', 1458.36);
    const shu = W('شو', 1460.88), mkt = W('مكتوب', 1461.12), fih = W('فيه', 1461.52), tmn = W('تمنع', 1462.16), ist = W('استخدامه', 1462.64), dd = W('ضده', 1463.32);
    c.save();
    if (T < jht) {          // A · red ground: «اختراق»; the count of agencies (only its end value, 136, is a fact)
      KM.ground(c, KM.red); shk(c, T, [ikh, hk, wsr], 14);
      KM.wedge(c, [-80, 160], [1980, 380], [1980, 720], KM.slam(T, ikh, 0.12), KM.paper);
      KM.block(c, T, ['اختراق'], [ikh], 1080, 560, { size: 210, bg: KM.ink, fg: KM.paper });
      KM.block(c, T, ['لمكاتب', 'حكومية'], [lmk, hk], 1240, 830, { size: 92, bg: KM.paper, fg: KM.ink, from: -1 });
      if (T >= hk) {
        const n = KM.count(T, hk, hk + 0.9 /*end*/, 136);
        KM.number(c, T, String(n), 'جهة', hk, 470, 300, { size: 200, fg: KM.ink, ufg: KM.ink, from: 1 });
        arText(c, T, 'حكومية وسفارات وقنصليات ومنظمات خاصة', 560, 400, { size: 34, wt: 700, color: KM.paper, align: 'center', times: hk, mode: 'rise', dur: 0.2 });
      }
      KM.block(c, T, ['وسرقة', 'وثائق'], [wsr, wth], 620, 990, { size: 80, bg: KM.ink, fg: KM.red });
    } else if (T < mlf) {   // B · paper: the two buildings, pierced
      KM.ground(c, KM.paper); shk(c, T, [msl, dr, wz, adl], 12);
      if (T < msl) KM.block(c, T, ['الجهات', 'المستهدفة'], [jht, mst], 960, 540, { size: 130, bg: KM.ink, fg: KM.paper });
      if (T >= msl) KM.win(c, kIRS, 560, 560, 820, 540, { z: 1 + 0.05 * seg(T, msl, s.t1), fx: 0.55, fy: 0.5, slide: slideIn(T, msl, -1700) });
      if (T >= dr) { c.save(); c.globalCompositeOperation = 'multiply'; KM.band(c, 560, 540, 2600, 70, KM.slam(T, dr, 0.12), KM.red, { dir: -1 }); c.restore(); }
      KM.block(c, T, ['مصلحة', 'الضرائب'], [msl, dr], 560, 930, { size: 84, bg: KM.red, fg: KM.paper });
      if (T >= msl) KM.tab(c, 'IRS HEADQUARTERS, 1111 CONSTITUTION AVE NW · HABS (PUBLIC DOMAIN)', 120, 1045, { size: 15 });
      if (T >= wz) KM.win(c, kDOJ, 1440, 400, 760, 340, { z: 1 + 0.05 * seg(T, wz, s.t1), fx: 0.5, fy: 0.6, slide: slideIn(T, wz, 1700) });
      if (T >= adl) { c.save(); c.globalCompositeOperation = 'multiply'; KM.band(c, 1440, 400, 2600, 60, KM.slam(T, adl, 0.12), KM.red, { dir: 1 }); c.restore(); }
      KM.block(c, T, ['وزارة', 'العدل'], [wz, adl], 1480, 700, { size: 84, bg: KM.ink, fg: KM.paper, from: -1 });
      if (T >= wz) KM.tab(c, 'ROBERT F. KENNEDY DEPT. OF JUSTICE BUILDING · CC BY 4.0', 1840, 120, { size: 15, align: 'right' });
    } else {                // C · ink: one file pulled out
      KM.ground(c, KM.ink); shk(c, T, [mlf, tmn], 10);
      const k = KM.slam(T, mlf, 0.2), sc = lerp(0.25, 1.05, k) * (1 + 0.04 * seg(T, mlf, s.t1));
      KM.band(c, 960, 560, 2600, 380, KM.slam(T, mlf, 0.14), KM.red, { dir: 1 });
      folder(c, 820, 520, sc, KM.ang * 0.5, 'الملف');
      KM.block(c, T, ['شو', 'مكتوب', 'فيه؟'], [shu, mkt, fih], 1430, 250, { size: 90, bg: KM.paper, fg: KM.ink, from: -1 });
      KM.block(c, T, ['تمنع', 'استخدامه', 'ضدها'], [tmn, ist, dd], 1150, 900, { size: 92, bg: KM.red, fg: KM.paper });
    }
    c.restore();
  };

  // ===================== K3 · the 1977 raid, what was seized · 1622.36–1641.88 =====================
  P7.K3 = (c, T, s) => {
    const t0 = s.t0, km = W('كميات', 1623.44), kb = W('كبيرة', 1624.12), ws = W('الوسائل', 1624.76), aw = W('الاوراق', 1625.96), ma = W('ما', 1626.76), knt = W('كانت', 1626.92), bs = W('بس', 1627.2), sj = W('سجلات', 1627.48), ms = W('مسجوعة', 1628.04);
    const tl = W('تعليمات', 1629.52), mr = W('ومراسلات', 1630.08), tbn = W('تبين', 1633.36), tb = W('طبيعة', 1634.12), aml = W('العمليات', 1634.64), mh = W('ومحاولات', 1635.32), tg = W('تغطية', 1636.08), al = W('عليها', 1636.72);
    const ksh = W('وكشفت', 1637.36), ist = W('استهداف', 1638.88), mnt = W('منطقتين', 1639.48), kp = W('كوبر', 1641.16);
    c.save();
    const flood = (T0, col) => { const r = rng(77); for (let i = 0; i < 26; i++) { const sp = 380 + r() * 520, y0 = r() * 1300 - 100, x = ((T - T0) * sp + r() * 2600) % 2600 - 350, rot = KM.ang + (r() - 0.5) * 0.5;
      c.save(); c.translate(x, y0 + Math.sin(KM.ang) * x * 0.4); c.rotate(rot); c.fillStyle = col; c.strokeStyle = KM.ink; c.lineWidth = 3; c.fillRect(-90, -120, 180, 240); c.strokeRect(-90, -120, 180, 240); c.restore(); } };
    if (T < km) {           // A · ink: the boxes, the date on a girder
      KM.ground(c, KM.ink); shk(c, T, [t0], 12);
      KM.win(c, kBOX, 900, 440, 1400, 700, { z: 1 + 0.06 * seg(T, t0, km), fx: 0.5, fy: 0.45, slide: slideIn(T, t0, -1600) });
      KM.band(c, 960, 860, 2600, 150, KM.slam(T, t0, 0.18), KM.red, { dir: 1 });
      KM.block(c, T, ['انضبطت'], [t0], 760, 870, { size: 96, bg: KM.red, fg: KM.paper });
      KM.tab(c, 'FBI RAID · LOS ANGELES · 8 JULY 1977', 1840, 1030, { size: 18, align: 'right' });
    } else if (T < aw) {    // B · acceleration + count: grounds alternate per cut, each number on its word
      const i = T < kb ? 0 : T < ws ? 1 : 2, at = [km, kb, ws][i], gr = [KM.paper, KM.ink, KM.red][i], fg = [KM.red, KM.paper, KM.ink][i];
      KM.ground(c, gr); shk(c, T, [km, kb, ws], 18);
      KM.band(c, 960, 700, 2800, 26, KM.slam(T, at, 0.12), i === 2 ? KM.paper : KM.red, { dir: i % 2 ? -1 : 1 });
      const N = [['156', 'عميل FBI'], ['21', 'ساعة'], ['16', 'طن · شاحنة']][i];
      KM.number(c, T, N[0], N[1], at, 960, 600, { size: 330, fg, ufg: i === 1 ? KM.paper : KM.ink, from: i % 2 ? 1 : -1 });
      KM.tab(c, ['156 FBI AGENTS — THE MOST EVER USED IN ONE RAID', '21 HOURS', 'A 16-TON TRUCK OF DOCUMENTS'][i], 960 - 300, 860, { size: 20, bg: i === 1 ? KM.paper : KM.ink, fg: i === 1 ? KM.ink : KM.paper });
      KM.tab(c, 'FBI RAID, LOS ANGELES, 8 JULY 1977 · SOURCE: WIKIPEDIA «OPERATION SNOW WHITE»', 1840, 1040, { size: 14, align: 'right', bg: i === 1 ? KM.paper : KM.ink, fg: i === 1 ? KM.ink : KM.paper });
    } else if (T < tl) {    // C · paper flood + the card drawers
      KM.ground(c, KM.paper); flood(aw, KM.paper); shk(c, T, [aw, sj], 8);
      KM.win(c, kCRD, 960, 430, 1180, 560, { z: 1 + 0.06 * seg(T, aw, tl), fx: 0.4, fy: 0.5, slide: slideIn(T, aw, 1600) });
      KM.block(c, T, ['ما', 'كانت', 'بس', 'سجلات', 'مسروقة'], [ma, knt, bs, sj, ms], 960, 880, { size: 84, bg: KM.ink, fg: KM.paper });
    } else if (T < tb) {    // D · ink: instructions / correspondence, two blocks from opposite sides
      KM.ground(c, KM.ink); shk(c, T, [tl, mr], 14);
      KM.wedge(c, [0, 0], [1920, 300], [1920, 0], KM.slam(T, tl, 0.2), KM.red);
      KM.block(c, T, ['تعليمات'], [tl], 760, 450, { size: 150, bg: KM.red, fg: KM.paper, from: -1 });
      KM.block(c, T, ['ومراسلات'], [mr], 1160, 720, { size: 150, bg: KM.paper, fg: KM.ink });
      KM.block(c, T, ['تبيّن'], [tbn], 1500, 960, { size: 70, bg: KM.paper, fg: KM.red });
    } else if (T < ksh) {   // E · paper: what the papers showed
      KM.ground(c, KM.paper); flood(tb, '#E2D7BF'); shk(c, T, [tb, mh], 10);
      KM.band(c, 960, 430, 2800, 230, KM.slam(T, tb, 0.14), KM.red, { dir: -1 });
      KM.block(c, T, ['طبيعة', 'العمليات'], [tb, aml], 960, 450, { size: 140, bg: KM.ink, fg: KM.paper });
      KM.block(c, T, ['ومحاولات', 'التغطية', 'عليها'], [mh, tg, al], 1000, 790, { size: 96, bg: KM.red, fg: KM.paper, from: -1 });
    } else {                // F · ink: the folders the raid exposed; «كوبر» pulled out
      KM.ground(c, KM.ink); shk(c, T, [ksh, ist, mnt, kp], 10);
      const out = T >= kp ? KM.slam(T, kp, 0.25) : 0;
      const F = [[ksh, 520, 420, 'فريك آوت', 'OPERATION FREAKOUT'], [mnt, 1400, 380, 'كازاريس', 'MAYOR GABE CAZARES · CLEARWATER']];
      F.forEach(([at, x, y, tab, lat], i) => { if (T < at) return; const [dx, dy] = slideIn(T, at, i ? 1500 : -1500); folder(c, x + dx, y + dy, 0.62 * (1 - 0.25 * out), KM.ang * (i ? -0.4 : 0.6), tab, { latin: lat, tabSize: 64 }); });
      if (T >= kp) folder(c, lerp(960, 980, out), lerp(760, 560, out), lerp(0.4, 1.15, out), KM.ang * 0.3 * (1 - out), 'كوبر', { latin: 'PAULETTE COOPER', tabSize: 90 });
      KM.block(c, T, ['استهداف', 'منتقدين'], [ist, mnt], 960, 960, { size: 84, bg: KM.red, fg: KM.paper });
      if (T >= mnt) KM.tab(c, 'PLANS FOUND IN THE SEIZED PAPERS (WIKIPEDIA «OPERATION SNOW WHITE», «OPERATION FREAKOUT»)', 80, 60, { size: 14, bg: KM.paper, fg: KM.ink });
    }
    c.restore();
  };

  // ===================== K4 · four slabs, one per word · 1699.04–1703.20 =====================
  P7.K4 = (c, T, s) => {
    const ts = [s.t0, W('ووثائق', 1700.0), W('ومحاكمات', 1701.04), W('وايدانات', 1702.08)], ws = ['مداهمات', 'ووثائق', 'ومحاكمات', 'وإدانات'];
    let i = 0; ts.forEach((t, k) => { if (T >= t) i = k; });
    const gr = [KM.ink, KM.red, KM.paper, KM.red][i]; KM.ground(c, gr);
    c.save(); shk(c, T, ts, 16);
    const cam = 140 * E.io(seg(T, ts[1], s.t1)); c.translate(0, cam);   // the camera climbs the tower as it builds
    for (let k = 0; k <= i; k++) {
      const y = 860 - k * 210, bg = [KM.red, KM.ink, KM.red, KM.ink][k], fg = KM.paper;
      KM.band(c, 960, y + 70, 2600, 22, KM.slam(T, ts[k], 0.12), k % 2 ? KM.paper : KM.ink, { dir: k % 2 ? -1 : 1 });
      KM.block(c, T, [ws[k]], [ts[k]], 960 + (k % 2 ? 120 : -120), y, { size: 150, bg: gr === bg ? (bg === KM.red ? KM.ink : KM.red) : bg, fg, from: k % 2 ? -1 : 1 });
    }
    c.restore();
  };

  // ===================== D1 · inside: copier, lock pick, the 20-inch stack · 1463.84–1480.12 =====================
  P7.D1 = (c, T, s) => {
    const wsl0 = W('وصلوا', 1464.8), ljw = W('لجوا', 1465.2), abr = W('عبر', 1465.84), wdh = W('وظائف', 1466.12), wsl = W('وسائل', 1468.2), dkh = W('دخول', 1468.92), ghr = W('غير', 1469.36), qan = W('قانونية', 1469.64);
    const tqn = W('تقنع', 1472.0), tws = W('توصل', 1475.6), lml = W('للمعلومة', 1476.12), wts = W('وتسيطر', 1477.92), alh = W('عليه', 1478.76);
    if (T < wsl) {   // S1 · the copier at night: the scan bar sweeps from «وظائف», copies pile up
      const n = T >= wdh ? Math.floor((T - wdh) / 1.1) : -1, ph = T >= wdh ? ((T - wdh) % 1.1) / 1.1 : -1;
      DT.render(c, T, (g) => {
        const wall = g.createLinearGradient(0, 0, 0, 540); wall.addColorStop(0, DT.grey(0.10)); wall.addColorStop(1, DT.grey(0.26)); g.fillStyle = wall; g.fillRect(0, 0, 960, 540);
        const lit = ph >= 0 && ph < 0.75, bx = 220 + 470 * Math.max(0, ph) / 0.75;
        if (lit) DT.cone(g, bx, 236, -Math.PI / 2, 1.1, 360, 0.55);                                                  // the bar lights the wall above
        g.fillStyle = DT.grey(0.60); g.beginPath(); g.moveTo(200, 250); g.lineTo(720, 250); g.lineTo(760, 290); g.lineTo(160, 290); g.closePath(); g.fill();   // glass top (lit)
        g.fillStyle = DT.grey(0.34); g.fillRect(160, 290, 600, 190); g.fillStyle = DT.grey(0.22); g.fillRect(160, 300, 600, 8);                              // copier body
        g.fillStyle = DT.grey(0.82); g.fillRect(200, 222, 520, 28); g.strokeStyle = '#000'; g.lineWidth = 2; g.strokeRect(200, 222, 520, 28);                 // lid
        if (lit) { const gl = g.createLinearGradient(bx - 60, 0, bx + 60, 0); gl.addColorStop(0, 'rgba(255,255,255,0)'); gl.addColorStop(0.5, 'rgba(255,255,255,1)'); gl.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gl; g.fillRect(bx - 60, 250, 120, 40); }
        g.fillStyle = DT.grey(0.3); g.fillRect(760, 340, 150, 14);                                                                                        // output tray
        for (let q = 0; q <= Math.min(n, 30); q++) { g.fillStyle = DT.grey(0.95 - (q % 3) * 0.05); g.fillRect(770 + (q % 2) * 3, 336 - q * 3, 130, 3); }
        g.fillStyle = DT.grey(0.03); g.beginPath(); g.ellipse(70, 580, 130, 250, 0, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(80, 300, 56, 0, Math.PI * 2); g.fill();   // a man's back (foreground)
        g.strokeStyle = DT.grey(lit ? 1 : 0.7); g.lineWidth = 2; g.beginPath(); g.arc(80, 300, 56, -1.3, 0.3); g.stroke(); g.beginPath(); g.ellipse(70, 580, 130, 250, 0, -1.75, -0.6); g.stroke();   // rim
        DT.card(g, T, ['وصلوا', 'لجوّا', 'عبر', 'وظائف'], [wsl0, ljw, abr, wdh], 480, 70, { size: 32 });
        if (T >= wdh) DT.card(g, T, ['كاتب', 'طابعة', 'بمصلحة', 'الضرائب'], [wdh, wdh, wdh, wdh], 480, 140, { size: 24, bg: '#DDDDDD' });
      }, { lo: 0.05, hi: 0.9, atk: [[730, 240, 160, 100]] });
      return;
    }
    if (T < tws) {   // S2 · macro on a lock: the pick goes in, a forged ID card; inversion strike on «غير»; then a fall into the keyhole
      const z = T >= tqn ? Math.exp(Math.log(16) * E.in(seg(T, tqn, tws))) : 1, inv = T >= ghr && T < ghr + 0.08 /*end*/;
      DT.render(c, T, (g) => {
        g.fillStyle = DT.grey(0.12); g.fillRect(0, 0, 960, 540);
        g.save(); g.translate(560, 250); g.scale(z, z); g.translate(-560, -250);
        const lg = g.createLinearGradient(380, 60, 740, 440); lg.addColorStop(0, DT.grey(0.75)); lg.addColorStop(1, DT.grey(0.3)); g.fillStyle = lg; roundRect(g, 470, 70, 180, 360, 24); g.fill();   // lock plate, hard key light from top-left
        g.strokeStyle = '#000'; g.lineWidth = 2; roundRect(g, 470, 70, 180, 360, 24); g.stroke();
        g.fillStyle = '#000'; g.beginPath(); g.arc(560, 230, 26, 0, Math.PI * 2); g.fill(); g.beginPath(); g.moveTo(546, 240); g.lineTo(574, 240); g.lineTo(584, 310); g.lineTo(536, 310); g.closePath(); g.fill();   // keyhole
        const pk = E.out(seg(T, wsl, dkh));   // the pick slides in from the right
        g.strokeStyle = DT.grey(0.95); g.lineWidth = 5; g.beginPath(); g.moveTo(lerp(980, 600, pk), 262); g.lineTo(lerp(1220, 840, pk), 290); g.stroke();
        g.fillStyle = DT.grey(0.9); g.fillRect(lerp(1220, 840, pk), 280, 90, 22);
        g.restore();
        if (T >= dkh && z < 2) { const k = E.out(seg(T, dkh, dkh + 0.3)); g.save(); g.translate(lerp(-260, 150, k), 380); g.rotate(-0.12);      // the forged ID (no text: we don't have the real card)
          g.fillStyle = DT.grey(0.86); roundRect(g, -120, -75, 240, 150, 10); g.fill(); g.strokeStyle = '#000'; g.lineWidth = 2; g.stroke();
          g.fillStyle = DT.grey(0.25); g.fillRect(-100, -55, 70, 90); g.fillStyle = DT.grey(0.06); g.beginPath(); g.arc(-65, -22, 18, 0, Math.PI * 2); g.fill(); g.fillRect(-90, 2, 50, 34);
          g.strokeStyle = DT.grey(0.3); g.lineWidth = 3; g.beginPath(); g.arc(60, 0, 34, 0, Math.PI * 2); g.stroke(); g.restore(); }
        if (z < 3) {
          DT.card(g, T, ['وسائل', 'دخول', 'غير', 'قانونية'], [wsl, dkh, ghr, qan], 480, 70, { size: 32 });
          if (T >= qan) { DT.latin(g, '"The tools of their trade were miniature transmitters, lock picks,', 470, 470, { size: 13, align: 'center' });
            DT.latin(g, 'secret codes, forged credentials ..."  Sentencing Memorandum, U.S. v. Kember & Budlong, 1980', 470, 492, { size: 13, align: 'center' }); }
        }
      }, { lo: 0.08, hi: 0.85, invert: inv });
      return;
    }
    // S3 · the stack of stolen copies grows to 20 inches (51 cm) on «للمعلومة», a ruler beside it, under one desk lamp
    const h = 20 * E.out(seg(T, lml, lml + 1.3 /*end*/)), ppi = 18;
    DT.render(c, T, (g) => {
      g.fillStyle = DT.grey(0.1); g.fillRect(0, 0, 960, 540);
      DT.cone(g, 420, -40, Math.PI / 2, 0.55, 640, 0.55);
      g.fillStyle = DT.grey(0.35); g.fillRect(0, 470, 960, 70); g.fillStyle = DT.grey(0.55); g.fillRect(0, 470, 960, 4);   // table top edge
      const top = 470 - h * ppi; for (let y = 470; y > top; y -= 3) { g.fillStyle = DT.grey(0.9 - ((470 - y) / 3 % 4) * 0.05); g.fillRect(330 + Math.sin(y * 0.7) * 2, y - 3, 200, 3); }
      g.fillStyle = DT.grey(0.92); g.fillRect(590, 470 - 20 * ppi - 6, 34, 20 * ppi + 6);   // ruler (inches)
      g.strokeStyle = '#000'; g.lineWidth = 1; g.strokeRect(590, 470 - 20 * ppi - 6, 34, 20 * ppi + 6);
      for (let i = 0; i <= 20; i++) { const y = 470 - i * ppi; g.beginPath(); g.moveTo(590, y); g.lineTo(590 + (i % 5 ? 8 : 16), y); g.stroke(); if (i % 10 === 0) { g.font = font(12, FONT.mono, 700); g.fillStyle = '#000'; g.fillText(String(i), 606, y + 4); } }
      g.font = font(12, FONT.mono, 700); g.fillStyle = '#000'; g.fillText('in', 600, 470 - 20 * ppi - 12);
      DT.card(g, T, ['توصل', 'للمعلومة'], [tws, lml], 210, 70, { size: 32 });
      DT.card(g, T, ['وتسيطر', 'عليها'], [wts, alh], 210, 140, { size: 28 });
      if (T >= lml) { DT.card(g, T, ['20 إنش ≈ 51 سم'], [lml], 790, 250, { size: 26 }); DT.card(g, T, ['كانون الأول 1974'], [lml], 790, 310, { size: 22, bg: '#DDDDDD' });
        DT.latin(g, 'Dec. 1974: a shipment of stolen IRS documents 20 inches thick (Wikipedia «Operation Snow White»)', 480, 525, { size: 12, align: 'center' }); }
    }, { lo: 0.06, hi: 0.9, atk: [[320, 60, 230, 412]] });
  };

  // ===================== D2 · each removal makes two new papers · 1513.76–1520.44 =====================
  P7.D2 = (c, T, s) => {
    const lz = W('لازالة', 1514.88), mal = W('معلومة', 1515.6), qd = W('قديمة', 1516.0), kan = W('كانوا', 1516.52), yn = W('ينجوا', 1517.12), mlt = W('معلومات', 1517.68), jd = W('جديدة', 1518.16);
    const gens = [lz, mal, qd, kan, yn, mlt, jd]; let G = -1; gens.forEach((t, k) => { if (T >= t) G = k; });
    const zk = G < 0 ? 0 : G + E.io(seg(T, gens[G], gens[G] + 0.45)) - 1, z = 1 / Math.pow(1.42, Math.max(0, zk)), inv = T >= jd && T < jd + 0.08 /*end*/;
    DT.render(c, T, (g) => {
      g.fillStyle = DT.grey(0.16); g.fillRect(0, 0, 960, 540);
      const lamp = g.createRadialGradient(480, 250, 20, 480, 250, 520); lamp.addColorStop(0, 'rgba(255,255,255,0.32)'); lamp.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = lamp; g.fillRect(0, 0, 960, 540);
      g.save(); g.translate(480, 260); g.scale(z, z);
      const sheet = (x, y, at, k) => { const p = E.out(seg(T, at, at + 0.25)); if (p <= 0) return;   // printed line by line, top → bottom
        g.save(); g.translate(x, y); g.rotate(((k * 37) % 11 - 5) * 0.012); g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(-56, -70, 120, 152);
        g.beginPath(); g.rect(-60, -76, 120, 152 * p); g.clip(); g.fillStyle = DT.grey(0.94); g.fillRect(-60, -76, 120, 152); g.strokeStyle = '#000'; g.lineWidth = 2; g.strokeRect(-60, -76, 120, 152);
        g.fillStyle = DT.grey(0.55); g.fillRect(-54, -82, 12, 26); g.restore(); };   // a paperclip
      if (G < 0 || T < lz + 0.4 /*end*/) { const up = G < 0 ? 0 : E.in(seg(T, lz, lz + 0.4)); g.save(); g.translate(0, -700 * up); g.fillStyle = DT.grey(0.97); g.fillRect(-80, -100, 160, 200); g.strokeStyle = '#000'; g.lineWidth = 2; g.strokeRect(-80, -100, 160, 200);
        g.fillStyle = DT.grey(0.6); g.fillRect(-80, -122, 70, 22); g.restore(); }   // the one page being removed (a file tab)
      let idx = 0; for (let k = 0; k <= G; k++) { const n = 2 << k; for (let j = 0; j < n && idx < 260; j++, idx++) { const a = idx * 2.39996, r = 70 * Math.sqrt(idx + 1); sheet(Math.cos(a) * r * 1.5, Math.sin(a) * r, gens[k], idx); } }
      g.restore();
      DT.card(g, T, ['لإزالة', 'معلومة', 'قديمة'], [lz, mal, qd], 480, 60, { size: 32 });
      DT.card(g, T, ['معلومات', 'جديدة'], [mlt, jd], 480, 480, { size: 36 });
      if (T >= jd) DT.latin(g, '"...carefully documented in minute detail."  Sentencing Memorandum, 1980', 480, 528, { size: 12, align: 'center' });
    }, { lo: 0.08, hi: 0.86, invert: inv, atk: [[0, 90, 960, 360]] });
  };
})();
