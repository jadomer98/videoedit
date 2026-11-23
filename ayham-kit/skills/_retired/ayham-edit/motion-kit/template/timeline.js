// Scene timing for the C0402 first-4-minutes cut. All times are output (spoken-cut) seconds,
// anchored to spoken words: w(i) = start of word i in src/words.js. Retiming the cut moves everything.
// layout: full = animation fills the frame · split = animation left half, speaker right half
//         card = rounded card over the background (speaker untouched) · tag = small overlay only
import { WORDS, DURATION } from './words.js';
export const w = i => WORDS[i].start;
export const we = i => WORDS[i].end;
export const W = 1920, H = 1080, FPS = 25;
export { DURATION };

export const SCENES = [
  // { id: 'example', layout: 'full', start: w(0), end: w(9) - .05 },   // full | split | card | tag · 3-15 s each
];

export const BOX = {
  full: { x: 0, y: 0, w: 1920, h: 1080, r: 0 },
  split: { x: 0, y: 0, w: 960, h: 1080, r: 0 },
  card: { x: 64, y: 96, w: 720, h: 500, r: 30 },
  tag: { x: 0, y: 0, w: 1920, h: 1080, r: 0 },
};
// caption centre per layout
export const CAPX = { full: 960, split: 1440, card: 960, tag: 960, none: 960 };
