// HOOK 0:00–0:54.04 · teasers in each file's own style, framed by the Radar Sweep look.
// Every cue = a CapCut word start (W / PH). Face blocks = his real footage on the timeline.
'use strict';
IMG('forest_fog.jpg');
(() => {
  // ---------- 1. X-ray: the cat with a bug inside (0 – 4.54) ----------
  const mukh = PH('المخابرات زرعت', 1.6), jih = PH('جهاز تنصت بقطة', 2.9);
  const catScan = (c, T) => {
    const x = kf(T, [[0, 2050], [2.3, 1000, E.lin], [2.85, 860, E.out]]), tail = Math.sin(T * 1.3) * 0.5;
    const rev = T >= jih[0];
    XR.console(c, T, { status: rev ? 'REVIEW' : 'SCANNING', statusColor: rev ? XR.amber : XR.pale, beltX: x, stamp: 'IMG 0417-A   EDGE ON' });
    XR.inImage(c, () => XR.curtain(c, 1300, () => XR.cat(c, x, 690, 0.95, { tail }), () => XR.cat(c, x, 690, 0.95, { grey: true, tail })));
    XR.box(c, T, jih[0], x - 440 * 0.95, 690 - 300 * 0.95, 225 * 0.95, 165 * 0.95, XR.amber, 'OBJ 01  METAL');
    XR.leader(c, T, jih[0] + 0.1, x - 220 * 0.95, 690 - 215 * 0.95, x + 10, 470);
    XR.label(c, T, 'جهاز تنصت بقطة', jih, x + 400, 482, { bar: XR.amber });
    XR.label(c, T, 'المخابرات زرعت', mukh, 1820, 205, { size: 40 });
  };
  // ---------- 2. Keynote: slower phone (6.52 – 7.42) ----------
  const abta = W('ابطا', 6.52), bisabab = W('بسبب', 7.06);
  const slower = (c, T) => {
    KN.stage(c, { gx: -T * 6 });
    const sp = KN.spawn(T, abta - 0.1);
    if (sp) {
      c.save(); c.globalAlpha = sp.a; c.translate(0, (1 - sp.k) * 30);
      KN.panel(c, 170, 250, 980, 560, { title: 'DEVICE  ·  RESPONSE' });
      const fn = u => 330 - 260 * E.io(clamp((u - 0.35) / 0.45)) + 6 * Math.sin(u * 40);
      const k = E.io(seg(T, abta, abta + 0.75)), n = 200;
      c.lineWidth = 4; c.lineJoin = 'round';
      c.strokeStyle = KN.problem; c.shadowColor = KN.problem; c.shadowBlur = 14;
      c.beginPath(); for (let i = 0; i <= n * k; i++) { const u = i / n, X = 230 + u * 860, Y = 760 - fn(u); i ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke();
      c.restore();
    }
    KN.ar(c, T, 'أبطأ', abta, 1500, 560, { size: 150, color: KN.problem, wt: 700 });
    KN.ar(c, T, 'بسبب…', bisabab, 1500, 680, { size: 54, color: KN.t2, wt: 400 });
  };
  // ---------- 3. Keynote: the update you installed yourself (7.42 – 9.09) ----------
  const tah = W('تحديث', 7.42), nzl = PH('نزلته بايدك', 7.9);
  const update = (c, T) => {
    KN.stage(c, { gx: -T * 6 });
    const px = 560, py = 300, pw = 800, ph = 380;
    KN.panel(c, px, py, pw, ph, { title: 'SYSTEM UPDATE' });
    KN.ar(c, T, 'تحديث', tah, px + pw - 50, py + 170, { size: 84, align: 'right', wt: 700 });
    mono(c, 'v10.2.1  ·  READY TO INSTALL', px + 50, py + 230, { size: 18, color: KN.t3, track: 2 });
    const pressed = T >= nzl[1];
    const prog = E.io(seg(T, nzl[1] + 0.05, nzl[1] + 0.6));
    KN.bar(c, px + 50, py + 270, pw - 340, 12, prog, KN.accent);
    // install button (right in RTL)
    c.save(); c.fillStyle = pressed ? KN.accent : KN.s3; roundRect(c, px + pw - 240, py + 252, 190, 56, 28); c.fill(); c.restore();
    arText(c, T, 'تثبيت', px + pw - 145, py + 292, { size: 30, wt: 600, color: pressed ? '#140800' : KN.t1, mode: 'pop', dur: 0, times: tah });
    const cx = kf(T, [[tah, 1500], [nzl[1] - 0.05, px + pw - 150, E.io]]), cy = kf(T, [[tah, 900], [nzl[1] - 0.05, py + 285, E.io]]);
    KN.press(c, T, nzl[1], px + pw - 145, py + 280);
    KN.cursor(c, cx, cy, T >= nzl[1] && T < nzl[1] + 0.1 ? 0.9 : 1);
    KN.ar(c, T, 'نزّلته بإيدك', nzl, WID / 2, 820, { size: 62, color: KN.t1 });
  };
  // ---------- 4. Double exposure: the forest inside the owl (9.09 – 16.78) ----------
  const rich = PH('اغنى واقوى الناس', 10.2), meet = PH('بتجتمع بغابة', 11.6), burn = PH('وبتحرق لعبة', 13.1), owl = PH('تمثال بومة ضخم', 14.9);
  const owlScene = (c, T) => {
    DX.sky(c, T);
    const z = kf(T, [[9.09, 7.2], [12.6, 6.2, E.lin], [15.65, 1.05, E.io], [16.78, 0.97, E.out]]);
    const cam = kf(T, [[9.09, [960, 570]], [15.65, [960, 540]]]);
    const ox = (960 - cam[0]) * z + 960, oy = (930 - cam[1]) * z + 540, os = 0.8 * z;
    const ps = kf(T, [[9.09, 1.34], [16.78, 1.0]], E.sine), pc = kf(T, [[9.09, [960, 520]], [16.78, [960, 600]]], E.sine);
    DX.window(c, DX.owlPath, ox, oy, os, cc => {
      DX.photo(cc, 'forest_fog.jpg', pc[0], pc[1], ps, { bright: 0.7 });
      const P = (u, v) => [pc[0] + u * ps, pc[1] + v * ps];
      [[-250, 175, rich[0]], [-130, 200, rich[1]], [140, 200, rich[2]], [255, 175, meet[0]], [10, 230, meet[1]]].forEach(([u, v, t], i) => {
        const [x, y] = P(u, v); DX.lamp(cc, x, y, 70 * ps, E.out(seg(T, t, t + 0.4)) * 0.9, T, i + 2);
      });
      const [fx, fy] = P(0, 215); DX.fire(cc, fx, fy, 70 * ps, E.out(seg(T, burn[0], burn[0] + 0.5)), T);
    }, { eyes: true, base: true });
    DX.ar(c, T, 'أغنى وأقوى الناس', rich, 960, 250, { size: 80, out: 12.5 });
    DX.ar(c, T, 'تمثال بومة ضخم', owl, 560, 560, { size: 80, align: 'right', color: '#24211e', shadow: 'rgba(255,255,255,0.35)' });
  };
  // ---------- 5. Radar: real projects, documents, investigations (20.14 – 24.66) ----------
  const proj = PH('مشاريع حقيقية ووثائق وتحقيقات', 21.7);
  const pages = [[-2.4, 0.5, 0.25, 1], [0, 0, -0.05, 2], [2.4, -0.5, -0.3, 3]].map(([x, z, ry, sd]) => RD.G.page(x, 1.1, z, 1.7, 2.3, ry, sd));
  const docs = (c, T) => {
    c.fillStyle = '#000'; c.fillRect(0, 0, WID, HEI);
    const cam = { yaw: kf(T, [[20.14, -0.22], [24.66, 0.12]], E.sine), pitch: 0.1, dist: 8.2, ty: 1.1, f: 1050 };
    const sc = { S: kf(T, [[20.14, -3.7], [21.6, -1.5], [22.75, 0.6], [23.6, 2.7], [24.66, 4.4]], E.out), D: [1, 0, 0], L2: 5 };
    RD.wire(c, [[[-6, -0.05, -3], [6, -0.05, -3]], [[-6, -0.05, 0], [6, -0.05, 0]], [[-6, -0.05, 3], [6, -0.05, 3]]], cam, sc, { gain: 0.35 });
    pages.forEach((pg, i) => RD.wire(c, pg, cam, sc, { col: i === [0, 1, 2].findLast(k => T >= proj[[0, 2, 3][k]]) ? RD.warmC : RD.echo }));
    const tops = [[-2.4, 2.5, 0.5], [0, 2.5, 0], [2.4, 2.5, -0.5]].map(p => RD.proj(p, cam)), bots = [[-2.4, -0.05, 0.5], [0, -0.05, 0], [2.4, -0.05, -0.5]].map(p => RD.proj(p, cam));
    RD.ar(c, T, 'مشاريع حقيقية', proj.slice(0, 2), tops[0][0], tops[0][1] - 40, { align: 'center', size: 54 });
    RD.ar(c, T, 'وثائق', proj[2], tops[1][0], tops[1][1] - 40, { align: 'center', size: 54 });
    RD.ar(c, T, 'تحقيقات', proj[3], tops[2][0], tops[2][1] - 40, { align: 'center', size: 54 });
    ['REF 01', 'REF 02', 'REF 03'].forEach((r, i) => RD.read(c, T, proj[[0, 2, 3][i]] + 0.1, r, bots[i][0], bots[i][1] + 34, { align: 'center' }));
  };
  // ---------- 6. Radar: the story we know vs what the papers prove (29.22 – 33.54) ----------
  const known = PH('القصة اللي بنعرفها', 30.1), diff = W('مختلفة', 31.35), paper = PH('اللي بتثبته الاوراق', 32.0);
  const f1 = u => 70 * Math.sin(u * 13) * (0.4 + u) + 45 * Math.sin(u * 37 + 1) * u + 30 * Math.sin(u * 71) * u * u;
  const f2 = u => 22 * Math.sin(u * 13) * 0.9;
  const compare = (c, T) => {
    c.fillStyle = '#000'; c.fillRect(0, 0, WID, HEI); RD.grid(c, 0.045);
    [420, 790].forEach(y => { c.save(); c.strokeStyle = 'rgba(179,219,255,0.18)'; c.setLineDash([4, 8]); c.beginPath(); c.moveTo(250, y); c.lineTo(1670, y); c.stroke(); c.restore(); });
    RD.trace(c, T, 29.3, 1.6, 250, 420, 1420, f1);
    RD.trace(c, T, 30.9, 1.4, 250, 790, 1420, f2, { col: 'rgba(238,242,246,0.95)' });
    RD.ar(c, T, 'القصة اللي بنعرفها', known, 1670, 200, { size: 60, wt: 300 });
    RD.ar(c, T, 'اللي بتثبته الأوراق', paper, 1670, 950, { size: 60, wt: 300 });
    if (T >= diff) {   // the gap, held still, in the one warm colour
      const k = E.out(seg(T, diff, diff + 0.35));
      c.save(); c.strokeStyle = RD.warm; c.lineWidth = 2; c.globalAlpha = k;
      for (let i = 0; i < 6; i++) { const u = 0.55 + i * 0.08, X = 250 + u * 1420; c.beginPath(); c.moveTo(X, 420 - f1(u)); c.lineTo(X, 790 - f2(u)); c.stroke(); }
      c.restore();
      RD.read(c, T, diff, 'DEVIATION', 1690, 610, { color: RD.warm });
    }
  };
  // ---------- 7. Radar: seven files (33.54 – 35.67) ----------
  const today = PH('اليوم راح نفتح سبع ملفات', 33.5);
  const seven = (c, T) => {
    c.fillStyle = '#000'; c.fillRect(0, 0, WID, HEI);
    RD.stars(c, 4, 200, Math.min(1, (T - today[0]) * 1.5));
    const cx = 960, cy = 520, R = 330;
    RD.rings(c, cx, cy, 110, 5, 110, 0.22 * clamp((T - today[0]) * 2));
    RD.ping(c, T, today[0], cx, cy, 1300, 1.5);
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 - i * Math.PI * 2 / 7, x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R, t = today[2] + i * 0.05;
      if (T < t) continue;
      const k = E.out(seg(T, t, t + 0.3));
      RD.dot(c, x, y, 7 * k, i === 0 ? RD.warm : '#B3DBFF');
      RD.read(c, T, t, String(i + 1).padStart(2, '0'), x + Math.cos(a) * 36, y + Math.sin(a) * 36 + 6, { align: 'center', color: RD.t2 });
    }
    if (T >= today[3]) {
      c.save(); c.font = font(300, FONT.inter, 200); c.textAlign = 'center'; c.fillStyle = RD.t1;
      const k = E.out(seg(T, today[3], today[3] + 0.3)); c.beginPath(); c.rect(cx - 120, cy - 260, 240 * k, 320); c.clip(); c.fillText('7', cx, cy + 105); c.restore();
    }
    RD.ar(c, T, 'ملفات', today[4], cx, cy + 250, { align: 'center', size: 64 });
  };
  // ---------- 8–11. Radar montage: intelligence, giant companies, food research, rain as a weapon (39.72 – 46.02) ----------
  const mukh2 = W('مخابرات', 40.32), shar = PH('وشركات ضخمة', 40.9), abh = PH('وابحاث عن الاكل', 41.9), rain = PH('المطر بالحرب', 44.7);
  const obj = (c, T, t0, lines, label, times, o = {}) => {
    c.fillStyle = '#000'; c.fillRect(0, 0, WID, HEI);
    const cam = { yaw: o.yaw0 + (T - t0) * 0.12, pitch: o.pitch ?? 0.25, dist: o.dist ?? 6.5, ty: o.ty ?? 1.2, f: 1050, cy: 470 };
    const sc = { S: kf(T, [[t0, -5], [t0 + 0.7, 5, E.out]]), D: [1, 0, 0], L2: 6, floor: 0.4 };
    if (o.ground !== false) RD.wire(c, RD.G.ring(0, 0, 0, 2.4, 90).concat(RD.G.ring(0, 0, 0, 3.4, 90)), cam, sc, { gain: 0.4 });
    RD.wire(c, lines, cam, sc, { col: o.warm ? RD.warmC : RD.echo, lw: 2.2 });
    if (o.extra) o.extra(c, T, cam);
    RD.ar(c, T, label, times, 1720, 960, { size: 80, wt: 300 });
  };
  const dish = RD.G.dish(0, 2.3, 0, 2.0), towers = [].concat(RD.G.tower(-1.3, 0.4, 1.0, 4.2, 12), RD.G.tower(0.2, -0.6, 1.2, 5.6, 16), RD.G.tower(1.6, 0.5, 0.9, 3.2, 9));
  const cubes = RD.G.cubes(-0.4, 0, 1.0, 4), terr = RD.G.terrain(-6, 6, -5, 5, 2, 8), cloud = RD.G.cloud(0, 3.6, 0, 1.5), plane = RD.G.plane(-2.8, 5.0, -0.5, 0.6);
  const m1 = (c, T, s) => obj(c, T, s.t0, dish, 'مخابرات', mukh2, { yaw0: -0.5 });
  const m2 = (c, T, s) => obj(c, T, s.t0, towers, 'شركات ضخمة', shar, { yaw0: 0.4, dist: 8.5, ty: 2.6, pitch: 0.12 });
  const m3 = (c, T, s) => obj(c, T, s.t0, cubes, 'أبحاث عن الأكل', abh, { yaw0: 0.7, dist: 5.6, ty: 0.7 });
  const m4 = (c, T, s) => obj(c, T, s.t0, terr.concat(cloud), 'المطر بالحرب', rain, {
    yaw0: -0.2, dist: 9, ty: 2.0, pitch: 0.3, ground: false,
    extra: (c, T, cam) => {
      if (T >= rain[0]) {   // slanted rain under the cloud
        const r = rng(5), k = clamp((T - rain[0]) / 0.3);
        c.save(); c.strokeStyle = `rgba(179,219,255,${0.55 * k})`; c.lineWidth = 1.2;
        for (let i = 0; i < 140; i++) { const u = (r() - 0.5) * 3.8, ph = (r() + T * 1.6) % 1, zz = (r() - 0.5) * 1.6, p0 = RD.proj([u + 0.3 * ph, 3.0 - ph * 3.0, zz], cam), p1 = RD.proj([u + 0.3 * ph + 0.06, 3.0 - ph * 3.0 - 0.25, zz], cam); c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(p1[0], p1[1]); c.stroke(); }
        c.restore();
      }
      if (T >= rain[1]) RD.wire(c, plane, cam, { S: 99, D: [1, 0, 0] }, { col: RD.warmC, lw: 2.2 });
    },
  });
  // ---------- 12. X-ray: the secret agent who won't take orders (50.74 – 54.04) ----------
  const agent = PH('بعميل سري', 50.74), orders = PH('ما بيعترف بالاوامر', 52.8);
  const agentScene = (c, T) => {
    const unclear = T >= orders[0];
    XR.console(c, T, { status: unclear ? 'UNCLEAR' : 'REVIEW', statusColor: XR.amber, belt: '0.00', stamp: 'IMG 0417-B   ZOOM ×1.6' });
    const z = kf(T, [[50.74, 1.0], [51.7, 1.6]]), head = kf(T, [[orders[0], 0], [orders[0] + 0.45, 0.24, E.back]]);
    XR.inImage(c, () => withCam(c, lerp(960, 640, (z - 1) / 0.6), lerp(540, 560, (z - 1) / 0.6), z, () => {
      XR.cat(c, 900, 700, 0.95, { tail: Math.sin(T * 1.1) * 0.6, head });
      XR.box(c, T, agent[0] + 0.15, 900 - 520 * 0.95, 700 - 340 * 0.95, 320 * 0.95, 300 * 0.95, XR.amber);
    }));
    XR.label(c, T, 'عميل سري', agent, 1820, 205, { bar: XR.amber });
    XR.label(c, T, 'ما بيعترف بالأوامر', orders, 1820, 860, { bar: XR.amber, size: 48 });
  };

  PART('hook', 0, 54.04, [
    B(0, 'xray', catScan),
    F(W('او', 4.54)),
    B(abta, 'keynote', slower),
    B(tah, 'keynote', update),
    B(W('او', 9.09), 'dexp', owlScene, { tr: 'cut' }),
    F(W('طبعا', 16.78), { zoom: { kind: 'punch', at: W('يا', 19.45) } }),
    B(W('بس', 20.14), 'radar', docs),
    F(W('والمشكلة', 24.66), { zoom: { kind: 'push' } }),
    B(W('لدرجة', 29.22), 'radar', compare),
    B(today[0], 'radar', seven),
    F(W('في', 35.67), { zoom: { kind: 'punch', at: W('ابدا', 39.16) } }),
    B(W('نمر', 39.72), 'radar', m1),
    B(shar[0], 'radar', m2, { trd: 0.25 }),
    B(abh[0], 'radar', m3, { trd: 0.25 }),
    B(W('ومحاولات', 43.27), 'radar', m4, { trd: 0.25 }),
    F(W('خليك', 46.02)),
    B(agent[0], 'xray', agentScene),
  ]);
})();
