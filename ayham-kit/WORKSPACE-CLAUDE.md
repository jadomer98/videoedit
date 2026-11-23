# Ayham's video work: where everything is

- **Master kit (portable):** `~/Desktop/Ayham Video Kit/`. Read `HANDOFF - START HERE.md` (section 000) for the current state.
- **Memory:** Claude's auto-memory for this folder normally loads by itself. If it is empty (a new PC or a fresh install), read `~/Desktop/Ayham Video Kit/memory/MEMORY.md` and the notes it lists, and tell Ayham to run `bash "~/Desktop/Ayham Video Kit/install.sh"`.
- **Style menu:** `~/Desktop/Ayham Video Kit/style-library/CHOOSE-PER-SCENE.md`. It covers every source (Lemo, Notion, Animation Studio, mahaan, tudor, 86-styles, paper-collage, 3d-animator, gavana 75). His favourites: gavana /headline and /paper-desk inside the doc-kit share.
- **Keep the kit current:** when you change memory notes, skills, the style library or the cat B-roll code, copy them back into the kit before you finish:
  - memory → `memory/`;
  - `~/.claude/skills/<name>` → `skills/`;
  - `Documents/video-edit/projects/cat/lemo-full` (code only, no out/ stills/ prev/ cand/) → `projects/cat-lemo-full/`.
- **GitHub copy (private):** `ai-video-studio-0.1.0-beta.13/ayham-kit/` in repo jadomer98/videoedit, branch `development`. After changing memory, skills, the style library or the cat code, run `bash ai-video-studio-0.1.0-beta.13/ayham-kit/sync-from-pc.sh`, then commit and `git push origin development` (Ayham asked for this). Never commit API keys, browser profiles or raw videos.
