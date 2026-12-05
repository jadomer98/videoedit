---
name: yazan-motion-graphic
description: Yazan Motion Graphic editing method (skill folder in Downloads) and how it was rebuilt in the Lemo canvas engine for cat 30:00→end
metadata:
  type: reference
---

Skill: `~/Downloads/yazan-motion-graphic/yazan-motion-graphic/SKILL.md` (+ references/style.md, lessons.md). The look: a grid-paper table under a moving camera, B&W archival prints with white borders, scissor-cut objects with short shadows, cut-paper silhouettes (no real faces), Cairo Black words, one red #E1251B (ink #111, paper #F4F3EF, kraft #C9B28D), designed transitions only, every spoken word on screen as it is said.

Adaptation used on cat p8y (2026-12-05), see [[lemo-full-cat]]:
- After Effects is not installed, so it was rebuilt in the Lemo engine: `lemo-full/st_yazan.js` (cam hold-then-move on words, ground paper/dark/red, print/obj/sheet/sil/thread/under/circle, say/lines word-by-word, TRANS ytear/ypush/yslide).
- 16:9, no music, SFX or Google Flow (his rules win over the skill's).
- Words appear only inside B-roll windows (no captions on his face). Names and years beside him stay live draws.
- Cut-outs: `lemo-full/y/prep.py` (flood fill FIXED_RANGE; alpha PNGs keep their alpha).
- `used-styles.json` "cat" now has yazan-motion-graphic, so it can't be reused in cat.

Rules still apply: [[cat-broll-rules]].
