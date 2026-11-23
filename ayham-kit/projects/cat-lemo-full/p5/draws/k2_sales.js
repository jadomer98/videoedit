// K2 · 887.40–903.44 · sugar → dollars + the REAL Dec 14, 1964 SRF memo (Kearns 2016, ref 15) → drinks, sweets, everyday food → carts
function draw(g, t, k) {
  grade(g, k, 0.5);
  const tS = Q('السكر', 892.52), tT = Q('تهديد', 889.76), tIf = Q('فاذا', 898.88);
  headW(g, k, ['مشكلة', 'صحية', 'كبيرة'], [Q('بمشكلة', 887.84), Q('صحية', 888.4), Q('كبيرة', 888.88)], { until: Q('كان', 889.44) });
  headW(g, k, ['تهديد', 'واضح', 'للمبيعات'], [tT, Q('واضح', 890.48), Q('للمبيعات', 891.04)], { until: tS });
  if (k.t >= tT && k.t < tS) {   // the memo card: real wording, typewriter, with its date and source
    const e = k.enter(tT, 0.35, 'out'), out = k.clamp((tS - k.t) / 0.2), X = 300, Y = 330, W = 1120, H = 520;
    g.save(); g.globalAlpha = e * out; g.translate(0, 40 * (1 - e)); g.rotate(-0.012);
    g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = 40; g.fillStyle = '#EFE7D4'; g.fillRect(X, Y, W, H); g.shadowColor = 'transparent';
    g.fillStyle = '#1a1814'; g.font = k.font(30, 800); g.textAlign = 'left'; g.direction = 'ltr'; g.textBaseline = 'middle';
    g.fillText('SUGAR RESEARCH FOUNDATION, INC.', X + 50, Y + 62); g.font = k.font(24, 500); g.fillStyle = '#4a463e'; g.fillText('Memorandum · John L. Hickson · December 14, 1964', X + 50, Y + 104);
    g.fillStyle = '#1a1814'; g.fillRect(X + 50, Y + 132, W - 100, 2);
    const L = wrapL(g, k, '"From a number of laboratories of greater or lesser repute, there are flowing reports that sugar is a less desirable dietary source of calories than other carbohydrates, eg,—Yudkin."', 34, 600, W - 100);
    drawL(g, k, L, X + 50, Y + 190, 34, 600, '#1a1814', 50);
    g.font = k.font(20, 500); g.fillStyle = '#6a655a'; g.fillText('Papers of Roger Adams, University of Illinois Archives · quoted in Kearns et al., JAMA Intern Med 2016', X + 50, Y + H - 40);
    g.restore();
  }
  const items = [['بالمشروبات', Q('بالمشروبات', 893.44)], ['والحلويات', Q('والحلويات', 894.52)]];
  items.forEach((it, i) => sayW(g, k, [it[0]], [it[1]], k.W - 145, 330 + i * 130, { size: 78, until: tIf }));
  sayW(g, k, ['وكتير', 'منتجات', 'كل', 'يوم'], [Q('وكتير', 895.8), Q('منتجات', 896.36), Q('كل', 898.12), Q('يوم', 898.32)], k.W - 145, 590, { size: 78, color: AMB, until: tIf });
  headW(g, k, ['إذا', 'تغيّرت', 'سمعته'], [tIf, Q('تغيرت', 899.32), Q('سمعته', 899.8)]);
  sayW(g, k, ['بتتغيّر', 'عادات', 'الشراء'], [Q('تتغير', 900.76), Q('عادات', 901.32), Q('الشراء', 902.12)], k.W - 145, 900, { size: 88, color: RED });
}
