---
name: doc-kit
description: "Declassified documentary" Remotion kit (real footage + callouts + documents) built 2026-11-22 as the cheaper, non-cartoon alternative to Lemo; cat 0:57-2:04 test
metadata:
  type: project
---

On 2026-11-22 he said his current cartoon look (see [[money-docs-cartoon]]) is **too cartoony**. He wants great results without Lemo's token cost.

**What was built:** `Documents/video-edit/projects/cat/doc-min1/`, a Remotion 4.0.534 project.
- `src/kit.tsx`: the reusable kit, written once. Footage (always moving, callouts ride on it), Words (Arabic word mask-reveal on the CapCut word time via `w('word', after)`), Tag, Callout, Brackets, Flow, Doc/Typed/Stamp/Check, Counter, Node, Shade, Finish (grain + vignette).
- `src/shots.tsx`: the only per-minute file.
- Output: `cat-min1-documentary.mp4` (0:57.2–2:03.8, 66.6 s, −14.3 LUFS).
- Render about 10 minutes.

**Look:** real Pixabay clips graded down, an IBM Plex Sans Arabic headline font, one red accent plus amber, and hard cuts only (the viashaan "never" rules).

**Gotchas:**
- Pixabay blocks Python's default user-agent; send a browser UA.
- Remotion's AbsoluteFill ignores a `left`/`right` override; use a plain div.

**Next minutes:** reuse the kit and write only a new `shots.tsx`, not new code. Waiting for his verdict on the look.

**Superseded 2026-11-22:** build this look LIVE in Editnow instead (stock clip on the timeline + `draw` callouts), with no pre-render. See [[live-broll-method]]. Use this Remotion kit only for shots the live route can't do.

Related: [[style-library]], [[feedback-broll-rules]].
