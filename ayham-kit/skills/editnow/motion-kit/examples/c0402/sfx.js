// Sound cues, anchored to the same spoken words as the visuals. t = the frame where the visual event lands;
// the mixer subtracts each file's measured onset so the audible transient hits that frame.
// Sparse on purpose: speech stays dominant (no sound on every pop).
import { w, SCENES } from './timeline.js';

const ENTRY = { full: 'whoosh-soft-01', split: 'whoosh-soft-01', card: 'pop-hollow-01' };
export const CUES = [
  ...SCENES.filter((s, k) => ENTRY[s.layout] && !(k && SCENES[k - 1].layout === s.layout && Math.abs(SCENES[k - 1].end - s.start) < .05)).map(s => ({ t: s.start, sfx: ENTRY[s.layout], gain: s.layout === 'card' ? .22 : .2, why: `${s.id} enters` })),
  { t: w(4), sfx: 'pop-bubble-01', gain: .25, why: 'tumor appears' },
  { t: w(23), sfx: 'stamp-01', gain: .22, why: 'usual picture crossed out' },
  { t: w(30) - .1, sfx: 'pop-bubble-01', gain: .22, why: 'viruses in the syringe' },
  { t: w(52) - .05, sfx: 'pop-bubble-01', gain: .22, why: 'Zagreb pin' },
  { t: w(72), sfx: 'pop-bubble-01', gain: .22, why: '×2 chemo' },
  { t: w(87), sfx: 'pop-bubble-01', gain: .2, why: 'injection' },
  { t: w(101) + .1, sfx: 'pop-hollow-01', gain: .25, why: 'check: no relapse' },
  { t: w(116) - .05, sfx: 'click-ui-01', gain: .3, why: 'question 01' },
  { t: w(121) - .05, sfx: 'click-ui-01', gain: .3, why: 'question 02' },
  { t: w(134) - .05, sfx: 'click-ui-01', gain: .3, why: 'question 03' },
  { t: w(151), sfx: 'whoosh-soft-01', gain: .16, why: 'screen splits' },
  { t: w(158) - .1, sfx: 'pop-hollow-01', gain: .22, why: 'شجاعة' },
  { t: w(160) - .05, sfx: 'pop-hollow-01', gain: .22, why: 'جنون' },
  { t: w(161) + .2, sfx: 'click-ui-01', gain: .25, why: 'name tag' },
  { t: w(205) + .5, sfx: 'stamp-01', gain: .25, why: 'مشكوك فيه stamp' },
  { t: w(232) - .1, sfx: 'pop-bubble-01', gain: .22, why: 'cures everything claim' },
  { t: w(254) - .05, sfx: 'stamp-01', gain: .28, why: 'قصة حقيقية stamp' },
  { t: w(285), sfx: 'pop-hollow-01', gain: .22, why: 'positive check' },
  { t: w(293), sfx: 'pop-bubble-01', gain: .22, why: 'warning sign' },
  { t: w(328), sfx: 'stamp-01', gain: .22, why: 'rejected 1' },
  { t: w(328) + .3, sfx: 'stamp-01', gain: .2, why: 'rejected 2' },
  { t: w(328) + .6, sfx: 'stamp-01', gain: .2, why: 'rejected 3' },
  { t: w(331) - .1, sfx: 'pop-hollow-01', gain: .22, why: 'pin' },
];
