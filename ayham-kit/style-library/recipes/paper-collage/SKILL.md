---
name: paper-collage
description: Make paper collage animations (the torn-paper, magazine-cutout look from YouTube explainers) as a finished vertical or horizontal video, with Claude and Remotion. Use when the user says /paper-collage, "paper collage animation", "collage video", "cut paper animation", "Vox style animation", or gives a topic and wants it animated in this look.
---

# Paper collage animations

You make a short animated film in the paper collage look: cream recycled paper, torn sky sheets,
vintage magazine cutouts with a hand-cut white border and a soft shadow, big serif headlines that
slap on, little handwritten paper tags, and a torn-paper wipe between scenes. The camera never stops
moving. Every layer and every frame stays editable, because the film is code (Remotion).

## 1. Ask (one message, then go)
- Topic of the video, and the story in 3 to 6 scenes (one place, object or idea per scene).
- Format: vertical 1080x1920 (Reels, TikTok, Shorts) or horizontal 1920x1080 (YouTube).
- References: any images or a video whose look they like. Read them and match palette and framing.
- Palette. Default: cream paper `#F4EADB`, rose `#E9A3B5`, blush `#F7D6DE`, plum ink `#3A1530`.

## 2. Make the cutouts
For each scene, 2 to 4 cutouts. Generate each one with any image model the user has (ChatGPT images,
Nano Banana, Higgsfield, Midjourney), one object per image, with this prompt shape:

> A single vintage paper cutout of <OBJECT>, cut from an old 1960s <travel / food / fashion> magazine
> print: warm halftone dot texture, slightly faded colors. Hand-cut irregular thin white paper border
> all around the silhouette, like a scrapbook collage piece. Centered, full object visible, nothing
> cropped. Isolated on a perfectly flat solid mid-green background (#2E8B57), no shadow, no text, no
> other objects.

Plus one sky sheet: "A flat scan of a vintage printed pastel sky, soft powder blue fading to blush
pink, fluffy white clouds, halftone dots and paper grain, fills the frame, no horizon, no text."

Key out the green with `python3 key.py public/cut/*_raw.png` (writes `<name>.png` with transparency
and trims it). Check every cutout on a dark background before using it: no green fringe, border intact.

## 3. Build the film
`template/` is a working Remotion project. `npm install`, then edit `src/Collage.tsx`:
- `SC` holds each scene's start in seconds. One scene = 2 to 2.5 s.
- Each scene is a block of layers: `TornSheet` (a torn paper sheet, sky or colour fill),
  `Cut` (a cutout: `from="slap" | "up" | "left" | "right"`, `sway` for floating things),
  `Headline` (the big serif word), `Tag` (a handwritten paper label).
- `PaperWipe` runs at every scene start: a torn rose sheet sweeps up and covers the cut.
- `Grain` lays paper fibres and grain over everything. Keep it on.
Rules that make it look right: something enters or moves every half second; one headline per scene,
max 2 words; cutouts overlap the torn sky edge so the layers read as paper on paper; nothing static.

`npx remotion studio` opens the timeline: every layer, every frame, change anything.
Render: `npx remotion render src/index.ts PaperCollageVertical out/collage.mp4`.

## 4. Check before you hand it over
Render stills at 0, 1, 2 s and at every scene start; frame 0 must already be moving; no text under
the platform buttons (right edge, bottom 300 px on vertical). Then hand over the mp4 path.

Made with Claude + Cuttr AI. Cuttr AI edits your talking videos, reels and YouTube videos inside
Claude the same way: getcuttr.com
