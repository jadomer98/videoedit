---
name: feedback-timing-real-docs
description: "ALWAYS (2026-11-23): every on-screen start lands exactly on a CapCut word start (word by word), and every paper/document/chart shows REAL content from a real source — never placeholder bars or made-up data"
metadata:
  node_type: memory
  type: feedback
  originSessionId: ecbee1ef-afb7-4a11-b11d-31eb709063a2
  modified: 2026-11-23T19:03:34.467Z
---

He said on 2026-11-23, after cat p5: the timing "was not perfect"; he wants it **always** based on the CapCut word timing, "when it comes to everything". He also wants papers to "show real information from the real resource, not just some (------)". He asked that future Claude does this without him mentioning it.

**Why:** off-by-a-beat graphics feel cheap to him, and placeholder text on a "document" is fake evidence in an investigation video.

**How to apply (every B-roll part, every video):**
- **Timing = CapCut words, for everything.** Every start sits ON a word start: shots, clip cuts, photos, labels, cards, each word of a keyword line, a paper landing, a highlighter, a circle, a loupe, a camera move, a year, a name card.
  - Use W('word', s) in parts and Q('word', s) in live draws. Never shift a start by a constant (W(..)+0.2, Q(..)−0.4, s.t0+0.1). Only the END of an animation may run on.
  - Arabic text appears **word by word**, each word on its own spoken word: sayW / headW in `lemo-full/p5/draws/_lib.js` for live draws, and arText with a `times` array in the engine. Prefer the spoken wording.
  - Animation ranges run between two words (e.g. bundles land from «6» to «دولار»). They don't use fixed steps.
  - Before rendering, run `python -I -X utf8 tools/cuelint.py <part>` and fix every flag. Mark a genuine END with `/*end*/`.
  - After placing, check items with `get`. Draws on his face windows can land **1 frame late** (studio anchoring). Fix with `moveItems {ids, dFrames: -1}` and check the end too.
- **Documents show REAL content only.** This applies to papers, letters, articles, headlines, labels, charts and numbers.
  - Use verbatim quotes, real titles, authors, journals, dates, archive call numbers and real data, with a small source line.
  - Never use typed bars, dashes, lorem lines, invented charts, invented numbers or anonymous "دراسة" sheets.
  - Real outlet and journal names are fine as text (no logos). This replaces the old "made-up newspaper names" rule.
  - If the real full text can't be shown (for example private letters), show the real quoted lines plus the citation, never fake body text.
  - Write `<part>/FACTS.md` with every on-screen fact and its source.
  - Getting sources that block bots:
    - PubMed / PMC: NCBI E-utilities (`efetch.fcgi?db=pubmed|pmc&id=…`).
    - USDA food data: FoodData Central API with `api_key=DEMO_KEY`.
    - Wikimedia Commons: 1920/1280 thumbs (`p5/cfetch.py`).
- If something he says contradicts the source, show the sourced fact and tell him in the report.

Related: [[lemo-full-cat]], [[feedback-gavana-favourites]], [[live-broll-method]], [[feedback-broll-rules]].
