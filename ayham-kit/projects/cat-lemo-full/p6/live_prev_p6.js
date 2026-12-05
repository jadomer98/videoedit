// Contact-sheet preview of p6's LIVE windows (as p5/live_prev_p5.js): background = a frame of the cut live file
// (assets/p6/lv/<name>.jpg, extracted at the sheet time) or his face (assets/p6/face.jpg); on top the exact live draw (p6/live/*.js).
'use strict';
const LIVE6 = (() => { const r = new XMLHttpRequest(); r.open('GET', 'p6/live.json', false); r.send(); return JSON.parse(r.responseText); })();
function liveCode6(file) {
  const r = new XMLHttpRequest(); r.open('GET', 'p6/live/' + file, false); r.send();
  if (r.status !== 200) throw new Error('p6 live draw missing: ' + file);
  return new Function('"use strict";\n' + r.responseText + '\nreturn draw;')();
}
function LVP6(names) {   // names: one or more live specs drawn in order (face windows can carry several draws)
  const specs = [].concat(names).map(n => { const sp = LIVE6[n]; if (!sp) throw new Error('no p6 live spec ' + n); return [n, sp, liveCode6(sp.draw)]; });
  const face = specs[0][1].face, bg = face ? IMG('p6/face.jpg') : (Q.has('lvbg') && (specs[0][1].clips || specs[0][1].photos || specs[0][1].comp) ? IMG('p6/lv/' + specs[0][0] + '.jpg') : null);
  return (c, T) => {
    c.fillStyle = '#000'; c.fillRect(0, 0, WID, HEI); if (bg) drawCover(c, bg, 960, 540, 1); else if (!face) { c.fillStyle = '#1c1f23'; c.fillRect(0, 0, WID, HEI); }
    specs.forEach(([n, sp, fn]) => {
      if (T < sp.from || T >= sp.to) return;
      const k = makeKit({ W: WID, H: HEI, fps: FPS, dur: +(sp.to - sp.from).toFixed(2), font: 'Alexandria', words: [] });
      k.t = T - sp.from; k.f = Math.round(k.t * FPS); k.p = Math.min(1, k.t / k.dur);
      resetCtx(c); c.save(); fn(c, k.t, k); c.restore(); resetCtx(c);
      if (sp.behind) mono(c, 'LIVE: BEHIND HIM (his head covers it)', 40, 1050, { size: 20, color: '#E8B04A' });
    });
  };
}
