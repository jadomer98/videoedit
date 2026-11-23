// PART 2 · File 1: the spy cat (Acoustic Kitty) · 57.04–319.76 · Security X-ray look throughout.
// Every cue = a CapCut word start (W / PH). Face blocks = his real footage.
'use strict';
(() => {
  const CON = (c, T, o) => XR.console(c, T, { bag: '0417', ...o });
  const IN = (c, fn) => XR.inImage(c, fn);
  const CUR = 1300;   // scan curtain x
  const dimOutside = (c, x, y, w, h, k = 0.55) => { const I = XR.IMG; c.save(); c.fillStyle = `rgba(4,8,16,${k})`; c.beginPath(); c.rect(I.x, I.y, I.w, I.h); c.rect(x + w, y, -w, h); c.fill('evenodd'); c.restore(); };
  const walk = (x, speed = 70) => x / speed;

  // 1 · two lanes: Washington and Moscow spying on each other
  const cold = PH('حرب باردة', 57.6), usa = W('امريكا', 58.89), ussr = PH('والاتحاد السوفيتي', 59.4);
  const lanes = (c, T) => {
    CON(c, T, { status: 'DUAL LANE', bag: '0101' });
    const x1 = kf(T, [[57.04, 2000], [59.4, 1100, E.out]]), x2 = kf(T, [[57.04, 2200], [60.4, 1180, E.out]]);
    IN(c, () => {
      XR.scanned(c, CUR, () => { XR.briefcase(c, x1, 480, 0.6); XR.briefcase(c, x2, 880, 0.6); });
      c.fillStyle = '#22364f'; c.fillRect(70, 512, 1780, 4);
      mono(c, 'LANE A  ·  WASHINGTON', 96, 156, { size: 18, color: '#6f86a3' }); mono(c, 'LANE B  ·  MOSCOW', 96, 552, { size: 18, color: '#6f86a3' });
    });
    XR.label(c, T, 'حرب باردة', cold, 700, 240, { bar: XR.amber });
    XR.label(c, T, 'أمريكا', usa, 1820, 205);
    XR.label(c, T, 'الاتحاد السوفيتي', ussr, 1820, 600);
  };
  // 2 · inside the case: what is the other side planning
  const plan = PH('شو عم يخطط الطرف التاني', 63.2), wants = W('بده', 62.51);
  const kit = (c, T) => {
    CON(c, T, { status: 'REVIEW', statusColor: XR.amber, belt: '0.00', bag: '0101' });
    const z = kf(T, [[61.59, 1.0], [62.4, 1.9]]);
    IN(c, () => withCam(c, lerp(1100, 1080, (z - 1) / 0.9), lerp(540, 360, (z - 1) / 0.9), z, () => {
      XR.briefcase(c, 1100, 480, 0.6);
      XR.box(c, T, wants, 1104, 274, 104, 58, XR.amber, 'CAMERA');
      XR.box(c, T, plan[0], 942, 386, 148, 74, XR.amber, 'RADIO');
    }));
    XR.label(c, T, 'شو عم يخطط الطرف التاني', plan, 1820, 860, { bar: XR.amber });
  };
  // 3 · a human spy walks through the body scanner and gets flagged
  const near = PH('يقرب على كل مكان', 72.3), notice = PH('من دون ما يلفط النظر', 76.29);
  const body = (c, T) => {
    const x = kf(T, [[70.57, 1620], [76.2, 820, E.lin]], E.lin), flag = T >= notice[0];
    CON(c, T, { status: flag ? 'ALERT' : 'SCANNING', statusColor: flag ? XR.red : XR.pale, bag: 'P-22' });
    IN(c, () => XR.scanned(c, CUR, () => XR.man(c, x, 885, 0.64, { phase: x / 55, recorder: true })));
    XR.box(c, T, notice[0], x - 82 * 0.64 - 20, 885 - 730 * 0.64 - 18, 110, 70, XR.red, 'METAL  ·  UNDECLARED');
    XR.label(c, T, 'يقرب على كل مكان', near, 1820, 205);
    XR.label(c, T, 'من دون ما يلفت النظر', notice, 1820, 860, { bar: XR.red });
  };
  // 4 · "a cat. yes, a cat."
  const cat1 = W('قطة', 84.8), cat2 = W('قطة', 85.8);
  const catIs = (c, T) => {
    const x = kf(T, [[84.5, 2050], [85.5, 900, E.out]]);
    CON(c, T, { status: T >= cat2 ? 'ORGANIC  ·  FELINE' : 'SCANNING', statusColor: XR.pale });
    IN(c, () => XR.scanned(c, CUR, () => XR.cat(c, x, 690, 0.95, { tail: Math.sin(T * 1.3) * 0.5, implant: false })));
    XR.label(c, T, 'قطة', cat1, 1820, 205, { size: 64 });
  };
  // 5 · in the park: a stranger sits down next to you -> you notice
  const talk = W('بتحكي', 87.3), stranger = PH('رجال غريب', 88.54), noticed = W('تنتبه', 90.0);
  const bench = (c, T) => {
    const sx = kf(T, [[86.14, 2100], [88.5, 1300, E.out]]), review = T >= stranger[0];
    CON(c, T, { status: review ? 'REVIEW' : 'SCANNING', statusColor: review ? XR.amber : XR.pale, bag: 'PARK-03' });
    IN(c, () => XR.scanned(c, CUR + 300, () => {
      XR.bench(c, 700, 880, 0.55);
      XR.man(c, 600, 880, 0.5, { pose: 'sit', flip: true }); XR.man(c, 860, 880, 0.5, { pose: 'sit' });
      XR.man(c, sx, 880, 0.5, { phase: sx / 45 });
    }));
    XR.waves(c, T, talk, 640, 405, 1); XR.waves(c, T, talk + 0.4, 840, 405, -1);
    XR.box(c, T, stranger[0], sx - 70, 880 - 520, 120, 510, XR.amber, 'UNKNOWN');
    XR.label(c, T, 'رجّال غريب', stranger, 1820, 205, { bar: XR.amber });
  };
  // 6 · 1964, the CIA starts the project
  const y64 = W('1964', 95.5), cia = PH('السي اي اي', 97.8);
  const year = (c, T) => {
    CON(c, T, { status: 'ARCHIVE', bag: '1964-A' });
    IN(c, () => XR.scanned(c, CUR + 200, () => XR.folder(c, kf(T, [[94.96, 1500], [95.8, 700, E.out]]), 640, 0.95)));
    XR.big(c, T, y64, '1964', 1440, 600, 240);
    XR.label(c, T, 'السي آي إيه', cia, 1820, 205);
  };
  const kitty = PH('اكزوتيك كيتي', 101.33);
  const name = (c, T) => {
    CON(c, T, { status: 'ARCHIVE', bag: '1964-A' });
    IN(c, () => withCam(c, 760, 560, kf(T, [[100.28, 1.15], [103, 1.3]]), () => XR.folder(c, 700, 640, 0.95)));
    XR.label(c, T, 'أكوستيك كيتي', kitty, 1820, 205, { size: 56, bar: XR.amber });
  };
  // 7 · the implant: microphone in the ear, transmitter, antenna in the fur
  const mic = PH('ميكروفون صغير', 104.27), tx = PH('وجهاز ارسال', 106.54), ant = [W('وهوائي', 108.4), W('ضمن', 109.45), W('فروة', 109.8)];
  const implant = (c, T) => {
    CON(c, T, { status: 'REVIEW', statusColor: XR.amber, belt: '0.00', stamp: 'IMG 0417-C   EDGE ON' });
    const X0 = 860, Y0 = 690, S = 0.95;
    IN(c, () => {
      XR.cat(c, X0, Y0, S, { tail: 0 });
      if (T >= ant[0]) {   // antenna traced along the tail
        const k = E.io(seg(T, ant[0], ant[0] + 0.9)), P = (u, v) => [X0 + u * S, Y0 + v * S];
        c.save(); c.strokeStyle = '#BFE3FF'; c.lineWidth = 6; c.shadowColor = '#8FC8FF'; c.shadowBlur = 14; c.setLineDash([2000]); c.lineDashOffset = 2000 * (1 - k) + 1400;
        c.beginPath(); c.moveTo(...P(-150, -150)); c.lineTo(...P(280, -150)); c.moveTo(...P(290, -110)); c.bezierCurveTo(...P(400, -150), ...P(430, -300), ...P(380, -400)); c.stroke(); c.restore();
      }
    });
    const box = T >= tx[0] ? [X0 - 310 * S, Y0 - 200 * S, 80 * S, 56 * S] : [X0 - 420 * S, Y0 - 285 * S, 50 * S, 50 * S];
    if (T >= mic[0] && T < ant[0]) dimOutside(c, box[0] - 30, box[1] - 30, box[2] + 60, box[3] + 60, 0.5 * clamp((T - mic[0]) / 0.3));
    XR.box(c, T, mic[0], X0 - 420 * S - 18, Y0 - 285 * S - 18, 70, 70, XR.amber, 'MIC');
    XR.box(c, T, tx[0], X0 - 310 * S - 16, Y0 - 200 * S - 16, 90, 64, XR.amber, 'TX');
    XR.label(c, T, 'ميكروفون صغير', mic, 1820, 205);
    XR.label(c, T, 'جهاز إرسال', tx, 1820, 300);
    XR.label(c, T, 'هوائي ضمن الفروة', ant, 1820, 395);
  };
  // 8 · the mission: near the target, picks up the talk, sends it to the van
  const pick = PH('بيلتقط الحدث', 113.3), send = W('بيبعته', 115.5), watch = PH('للناس اللي عم يراقبوا', 116.5);
  const mission = (c, T) => {
    const x = kf(T, [[110.46, 1450], [112.4, 1000, E.out]]);
    CON(c, T, { status: T >= send ? 'TX ACTIVE' : 'TRACKING', statusColor: XR.pale, bag: 'FIELD-1' });
    IN(c, () => {
      XR.bench(c, 470, 880, 0.5); XR.man(c, 380, 880, 0.46, { pose: 'sit', flip: true }); XR.man(c, 610, 880, 0.46, { pose: 'sit' });
      XR.van(c, 1600, 880, 0.42);
      XR.cat(c, x, 760, 0.55, { phase: walk(1450 - x, 25), tail: Math.sin(T * 1.4) * 0.5 });
    });
    XR.waves(c, T, pick[0], 600, 450, 1, '#FFD27A');
    if (T >= send) { const k = clamp((T - send) / 0.4); for (let i = 0; i < 6; i++) { const p = ((T - send) * 1.2 + i / 6) % 1; c.save(); c.globalAlpha = k * (1 - p); c.strokeStyle = XR.pale; c.lineWidth = 3; c.beginPath(); c.arc(lerp(x + 230, 1560, p), lerp(560, 600, p), 26, -1, 1); c.stroke(); c.restore(); } }
    XR.label(c, T, 'بيلتقط الحديث', pick, 1820, 205);
    XR.label(c, T, 'للناس اللي عم يراقبوا', watch, 1820, 300);
  };
  // 9 · the idea itself is a challenge: a tiny device, measured
  const chal = PH('الفكرة بحد ذاتها تحدي', 128.1), small = PH('جهاز صغير', 130.6);
  const measure = (c, T) => {
    CON(c, T, { status: 'MEASURE', statusColor: XR.pale, belt: '0.00', keys: 'F5 ZOOM ×2.4   F7 RULER' });
    IN(c, () => withCam(c, 600, 520, 2.4, () => {
      XR.cat(c, 860, 690, 0.95, { tail: 0 });
      if (T >= small[0]) { const k = E.out(seg(T, small[0], small[0] + 0.3)), x0 = 545, x1 = 625, y = 485; XR.hair(c, [[x0, y], [lerp(x0, x1, k), y]], 0.95); for (let i = 0; i <= 8; i++) { const xx = x0 + (x1 - x0) * i / 8; if (xx <= lerp(x0, x1, k)) XR.hair(c, [[xx, y], [xx, y + (i % 4 ? 5 : 10)]], 0.95); } }
    }));
    XR.label(c, T, 'الفكرة بحد ذاتها تحدي', chal, 1820, 205);
    XR.label(c, T, 'جهاز صغير', small, 1820, 300, { bar: XR.amber });
  };
  // 10 · precise assembly on an animal that never stops moving (motion echoes)
  const fine = PH('وتركيب دقيق', 132.4), anim = [W('حيوان', 135.6), W('بيضل', 136.8), W('بيتحرك', 137.4)];
  const moving = (c, T) => {
    const blur = T >= anim[0];
    CON(c, T, { status: blur ? 'MOTION' : 'SCANNING', statusColor: blur ? XR.amber : XR.pale, beltX: T * 140 });
    IN(c, () => {
      const ph = T * 7;
      if (blur) for (let k = 3; k >= 1; k--) { c.save(); c.globalAlpha = 0.18; XR.cat(c, 900 + k * 38, 690, 0.95, { phase: ph - k * 0.5, tail: Math.sin(T * 3 - k) }); c.restore(); }
      XR.cat(c, 900, 690, 0.95, { phase: ph, tail: Math.sin(T * 3) });
    });
    XR.label(c, T, 'تركيب دقيق', fine, 1820, 205);
    XR.label(c, T, 'حيوان بيضل يتحرك', anim, 1820, 300, { bar: XR.amber });
  };
  // 11 · anyone with a cat gets it: it walks the wrong way on the belt
  const anyone = PH('اي شخص عنده قطة راح يفهمه فورا', 148.0);
  const wrongway = (c, T) => {
    const x = kf(T, [[146.89, 700], [150.92, 1150]], E.lin);
    CON(c, T, { status: 'BELT ERROR', statusColor: XR.amber, beltX: -T * 140 });
    IN(c, () => XR.catR(c, x, 690, 0.95, { phase: T * 6, tail: Math.sin(T * 2) }));
    XR.label(c, T, 'أي شخص عنده قطة راح يفهمه فوراً', anyone, 1820, 860, { size: 40 });
  };
  // 12 · a log of household cats: every one ignores orders
  const many = W('كثير', 157.3), never = [W('ومستحيل', 159.7), W('تتحكم', 160.3), W('بقططك', 160.76)];
  const homes = (c, T) => {
    CON(c, T, { status: 'LOG', bag: 'HOMES' });
    IN(c, () => {
      for (let i = 0; i < 5; i++) {
        const t = many + i * 0.32; if (T < t) continue;
        const k = E.out(seg(T, t, t + 0.25)), y = 190 + i * 140;
        c.save(); c.beginPath(); c.rect(110, y - 10, 1700 * k, 128); c.clip();
        c.fillStyle = 'rgba(14,27,46,0.9)'; c.fillRect(110, y - 10, 1700, 128); c.strokeStyle = '#22364f'; c.strokeRect(110.5, y - 9.5, 1699, 127);
        XR.cat(c, 280, y + 92, 0.19, { tail: Math.sin(T * 2 + i) * 0.6, phase: i });
        mono(c, `HOUSEHOLD ${String(i + 1).padStart(2, '0')}`, 480, y + 66, { size: 26, color: '#DCE6F0' });
        mono(c, 'ORDERS: IGNORED', 1000, y + 66, { size: 26, color: XR.amber, wt: 600 });
        c.restore();
      }
    });
    XR.label(c, T, 'مستحيل تتحكم بقططك', never, 1820, 860, { bar: XR.amber });
  };
  // 13 · the tracking plan: the agency's target vs where the cat actually goes
  const likes = [W('الاماكن', 164.2), W('اللي', 164.66), W('بتعجبه', 165.0)], notAg = [W('مو', 166.1), W('الوكالة', 166.83), W('بدها', 167.3)];
  const trackPts = [[1500, 760], [1250, 700], [1150, 520], [1300, 360], [1550, 300], [1650, 470], [1420, 560], [1180, 820], [900, 860]];
  const planMap = (c, T) => {
    CON(c, T, { status: 'TRACKING', bag: 'FLOOR-2' });
    IN(c, () => {
      const H = (p, a, d) => XR.hair(c, p, a, d);
      H([[160, 180], [1780, 180], [1780, 880], [160, 880], [160, 180]], 0.6); H([[700, 180], [700, 600]], 0.5); H([[700, 700], [700, 880]], 0.5); H([[1100, 180], [1100, 420]], 0.5); H([[1100, 520], [1100, 880]], 0.5); H([[160, 520], [700, 520]], 0.5);
      // the target the agency wanted
      c.save(); c.strokeStyle = XR.amber; c.lineWidth = 4; c.beginPath(); c.moveTo(380, 300); c.lineTo(460, 380); c.moveTo(460, 300); c.lineTo(380, 380); c.stroke(); c.restore();
      mono(c, 'TARGET', 420, 420, { size: 20, color: XR.amber, align: 'center', wt: 600 });
      // the cat's own path (organic orange, dashed), drawn on as it goes
      const k = seg(T, 161.6, 168.3), n = trackPts.length - 1, f = k * n, i = Math.min(n - 1, Math.floor(f)), u = f - i;
      const pts = trackPts.slice(0, i + 1).concat([[lerp(trackPts[i][0], trackPts[i + 1][0], u), lerp(trackPts[i][1], trackPts[i + 1][1], u)]]);
      XR.line(c, pts, 'org', 5, 0.9, [14, 10]);
      const [cx, cy] = pts[pts.length - 1]; XR.mat(c, XR.el(cx, cy, 34, 20, Math.atan2(cy - pts[pts.length - 2][1], cx - pts[pts.length - 2][0])), 'org', { dens: 0.7 }); XR.mat(c, XR.el(cx, cy, 10, 10), 'org', { dens: 1 });
    });
    XR.label(c, T, 'الأماكن اللي بتعجبها', likes, 1820, 205);
    XR.label(c, T, 'مو اللي الوكالة بدها', notAg, 1000, 860, { bar: XR.amber });
  };
  // 14 · it goes off to play with wool and doesn't answer
  const wool = [W('تلعب', 173.6), W('بالصوف', 175.0)], noAns = PH('ما ترد عليهم', 176.0);
  const woolScene = (c, T) => {
    const bx = kf(T, [[172.54, 760], [176, 420]], E.sine), cx = kf(T, [[172.54, 1250], [176.3, 900]], E.sine);
    CON(c, T, { status: T >= noAns[0] ? 'NO RESPONSE' : 'TRACKING', statusColor: T >= noAns[0] ? XR.amber : XR.pale });
    IN(c, () => { XR.wool(c, bx, 780, 0.8, -bx / 90); XR.cat(c, cx, 690, 0.9, { phase: (1250 - cx) / 40, tail: Math.sin(T * 3) * 0.8, head: -0.12 }); });
    XR.label(c, T, 'تلعب بالصوف', wool, 1820, 205);
    XR.label(c, T, 'ما ترد عليهم', noAns, 1820, 860, { bar: XR.amber });
  };
  // 15 · months of prep, and the cat runs after a mouse
  const mouse = PH('ترقد ورا فارة', 188.0);
  const chase = (c, T) => {
    const mx = kf(T, [[186.47, 1500], [190.6, 260]], E.lin), cx = mx + 560;
    CON(c, T, { status: 'TARGET LOST', statusColor: XR.amber, beltX: T * 60 });
    IN(c, () => XR.scanned(c, 1500, () => { XR.mouse(c, mx, 860, 0.7, T * 14); XR.cat(c, cx, 690, 0.9, { phase: T * 9, tail: Math.sin(T * 5) * 0.4 }); }));
    XR.label(c, T, 'ترقد ورا فارة', mouse, 1820, 205, { bar: XR.amber });
  };
  // 16 · an independent opinion: it doesn't care who funded it
  const opinion = [W('راي', 196.7), W('مستقل', 197.13)], funder = PH('الجهة اللي مولت المشروع', 200.2);
  const funding = (c, T) => {
    CON(c, T, { status: T >= funder[0] ? 'IRRELEVANT' : 'REVIEW', statusColor: XR.amber, belt: '0.00' });
    IN(c, () => { XR.money(c, 1380, 880, 0.8); XR.cat(c, 760, 690, 0.95, { tail: Math.sin(T * 1.2) * 0.7, head: kf(T, [[opinion[0], 0], [opinion[0] + 0.4, 0.2, E.back]]) }); });
    XR.box(c, T, funder[0], 1380 - 330, 880 - 220, 660, 210, XR.amber, 'FUNDING');
    XR.label(c, T, 'رأي مستقل', opinion, 1820, 205);
    XR.label(c, T, 'الجهة اللي مولت المشروع', funder, 1820, 300, { bar: XR.amber });
  };
  // 17 · the famous story: the Soviet embassy in Washington
  const emb = [W('السفارة', 205.8), W('السوفيتية', 206.5), W('بواشنطن', 207.2)];
  const embassy = (c, T) => {
    CON(c, T, { status: 'SITE SCAN', bag: 'DC-01' });
    IN(c, () => withCam(c, 960, 560, kf(T, [[205.1, 1.0], [208.3, 1.08]], E.sine), () => XR.scanned(c, kf(T, [[205.1, 300], [206.3, 1900, E.io]]), () => XR.building(c, 960, 880, 0.85))));
    XR.label(c, T, 'السفارة السوفيتية بواشنطن', emb, 1820, 205);
    mono(c, 'WASHINGTON, D.C.', 96, 890, { size: 18, color: '#6f86a3', T, t0: emb[2] });
  };
  // 18 · listening to two men... then a taxi
  const listen = [W('تسمع', 209.0), W('حديث', 209.5), W('2', 210.1)], taxi = PH('سيارة تاكسي', 212.03);
  const taxiX = T => kf(T, [[taxi[0], 2500], [taxi[0] + 1.1, -900]], E.lin);
  const taxiScene = (c, T) => {
    const cx = kf(T, [[208.3, 1500], [211.6, 1020, E.out]]), gone = T >= taxi[0] + 0.55;
    CON(c, T, { status: gone ? 'SIGNAL LOST' : 'TRACKING', statusColor: gone ? XR.amber : XR.pale, bag: 'DC-02' });
    IN(c, () => {
      XR.bench(c, 470, 880, 0.5); XR.man(c, 380, 880, 0.46, { pose: 'sit', flip: true }); XR.man(c, 610, 880, 0.46, { pose: 'sit' });
      if (!gone) XR.cat(c, cx, 790, 0.5, { phase: (1500 - cx) / 25, tail: Math.sin(T * 2) * 0.5 });
      if (T >= taxi[0]) XR.car(c, taxiX(T), 900, 0.62);
    });
    XR.waves(c, T, listen[0], 600, 450, 1, '#FFD27A');
    XR.label(c, T, 'تسمع حديث رجلين', listen, 1820, 205);
    XR.label(c, T, 'سيارة تاكسي', taxi, 1820, 300, { bar: XR.amber });
  };
  // 19 · the taxi story isn't true; it spread from a joke
  const myth = PH('قصة التاكسي مو صحيحة', 221.58), joke = PH('انتشرت من تعليق', 224.0);
  const mythScene = (c, T) => {
    CON(c, T, { status: 'REVIEW', statusColor: XR.amber, belt: '0.00', bag: 'DC-02' });
    IN(c, () => { XR.bench(c, 470, 880, 0.5); XR.man(c, 380, 880, 0.46, { pose: 'sit', flip: true }); XR.man(c, 610, 880, 0.46, { pose: 'sit' }); XR.car(c, 1250, 900, 0.62); });
    XR.label(c, T, 'قصة التاكسي مو صحيحة', myth, 1820, 205, { bar: XR.red });
    XR.label(c, T, 'انتشرت من تعليق', joke, 1820, 860);
  };
  // 20 · rescan: devices removed, the cat unharmed
  const removed = PH('الاجهزة انشالت', 228.3), unhurt = PH('ما تاذيت', 230.6);
  const rescan = (c, T) => {
    const ok = T >= unhurt[0];
    CON(c, T, { status: ok ? 'CLEAR' : 'RESCAN', statusColor: ok ? XR.green : XR.pale, belt: '0.00', stamp: 'IMG 0417-R   RESCAN' });
    const X0 = 900, Y0 = 690, S = 0.95;
    IN(c, () => {
      XR.scanned(c, kf(T, [[227.82, 2000], [228.6, 60, E.io]]), () => XR.cat(c, X0, Y0, S, { tail: Math.sin(T) * 0.4, implant: false }));
      if (T >= removed[1]) { const a = clamp((T - removed[1]) / 0.3); [[-300, -190, 58, 34], [-210, -70, 110, 56], [-411, -275, 26, 26]].forEach(([u, v, w, h]) => XR.hair(c, [[X0 + u * S, Y0 + v * S], [X0 + (u + w) * S, Y0 + v * S], [X0 + (u + w) * S, Y0 + (v + h) * S], [X0 + u * S, Y0 + (v + h) * S], [X0 + u * S, Y0 + v * S]], a, [6, 6])); }
    });
    XR.label(c, T, 'الأجهزة انشالت', removed, 1820, 205);
    XR.label(c, T, 'ما تأذت', unhurt, 1820, 300, { bar: XR.green });
  };
  // 21 · project closed in 1967
  const ended = PH('المشروع انتهى', 234.3), y67 = W('1967', 235.6);
  const closed = (c, T) => {
    CON(c, T, { status: 'ARCHIVE', bag: '1967-Z' });
    IN(c, () => XR.folder(c, 700, 640, 0.95, 7));
    XR.big(c, T, y67, '1967', 1440, 600, 240);
    XR.label(c, T, 'المشروع انتهى', ended, 1820, 205);
  };
  // 22 · the $20 million figure: not verified
  const usd = W('20,000,000$', 245.0), unv = W('نتعامل', 249.3);
  const money = (c, T) => {
    CON(c, T, { status: T >= unv ? 'UNVERIFIED' : 'COUNTING', statusColor: XR.amber, bag: 'COST' });
    IN(c, () => XR.money(c, 650, 840, 1.0, 9));
    if (T >= usd) {   // digits scramble then lock, one per frame-pair
      const tgt = '$20,000,000', r = rng(Math.round(T * 12.5)), n = Math.floor((T - usd) / 0.06);
      const s = tgt.split('').map((ch, i) => i < n || !/\d/.test(ch) ? ch : String(Math.floor(r() * 10))).join('');
      c.save(); c.font = font(150, FONT.inter, 200); c.textAlign = 'center'; c.fillStyle = '#EAF2FA'; c.fillText(s, 1380, 560); c.restore();
    }
    XR.label(c, T, '20 مليون دولار؟', usd, 1820, 205);
  };
  // 23 · the 1970s: a small flying device that looks like a dragonfly
  const seventies = W('بالسبعينات', 256.4), fly = PH('جهاز صغير بيطير', 257.7), like = PH('وبيشبه اليعسوب', 259.3);
  const drone = (c, T) => {
    const x = kf(T, [[256.1, 1900], [260.68, 860]], E.sine), y = 470 + Math.sin(T * 2.2) * 30;
    CON(c, T, { status: 'AIRBORNE', bag: 'X-70' });
    IN(c, () => XR.scanned(c, CUR, () => XR.dragonfly(c, x, y, 0.95, { robot: true, wing: T * 40 })));
    XR.label(c, T, 'بالسبعينات', seventies, 1820, 205);
    XR.label(c, T, 'جهاز صغير بيطير', fly, 1820, 300);
    XR.label(c, T, 'بيشبه اليعسوب', like, 1820, 860, { bar: XR.amber });
  };
  // 24 · what a dragonfly is (the real insect, organic)
  const longB = PH('جسم طويل', 264.7), wings = PH('وجناحات شفافة', 266.9), ins = W('انسكتو', 268.9);
  const insect = (c, T) => {
    CON(c, T, { status: 'SPECIMEN', bag: 'ODONATA' });
    IN(c, () => XR.dragonfly(c, 900, 520 + Math.sin(T * 1.5) * 14, 1.45, { wing: T * 30 }));
    XR.box(c, T, longB[0], 880, 470, 640, 80, XR.amber);
    XR.label(c, T, 'جسم طويل', longB, 1820, 205);
    XR.label(c, T, 'جناحات شفافة', wings, 1820, 300);
    mono(c, 'INSECTOTHOPTER', 960, 850, { size: 54, color: '#DCE6F0', align: 'center', wt: 300, track: 8, T, t0: ins, dur: 0.6 });
  };
  // 25 · a tiny bug that flies up to the target
  const bug = PH('جهاز تنصت صغير', 273.9), close = PH('بيقرب من الهدف', 275.7);
  const approach = (c, T) => {
    const x = kf(T, [[273.81, 1700], [277.49, 900]], E.sine);
    CON(c, T, { status: 'TRACKING', bag: 'FIELD-7' });
    IN(c, () => { XR.bench(c, 470, 880, 0.5); XR.man(c, 380, 880, 0.46, { pose: 'sit', flip: true }); XR.man(c, 610, 880, 0.46, { pose: 'sit' }); XR.dragonfly(c, x, 400 + Math.sin(T * 3) * 20, 0.5, { robot: true, wing: T * 40 }); });
    XR.waves(c, T, close[0], 600, 450, 1, '#FFD27A');
    XR.label(c, T, 'جهاز تنصت صغير', bug, 1820, 205);
    XR.label(c, T, 'بيقرب من الهدف', close, 1820, 300, { bar: XR.amber });
  };
  // 26 · into CT: motor, steering, picking up sound from afar
  const motor = PH('محرك صغير بيحرك الاجنحة', 282.9), steer = W('بالتوجيه', 285.7), sound = PH('والتقاط الصوت من بعيد', 287.8);
  const ct = (c, T) => {
    CON(c, T, { status: 'CT  ·  RECON', statusColor: XR.pale, belt: '0.00', bag: 'X-70', keys: 'CT ORBIT   SLICE 112/240' });
    const I = XR.IMG; c.fillStyle = '#03060c'; c.fillRect(I.x, I.y, I.w, I.h);
    const turn = Math.cos((T - 280.06) * 0.55);
    IN(c, () => { c.save(); c.globalCompositeOperation = 'lighter'; XR.dragonfly(c, 820, 520, 1.5, { robot: true, wing: T * 3, turn }); c.restore(); });
    const P = (u) => [820 + u * 1.5 * turn, 500];
    if (T >= motor[0]) { const [x, y] = P(-80); XR.leader(c, T, motor[0], x, y, 1300, 260, XR.amber); }
    if (T >= steer) { const [x, y] = P(150); XR.leader(c, T, steer, x, y, 1300, 400); }
    if (T >= sound[0]) { const [x, y] = P(-185); XR.leader(c, T, sound[0], x, y, 1300, 540); }
    XR.label(c, T, 'محرك صغير بيحرك الأجنحة', motor, 1820, 278, { size: 40, bar: XR.amber });
    XR.label(c, T, 'توجيه', steer, 1820, 418, { size: 40 });
    XR.label(c, T, 'التقاط الصوت من بعيد', sound, 1820, 558, { size: 40 });
  };
  // 27 · flight tests: first results encouraging
  const good = PH('النتائج الاولية مشجعة', 291.4);
  const flight = (c, T) => {
    CON(c, T, { status: 'FLIGHT TEST', statusColor: XR.pale, bag: 'X-70' });
    IN(c, () => {
      for (let x = 160; x < 1800; x += 120) XR.hair(c, [[x, 160], [x, 880]], 0.12); for (let y = 160; y < 900; y += 120) XR.hair(c, [[120, y], [1800, y]], 0.12);
      const k = seg(T, 289.62, 293.2), path = u => [lerp(200, 1600, u), 700 - Math.sin(u * Math.PI) * 360 + Math.sin(u * 9) * 20];
      const pts = []; for (let u = 0; u <= k; u += 0.01) pts.push(path(u)); if (pts.length > 1) XR.hair(c, pts, 0.9, [10, 8]);
      const [x, y] = path(k); XR.dragonfly(c, x, y, 0.35, { robot: true, wing: T * 40 });
    });
    XR.label(c, T, 'النتائج الأولية مشجعة', good, 1820, 205, { bar: XR.green });
  };
  // 28 · not that smart: it weighs as much as an insect (same-scale outline)
  const notSmart = PH('الفكرة ما كتير ذكية', 302.0), weight = [W('وزنها', 305.6), W('بوزن', 306.44), W('الحشرة', 306.9)];
  const weigh = (c, T) => {
    CON(c, T, { status: 'MEASURE', statusColor: XR.pale, belt: '0.00', bag: 'X-70', keys: 'F7 RULER   F8 COMPARE' });
    IN(c, () => {
      XR.dragonfly(c, 760, 440, 0.9, { robot: true, wing: 1.35 });
      if (T >= weight[0]) { c.save(); c.globalAlpha = clamp((T - weight[0]) / 0.3); XR.GREY = true; XR.dragonfly(c, 760, 740, 0.9, { wing: 1.35 }); XR.GREY = false; c.restore(); mono(c, 'SAME SCALE', 1180, 780, { size: 18, color: '#6f86a3' }); }
      XR.hair(c, [[560, 880], [1180, 880]], 0.9); for (let i = 0; i <= 20; i++) XR.hair(c, [[560 + i * 31, 880], [560 + i * 31, 880 - (i % 5 ? 8 : 18)]], 0.9);
    });
    XR.label(c, T, 'الفكرة ما كتير ذكية', notSmart, 1820, 205);
    XR.label(c, T, 'وزنها بوزن الحشرة', weight, 1820, 300, { bar: XR.amber });
  };
  // 29 · any wind can blow it away: all for nothing
  const wind = [W('اي', 308.46), W('حب', 308.8), W('ممكن', 309.0), W('يطير', 309.3)], waste = PH('كل شي على الفاضي', 311.2);
  const blown = (c, T) => {
    const g = seg(T, wind[0], wind[0] + 2.5);
    CON(c, T, { status: T >= wind[0] ? 'LOST' : 'AIRBORNE', statusColor: T >= wind[0] ? XR.red : XR.pale, bag: 'X-70' });
    IN(c, () => {
      if (T >= wind[0] - 0.2) { const r = rng(17); for (let i = 0; i < 26; i++) { const y = 160 + r() * 700, sp = 900 + r() * 700, x = ((T * sp + r() * 2000) % 2300) - 200; XR.hair(c, [[x, y], [x + 140, y - 10]], 0.35); } }
      c.save(); c.translate(lerp(820, 1250, E.in(g)), lerp(520, 330, E.in(g))); c.rotate(E.in(g) * 5);
      XR.dragonfly(c, 0, 0, 0.8, { robot: true, wing: T * 40 }); c.restore();
    });
    XR.label(c, T, 'أي هوا ممكن يطيّرها', wind, 1820, 760, { bar: XR.red });
    XR.label(c, T, 'كل شي على الفاضي', waste, 1820, 860);
  };

  PART('p2', 57.04, 319.76, [
    B(57.04, 'xray', lanes),
    B(W('وكل', 61.59), 'xray', kit),
    F(W('بس', 65.22), { zoom: { kind: 'punch', at: W('تنتهي', 69.8) } }),
    B(W('وحتى', 70.57), 'xray', body),
    F(W('هون', 77.66), { zoom: { kind: 'push' } }),
    B(W('هي', 84.5), 'xray', catIs),
    B(W('تخيل', 86.14), 'xray', bench),
    F(W('بس', 90.41)),
    B(W('بعام', 94.96), 'xray', year),
    B(W('اشتهر', 100.28), 'xray', name),
    B(W('الخطة', 103.0), 'xray', implant),
    B(W('القطة', 110.46), 'xray', mission),
    F(W('على', 118.21), { zoom: { kind: 'punch', at: W('قطة', 125.7) } }),
    B(W('يعني', 127.6), 'xray', measure),
    B(W('الوقت', 131.93), 'xray', moving),
    F(W('بس', 138.79)),
    B(W('بقت', 146.89), 'xray', wrongway),
    F(W('حرفيا', 150.92)),
    B(W('انا', 156.5), 'xray', homes),
    B(W('وهنا', 161.38), 'xray', planMap),
    F(W('وهذا', 168.51)),
    B(W('منهم', 172.54), 'xray', woolScene),
    F(W('وهذا', 178.9), { zoom: { kind: 'push' } }),
    B(W('واخر', 186.47), 'xray', chase),
    F(W('وكل', 190.6), { zoom: { kind: 'punch', at: W('قطة', 195.2) } }),
    B(W('والقطة', 195.98), 'xray', funding),
    F(W('وعلى', 201.8)),
    B(W('اللي', 205.1), 'xray', embassy),
    B(W('وكانت', 208.3), 'xray', taxiScene),
    F(W('وللاسف', 214.06), { zoom: { kind: 'punch', at: W('اشهر', 215.46) } }),
    B(W('معنا', 221.06), 'xray', mythScene),
    B(W('بتقول', 227.82), 'xray', rescan),
    B(W('المؤكد', 232.29), 'xray', closed),
    F(W('لانه', 238.42), { zoom: { kind: 'push' } }),
    B(W('اما', 244.67), 'xray', money),
    F(W('هون', 250.12)),
    B(W('لانه', 256.1), 'xray', drone),
    F(W('انت', 260.68)),
    B(W('لها', 264.3), 'xray', insect),
    F(W('الاسم', 270.88)),
    B(W('جهاز', 273.81), 'xray', approach),
    F(W('ويعني', 277.49)),
    B(W('بس', 280.06), 'xray', ct),
    B(W('باختبارات', 289.62), 'xray', flight),
    F(W('تخيلوا', 293.33), { zoom: { kind: 'push' } }),
    B(W('بس', 299.61), 'xray', weigh),
    B(W('شو', 307.34), 'xray', blown),
    F(W('وعلى', 312.3), { zoom: { kind: 'punch', at: W('فشلت', 312.9) } }),
  ]);
})();
