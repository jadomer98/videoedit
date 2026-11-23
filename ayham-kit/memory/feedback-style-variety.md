---
name: feedback-style-variety
description: He finds one style per whole part boring; cartoon is OK if serious; proposed rotating pool of 3-4 styles per part (2026-11-22)
metadata:
  node_type: memory
  type: feedback
  originSessionId: 76f0cad7-1a27-48c6-a5bc-2a8ea08f3631
  modified: 2026-11-22T22:30:36.945Z
---

On 2026-11-22 he said one style for a whole part of the cat video is "very boring". He doesn't mind cartoon **as long as it is serious**. He asked whether every B-roll shot could have its own unique style.

**He approved (2026-11-22, "great idea")** the rotating pool and combining it with the [[doc-kit]]:
- about 50 % doc-kit real footage with callouts (the backbone),
- about 40 % rotating serious animated styles for what a camera can't show,
- about 10 % style burst and Notion cards.

All of it uses the doc-kit thread (dark grade, red plus amber, Plex Sans Arabic, grain, hard cuts). Next: p4 Pinto, shot plan and stills first.

**He wants Claude to pick the best style per scene from ALL libraries** (Lemo, Notion, Animation Studio, mahaan skills, tudor, 86-styles…). The one menu is `style-library/CHOOSE-PER-SCENE.md`. The doc-kit part is built LIVE in Editnow; see [[live-broll-method]].

**My earlier advice:** not one style per shot. That would be ~200 drawing kits (~25x the cost), would read as a style demo reel or AI-made, and quality would drop. Instead, a **rotating pool**:
- 3–4 styles per part, switching every block (every 10–20 s).
- A shared thread across all styles: dark base, one red accent, the same grain, the same Arabic font and the same hard cut.
- One "style burst" per part: the same object flips through 6–8 styles with a vertical wipe (the knight-PDF idea).
- Real stock video still mixed in.
- Proposed test: p4 Pinto.

**Why:** he wants variety, not a single look per part.

**How to apply:** for any B-roll plan, never give a whole part one style. Allowed serious cartoon looks: dark claymation, B/W rubber hose, paper cutout, ink wash, engraving, manga, silent film, dark risograph, stained glass. Style sources: [[style-library]] (Lemo, Notion viashaan cards, Animation Studio). Plan: [[lemo-full-cat]].
- **2026-11-23:** p4 drew only on Lemo (plus the tudor burst). From p5 on, pick from ALL the libraries in CHOOSE-PER-SCENE (Notion cards, Animation Studio, mahaan, tudor, 86-styles, not only Lemo). "Lemo engine" means the render project, not the style source.

**Ranked catalog (2026-11-23):**
- **He asked:** use ALL sources, highest quality first when it fits, duplicates resolved to the best source, and cheap to look up.
- **Tool:** `style-library/find-style.py "<scene words>" --video <name>`. It searches all 1,148 designs ranked by QUALITY: a 1–10 visual score judged by eye from every Lemo poster and Notion GIF (quality-scores.json); others get defaults. STYLE-RANKED.md is the browse list (238 looks).
- **No-repeat is PER VIDEO only** (`style-library/used-styles.json`). A new video may use any design again.
