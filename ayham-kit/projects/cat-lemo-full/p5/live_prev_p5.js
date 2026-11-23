// Contact-sheet preview of p5's LIVE windows (same idea as p4/live_prev.js, for p5/live.json + p5/live/*.js).
// Stock still per clip: assets/p5/stk_<id>.jpg; face windows show a frame of his face (assets/p5/face_<t>.jpg) when present.
'use strict';
const LIVE5 = (() => { const r = new XMLHttpRequest(); r.open('GET', 'p5/live.json', false); r.send(); return JSON.parse(r.responseText); })();
function liveCode5(file) {
  const r = new XMLHttpRequest(); r.open('GET', 'p5/live/' + file, false); r.send();
  if (r.status !== 200) throw new Error('p5 live draw missing: ' + file);
  return new Function('"use strict";\n' + r.responseText + '\nreturn draw;')();
}
function LVP5(name, faceImg) {
  const sp = LIVE5[name]; if (!sp) throw new Error('no p5 live spec ' + name);
  const fn = liveCode5(sp.draw);
  (sp.clips || []).forEach(x => IMG('p5/stk_' + x.id + '.jpg'));
  if (faceImg) IMG(faceImg);
  return (c, T) => {
    c.fillStyle = '#000'; c.fillRect(0, 0, WID, HEI);
    if (faceImg) drawCover(c, IMG(faceImg), 960, 540, 1); else if (sp.face) { c.fillStyle = '#26282b'; c.fillRect(0, 0, WID, HEI); }
    const cl = (sp.clips || []).find(x => T >= x.from && T < x.to);
    if (cl) drawCover(c, IMG('p5/stk_' + cl.id + '.jpg'), 960, 540, 1);
    if (T < sp.from || T >= sp.to) return;
    const k = makeKit({ W: WID, H: HEI, fps: FPS, dur: +(sp.to - sp.from).toFixed(2), font: 'Alexandria', words: [] });
    k.t = T - sp.from; k.f = Math.round(k.t * FPS); k.p = Math.min(1, k.t / k.dur);
    resetCtx(c); c.save(); fn(c, k.t, k); c.restore(); resetCtx(c);
    if (sp.behind) mono(c, 'LIVE: BEHIND HIM (his head covers it)', 40, 1050, { size: 20, color: '#E8B04A' });
  };
}
