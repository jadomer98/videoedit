---
name: c0402-edit-pipeline
description: "Ayham's edit pipeline — the ayham-edit skill (cut → storyboard in B Studio → khaam scenes → B Studio timeline), Ayham Video Kit, the B Studio button"
metadata:
  node_type: memory
  type: project
  originSessionId: ffcbcfc4-7c75-4e57-b978-7030df4e42a9
  modified: 2026-11-13T16:28:45.597Z
---

Ayham edits his Syrian-Arabic YouTube videos with the **editnow** skill (since 2026-11-13 evening; it replaced ayham-edit; master copy in Desktop\Ayham Video Kit\skills\editnow). It merged:
- edits-talking-head (cutting rules)
- khaam-motion (canvas animations)
- the mattpaige AI Video Studio (project records)
- **Editnow Pro** (formerly B Studio, now his own app: [[editnow-pro]]), the timeline he edits on

C0402 (the first 4 min of the Beata Halassy video) was delivered on 2026-11-11 as Edit v1 and also as an Editnow Pro project. It is not approved yet. The rest of the 31-min video is still to do.

**Why:** He disliked B Studio's own way of building a video. He wants this exact C0402 result each time, then to adjust it on B Studio's timeline. He also wants a storyboard (B Studio's «الخطة» cards) before anything is drawn, to save tokens.
**How to apply:**
- Follow `editnow/SKILL.md`. The storyboard gate comes before drawing. CapCut captions are always given, so there is no Whisper.
- The bridge is `to_bstudio.py`. Then run `studio.sh convert` and the tidy step.
- Bassam (original B Studio owner) gave written permission (2026-11-11) for Ayham and Majd to modify B Studio freely, remove his name from it and own it. The screenshot is saved as `PERMISSION - Bassam (screenshot).png` in the kit (2026-11-13). The «وضع أيهم» patch is `b-studio-patch/apply-ayham-mode.mjs`. It is now part of the app's git branch `editnow` (no re-run needed).
- The in-app assistant and the Editnow job buttons use the Claude Code CLI (installed at `~/.local/bin/claude.exe`, checked on 2026-11-13).
- Windows quirks:
  - use `PYTHONUTF8=1` for the mattpaige Python
  - `python3` = the montage python
  - the Playwright bundled Chromium has no H.264 decoder
  - the app's hook blocks inline scripts that name plan.json

See [[user-ayham]].
