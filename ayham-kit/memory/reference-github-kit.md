---
name: reference-github-kit
description: His private GitHub repo jadomer98/videoedit (branch development) holds ayham-kit/ = everything for a new PC; sync + push at the end of sessions
metadata:
  type: reference
---

**Where:** the private repo **github.com/jadomer98/videoedit**, branch `development`. Local clone: `~/Desktop/mattpaige68/ai-video-studio-0.1.0-beta.13`.

**What `ayham-kit/` holds:** memory notes, all skills, the style library (all sources + CHOOSE-PER-SCENE), cat B-roll code (`projects/cat-lemo-full`), the Editnow Pro bundle (full history, branch editnow-1.0.31) plus a readable source copy, tools and notes. It was pushed 2026-11-23 (commit 05cbff0).

**Left out on purpose:**
- raw videos and renders;
- API keys (~/.config/broll-keys);
- browser login profiles (broll-factory/profile*). NEVER commit them.

**New PC:** clone the repo, run `bash ayham-kit/install.sh`, copy `style-library/repos/lemo-opuscar` to ~/lemo-opuscar.

**At the end of a session that changed memory, skills, the style library or the cat code:**
1. `bash ayham-kit/sync-from-pc.sh`
2. `git add ayham-kit && git commit && git push origin development`
3. He asked for this on 2026-11-23, so do it without asking.

Related: [[lemo-full-cat]], [[editnow-pro]].
