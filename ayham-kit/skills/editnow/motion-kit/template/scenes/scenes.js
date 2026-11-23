// Scenes for this video. One exported function per scene: (ctx, t, box, scene) where t = seconds on the cut,
// box = layout area {x,y,w,h}, anchored to spoken words with w(i). Use the lib/lab.js kit (night-lab look).
// Examples of every device: ../../examples/c0402/part1.js and part2.js. Never draw a panel background
// (the studio / composite draws it), never letter-by-letter Arabic, keep labels above y≈900 (captions).
import { w } from '../timeline.js';
import { C, F, seg, ease, pop, at, line, circle, rrect, text, label, chip, mono, virus, tumor, syringe, person,
  bed, flask, check, cross, stamp, rolling, rng, hexA, doc } from '../lib/lab.js';

export function example(ctx, t, b) {
  label(ctx, 'مثال', b.w / 2, b.h / 2, t, w(0), { size: 64, weight: 700 });
}
