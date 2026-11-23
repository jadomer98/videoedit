// Sound cues, anchored to the same spoken words as the visuals. t = the frame where the visual event lands;
// the mixer subtracts each file's measured onset so the audible transient hits that frame.
// Sparse on purpose: speech stays dominant (no sound on every pop).
import { w, SCENES } from './timeline.js';

const ENTRY = { full: 'whoosh-soft-01', split: 'whoosh-soft-01', card: 'pop-hollow-01' };
// OFF by default (Ayham, 2026-11-13: no sound effects unless he asks for specific ones). Set SOUNDS = true only then.
const SOUNDS = false;
export const CUES = !SOUNDS ? [] : [
  ...SCENES.filter((s, k) => ENTRY[s.layout] && !(k && SCENES[k - 1].layout === s.layout && Math.abs(SCENES[k - 1].end - s.start) < .05)).map(s => ({ t: s.start, sfx: ENTRY[s.layout], gain: s.layout === 'card' ? .22 : .2, why: `${s.id} enters` })),
  // { t: w(4), sfx: 'pop-bubble-01', gain: .25, why: 'what lands on this word' },  (sparse: key reveals only)
];
