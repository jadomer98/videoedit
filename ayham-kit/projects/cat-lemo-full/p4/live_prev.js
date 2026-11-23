// Contact-sheet preview of a LIVE window (never rendered: on the timeline these are real stock clips + a live draw).
// Background = one sharp frame per stock clip (assets/p4/stk_<id>.jpg) or the photo with its move, or a frame of his face (spec.bg);
// on top, the exact live draw code (p4/live/<draw>) run through the studio's own kit (p4/kit_shim.js → window.makeKit).
'use strict';
const LIVE = (() => { const r = new XMLHttpRequest(); r.open('GET', 'p4/live.json', false); r.send(); return JSON.parse(r.responseText); })();
const WMAP = Object.fromEntries(WORDS.map(w => [w.id, w]));
function liveCode(file) {
  const r = new XMLHttpRequest(); r.open('GET', 'p4/live/' + file, false); r.send();
  if (r.status !== 200) throw new Error('live draw missing: ' + file);
  return new Function('"use strict";\n' + r.responseText + '\nreturn draw;')();
}
function photoMove(c, im, p, mv) {
  if (mv === 'push') drawCover(c, im, 960, 540, lerp(1.08, 1.16, p));
  else if (mv === 'panL') drawCover(c, im, lerp(1010, 910, p), 560, 1.14);
  else if (mv === 'split-right' || mv === 'split-left') {
    const x0 = mv === 'split-right' ? 960 : 0;
    c.save(); c.beginPath(); c.rect(x0, 0, 960, 1080); c.clip();
    const k = Math.max(960 / im.width, 1080 / im.height) * lerp(1.04, 1.1, p);
    c.drawImage(im, x0 + 480 - im.width * k / 2, 540 - im.height * k / 2, im.width * k, im.height * k); c.restore();
  } else drawCover(c, im, 960, 540, 1);
}
function LVP(name) {
  const sp = LIVE[name]; if (!sp) throw new Error('no live spec ' + name);
  const fn = liveCode(sp.draw);
  (sp.clips || []).forEach(x => IMG('p4/stk_' + x.id + '.jpg'));
  (sp.photos || []).forEach(x => IMG('p4/' + x.file));
  if (sp.bg) IMG('p4/' + sp.bg);
  return (c, T) => {
    c.fillStyle = '#000'; c.fillRect(0, 0, WID, HEI);
    if (sp.bg) drawCover(c, IMG('p4/' + sp.bg), 960, 540, 1);
    const cl = (sp.clips || []).find(x => T >= x.from && T < x.to);
    if (cl) drawCover(c, IMG('p4/stk_' + cl.id + '.jpg'), 960, 540, 1);
    (sp.photos || []).filter(x => T >= x.from && T < x.to).forEach(x => photoMove(c, IMG('p4/' + x.file), seg(T, x.from, x.to), x.move));
    if (T < sp.from || T >= sp.to) return;   // a face window before/after its card
    const k = makeKit({ W: WID, H: HEI, fps: FPS, dur: +(sp.to - sp.from).toFixed(2), font: 'Alexandria', words: (sp.words || []).map(id => WMAP[id] ? WMAP[id].t : '') });
    k.t = T - sp.from; k.f = Math.round(k.t * FPS); k.p = Math.min(1, k.t / k.dur);
    resetCtx(c); c.save(); fn(c, k.t, k); c.restore(); resetCtx(c);
    if (sp.behind) mono(c, 'LIVE: BEHIND HIM (his head covers the digits)', 40, 1050, { size: 20, color: '#E8B04A' });
  };
}
