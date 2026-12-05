// L7 · 1325.24–1336.68 · MAGNIFIER OVER A DOCUMENT: the ENMOD Convention (opened for signature at Geneva, 18 May 1977), Article I(1),
// verbatim (UN treaty text, see p6/FACTS.md), lands on «دولية»; "military or any other hostile use" is highlighted on «عسكرية»; a loupe
// lands on "widespread" on «واسعة», "long-lasting" on «طويلة», "severe" on «شديدة», the Arabic under each on its own word.
function draw(g, t, k) {
  const W = k.W, H = k.H, SER = 'Georgia, "Times New Roman", serif', PR = '#17191C';
  const tMil = Q('عسكرية', 1329.96), tW = Q('واسعة', 1332.68), tL = Q('طويلة', 1334.2), tS = Q('شديدة', 1335.88);
  const sf = (sz, wt) => (wt || 400) + ' ' + sz + 'px ' + SER;
  // page layout (page coords, page 1100 × 1300, top-left at PX, PY)
  const PX = 410, PY = 70, PW = 1100;
  const body = 'Each State Party to this Convention undertakes not to engage in military or any other hostile use of environmental modification techniques having widespread, long-lasting or severe effects as the means of destruction, damage or injury to any other State Party.';
  g.font = sf(34, 400); const words = body.split(' '), lines = []; let cur = [], cw = 0; const sp = g.measureText(' ').width, maxW = PW - 160;
  words.forEach(w => { const ww = g.measureText(w).width; if (cur.length && cw + sp + ww > maxW) { lines.push(cur); cur = []; cw = 0; } cur.push([w, ww]); cw += (cur.length > 1 ? sp : 0) + ww; }); lines.push(cur);
  const BY = 560, LH = 54, pos = {}; lines.forEach((L, i) => { let x = 80; L.forEach(([w, ww]) => { const key = w.replace(/[^a-z-]/gi, ''); if (!pos[key]) pos[key] = [x, BY + i * LH, ww]; x += ww + sp; }); });
  const page = () => {
    g.fillStyle = '#F5F2EA'; g.fillRect(0, 0, PW, 1300);
    g.fillStyle = PR; g.font = sf(27, 700); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.direction = 'ltr';
    ['CONVENTION ON THE PROHIBITION OF MILITARY OR ANY OTHER', 'HOSTILE USE OF ENVIRONMENTAL MODIFICATION TECHNIQUES'].forEach((l, i) => g.fillText(l, PW / 2, 150 + i * 40));
    g.font = sf(24, 400); g.fillStyle = '#4A4D52'; g.fillText('Opened for signature at Geneva on 18 May 1977 · Entered into force 5 October 1978', PW / 2, 262);
    g.fillStyle = PR; g.fillRect(PW / 2 - 120, 300, 240, 2); g.font = sf(32, 700); g.fillText('Article I', PW / 2, 420);
    if (k.t >= tMil) { const hp = k.enter(tMil, 0.6, 'out'), a = pos['military'], b = pos['hostile'], u = pos['use'];
      g.fillStyle = 'rgba(232,176,74,0.55)'; if (a[1] === u[1]) g.fillRect(a[0] - 4, a[1] - 32, (u[0] + u[2] - a[0] + 8) * hp, 44);
      else { const lw = maxW + 80 - a[0]; g.fillRect(a[0] - 4, a[1] - 32, Math.min(lw, (lw + u[0] + u[2]) * hp), 44); if (hp * (lw + u[0] + u[2]) > lw) g.fillRect(76, u[1] - 32, (hp * (lw + u[0] + u[2]) - lw), 44); } }
    g.font = sf(34, 400); g.fillStyle = PR; g.textAlign = 'left'; g.fillText('1.', 40, BY);
    lines.forEach((L, i) => g.fillText(L.map(x => x[0]).join(' '), 80, BY + i * LH));
    g.font = sf(18, 400); g.fillStyle = '#6A6D72'; g.textAlign = 'center'; g.fillText('United Nations · Treaty Series', PW / 2, 1240);
  };
  g.fillStyle = '#141619'; g.fillRect(0, 0, W, H);
  const land = k.enter(0, 0.35, 'in'), lift = 1 - land, z = 0.78 + 0.04 * k.p;
  g.save(); g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-W / 2, -H / 2); g.translate(-160 * lift, -260 * lift); g.rotate(0.03 * lift);
  g.save(); g.translate(PX, PY); g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 40 + 60 * lift; g.shadowOffsetY = 20 + 60 * lift; g.fillStyle = '#F5F2EA'; g.fillRect(0, 0, PW, 1300); g.shadowColor = 'transparent'; page(); g.restore();
  g.restore();
  const toScreen = (x, y) => [W / 2 + (PX + x - W / 2) * z, H / 2 + (PY + y - H / 2) * z];
  // the loupe: re-draws the page at 2.3× inside a lens, moving word to word
  const targets = [[tW, 'widespread', ['واسعة', 'الانتشار'], [tW, Q('الانتشار', 1333.2)]], [tL, 'long-lasting', ['طويلة', 'الأمد'], [tL, Q('الامد', 1334.72)]], [tS, 'severe', ['شديدة'], [tS]]];
  let cur2 = null; targets.forEach(tg => { if (k.t >= tg[0]) cur2 = tg; });
  if (cur2) {
    const idx = targets.indexOf(cur2), prev = idx ? targets[idx - 1] : null, wp = pos[cur2[1]], [tx, ty] = toScreen(wp[0] + wp[2] / 2, wp[1] - 10);
    let lx = tx, ly = ty; if (prev) { const pp = pos[prev[1]], [px, py] = toScreen(pp[0] + pp[2] / 2, pp[1] - 10), u = k.map(k.t, cur2[0], cur2[0] + 0.35 /*end*/, 0, 1, 'inOut'); lx = px + (tx - px) * u; ly = py + (ty - py) * u; }
    const R = 170, M = 2.3, a = idx ? 1 : k.enter(tW, 0.3, 'out');
    g.save(); g.globalAlpha = a; g.beginPath(); g.arc(lx, ly, R, 0, Math.PI * 2); g.clip();
    const wx = PX + wp[0] + wp[2] / 2, wy = PY + wp[1] - 10; g.translate(lx, ly); g.scale(M * z, M * z); g.translate(-wx, -wy); g.translate(PX, PY); page();
    g.fillStyle = 'rgba(217,58,43,0.9)'; g.fillRect(wp[0], wp[1] + 8, wp[2] * k.enter(cur2[0], 0.3, 'out'), 4); g.restore();
    g.save(); g.globalAlpha = a; g.strokeStyle = '#2b2b2b'; g.lineWidth = 16; g.beginPath(); g.arc(lx, ly, R + 8, 0, Math.PI * 2); g.stroke(); g.strokeStyle = '#8f8f8f'; g.lineWidth = 3; g.beginPath(); g.arc(lx, ly, R + 1, 0, Math.PI * 2); g.stroke();
    g.lineCap = 'round'; g.strokeStyle = '#2b2b2b'; g.lineWidth = 30; g.beginPath(); g.moveTo(lx + (R + 12) * 0.71, ly + (R + 12) * 0.71); g.lineTo(lx + (R + 160) * 0.71, ly + (R + 160) * 0.71); g.stroke(); g.restore();
    sayW(g, k, cur2[2], cur2[3], lx + 120, ly - R - 40, { size: 64, color: INK, plate: 'rgba(10,10,12,0.86)', bar: RED });
  }
  // the spoken sentence, word by word (cut-out label, bottom)
  const tLimit = Q('لاغراض', 1329.32);
  sayW(g, k, ['تمنع', 'استخدام', 'تقنيات', 'تعديل', 'البيئة'], [Q('تمنع', 1325.92), Q('استخدام', 1326.48), Q('تقنيات', 1327.16), Q('تعديل', 1327.88), Q('البيئة', 1328.48)], 1840, 1000, { size: 52, plate: 'rgba(10,10,12,0.88)', bar: RED, until: tLimit });
  sayW(g, k, ['لأغراض', 'عسكرية', 'أو', 'عدائية'], [tLimit, tMil, Q('او', 1330.48), Q('عدائية', 1330.72)], 1840, 1000, { size: 52, plate: 'rgba(10,10,12,0.88)', bar: RED, color: [INK, AMB, INK, AMB], until: tW });
  k.text(g, 'ENMOD Convention, Art. I(1) · Geneva, 18 May 1977 · UN Treaty Series', 60, 1050, { size: 15, weight: 500, color: 'rgba(220,224,228,0.7)', align: 'left' });
}
