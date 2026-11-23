// Word-timed captions. Timing = CapCut words mapped through the spoken-cut time map (src/words.js, generated).
// Text = CapCut words with spelling fixed against a Whisper large-v3-turbo pass of the cut ('' hides a token).
import { WORDS } from './words.js';
import { C, F, font } from './lib/lab.js';

const CORR = {
  0: 'إبرة', 1: 'صغيرة،', 3: 'شفاف،', 65: 'قبل.', 88: 'هي.', 109: 'المرض.', 161: 'أهلين', 177: 'وخلّونا', 180: 'بصراحة،', 189: 'قناتي.', 205: 'والأطباء', 336: 'له.', 6: 'ليمونة', 18: 'أبيض', 25: 'تماماً', 28: 'نفسها', 29: 'العالِمة.', 32: 'بالإبرة', 36: 'بإيدها',
  39: 'طب', 40: 'هلّأ', 43: 'تقول؟', 46: 'يصير؟', 48: '2020', 55: 'هلاسي', 57: 'لها', 59: 'الثدي', 66: 'والدكاترة',
  67: 'قالولها', 68: '', 70: 'المتوقع:', 74: 'هي', 76: 'لأ', 80: 'حضّرت', 82: 'وخلّت', 86: 'يحقنها',
  93: 'أصغر', 94: 'وبطّل', 99: 'يشيلوه', 102: 'لهلّأ', 104: 'آخر', 106: 'انكتب', 108: 'رجعلها', 109: 'المرض.',
  113: 'أعمل', 116: 'أول', 117: 'شي:', 120: 'بالضبط؟', 121: 'تاني', 122: 'شي:', 126: 'الشي', 128: 'منخاف', 133: 'السرطان؟',
  134: 'وتالت', 135: 'شي:', 142: 'إذا', 144: 'معها؟', 145: 'وبالأخير', 146: 'رح', 151: 'قسم', 152: 'الأطباء',
  154: 'لنصّين:', 160: 'جنون؟', 166: 'الأخبار؟', 164: 'كيفكم؟', 167: 'هاد', 168: 'أول', 170: 'إلي',
  178: 'نكفّي', 179: 'القصة.', 181: 'أول', 187: 'ابلّش', 188: 'فيها', 190: 'أكيد', 191: 'هاد', 194: 'أكيد', 195: 'انتو',
  197: 'هاد', 201: '"عالِمة', 206: 'مخبّينه"', 207: 'انتو', 213: 'الأهل', 214: 'لبعض', 216: 'التيك', 221: 'بيطلعلنا',
  225: 'إنو', 227: 'أو', 232: 'بيشفي', 235: 'شي', 238: 'اقرا', 241: 'أصلها', 244: 'الكذبة.', 250: 'أكتر', 253: 'إنو',
  254: 'قصة', 258: 'علمية', 260: 'بمجلة', 261: 'Vaccines', 263: '2024', 266: 'اسمها', 269: 'Nature', 272: 'أكبر',
  277: 'عنها', 280: 'Nature', 282: 'وصفت', 283: 'تجربتها', 284: 'إنها', 286: 'إيجابية', 288: 'إلها.', 291: 'باحثين',
  292: 'تانيين', 293: 'حذّروا', 295: 'إنو', 296: 'هالشي', 297: '', 299: 'شي', 303: 'يعمله.', 305: 'طبيعي.',
  307: 'إنو', 309: 'الأول', 311: 'مقسومة', 312: 'لنصّين.', 315: 'شي', 317: 'توقعته', 318: 'أبداً:', 319: 'إنو', 320: 'أصعب',
  325: 'العلاج،', 327: 'إنو', 330: 'بنشرها.', 331: 'خلّوا', 334: 'رح',
};
export const CAPWORDS = WORDS.map(w => ({ ...w, text: w.i in CORR ? CORR[w.i] : w.text })).filter(w => w.text);

// Group into short phrases. 1) sentences: split on pauses > .32 s or end punctuation.
// 2) split long sentences at the biggest natural gap, never right after a binding word, until ≤ 4 words / 26 chars.
export const GROUPS = [];
{
  const BIND = new Set(['على', 'من', 'في', 'اللي', 'ما', 'يا', 'بنفس', 'هي', 'كل', 'حسب', 'بعد', 'ضد', 'بكل', 'مو', 'هاد', 'هذا', 'إنو', 'سنة', 'لازم', 'حدا', 'أول', 'تاني', 'وتالت', 'وبنفس', 'عم', 'شو', 'كيف', 'ليش', 'إذا', 'بمدينة', 'بمجلة', 'ومجلة', 'رح', 'كمان', 'أصعب', 'كان', 'بحجم', 'تحت', 'واقف', 'لابس', 'المريضة', 'وحدا', 'وبدل', 'يكون', 'أو', 'الليمون', 'كم']);
  const chars = ws => ws.reduce((s, x) => s + x.text.length + 1, 0) - 1;
  const split = ws => {
    if (ws.length <= 4 && chars(ws) <= 26) return [ws];
    let best = -1, score = -Infinity;
    for (let k = 1; k < ws.length; k++) {
      if (k < 2 && ws.length > 3 || ws.length - k < 2 && ws.length > 3) continue;
      let s = ws[k].start - ws[k - 1].end - Math.abs(k - ws.length / 2) * .02;
      if (BIND.has(ws[k - 1].text) || /^"/.test(ws[k - 1].text)) s -= 1;
      if (s > score) { score = s; best = k; }
    }
    if (best < 0) best = Math.ceil(ws.length / 2);
    return [...split(ws.slice(0, best)), ...split(ws.slice(best))];
  };
  let sent = [];
  const flush = () => { for (const g of split(sent)) if (g.length) GROUPS.push({ words: g, start: g[0].start, end: g.at(-1).end }); sent = []; };
  for (const w of CAPWORDS) {
    const prev = sent.at(-1);
    if (prev && w.start - prev.end > .32) flush();
    sent.push(w);
    if (/[.؟:،!]$/.test(w.text) || /[^"]+"$/.test(w.text)) flush();
  }
  if (sent.length) flush();
  // hold each group until the next starts (max +.6 s)
  for (let k = 0; k < GROUPS.length; k++) {
    const nx = GROUPS[k + 1]?.start ?? Infinity;
    GROUPS[k].hold = Math.min(nx, GROUPS[k].end + .6);
  }
}

// draw the active group, centred at cx; spoken words full white, upcoming words dim.
export function drawCaptions(ctx, t, { cx = 960, y = 985, size = 46 } = {}) {
  const g = GROUPS.find(g => t >= g.start - .05 && t < g.hold);
  if (!g) return;
  ctx.save();
  ctx.font = font(600, size, F.ar); ctx.direction = 'rtl'; ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  const sp = ctx.measureText(' ').width;
  const ws = g.words.map(w => ({ ...w, wd: ctx.measureText(w.text).width }));
  const total = ws.reduce((s, w) => s + w.wd, 0) + sp * (ws.length - 1);
  // soft dark backing for readability over footage
  const pad = size * .55, bh = size * 1.7;
  ctx.fillStyle = 'rgba(6,9,20,.55)'; ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 24;
  ctx.beginPath(); ctx.roundRect(cx - total / 2 - pad, y - bh / 2, total + pad * 2, bh, bh / 2); ctx.fill();
  ctx.shadowBlur = 0;
  let right = cx + total / 2;
  for (const w of ws) {
    const on = t >= w.start - .03;
    const k = Math.min(1, Math.max(0, (t - w.start + .03) / .12));
    ctx.fillStyle = on ? C.ink : 'rgba(232,236,248,.38)';
    const dy = on ? 4 * (1 - k) : 0;
    ctx.save(); ctx.direction = /[A-Za-z0-9]/.test(w.text) && !/[؀-ۿ]/.test(w.text) ? 'ltr' : 'rtl';
    ctx.fillText(w.text, right - w.wd / 2, y + 3 + dy); ctx.restore();
    right -= w.wd + sp;
  }
  ctx.restore();
}
