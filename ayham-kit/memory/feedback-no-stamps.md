---
name: feedback-no-stamps
description: "Never use tilted English stamp/verdict badges (PASS, UNVERIFIED, NOT CONFIRMED, PROJECT CLOSED…) in any B-roll — he finds them the most AI-looking thing"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 06889333-e18c-452f-8c99-7d389e828630
  modified: 2026-11-22T19:17:54.498Z
---

On 2026-11-22 he saw "TEST 01 PASS" and "UNVERIFIED" in the cat Part 2 X-ray B-roll and said: «from now on i do not want any of these… first it is in english and second it is tilted and the animation is dumb, this is the most ai looking thing». He asked to remove all of them, including the ones he didn't screenshot.

**What was done:** all 9 `XR.stamp` badges removed from cat p2, the 7 affected blocks re-rendered, and the function deleted from `lemo-full/st_xray2.js`.

**Why:** they look AI-made: English text, a tilted box and a slam-in "stamp" animation.

**How to apply:**
- Never add stamp, verdict or rubber-stamp badges, tilted labels, or English verdict words dropped onto the picture.
- Keywords stay inside the picture in **Arabic**, flat, word by word on CapCut times.
- The X-ray console's small flat status word in the top bar still exists. He hasn't objected to it yet; if he does, remove it too.
- Applies to every part and every style. See [[lemo-full-cat]] and [[feedback-aburub-style]].
