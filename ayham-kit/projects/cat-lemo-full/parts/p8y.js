// PART p8y · minute 30 → end (1802.20–2140.48) in the YAZAN MOTION GRAPHIC way of editing (Downloads/yazan-motion-graphic), 16:9.
// Built 2026-12-05. Replaces the planned p8 tail (#10–#31) and p9 of PLAN-p6-p9.md. Facts: y/FACTS.md (+ p8/FACTS.md, p6/p7/p9 FACTS).
// Yazan rules kept: every word he says inside a B-roll window is on screen, word by word, landing on its CapCut word (corrected spelling);
// grid-paper table under a moving camera; B&W archival prints + scissor-cut objects; Cairo type; one red; no real faces (cut-paper
// silhouettes); designed transitions. Ayham's rules kept over Yazan's: no music, no SFX, no women, face windows have no captions.
// Every START = W()/PH() CapCut word start; only ends run on (/*end*/ or the second number of a range).
'use strict';
(() => {
  const Y = YZ;
  // S(capcut words, near, display words): one spoken line; display tokens 1:1 with CapCut words ('_' joins two display words on one CapCut word)
  const S = (cap, near, disp) => {
    const ts = PH(cap, near), txt = disp.split(' ').map(w => w.replace(/_/g, ' '));
    if (txt.length !== ts.length) throw new Error(`line «${disp}»: ${txt.length} words on screen vs ${ts.length} CapCut words`);
    return { txt, ts };
  };
  const BAND = (g) => ({ x: 960, y: 990, size: 84, maxW: 1680, align: 'center', color: Y.inkOn(g) });   // the word band of most scenes
  const tsOf = (L, i) => L.ts[i];

  // ===================== Y1 · 1802.20 who came over the years =====================
  const y1L = [S('ومن بين الاشخاص اللي حضروا', 1802.2, 'ومن بين الأشخاص اللي حضروا'), S('عبر هذول السنين', 1804.0, 'عبر هدول السنين'),
    S('رؤساء امريكيين', 1805.6, 'رؤساء أمريكيين'), S('وشخصيات سياسية واقتصادية معروفة', 1807.32, 'وشخصيات سياسية واقتصادية معروفة')];
  const Y1 = (c, T, s) => {
    const [a, b, p, d] = y1L, tPeople = a.ts[2], tAcross = b.ts[0], tPres = p.ts[0], tFig = d.ts[0];
    Y.cam(c, T, s, [[s.t0, 900, 520, 1], [tPres, 1010, 520, 1.03], [tFig, 1120, 560, 1.0]], () => {
      Y.ground(c, 'paper');
      Y.print(c, T, 'tepee1918', { x: 470, y: 420, w: 520, rot: -0.05, t: tPeople, how: 'left', cap: 'Bohemian Grove camp, 1918 · public domain' });
      if (T >= tAcross) {   // the years roll from 1918 to 1950 between «عبر» and «رؤساء»
        const yr = Math.round(lerp(1918, 1950, E.io(seg(T, tAcross, tPres))));
        Y.torn(c, T, 'black', { x: 1110, y: 175, w: 520, h: 150, t: tAcross, how: 'snap' });
        c.save(); c.font = `900 96px ${Y.CAIRO}`; c.fillStyle = Y.WHITE; c.textAlign = 'center'; c.fillText(String(yr), 1110, 210); c.restore();
      }
      Y.sheet(c, T, { x: 1110, y: 470, w: 600, h: 300, rot: 0.025, t: tPres, how: 'drop', paper: '#D9C9A6' }, g => {
        g.direction = 'rtl'; g.textAlign = 'right'; g.fillStyle = Y.INK;
        g.font = `900 64px ${Y.CAIRO}`; g.fillText('تموز 1950', 560, 92);
        g.font = `700 36px ${Y.CAIRO}`; g.fillText('آيزنهاور ونيكسون: أول لقاء', 560, 158); g.fillText('ضيوف هربرت هوفر بالمخيّم', 560, 210);
        g.direction = 'ltr'; g.textAlign = 'left'; g.font = font(17, FONT.mono); g.fillStyle = '#4a4036'; g.fillText('Source: Wikipedia, «Bohemian Grove»', 40, 270);
      });
      Y.under(c, T, 1400, 1150, 494, tPres, 0.4);
      [1560, 1690, 1820].forEach((x, i) => Y.sil(c, T, i === 1 ? 'hat' : 'man', { x, y: 860, h: 330, t: d.ts[i], how: 'right' }));
    });
    Y.lines(c, T, y1L, BAND('paper'), i => i === 2 ? { red: [0] } : {});
  };

  // ===================== Y2 · 1815.36 the door is not open =====================
  const y2L = [S('بس الدخول مو مفتوح', 1815.36, 'بس الدخول مو مفتوح'), S('صحفي ما في يشتري', 1817.36, 'صحفي ما فيه يشتري'), S('بطاقة ويفوت يصور', 1818.56, 'بطاقة ويفوت يصوّر'),
    S('وانت ما فيك', 1820.24, 'وإنت ما فيك'), S('تقرر لحالك انك', 1821.32, 'تقرّر لحالك إنك'), S('راح تصير عضو', 1822.56, 'راح تصير عضو')];
  const Y2 = (c, T, s) => {
    const [a, b, k, d, e, f] = y2L;
    Y.cam(c, T, s, [[s.t0, 900, 500, 1.02], [b.ts[0], 1080, 500, 1.0], [d.ts[0], 760, 520, 1.06]], () => {
      Y.ground(c, 'dark');
      Y.print(c, T, 'gate', { x: 700, y: 460, w: 880, rot: 0.02, t: s.t0, how: 'drop' });
      Y.torn(c, T, 'red', { x: 700, y: 470, w: 980, h: 150, rot: -0.06, t: a.ts[2], how: 'right' });   // «مو»: a red band across the gate
      Y.obj(c, T, 'cam', { x: 1480, y: 300, w: 420, rot: 0.06, t: b.ts[0], how: 'right' });
      Y.obj(c, T, 'ticket', { x: 1500, y: 650, w: 360, rot: -0.08, t: k.ts[0], how: 'bottom' });
      Y.cross(c, T, 1490, 480, 150, k.ts[2], 0.4);                                                       // «يصوّر»
      Y.sil(c, T, 'man', { x: lerp(1250, 980, E.io(seg(T, e.ts[0], f.ts[2]))), y: 860, h: 300, t: e.ts[0], how: 'right', walk: true });
      Y.cross(c, T, 700, 470, 210, f.ts[2], 0.45);                                                       // «عضو»
    });
    Y.lines(c, T, y2L, BAND('dark'), i => i === 0 ? { red: [3] } : i === 5 ? { red: [2] } : {});
  };

  // ===================== Y4 · 1849.12 a week inside, the Spy report =====================
  const y4L = [S('وقضى فيه حوالي اسبوع', 1849.12, 'وقضى فيه حوالي أسبوع'), S('وبعدين نشر مجلة سباي', 1850.96, 'وبعدين نشر بمجلة سباي'), S('تقرير عن اللي شافه', 1853.24, 'تقرير عن اللي شافه'),
    S('شو شاف', 1854.56, 'شو شاف؟'), S('سياسيين ورجال اعمال وشخصيات معروفة', 1855.72, 'سياسيين ورجال أعمال وشخصيات معروفة'),
    S('وسمع احاديث ونقاشات عن قضايا مختلفة', 1859.0, 'وسمع أحاديث ونقاشات عن قضايا مختلفة')];
  const Y4 = (c, T, s) => {
    const [a, b, r, q, p, h] = y4L;
    Y.cam(c, T, s, [[s.t0, 820, 500, 1.0], [b.ts[2], 1000, 470, 1.0], [h.ts[0], 980, 430, 1.22]], () => {
      Y.ground(c, 'paper');
      // calendar: the days count 1 → 7 from «فيه» to «أسبوع»
      Y.sheet(c, T, { x: 330, y: 330, w: 300, h: 330, rot: -0.04, t: a.ts[1], how: 'drop', paper: '#F7F5EF' }, g => {
        g.fillStyle = Y.RED; g.fillRect(0, 0, 300, 70); g.fillStyle = Y.WHITE; g.font = `700 34px ${Y.CAIRO}`; g.textAlign = 'center'; g.direction = 'rtl'; g.fillText('تموز 1989', 150, 48);
        const n = 1 + Math.round(6 * E.io(seg(T, a.ts[1], a.ts[3]))); g.fillStyle = Y.INK; g.font = `900 170px ${Y.CAIRO}`; g.fillText(String(n), 150, 255);
        g.font = `700 30px ${Y.CAIRO}`; g.fillText(n === 7 ? 'أيام' : 'يوم', 150, 305);
      });
      // the Spy article as typeset text (no logo): title, date, pages
      Y.sheet(c, T, { x: 1000, y: 450, w: 760, h: 520, rot: 0.02, t: b.ts[2], how: 'bottom', paper: '#F5F2E9' }, g => {
        g.fillStyle = Y.INK; g.fillRect(40, 40, 680, 4);
        Y.typed(g, 'SPY  ·  NOVEMBER 1989  ·  pp. 58–76', 40, 90, { size: 22, fam: FONT.mono });
        Y.typed(g, 'Masters of the Universe', 40, 190, { size: 58, wt: 700 });
        Y.typed(g, 'Go to Camp:', 40, 258, { size: 58, wt: 700 });
        Y.typed(g, 'Inside the Bohemian Grove', 40, 330, { size: 46, wt: 400 });
        Y.typed(g, 'by Philip Weiss', 40, 410, { size: 28, fam: FONT.serif });
        g.fillRect(40, 450, 680, 2);
      });
      Y.under(c, T, 680, 1260, 482, r.ts[0], 0.45);                                                     // «تقرير»: under the title
      [1520, 1660, 1800].forEach((x, i) => Y.sil(c, T, i === 1 ? 'man' : 'hat', { x, y: 900, h: 330, t: p.ts[[0, 1, 3][i]], how: 'right', flip: i === 2, out: h.ts[0], outTo: 'right' }));
    });
    Y.lines(c, T, y4L, BAND('paper'), i => i === 1 ? { red: [3] } : i === 3 ? { red: [1] } : {});
  };

  // ===================== Y5 · 1866.56 the night procession (dark) =====================
  const y5L = [S('تخيل انك واقف بالغابة', 1866.56, 'تخيّل إنك واقف بالغابة'), S('بعد ما عتمت', 1867.88, 'بعد ما عتّمت'), S('قدامك وحيرة', 1868.92, 'قدّامك بحيرة'),
    S('ومن بين الاشجار', 1870.2, 'ومن بين الأشجار'), S('بيطلع موكب لاشخاص لابسين', 1871.64, 'بيطلع موكب لأشخاص لابسين'), S('اسواب وغطا للراس', 1874.64, 'أثواب وغطا للراس'),
    S('ومعه المشاعل', 1877.28, 'ومعهم المشاعل'), S('وعم يحملوا شيء بيشبه التابوت', 1878.44, 'وعم يحملوا شي بيشبه التابوت')];
  const Y5 = (c, T, s) => {
    const L = y5L, tForest = L[0].ts[3], tDark = L[1].ts[2], tLake = L[2].ts[1], tTrees = L[3].ts[2], tProc = L[4].ts[1], tRobe = L[5].ts[0], tHood = L[5].ts[1], tTorch = L[6].ts[1], tBier = L[7].ts[4];
    Y.cam(c, T, s, [[s.t0, 960, 560, 1.06], [tLake, 960, 600, 1.0], [tProc, 1000, 640, 1.04], [tBier, 900, 640, 1.1]], () => {
      Y.ground(c, 'dark');
      Y.print(c, T, 'redw', { x: 230, y: 470, w: 400, rot: -0.03, t: tForest, how: 'top', dark: 0.75 });
      Y.print(c, T, 'redw', { x: 1700, y: 450, w: 400, rot: 0.04, t: tTrees, how: 'top', dark: 0.7, crop: [0.2, 0, 1, 1] });
      Y.print(c, T, 'lake', { x: 960, y: 680, w: 1000, rot: 0.01, t: tLake, how: 'bottom', dark: 0.8, crop: [0, 0.4, 1, 0.85] });
      if (T >= tProc) {   // six hooded robes walk right -> left from «موكب» to «التابوت»
        const k = E.io(seg(T, tProc, tBier + 1.2 /*end*/));
        const X = i => lerp(1950 + i * 200, 520 + i * 200, k);
        for (let i = 0; i < 6; i++) {
          const x = X(i), y = 860;
          Y.sil(c, T, 'robe', { x, y, h: 240, t: tProc, how: 'none', walk: true, fill: T >= tRobe ? '#F2EFE6' : '#121110', rim: T >= tRobe ? '#121110' : '#F7F5EF' });
          if (T >= tTorch && i % 2 === 1) { c.save(); c.fillStyle = '#121110'; c.fillRect(x + 30, y - 280, 7, 160); c.restore(); Y.flame(c, T, x + 34, y - 280, 66, tTorch); }
        }
        if (T >= tBier) {   // the bier on the shoulders of robes 2 and 3
          const bx = (X(2) + X(3)) / 2, by = 860 - 205, kb = E.back(seg(T, tBier, tBier + 0.4));
          c.save(); c.translate(bx, by); c.scale(kb, kb); c.fillStyle = '#121110'; c.strokeStyle = '#F7F5EF'; c.lineWidth = 6;
          c.beginPath(); c.moveTo(-130, -40); c.lineTo(130, -40); c.lineTo(110, 10); c.lineTo(-110, 10); c.closePath(); c.stroke(); c.fill(); c.fillRect(-190, 10, 380, 10); c.restore();
        }
      }
    });
    if (T >= tDark) { c.save(); c.fillStyle = `rgba(0,0,0,${0.32 * E.io(seg(T, tDark, tDark + 0.8))})`; c.fillRect(0, 0, WID, HEI); c.restore(); }
    Y.lines(c, T, L, { x: 960, y: 170, size: 84, maxW: 1700, align: 'center', color: Y.WHITE, halo: 'rgba(0,0,0,0.8)' }, i => i === 2 ? { red: [1] } : i === 6 ? { red: [1] } : i === 7 ? { red: [4] } : {});
  };

  // ===================== Y6 · 1881.00 the owl, 40 ft =====================
  const y6L = [S('وعند البحيرة', 1881.0, 'وعند البحيرة'), S('في تمثال بومة', 1882.16, 'فيه تمثال بومة'), S('ارتفاعه حوالي 40 قدم', 1883.96, 'ارتفاعه حوالي 40 قدم'), S('يعني قرابة 12 متر', 1886.96, 'يعني قرابة 12 متر')];
  const Y6 = (c, T, s) => {
    const [a, b, h, m] = y6L, tOwl = b.ts[1], tUp = h.ts[0], t40 = h.ts[2], tFt = h.ts[3], t12 = m.ts[2];
    Y.cam(c, T, s, [[s.t0, 880, 560, 1.08], [tOwl, 900, 540, 1.0], [tUp, 900, 520, 1.02]], () => {
      Y.ground(c, 'paper');
      Y.print(c, T, 'lake', { x: 640, y: 830, w: 760, rot: -0.02, t: s.t0, how: 'bottom', crop: [0, 0.55, 1, 0.9] });
      Y.disc(c, T, 640, 470, 330, tOwl);
      Y.print(c, T, 'owlshrine', { x: 640, y: 470, w: 430, rot: -0.03, t: tOwl, how: 'drop', crop: [0.12, 0.25, 0.45, 0.98], cap: 'Owl Shrine · Wikimedia Commons · CC BY-SA 3.0' });
      if (T >= tUp) {   // the red ruler grows from the base to the top between «ارتفاعه» and «40»
        const top = lerp(860, 150, E.io(seg(T, tUp, t40))); c.save(); c.strokeStyle = Y.RED; c.lineWidth = 8; c.beginPath(); c.moveTo(1000, 860); c.lineTo(1000, top); c.stroke();
        for (let yy = 860; yy >= top; yy -= 71) { c.beginPath(); c.moveTo(985, yy); c.lineTo(1015, yy); c.stroke(); } c.restore();
      }
      Y.label(c, T, '40 قدم', 1040, 170, tFt, { align: 'left', size: 50 });
      Y.label(c, T, '≈ 12 متر', 1040, 270, t12, { align: 'left', size: 50, bg: Y.INK });
      Y.typed(c, '40 ft (12 m): Wikipedia «Cremation of Care» · other sources: 30 ft', 1040, 330, { size: 17, fam: FONT.mono, color: '#4a4640', t: t12, T });
    });
    Y.lines(c, T, y6L, { x: 1830, y: 640, size: 88, maxW: 820, align: 'right', color: Y.INK }, i => i === 1 ? { red: [2] } : {});
  };

  // ===================== Y7 · 1903.20 the effigy burns, the cares stay outside =====================
  const y7L = [S('بينحرق فيا', 1903.76, 'بينحرق فيها'), S('دمية بتمثل', 1904.96, 'دمية بتمثّل'), S('اعباء الحياة وهمومه', 1906.2, 'أعباء الحياة وهمومها'),
    S('الفكرة الرمزية', 1908.16, 'الفكرة الرمزية'), S('انه الحاضرين', 1909.32, 'إنه الحاضرين'), S('بيتركوا مسؤولياتهم', 1910.4, 'بيتركوا مسؤولياتهم'),
    S('وضغوطهم برا', 1911.92, 'وضغوطهم برّا'), S('وبيفوتوا باجواء المخيم', 1913.32, 'وبيفوتوا بأجواء المخيم'), S('يعني المشهد الغريب موجود', 1915.6, 'يعني المشهد الغريب موجود')];
  const Y7 = (c, T, s) => {
    const L = y7L, tBurn = L[0].ts[0], tDoll = L[1].ts[0], tLoad = L[2].ts[0], tLeave = L[5].ts[0], tOut = L[6].ts[1], tIn = L[7].ts[0], tAll = L[8].ts[0];
    Y.cam(c, T, s, [[s.t0, 760, 600, 1.05], [tLoad, 900, 580, 1.0], [tIn, 1160, 560, 1.0], [tAll, 960, 560, 0.92]], () => {
      Y.ground(c, 'paper');
      // pyre: crossed logs (cut paper)
      if (T >= s.t0) { c.save(); c.translate(600, 860); c.fillStyle = '#2b2824'; c.strokeStyle = '#F7F5EF'; c.lineWidth = 5;
        for (let i = 0; i < 5; i++) { c.save(); c.rotate((i % 2 ? 0.08 : -0.08)); c.beginPath(); c.rect(-230, -26 - i * 34, 460, 30); c.stroke(); c.fill(); c.restore(); } c.restore(); }
      if (T >= tDoll) {   // the effigy: a kraft-paper figure on the pyre
        Y.sil(c, T, 'man', { x: 600, y: 700, h: 300, t: tDoll, how: 'drop', fill: Y.KRAFT, rim: '#1b1916' });
      }
      [-150, -60, 40, 130].forEach((dx, i) => Y.flame(c, T, 600 + dx, 712, 150 + 50 * (i % 2), tBurn));
      Y.obj(c, T, 'sack', { x: 1240, y: 660, w: 420, rot: 0.03, t: tLoad, how: 'right', out: tOut, outTo: 'right' });
      if (T >= tLeave) { Y.stroke(c, (() => { const p = []; for (let i = 0; i <= 30; i++) p.push([1500, lerp(200, 980, i / 30) + Math.sin(i) * 3]); return p; })(), E.out(seg(T, tLeave, tLeave + 0.5)), { w: 7 }); }
      Y.print(c, T, 'panorama1918', { x: 1260, y: 470, w: 640, rot: -0.03, t: tIn, how: 'top', cap: 'Bohemian Grove camp, 1918 · public domain' });
    });
    Y.lines(c, T, L, { x: 960, y: 150, size: 84, maxW: 1700, align: 'center', color: Y.INK }, i => i === 0 ? { red: [0] } : i === 6 ? { red: [1] } : {});
  };

  // ===================== Y8 · 1933.72 one picture was enough =====================
  const y8L = [S('وجود الاسواق والبومة والنار', 1933.72, 'وجود الأثواب والبومة والنار'), S('خلى قصة تنتشر بسهولة', 1935.56, 'خلّى القصة تنتشر بسهولة'),
    S('بشهد واحد كان كافي', 1937.32, 'مشهد واحد كان كافي'), S('ضل عالق بالذاكرة', 1939.16, 'ضلّ عالق بالذاكرة'), S('اكثر من ساعات احاديث عادية', 1940.92, 'أكتر من ساعات أحاديث عادية')];
  const Y8 = (c, T, s) => {
    const L = y8L, tRobe = L[0].ts[1], tOwl = L[0].ts[2], tFire = L[0].ts[3], tSpread = L[1].ts[2], tEasy = L[1].ts[3], tOne = L[2].ts[0], tSole = L[2].ts[1], tStuck = L[3].ts[1], tMore = L[4].ts[0];
    Y.cam(c, T, s, [[s.t0, 960, 520, 1.12], [tSpread, 960, 520, 0.94], [tOne, 960, 500, 1.05], [tMore, 960, 560, 1.0]], () => {
      Y.ground(c, 'dark');
      const spots = [[260, 230, -0.12], [1650, 250, 0.1], [240, 760, 0.08], [1680, 770, -0.07], [560, 120, 0.05], [1380, 860, -0.04]];
      spots.forEach(([x, y, r], i) => {   // copies spread across the table from «تنتشر» to «بسهولة», gone on «مشهد»
        if (T < tSpread) return; const k = E.out(seg(T, tSpread, tEasy + i * 0.05 /*end*/));
        Y.print(c, T, 'cremation1907', { x: lerp(960, x, k), y: lerp(470, y, k), w: 330, rot: r * k, t: tSpread, how: 'none', out: tOne, outTo: x < 960 ? 'left' : 'right' });
      });
      Y.print(c, T, 'cremation1907', { x: 960, y: 470, w: 760, rot: -0.015, t: s.t0, how: 'drop', cap: 'Cremation of Care, 1907 · Gabriel Moulin · public domain' });
      Y.circle(c, T, 700, 650, 80, 55, tRobe, 0.4);       // the white robes, bottom left of the photo
      Y.print(c, T, 'owlshrine', { x: 1480, y: 760, w: 190, rot: 0.08, t: tOwl, how: 'snap', crop: [0.15, 0.3, 0.32, 0.74] });
      Y.circle(c, T, 660, 330, 110, 80, tFire, 0.4);      // the fire, top left of the photo
      Y.circle(c, T, 960, 470, 440, 280, tSole, 0.55, { w: 10 });
      Y.obj(c, T, 'pins', { x: 1290, y: 240, w: 150, rot: 0.3, t: tStuck, how: 'top' });
      Y.obj(c, T, 'news', { x: 960, y: 930, w: 900, t: tMore, how: 'bottom', alpha: 0.75 });
    });
    Y.lines(c, T, L, { x: 960, y: 1000, size: 80, maxW: 1700, align: 'center', color: Y.WHITE, halo: 'rgba(0,0,0,0.85)' }, i => i === 2 ? { red: [1] } : {});
  };

  // ===================== Y9 · 1948.68 Domhoff's study =====================
  const y9L = [S('وكتب عن اعضاءه وفعالياته', 1951.32, 'وكتب عن أعضائه وفعالياته'),
    S('والروابط اللي بتتشكل فيها', 1953.32, 'والروابط اللي بتتشكّل فيها'), S('وهان في فرق مهم', 1955.2, 'وهون فيه فرق مهم'), S('بين السؤالين', 1956.52, 'بين السؤالين')];
  const Y9 = (c, T, s) => {
    const L = y9L, tElite = L[0].ts[2], tBonds = L[1].ts[0], tForm = L[1].ts[2], tDiff = L[2].ts[2];
    Y.cam(c, T, s, [[s.t0, 760, 500, 1.04], [tBonds, 1000, 480, 1.0], [tDiff, 960, 500, 0.96]], () => {
      Y.ground(c, 'paper');
      Y.obj(c, T, 'book', { x: 560, y: 820, w: 360, rot: -0.05, t: s.t0, how: 'left' });
      Y.sheet(c, T, { x: 700, y: 440, w: 540, h: 700, rot: -0.02, t: s.t0, how: 'bottom', paper: '#F5F1E6' }, g => {
        g.textAlign = 'center'; g.direction = 'ltr'; g.fillStyle = Y.INK;
        g.font = font(46, FONT.serif, 700); g.fillText('THE BOHEMIAN GROVE', 270, 150); g.font = font(30, FONT.serif, 700); g.fillText('AND OTHER RETREATS', 270, 200);
        g.font = font(25, FONT.serif, 400); g.fillText('A Study in Ruling-Class', 270, 290); g.fillText('Cohesiveness', 270, 326);
        g.font = font(28, FONT.serif, 700); g.fillText('G. William Domhoff', 270, 440);
        g.font = font(20, FONT.serif, 400); g.fillText('Harper & Row, Publishers', 270, 600); g.fillText('New York · 1974', 270, 632);
      });
      Y.under(c, T, 840, 560, 790 - 440 + 40, tElite, 0.4);   // under "Ruling-Class Cohesiveness"
      Y.print(c, T, 'web', { x: 1450, y: 660, w: 440, rot: 0.04, t: tBonds, how: 'right', crop: [0.15, 0.05, 0.85, 0.95] });
      Y.sheet(c, T, { x: 1450, y: 300, w: 560, h: 190, rot: 0.03, t: tBonds, how: 'drop', paper: '#D9C9A6' }, g => {
        g.textAlign = 'center'; g.direction = 'ltr'; g.fillStyle = Y.INK; g.font = `italic 700 34px ${FONT.serif}`; g.fillText('“Weaving Spiders Come Not Here”', 280, 90);
        g.font = font(17, FONT.mono); g.fillStyle = '#4a4036'; g.fillText('Bohemian Club motto', 280, 140);
      });
      Y.thread(c, T, 960, 260, 1180, 300, tForm, 0.5); Y.thread(c, T, 960, 560, 1240, 640, tForm, 0.5);
      if (T >= tDiff) Y.stroke(c, (() => { const p = []; for (let i = 0; i <= 30; i++) p.push([1100 + Math.sin(i * 1.3) * 3, lerp(60, 880, i / 30)]); return p; })(), E.io(seg(T, tDiff, tDiff + 0.5)), { w: 10 });
    });
    Y.lines(c, T, L, { ...BAND('paper'), y: 1000 }, i => i === 0 ? { red: [2] } : i === 2 ? { red: [2] } : {});
  };

  // ===================== Y10a · 1957.80 the first question (red ground) =====================
  const y10aH = S('السؤال ال1', 1957.8, 'السؤال الأول');
  const y10aL = [S('هل الناس هذول الاشخاص الواصلين', 1959.28, 'هل الناس هدول الأشخاص الواصلين'), S('بيلتقوا بمكان خاص', 1961.64, 'بيلتقوا بمكان خاص'), S('وبيبنوا علاقات ممكن تفيدهم', 1963.0, 'وبيبنوا علاقات ممكن تفيدهم')];
  const Y10a = (c, T, s) => {
    const [a, m, r] = y10aL, tMeet = m.ts[0], tPriv = m.ts[2], tRel = r.ts[1], tUse = r.ts[3];
    Y.cam(c, T, s, [[s.t0, 960, 540, 1.0], [tRel, 960, 600, 1.06]], () => {
      Y.ground(c, 'red');
      const k = E.io(seg(T, tMeet, tPriv + 0.6 /*end*/));
      Y.sil(c, T, 'man', { x: lerp(380, 820, k), y: 1010, h: 360, t: a.ts[2], how: 'left', walk: T < tPriv + 0.6 /*end*/ });
      Y.sil(c, T, 'hat', { x: lerp(1540, 1100, k), y: 1010, h: 360, t: a.ts[3], how: 'right', walk: T < tPriv + 0.6 /*end*/, flip: true });
      Y.thread(c, T, 860, 760, 1060, 760, tRel, 0.45, { color: Y.INK, sag: 30 });
      Y.obj(c, T, 'loupe', { x: 1520, y: 800, w: 400, rot: -0.2, t: tUse, how: 'right' });
    });
    Y.say(c, T, y10aH, { x: 960, y: 250, size: 150, align: 'center', box: 'black', mode: 'slam' });
    Y.lines(c, T, y10aL, { x: 960, y: 470, size: 84, maxW: 1700, align: 'center', color: Y.WHITE });
  };

  // ===================== Y10b · 1968.52 the second question (dark) =====================
  const y10bH = S('والسؤال تاني', 1968.52, 'والسؤال التاني');
  const y10bL = [S('هل عنا دليل', 1969.92, 'هل عنّا دليل'), S('انه هالتجمع هو اللي بيقرر', 1971.12, 'إنه هالتجمّع هو اللي بيقرّر'), S('كل حرب وكل رئيس', 1973.6, 'كل حرب وكل رئيس'), S('وكل حدث كبير', 1975.28, 'وكل حدث كبير')];
  const Y10b = (c, T, s) => {
    const [a, b, w1, w2] = y10bL, tProof = a.ts[2], tWar = w1.ts[1], tPres = w1.ts[3], tEvent = w2.ts[1];
    Y.cam(c, T, s, [[s.t0, 960, 560, 1.04], [tWar, 960, 600, 1.0]], () => {
      Y.ground(c, 'dark');
      Y.obj(c, T, 'box', { x: 960, y: 830, w: 360, t: tProof, how: 'drop' });
      [[tWar, 'حرب', 380, 640, -0.06], [tPres, 'رئيس', 1540, 640, 0.05], [tEvent, 'حدث كبير', 960, 560, 0.02]].forEach(([t, w, x, y, r]) => {
        Y.thread(c, T, 960, 700, x, y + 60, t, 0.35, { sag: 20 });
        Y.sheet(c, T, { x, y, w: 300, h: 130, rot: r, t, how: 'drop', paper: '#D9C9A6' }, g => { g.fillStyle = Y.INK; g.font = `900 60px ${Y.CAIRO}`; g.textAlign = 'center'; g.direction = 'rtl'; g.fillText(w, 150, 88); });
      });
    });
    Y.say(c, T, y10bH, { x: 960, y: 200, size: 130, align: 'center', color: Y.WHITE, mode: 'slam', red: [1] });
    Y.lines(c, T, y10bL, { x: 960, y: 380, size: 80, maxW: 1700, align: 'center', color: Y.WHITE }, i => i === 0 ? { red: [2] } : {});
  };

  // ===================== Y11 · 1980.68 men at dinner: what to ask =====================
  const y11L = [S('اذا شفت رجال اعمال', 1980.68, 'إذا شفت رجال أعمال'), S('عم يتعشوا سوا', 1982.0, 'عم يتعشّوا سوا'), S('فيك تسال عن المصالح', 1983.32, 'فيك تسأل عن المصالح'),
    S('اللي بتجمعهم', 1984.88, 'اللي بتجمعهم'), S('تقول انه اتفقوا على قرار محدد', 1986.12, 'تقول إنه اتفقوا على قرار محدد'), S('بدك تعرف', 1988.76, 'بدّك تعرف')];
  const y11B = [S('شو القرار', 1989.36, 'شو القرار'), S('ومين شارك', 1989.96, 'ومين شارك'), S('وشو الدليل على الاتفاق', 1991.16, 'وشو الدليل على الاتفاق')];
  const Y11 = (c, T, s) => {
    const L = y11L, tDine = L[1].ts[1], tInt = L[2].ts[3], tAgree = L[4].ts[2], tKnow = L[5].ts[0];
    Y.cam(c, T, s, [[s.t0, 900, 520, 1.03], [tKnow, 1000, 520, 1.0]], () => {
      Y.ground(c, 'paper');
      Y.print(c, T, 'table', { x: 620, y: 420, w: 680, rot: -0.02, t: s.t0, how: 'drop' });
      Y.obj(c, T, 'fork', { x: 330, y: 800, w: 380, rot: -0.3, t: tDine, how: 'left' });
      Y.thread(c, T, 380, 330, 640, 450, tInt, 0.4); Y.thread(c, T, 640, 450, 880, 300, tInt, 0.5);
      Y.circle(c, T, 630, 420, 270, 180, tAgree, 0.5);
    });
    Y.lines(c, T, L, { x: 960, y: 1000, size: 78, maxW: 1700, align: 'center', color: Y.INK }, i => i === 2 ? { red: [3] } : {});
    y11B.forEach((Lb, i) => Y.say(c, T, Lb, { x: 1840, y: 300 + i * 150, size: 70, maxW: 900, align: 'right', box: i === 2 ? 'red' : 'black', mode: 'rise' }));
  };

  // ===================== Y12 · 2004.04 who gets in, who stays outside =====================
  const y12L = [S('كيف بتنبنى العلاقات', 2004.04, 'كيف بتنبنى العلاقات'), S('ومين عنده فرصة يحضر', 2005.92, 'ومين عنده فرصة يحضر'), S('ومين برا الباب', 2008.44, 'ومين برّا الباب')];
  const Y12 = (c, T, s) => {
    const [a, b, d] = y12L, tChance = b.ts[2], tAttend = b.ts[3], tOut = d.ts[1], tDoor = d.ts[2];
    Y.cam(c, T, s, [[s.t0, 900, 500, 1.04], [tOut, 1060, 520, 1.0]], () => {
      Y.ground(c, 'dark');
      Y.print(c, T, 'door', { x: 860, y: 450, w: 820, rot: 0.015, t: s.t0, how: 'drop' });
      Y.thread(c, T, 520, 300, 1200, 300, a.ts[2], 0.5);
      [700, 820, 940].forEach((x, i) => Y.sil(c, T, i === 1 ? 'hat' : 'man', { x, y: 870, h: 300, t: tChance, how: 'bottom', out: tAttend, outTo: 'up' }));
      Y.sil(c, T, 'man', { x: 1560, y: 900, h: 320, t: tOut, how: 'right', flip: true });
      Y.strike(c, T, 520, 1200, 460, tDoor, 0.35);
    });
    Y.lines(c, T, y12L, { ...BAND('dark'), y: 1000 }, i => i === 2 ? { red: [1] } : {});
  };

  // ===================== Y13 · 2022.64 all the world's threads? a leap =====================
  const y13L = [S('اما حكاية انه', 2022.64, 'أمّا حكاية إنه'), S('كل خيوط العالم', 2023.4, 'كل خيوط العالم'), S('تنشد من هالغابة', 2024.48, 'تنشدّ من هالغابة'),
    S('فهي يعني قفزة', 2026.0, 'فهي يعني قفزة'), S('ما بيكفي لاثباتها', 2027.64, 'ما بيكفي لإثباتها'), S('تمثال بومة وكبسورة', 2029.2, 'تمثال بومة وكم_صورة')];
  const Y13 = (c, T, s) => {
    const L = y13L, tThreads = L[1].ts[1], tPull = L[2].ts[0], tForest = L[2].ts[2], tLeap = L[3].ts[2], tOwl = L[5].ts[1], tPics = L[5].ts[2];
    Y.cam(c, T, s, [[s.t0, 960, 500, 1.0], [tPull, 1000, 520, 1.05], [tLeap, 960, 500, 0.98]], () => {
      Y.ground(c, 'paper');
      Y.print(c, T, 'map', { x: 960, y: 460, w: 1500, rot: 0, t: s.t0, how: 'fade', border: 14 });
      const src = [[330, 170], [620, 120], [1320, 140], [1640, 220], [1700, 560], [1500, 760], [380, 720], [260, 470]];
      src.forEach(([x, y], i) => {
        if (T < tThreads) return;
        if (T < tLeap) Y.thread(c, T, x, y, 1000, 470, tThreads, 0.6 + i * 0.05);
        else {  // snapped: short broken ends left at both sides
          Y.thread(c, T, x, y, lerp(x, 1000, 0.42), lerp(y, 470, 0.42), tThreads, 0.01, { pins: true, sag: 10 });
          Y.thread(c, T, 1000, 470, lerp(1000, x, 0.2), lerp(470, y, 0.2), tThreads, 0.01, { pins: false, sag: 4 });
        }
      });
      Y.print(c, T, 'redw', { x: 1000, y: 470, w: 130, rot: 0.04, t: tForest, how: 'snap', crop: [0.1, 0.1, 0.9, 0.7] });
      Y.print(c, T, 'owlshrine', { x: 1450, y: 820, w: 170, rot: -0.07, t: tOwl, how: 'drop', crop: [0.15, 0.3, 0.32, 0.74] });
      [['cremation1907', 1650, 760, 0.1], ['tavernier1881', 1760, 880, -0.06], ['panorama1918', 1600, 900, 0.04]].forEach(([n, x, y, r], i) => Y.print(c, T, n, { x, y, w: 150, rot: r, t: tPics, how: 'drop', d: 0.42 + i * 0.08 }));
    });
    Y.torn(c, T, 'white', { x: 960, y: 1000, w: 1900, h: 260, t: s.t0, how: 'none' });
    Y.lines(c, T, L, { x: 960, y: 1010, size: 80, maxW: 1700, align: 'center', color: Y.INK }, i => i === 3 ? { red: [2] } : {});
  };

  // ===================== Y14 · 2034.64 the cat and the iPhone (red ground) =====================
  const y14L = [S('قطة حاطين عليها جهاز تنصت', 2034.64, 'قطة حاطّين عليها جهاز تنصّت'), S('بس مو بالنهاية اللي اشتهرت عنه', 2036.8, 'بس مو بالنهاية اللي اشتهرت عنه'), S('ايفون انخفض ادائه', 2039.24, 'آيفون انخفض أداؤه')];
  const Y14 = (c, T, s) => {
    const [a, b, p] = y14L, tDev = a.ts[3], tPhone = p.ts[0], tDrop = p.ts[1], tPerf = p.ts[2];
    Y.cam(c, T, s, [[s.t0, 760, 540, 1.04], [tPhone, 1080, 540, 1.0]], () => {
      Y.ground(c, 'red');
      Y.obj(c, T, 'cat', { x: 640, y: 560, w: 640, rot: -0.02, t: s.t0, how: 'drop' });
      if (T >= tDev) {   // the listening device: a small box on the collar, a wire along the back
        const k = E.out(seg(T, tDev, tDev + 0.4)); c.save(); c.globalAlpha = k; c.fillStyle = Y.INK; c.strokeStyle = '#F7F5EF'; c.lineWidth = 4;
        c.beginPath(); c.rect(500, 590, 64, 42); c.stroke(); c.fill(); c.restore();
        Y.stroke(c, [[560, 600], [640, 560], [740, 520], [840, 510]], k, { color: Y.INK, w: 5 });
        Y.stroke(c, [[505, 592], [420, 500], [370, 390]], k, { color: Y.INK, w: 5 });
      }
      Y.obj(c, T, 'phone', { x: 1450, y: 520, w: 280, rot: 0.04, t: tPhone, how: 'right' });
      if (T >= tPhone) {   // battery on the black screen drops from full to low between «انخفض» and «أداؤه»
        const lvl = lerp(1, 0.18, E.io(seg(T, tDrop, tPerf + 0.4 /*end*/))); c.save(); c.translate(1450, 500); c.rotate(0.04);
        c.strokeStyle = Y.WHITE; c.lineWidth = 6; c.strokeRect(-70, -34, 130, 68); c.fillStyle = Y.WHITE; c.fillRect(60, -14, 12, 28);
        c.fillStyle = lvl < 0.35 ? Y.RED : Y.WHITE; c.fillRect(-62, -26, 114 * lvl, 52); c.restore();
      }
    });
    Y.lines(c, T, y14L, { ...BAND('red'), y: 1000 }, i => i === 0 ? { red: [3], redCol: Y.INK } : {});
  };

  // ===================== Y15 · 2046.40 the files, one by one along the table =====================
  const y15L = [S('سيارة كان فيها خطر', 2046.4, 'سيارة كان فيها خطر'), S('وملفات قضايا كشفت', 2047.72, 'وملفات قضايا كشفت'), S('كيف تعاملت الشركة معه', 2050.28, 'كيف تعاملت الشركة معه'),
    S('والابحاث عن الاكل', 2052.2, 'والأبحاث عن الأكل'), S('وراها تمويل ما انكشفت بوضوح', 2053.32, 'وراها تمويل ما انكشف بوضوح'), S('ومحاولات لزيادة المطر بالحرب', 2055.92, 'ومحاولات لزيادة المطر بالحرب'),
    S('ومنظمة وصلت عملياتها', 2058.28, 'ومنظمة وصّلت عملياتها'), S('لمكاتب الحكومة', 2060.08, 'لمكاتب الحكومة'), S('وتجمع خاص صار حوله', 2061.4, 'وتجمّع خاص صار حوله')];
  const doc = (g, w, lines) => { g.direction = 'ltr'; g.textAlign = 'left'; g.fillStyle = Y.INK; lines.forEach(([str, sz, fam, wt, y]) => { g.font = font(sz, fam || FONT.serif, wt || 400); g.fillText(str, 30, y); }); };
  const Y15 = (c, T, s) => {
    const L = y15L, tRisk = L[0].ts[3], tFiles = L[1].ts[0], tFood = L[3].ts[0], tFund = L[4].ts[1], tRain = L[5].ts[0], tWet = L[5].ts[2], tOrg = L[6].ts[0], tGov = L[7].ts[0], tMeet = L[8].ts[0];
    Y.cam(c, T, s, [[s.t0, 1100, 500, 1.0], [tFood, 2700, 500, 1.0], [tRain, 4250, 480, 1.0], [tOrg, 5800, 500, 1.0], [tMeet, 7200, 520, 1.03]], () => {
      [0, 1, 2, 3].forEach(i => { c.save(); c.translate(i * 2000, 0); Y.ground(c, 'paper'); c.restore(); });
      Y.print(c, T, 'pinto', { x: 880, y: 430, w: 760, rot: -0.02, t: s.t0, how: 'drop', cap: 'Ford Pinto · CC0' });
      Y.circle(c, T, 1060, 470, 170, 120, tRisk, 0.4);
      Y.sheet(c, T, { x: 1500, y: 560, w: 470, h: 230, rot: 0.04, t: tFiles, how: 'right', paper: '#D9C9A6' }, g => doc(g, 470, [['Grimshaw v. Ford Motor Co.', 28, null, 700, 70], ['119 Cal. App. 3d 757 (1981)', 22, null, 400, 116], ['Court of Appeal of California', 18, FONT.mono, 400, 170]]));
      Y.obj(c, T, 'sugar', { x: 2500, y: 640, w: 520, t: tFood, how: 'drop' });
      Y.sheet(c, T, { x: 2950, y: 380, w: 560, h: 280, rot: 0.03, t: tFund, how: 'top', paper: '#F6F3EA' }, g => doc(g, 560, [['JAMA Internal Medicine · 2016', 18, FONT.mono, 400, 46], ['Sugar Industry and Coronary', 28, null, 700, 104], ['Heart Disease Research', 28, null, 700, 142], ['A Historical Analysis of Internal', 21, null, 400, 190], ['Industry Documents · Kearns, Schmidt, Glantz', 18, null, 400, 228]]));
      Y.under(c, T, 2700, 3200, 520, tFund, 0.45);
      Y.obj(c, T, 'plane', { x: 4250, y: 330, w: 680, rot: -0.05, t: tRain, how: 'right' });
      if (T >= tWet) for (let i = 0; i < 14; i++) { const x = 3980 + i * 40, ph = ((T - tWet) * 1.6 + i * 0.37) % 1; Y.stroke(c, [[x, 430 + ph * 380], [x - 14, 480 + ph * 380]], 1, { w: 5 }); }
      Y.sheet(c, T, { x: 4700, y: 760, w: 520, h: 150, rot: -0.03, t: tWet, how: 'bottom', paper: '#D9C9A6' }, g => doc(g, 520, [['Operation Popeye', 30, null, 700, 60], ['March 20, 1967 – July 5, 1972', 22, FONT.mono, 400, 106]]));
      Y.print(c, T, 'gov', { x: 5700, y: 430, w: 720, rot: 0.02, t: tOrg, how: 'drop' });
      Y.sheet(c, T, { x: 6150, y: 720, w: 560, h: 170, rot: 0.04, t: tGov, how: 'right', paper: '#F6F3EA' }, g => doc(g, 560, [['SENTENCING MEMORANDUM · 1980', 22, FONT.mono, 600, 56], ['United States v. Kember & Budlong', 25, null, 700, 104], ['U.S. District Court, D.C.', 18, FONT.mono, 400, 146]]));
      Y.disc(c, T, 7200, 470, 260, tMeet);
      Y.print(c, T, 'owlshrine', { x: 7200, y: 470, w: 330, rot: -0.04, t: tMeet, how: 'drop', crop: [0.12, 0.25, 0.45, 0.98] });
    });
    Y.lines(c, T, L, { ...BAND('paper'), y: 1000 }, i => i === 0 ? { red: [3] } : i === 5 ? { red: [2] } : {});
  };

  // ===================== Y16 · 2071.48 the first picture vs what the documents showed (contact sheet) =====================
  const y16L = [S('الصورة اللي وصلت للناس بالبداية', 2071.48, 'الصورة اللي وصلت للناس بالبداية'), S('واللي بان بعدين', 2074.28, 'واللي بان بعدين'), S('من الوسائل والتحقيقات', 2076.04, 'من الوثائق والتحقيقات')];
  const FR = [['c_cat', 'Acoustic Kitty', 'CIA · 1967'], ['c_phone', 'Apple statement', 'December 2017'], ['f_pinto', 'Grimshaw v. Ford', '1981'],
    ['c_sugar', 'JAMA Intern. Med.', 'Kearns et al., 2016'], ['c_plane', 'Operation Popeye', '1967–1972'], ['f_owlshrine', 'Spy · Philip Weiss', 'November 1989']];
  const Y16 = (c, T, s) => {
    const [a, b, d] = y16L, tShow = a.ts, tFlip = [b.ts[0], b.ts[1], b.ts[2], d.ts[0], d.ts[1], d.ts[2]];
    Y.cam(c, T, s, [[s.t0, 960, 470, 1.04], [b.ts[0], 960, 470, 1.0]], () => {
      Y.ground(c, 'dark');
      c.save(); c.fillStyle = '#1a1917'; c.fillRect(250, 90, 1420, 760); c.restore();
      FR.forEach(([im, t1, t2], i) => {
        const col = i % 3, row = Math.floor(i / 3), x = 500 + col * 460, y = 270 + row * 380, t = tShow[Math.min(i, tShow.length - 1)];
        if (T < t) return;
        const f = T >= tFlip[i] ? seg(T, tFlip[i], tFlip[i] + 0.35) : 0, sx = Math.abs(Math.cos(f * Math.PI)), back = f >= 0.5;
        c.save(); c.translate(x, y); c.scale(Math.max(0.02, sx) * E.out(seg(T, t, t + 0.25)), 1);
        c.fillStyle = back ? '#F6F3EA' : '#EDEAE2'; c.fillRect(-200, -150, 400, 300);
        if (!back) { const I = Y.A(im + (im[0] === 'c' ? '.png' : '.jpg')); if (I.width) { const k = Math.min(360 / I.width, 260 / I.height); c.drawImage(I, -I.width * k / 2, -I.height * k / 2, I.width * k, I.height * k); } }
        else { c.fillStyle = Y.INK; c.textAlign = 'center'; c.direction = 'ltr'; c.font = font(30, FONT.serif, 700); c.fillText(t1, 0, -10); c.font = font(20, FONT.mono, 400); c.fillText(t2, 0, 36); }
        c.restore();
        c.save(); c.fillStyle = '#d8d2c4'; c.font = font(16, FONT.mono); c.fillText(`${12 + i}A`, x - 190, y + 175); c.restore();
        if (back) Y.circle(c, T, x, y, 220, 170, tFlip[i], 0.4, { w: 6 });
      });
    });
    Y.lines(c, T, y16L, { x: 960, y: 1000, size: 80, maxW: 1700, align: 'center', color: Y.WHITE }, i => i === 2 ? { red: [1] } : {});
  };

  // ===================== Ys · 2085.36 sometimes the doubt was right, sometimes the story grew =====================
  const ysL = [S('احيانا تحقيق بيثبت', 2085.36, 'أحيانًا تحقيق بيثبت'), S('انه الشك كان بمحله', 2087.2, 'إنه الشك كان بمحلّه'), S('واحيانا بيكشف', 2088.88, 'وأحيانًا بيكشف'),
    S('ان الحقيقة موجودة', 2090.4, 'إنّ الحقيقة موجودة'), S('بس القصة انضاف عليها', 2092.28, 'بس القصة انضاف عليها'), S('تفاصيل احلى للسرد', 2094.36, 'تفاصيل أحلى للسرد'), S('واضعف بالاسباب', 2096.32, 'وأضعف بالأسباب')];
  const Ys = (c, T, s) => {
    const L = ysL, tInv = L[0].ts[1], tRight = L[1].ts[3], tReveal = L[2].ts[1], tTrue = L[3].ts[1], tAdd = L[4].ts[2], tNice = L[5].ts[1], tWeak = L[6].ts[0];
    Y.cam(c, T, s, [[s.t0, 760, 520, 1.03], [tReveal, 1160, 520, 1.03], [tWeak, 960, 540, 0.96]], () => {
      Y.ground(c, 'paper');
      const tip = 0.09 * E.back(seg(T, tWeak, tWeak + 0.6));
      Y.obj(c, T, 'scale', { x: 960, y: 620, w: 460, rot: -tip, t: s.t0, how: 'drop' });
      Y.sheet(c, T, { x: 460, y: 420, w: 360, h: 260, rot: -0.04, t: tInv, how: 'left', paper: '#F6F3EA' }, g => doc(g, 360, [['THE WHITE HOUSE', 22, FONT.mono, 600, 50], ['January 28, 1974', 20, null, 400, 90], ['“such activities were', 22, null, 400, 150], ['conducted over North', 22, null, 400, 184], ['Vietnam in 1967 …”', 22, null, 400, 218]]));
      Y.obj(c, T, 'loupe', { x: 520, y: 470, w: 340, rot: -0.3, t: tInv, how: 'left' });
      Y.check(c, T, 470, 700, 70, tRight, 0.4);
      Y.print(c, T, 'tavernier1881', { x: 1480, y: 430, w: 250, rot: 0.04, t: tTrue, how: 'drop', cap: 'J. Tavernier, 1881 · PD' });
      if (T >= tAdd) {   // red doodles pile onto the true picture from «عليها» to «للسرد»
        const n = Math.floor(lerp(0, 9, E.out(seg(T, tAdd, tNice + 0.8 /*end*/))));
        const D = [[1300, 220], [1660, 250], [1700, 620], [1280, 640], [1480, 160], [1720, 430], [1250, 420], [1560, 700], [1380, 700]];
        for (let i = 0; i < n; i++) { const [x, y] = D[i], pts = []; for (let j = 0; j <= 24; j++) { const a = j / 24 * Math.PI * 2 * (1 + i % 3); pts.push([x + Math.cos(a) * (18 + j * 1.6), y + Math.sin(a) * (18 + j * 1.2)]); } Y.stroke(c, pts, 1, { w: 5 }); }
      }
    });
    Y.lines(c, T, L, { ...BAND('paper'), y: 1000 }, i => i === 1 ? { red: [2] } : i === 6 ? { red: [0] } : {});
  };

  // ===================== Y17 · 2105.48 look at the document (paper desk, real lines) =====================
  const y17L = [S('حدا سالك', 2106.0, 'حدا سألك'), S('في وثيقة بتثبت هذا الشيء', 2106.92, 'فيه وثيقة بتثبت هاد الشي'), S('شوف الوثيقة', 2109.04, 'شوف الوثيقة'),
    S('شوف شو مكتوب فعلا', 2109.8, 'شوف شو مكتوب فعلًا'), S('واذا قالت الشركة اعترفت', 2111.04, 'وإذا قالت الشركة اعترفت'), S('شوف بشو اعترفت تحديدا', 2112.96, 'شوف بشو اعترفت تحديدًا'),
    S('واذا قالت المحكمة حكمت', 2114.76, 'وإذا قالت المحكمة حكمت'), S('اعرف مين حكم وعلى شو حكم', 2116.44, 'اعرف مين حكم وعلى شو حكم')];
  const Y17 = (c, T, s) => {
    const L = y17L, tDoc = L[2].ts[1], tWritten = L[3].ts[2], tCo = L[4].ts[2], tExact = L[5].ts[3], tCourt = L[6].ts[2], tWho = L[7].ts[1], tWhat = L[7].ts[3];
    Y.cam(c, T, s, [[s.t0, 960, 520, 0.92], [tDoc, 560, 470, 1.12], [tCo, 1000, 470, 1.1], [tCourt, 1420, 470, 1.1], [tWhat, 1420, 520, 1.16]], () => {
      Y.ground(c, 'paper');
      Y.sheet(c, T, { x: 560, y: 470, w: 400, h: 560, rot: -0.04, t: tDoc, how: 'left', paper: '#F6F3EA' }, g => {
        doc(g, 400, [['THE WHITE HOUSE', 24, FONT.mono, 600, 60], ['WASHINGTON', 16, FONT.mono, 400, 88], ['January 28, 1974', 20, null, 400, 136], ['Laird to Sen. Fulbright', 18, null, 400, 166]]);
        ['“I have just been informed', 'that such activities were', 'conducted over North Vietnam', 'in 1967 and again in 1968.”'].forEach((l, i) => { g.font = font(22, FONT.serif, 700); g.fillText(l, 30, 250 + i * 36); });
        g.font = font(13, FONT.mono); g.fillStyle = '#4a4036'; g.fillText('Source: U.S. Senate hearing record, 1974, p. 109', 30, 520);
      });
      Y.under(c, T, 395, 735, 522, tWritten, 0.4); Y.under(c, T, 395, 690, 558, L[3].ts[3], 0.4);
      Y.sheet(c, T, { x: 1000, y: 470, w: 400, h: 520, rot: 0.03, t: tCo, how: 'bottom', paper: '#F6F3EA' }, g => {
        doc(g, 400, [['APPLE · STATEMENT', 24, FONT.mono, 600, 60], ['December 2017', 20, null, 400, 100]]);
        ['“…smooth out the instantaneous', 'peaks only when needed to', 'prevent the device from', 'unexpectedly shutting down.”'].forEach((l, i) => { g.font = font(22, FONT.serif, 700); g.fillText(l, 30, 190 + i * 36); });
        g.font = font(13, FONT.mono); g.fillStyle = '#4a4036'; g.fillText('As quoted in Wikipedia «Batterygate»', 30, 480);
      });
      Y.under(c, T, 835, 1170, 520, tExact, 0.45);
      Y.sheet(c, T, { x: 1440, y: 470, w: 420, h: 560, rot: -0.02, t: tCourt, how: 'right', paper: '#F6F3EA' }, g => {
        doc(g, 420, [['UNITED STATES DISTRICT COURT', 17, FONT.mono, 600, 56], ['FOR THE DISTRICT OF COLUMBIA', 17, FONT.mono, 600, 80], ['United States v. Jane Kember', 21, null, 700, 136], ['and Morris Budlong', 21, null, 700, 164], ['Criminal No. 78-401(2)&(3)', 16, FONT.mono, 400, 196], ['SENTENCING MEMORANDUM · 1980', 16, FONT.mono, 600, 226]]);
        ['“No building, office, desk,', 'or files was safe from their', 'snooping and prying.”'].forEach((l, i) => { g.font = font(22, FONT.serif, 700); g.fillText(l, 30, 300 + i * 36); });
      });
      Y.circle(c, T, 1440, 470 - 210, 210, 45, tWho, 0.4, { w: 6 });
      Y.under(c, T, 1255, 1560, 574, tWhat, 0.4);
    });
    Y.lines(c, T, L, { ...BAND('paper'), y: 1000 }, i => i === 2 ? { red: [1] } : i === 4 ? { red: [3] } : i === 6 ? { red: [3] } : {});
  };

  // ===================== the part =====================
  const z = at => ({ zoom: { kind: 'punch', at } }), push = { zoom: { kind: 'push' } };
  PART('p8y', 1802.2, 2140.48, [
    B(W('ومن', 1802.2), 'yazan', Y1),
    F(W('طبيعي', 1810.48), push),
    B(W('بس', 1815.36), 'yazan', Y2),
    F(W('المكان', 1823.88), push),                                    // live: 1989 behind him @1842.88, name card فيليب وايس @1846.16
    B(W('وقضى', 1849.12), 'yazan', Y4),
    F(W('بس', 1862.12), z(W('الاشهر', 1863.56))),
    B(W('تخيل', 1866.56), 'yazan', Y5),
    B(W('وعند', 1881.0), 'yazan', Y6, { tr: 'ypush' }),
    F(W('المشهد', 1889.84), push),                                    // live: backdrop «إحراق الهموم» @1901.12
    B(W('بينحرق', 1903.76), 'yazan', Y7),
    F(W('والمراسم', 1918.0), push),
    B(W('وجود', 1933.72), 'yazan', Y8),
    F(W('بس', 1943.52), push),                                        // live: name card ويليام دومهوف @1947.48
    B(W('وكتب', 1951.32), 'yazan', Y9),
    B(W('السؤال', 1957.8), 'yazan', Y10a, { tr: 'yslide' }),
    F(W('هالموضوع', 1965.84), z(W('وقابل', 1967.16))),
    B(W('والسؤال', 1968.52), 'yazan', Y10b),
    F(W('وجود', 1976.68), z(W('بيعطينا', 1978.76))),
    B(W('اذا', 1980.68), 'yazan', Y11),
    F(W('وبنفس', 1994.08), z(W('طبيعي', 2001.92))),
    B(W('كيف', 2004.04), 'yazan', Y12),
    F(W('بس', 2010.72), z(W('حقيقي', 2018.16))),
    B(W('اما', 2022.64), 'yazan', Y13),
    F(W('وهون', 2030.84), push),
    B(W('قطة', 2034.64), 'yazan', Y14),
    F(W('بس', 2040.96), push),
    B(W('سيارة', 2046.4), 'yazan', Y15),
    F(W('خيال', 2064.12), push),
    B(W('الصورة', 2071.48), 'yazan', Y16),
    F(W('في', 2078.24), z(W('تختار', 2082.36))),
    B(W('احيانا', 2085.36), 'yazan', Ys),
    F(W('لهيك', 2098.08), push),                                      // live: backdrop «شو بنعرف وكيف بنعرفه» word by word @2103.16
    B(W('حدا', 2106.0), 'yazan', Y17),
    F(W('هيك', 2119.36), z(W('دورك', 2127.2))),                       // live: three file labels beside him @2131.08 / 2132.16 / 2133.04
  ]);
})();
