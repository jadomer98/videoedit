---
name: style-library
description: "His animation style library (99 lemo-opuscar film styles + Animation Studio + viashaan Notion + others) at Ayham Video Kit/style-library, index STYLE-INDEX.md; used only when he names a style"
metadata:
  node_type: memory
  type: reference
  originSessionId: 908b117e-e64c-4f59-b23e-772630f58ffd
  modified: 2026-11-22T22:30:54.619Z
---

**Where:** `C:\Users\Ayham\Desktop\Ayham Video Kit\style-library\`.
- **For B-roll: read `CHOOSE-PER-SCENE.md` first** (2026-11-22). It holds his mix rules, the routes, and a scene-to-style menu across all sources. Then open only the picked recipe.
- `STYLE-INDEX.md` is the full catalogue.
- **Added 2026-11-22:**
  - `recipes/mahaan-skills/` (6 skills: globe, bar-race, scale, isometric, versus, zack-d-films);
  - `recipes/tudor-knight-10-styles.txt` (one rig, ten renderers: the style-burst method);
  - `live-snippets/` (tested live draw code).

**Contents, collected 2026-11-21 from links he sent:**
- `repos/lemo-opuscar/styles/<name>/STYLE.md`: 99 film styles.
- `recipes/animation-studio/`: the Animation_Studio_Claude_Web_Skill zip, reviewed: safe, code-rendered.
- The applied-ai 86-style page text and the skaleout prompt.
- Reference-only clones: `ClaudeAnimationBase`, `pixelfx`, `hyperframes` (docs and skill), and prompt collections.

**Not installed, on purpose:**
- No new active skills or engines: khaam + Editnow already do the job.
- Blender MCP skipped: heavy, and runs arbitrary code. Ask him first.

**How it's used:** the editnow SKILL.md STORYBOARD "style" option points here. The viashaan "never" rules were added to the motion-kit TASTE.md.

**Notion cards:** all 60 are in `recipes/notion-viashaan/` (from his Notion export on 2026-11-21), with preview GIFs.

**Lemo fully installed 2026-11-22 (his request, "install fully to see what it can do"):**
- Plugin `lemo-opuscar@lemolab` (user scope). Library at `C:\Users\Ayham\lemo-opuscar`; all tiers core/voice/music, 5 instrument libraries (1.4 GB) and HDRIs.
- Own renderer (web page render(t) → headless Chrome → ffmpeg), NOT HyperFrames. No NVIDIA needed.
- First test DONE 2026-11-22: cat video 0:00–0:37 in Halftone Dossier, his voice only, Arabic word-by-word pops (letters must stay joined; SVG text needs direction="rtl" with anchor middle or "!" lands on the wrong side). Project `Documents/video-edit/projects/cat/lemo-dossier/` (cat-dossier.mp4, build.sh). Render 1110 frames ≈ 1 min on his PC.
- Token cost is big: reading Lemo's guides once, then every shot is new code. He was told Lemo fits short pieces (hooks, chapter openers), not 35-minute videos.
- OpenMontage: only cloned to `Ayham Video Kit/tools/OpenMontage`, not installed (its local AI video needs NVIDIA; he has AMD RX 5600 XT). He hadn't decided: full install, B-roll finder only, or delete.

Related: [[editnow-pro]], [[broll-factory]], [[money-docs-cartoon]].
- **Added 2026-11-23:** `recipes/paper-collage` and `recipes/3d-animator`, both from his Downloads zips, are now rows PC / 3D in CHOOSE-PER-SCENE. The 10_Claude_Animation_Styles PDF is the tudor pack. gavana.ai styles-75 still shows only its title: the list loads with JavaScript; it would need his browser or a screenshot.
