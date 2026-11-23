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
  { id: 'needle',        layout: 'full',  start: 0,             end: w(9) - .05 },
  { id: 'bed',           layout: 'split', start: w(9) - .05,    end: w(26) - .05 },
  { id: 'same',          layout: 'split', start: w(26) - .05,   end: w(39) - .08 },
  { id: 'zagreb',        layout: 'card',  start: w(47) - .12,   end: w(56) - .05 },
  { id: 'relapse',       layout: 'split', start: w(56) - .05,   end: w(74) - .1 },
  { id: 'lab',           layout: 'full',  start: w(77) - .05,   end: w(89) - .05 },
  { id: 'shrink',        layout: 'split', start: w(89) - .05,   end: w(110) - .1 },
  { id: 'investigation', layout: 'full',  start: w(110) - .05,  end: w(145) - .1 },
  { id: 'question',      layout: 'full',  start: w(145) - .05,  end: w(161) - .1 },
  { id: 'nametag',       layout: 'tag',   start: w(161) + .2,   end: w(177) - .3 },
  { id: 'clickbait',     layout: 'card',  start: w(197) - .1,   end: w(207) - .1 },
  { id: 'forwarded',     layout: 'split', start: w(207) - .1,   end: w(236) - .1 },
  { id: 'dig',           layout: 'full',  start: w(236) - .1,   end: w(268) - .1 },
  { id: 'nature',        layout: 'split', start: w(268) - .1,   end: w(289) - .1 },
  { id: 'nature2',       layout: 'split', start: w(289) - .1,   end: w(313) - .1 },
  { id: 'rejected',      layout: 'card',  start: w(313) - .1,   end: DURATION },
];

export const BOX = {
  full: { x: 0, y: 0, w: 1920, h: 1080, r: 0 },
  split: { x: 0, y: 0, w: 960, h: 1080, r: 0 },
  card: { x: 64, y: 96, w: 720, h: 500, r: 30 },
  tag: { x: 0, y: 0, w: 1920, h: 1080, r: 0 },
};
// caption centre per layout
export const CAPX = { full: 960, split: 1440, card: 960, tag: 960, none: 960 };
