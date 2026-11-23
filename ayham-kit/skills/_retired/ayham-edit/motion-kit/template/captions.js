// Word-timed captions. Timing = CapCut words mapped through the spoken-cut time map (src/words.js, generated).
// Text = CapCut words with spelling fixed against a Whisper large-v3-turbo pass of the cut ('' hides a token).
import { WORDS } from './words.js';
import { C, F, font } from './lib/lab.js';

const CORR = {
  // word index : corrected text ('' hides it). Fix CapCut/Whisper spelling; keep his words. End punctuation (. ؟ : ،) closes a caption group.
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
