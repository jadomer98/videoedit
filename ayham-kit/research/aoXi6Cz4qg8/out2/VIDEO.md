---
videomd: 1
name: ref-4to10min
description: 'Made with (inferred): live action 53%, AI-generated video 22%, code / template render 12%, film / TV footage 6%, 3D render 5%, still image + pan/zoom 2%, 2D animation 1%, static hold 0%'
source:
  file: ref_4to10min.mp4
  sha256: 04e14d497e610b64976d9904942ee2b7bde3323fa2f1c91dbb3949bf78d0e4e5
  duration: 360.0
  size: 1920x1080
  fps: 25.0
  aspect: '16:9'
shots: 92
lang: en
made_mix:
  live_action: 0.5293
  ai_video: 0.2178
  code_render: 0.1168
  film_footage: 0.0559
  cg_3d: 0.0511
  still_motion: 0.0196
  anim_2d: 0.0092
  static_hold: 0.0003
confidence: 0.699
readers:
- tools
- agent
open_questions: 28
generator:
  name: rea-video
  version: 0.1.0
---

# ref_4to10min.mp4

**Verdict** (inferred): Mixed production: live action 53% + AI-generated video 22% + code / template render 12% + film / TV footage 6% + 3D render 5% + still image + pan/zoom 2% + 2D animation 1% + static hold 0%; overlays: styled text, text labels, static graphics, subtitles, title (composited in code / an editor); real material used: live footage (190.6s), clip from a film / series (20.1s), photo (7.0s); audio: voice + music 145.6BPM (to confirm, leaning stock library music) + 20 sound effects; packaging: 67 subtitle lines, styled text ×3, text labels ×88, 4 sound effects land on text / sticker pops
**Narrative**: #01-92 add information
**Made with** (inferred, by duration): live action 53%, AI-generated video 22%, code / template render 12%, film / TV footage 6%, 3D render 5%, still image + pan/zoom 2%, 2D animation 1%, static hold 0%
**Remake**: 17 AI video shots + 3 3D render shots + 2 2D animation shots → 15 generation units, 17 Seedance 2.0 calls; live action 48 shots → 3 scenes, 8 camera setups; code render / screen capture 4 shots → 1 code project (4 parts); still-image move / static frame 5 shots → rebuilt locally; film / TV footage 13 shots → cut from the source
**Real material to collect**: 65 shots (60% of the duration), list in `video/remake.md`

## Open questions

- Shot #2 (6.6–26.0s): AI-generated video at only 56% confidence, runner-up code_render
- Shot #11 (92.0–93.7s): Tools say still image + pan/zoom, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-cali…
- Shot #13 (94.7–96.0s): Tools say still image + pan/zoom, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-cali…
- Shot #22 (115.5–117.8s): Tools say still image + pan/zoom, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-ca…
- Shot #23 (117.8–119.6s): Tools say still image + pan/zoom, the image review says live action; on the AI / live-action axis the fusion follows the tools (eval-ca…
- Shot #33 (154.9–155.3s): Tools say live action, the image review says AI-generated video; on the AI / live-action axis the fusion follows the tools (eval-calibr…
- Shot #42 (179.9–186.7s): film / TV footage rests on a single image reader (the tools cannot measure this class): film / TV footage is easily confused with AI dr…
- Shot #51 (237.4–240.4s): film / TV footage rests on a single image reader (the tools cannot measure this class): film / TV footage is easily confused with AI dr…
- 20 more, see the `flag` lines in `video/timeline.md`

## Map

Read this page first; for detail, open only the file you need. Each line is `path | ~tokens | what is in it · when to read it`; paths are relative to this directory.

```videomd-map
video/timeline.md | 7358 | Timeline: one line per shot · what a stretch says, which shots need review, how a shot was made
video/content.md | 229 | Content and structure · what it says, the narrative line, structure, the script
video/cast.md | 85 | Cast, scenes and props · reference images for characters, first-frame prompts
video/sound.md | 822 | Sound · voice, music, sound effects, beats and sources
video/look.md | 807 | Camera, lighting and editing · for filmed shots: framing, camera, lighting, kit
video/packaging.md | 4447 | Packaging · subtitles, styled text, stickers, picture-in-picture: timing and style
video/remake.md | 10684 | Remake plan · generation units, shoots, code builds, real material to collect
video/shots/*.md | 470 | Per-shot detail, tokens per file on average · checking one shot: what is seen, the inference and its basis, prompts, frames
breakdown.json | 324260 | Full raw data · for programs; a model rarely needs it
shots/ | - | contact sheet, first and last frame of each shot · checking by eye
storyboard.jpg | - | storyboard of the whole video · the whole video at a glance
stems/ | - | voice, music and effects stems · listening, remaking the sound
sfx/ | - | a clip of each sound effect · finding matching effects
packaging/ | - | subtitle files, packaging timeline, sticker frames · remaking subtitles and packaging
frames/ | - | picture scenes: full-size frames, the drawn layer cut out and sampled, measurements · remaking rendered pictures
audio.png | - | waveform and beat chart · seeing the rhythm
```

## How to read

- One shot per line: `#<n> start-end (s) | key value | …`. A key ending in `~` is the tools' inference; keys without it are visible on screen or measured directly.
- `story` job in the story and the point · `seen` what is on screen · `camera` camera move · `overlay` overlays · `made~` how it was made (inferred) · `material~` where the material came from (inferred) · `remake` remake route · `flag` needs a second look
- Full detail for a shot is in `video/shots/<n>.md` (e.g. `video/shots/07.md`).
- What is “seen” can be checked against the frames; what is “inferred” is the tools' and image readers' judgement, with the basis in each shot file. When they disagree, trust the frames.
