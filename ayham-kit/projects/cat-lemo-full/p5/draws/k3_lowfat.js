// K3 · 1007.28–1019.36 · cheese counter → yogurt → syrup: «قليلة الدسم»; a REAL label comparison (USDA FoodData Central, per 100 g):
// plain whole-milk yogurt (FDC 171284) fat 3.25 g, sugars 4.66 g · low-fat fruit yogurt (FDC 171285) fat 1.08 g, sugars 19.0 g
function draw(g, t, k) {
  grade(g, k, 0.5);
  headW(g, k, ['الأطعمة', 'قليلة', 'الدسم'], [Q('الاطعمة', 1008.28), Q('قليلة', 1009.2), Q('الدسم', 1009.64)]);
  sayW(g, k, ['صارت', 'منتشرة'], [Q('صارت', 1010.12), Q('منتشرة', 1010.48)], k.W - 145, 260, { size: 64, color: AMB, until: Q('خيار', 1016.0) });
  sayW(g, k, ['خيار', 'أفضل؟'], [Q('خيار', 1016.0), Q('افضل', 1016.4)], k.W - 145, 260, { size: 64, color: AMB });
  const tL = Q('منتجات', 1011.6); if (k.t < tL) return;
  const tLow = Q('تخفيف', 1014.12), tSug = Q('سكر', 1017.6);
  const e = k.enter(tL, 0.45, 'out'), X = 120, Y = 380, W = 760, Hh = 560;
  g.save(); g.globalAlpha = e; g.translate(0, 30 * (1 - e));
  g.fillStyle = 'rgba(10,11,14,0.86)'; g.fillRect(X, Y, W, Hh); g.fillStyle = INK; g.fillRect(X, Y, W, 6);
  k.text(g, 'على الملصق · لكل 100 غرام', X + W - 36, Y + 54, { size: 38, weight: 800, color: INK, align: 'right' });
  g.fillStyle = INK; g.fillRect(X, Y + 96, W, 3);
  const rows = [['لبن كامل الدسم', 3.25, 4.66, tL], ['لبن بالفواكه قليل الدسم', 1.08, 19.0, tLow]], MAX = 20, BW = 420;
  rows.forEach((r, i) => {
    if (k.t < r[3]) return; const a = k.enter(r[3], 0.4, 'out'), yy = Y + 150 + i * 200;
    g.save(); g.globalAlpha *= a;
    k.text(g, r[0], X + W - 36, yy, { size: 36, weight: 700, color: INK, align: 'right' });
    [['دهون', r[1], AMB, 56], ['سكريات', r[2], RED, 112]].forEach((b) => {
      const late = b[0] === 'سكريات' && i === 1, v = late ? b[1] * k.enter(tSug, 0.6, 'out') : b[1];
      if (late && k.t < tSug) { k.text(g, b[0], X + W - 36, yy + b[3], { size: 30, weight: 600, color: INK, align: 'right', alpha: 0.85 }); g.fillStyle = 'rgba(244,241,234,0.12)'; g.fillRect(X + W - 170 - BW, yy + b[3] - 16, BW, 32); return; }
      k.text(g, b[0], X + W - 36, yy + b[3], { size: 30, weight: 600, color: INK, align: 'right', alpha: 0.85 });
      g.fillStyle = 'rgba(244,241,234,0.12)'; g.fillRect(X + W - 170 - BW, yy + b[3] - 16, BW, 32);
      g.fillStyle = b[2]; const bw = BW * Math.min(1, v / MAX); g.fillRect(X + W - 170 - bw, yy + b[3] - 16, bw, 32);
      g.font = k.font(30, 700); g.fillStyle = INK; g.textAlign = 'left'; g.direction = 'ltr'; g.textBaseline = 'middle'; g.fillText(v.toFixed(2).replace(/\.?0+$/, '') + ' g', X + 36, yy + b[3]);
    });
    g.restore();
  });
  g.font = k.font(20, 500); g.fillStyle = 'rgba(244,241,234,0.6)'; g.textAlign = 'left'; g.direction = 'ltr'; g.fillText('USDA FoodData Central · SR Legacy · FDC 171284 / 171285', X + 36, Y + Hh - 28);
  g.restore();
  const tb = Q('قليلة', 1009.2), b = k.enter(tb, 0.4, 'back');
  if (k.t >= tb) { g.save(); g.translate(X + W - 40, Y - 70); g.scale(b, b); g.fillStyle = AMB; g.beginPath(); g.arc(0, 0, 92, 0, Math.PI * 2); g.fill();
    k.text(g, 'قليل', 0, -18, { size: 40, weight: 800, color: '#14100a', align: 'center' }); k.text(g, 'الدسم', 0, 30, { size: 40, weight: 800, color: '#14100a', align: 'center' }); g.restore(); }
}
