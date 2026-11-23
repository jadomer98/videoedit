---
name: feedback-names-years
description: "When he says a name or a year while his face is on screen, show it next to him (name card beside his head, big year behind him); camera stays on him"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 76f0cad7-1a27-48c6-a5bc-2a8ea08f3631
  modified: 2026-11-22T22:30:34.187Z
---

He asked on 2026-11-22: names and years should appear next to him, with the camera on him (not cut away to B-roll).

**Why:** he likes the presenter-plus-info look.

**How to apply:**
- On every face window where he names a person, a company or a year, draw it live (see [[live-broll-method]]).
  - **A name:** `style-library/live-snippets/name-card.js` (name + amber role, red bar) on the free wall right of his head.
  - **A year:** `live-snippets/year-behind.js` with `behind: true`.
  - Bind to the spoken word ids, starting on the word, holding at least 2.5 s.
- Keep these face windows as face windows: don't cover them with B-roll just to show the name.
- The style he saw and approved in principle: cat 703 s (مارك دوي) and 707 s (1977).
