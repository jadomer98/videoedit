---
videomd: 1
part: remake
tokens: 10672
---

## Remake plan

**17 AI video shots + 3 3D render shots + 2 2D animation shots → 15 generation units, 17 Seedance 2.0 calls; live action 48 shots → 3 scenes, 8 camera setups; code render / screen capture 4 shots → 1 code project (4 parts); still-image move / static frame 5 shots → rebuilt locally; film / TV footage 13 shots → cut from the source**

- Grouping: AI shots in the same scene joined by hard cuts are generated in one call; ≤15s per call; consecutive hard cuts inside a unit preferably ≤8s, at most 10s; split at dissolves / fades and scene changes
- Audio: the model can generate action sound effects and ambience along with the picture; the voice was recorded by a person: record it separately and mix it in rather than having the video model speak, so copy and timing stay editable
- Packaging: the subtitle, text label, styled text on the generated shots is post-production packaging: keep it out of the prompts, erase it from reference frames, and lay it back on from the packaging timeline after generation
- The prompts below are written generically; before generating with Seedance 2.0, rewrite them the way it expects (timing and shots, how references are addressed, dialogue, exclusions): `rea-video models seedance-2.0`

A video model can take these inputs; each generation unit below lists which ones to feed and where they come from:
- **Text prompt**: always; describes the picture, action and camera
- **First frame**: locks the composition and subject of frame one. Without it this is plain text-to-video and framing changes every time
- **Last frame**: also locks the final frame so the model only fills in between. Suits a single shot with a camera move or action
- **Reference images**: how the product and people look, so they stay the same across shots (`@图片1` in the prompt)
- **Reference video**: copy the action, camera move and rhythm, not the picture (`@视频1`); not every model takes one

### Generation units

One generation per unit. The table lists what to feed the model; open a unit for where each input comes from and the prompt.

| Unit | Shots | Time | Duration | Mode | Feed | Continuity |
|---|---|---|---|---|---|---|
| G1 | #2 | 6.6–26.0s | 19.4s | long shot, split (2 calls) | first frame + reference image + reference video | — |
| G2 | #15, #16, #18, #19 | 99.3–102.3s, 102.4–104.7s | 5.3s | multi-shot | first frame + reference image + reference video | — |
| G3 | #28 | 132.2–136.0s | 3.8s | single shot | first frame + reference image + reference video | — |
| G4 | #30–#32 | 150.6–154.9s | 4.3s | multi-shot | first frame + reference image + reference video | — |
| G5 | #34–#36 | 155.3–163.2s | 7.9s | multi-shot | first frame + reference image + reference video | — |
| G6 | #44 | 193.6–198.2s | 4.6s | single shot | first frame + reference image + reference video | — |
| G7 | #46 | 202.5–207.7s | 5.2s | single shot | first frame + reference image + reference video | — |
| G8 | #47 | 207.7–222.7s | 15.0s | long shot, split (2 calls) | first frame + reference image + reference video | — |
| G9 | #73 | 276.8–279.9s | 3.1s | single shot | first frame + reference image + reference video | — |
| G10 | #75 | 284.1–291.6s | 7.5s | single shot | first frame + reference image + reference video | — |
| G11 | #82 | 319.6–325.8s | 6.2s | single shot | first frame + reference image + reference video | — |
| G12 | #85 | 331.1–332.2s | 1.2s | single shot | first frame + reference image + reference video | — |
| G13 | #86 | 332.2–345.7s | 13.4s | single shot | first frame + reference image + reference video | — |
| G14 | #88 | 347.4–350.0s | 2.5s | single shot | first frame + reference image + reference video | — |
| G15 | #89 | 350.0–350.8s | 0.8s | single shot | first frame + reference image + reference video | — |

**G1 · shots #2 · 19.4s · multi-reference generation**

| Input | Needed | From | Why |
|---|---|---|---|
| text prompt | yes | see the prompt below | describes picture, action and camera; every other input only constrains it |
| first frame | worth it | source frame `shots/shot_002_first.jpg` (to change product, person or style, redraw it with an image model from the first-frame prompt below); this model takes frame inputs or references, not both: pass it as one more reference image and write “@图片2 as the first frame” in the prompt (Jimeng's omni-reference accepts this; most APIs do not, drop it if refused) | locks composition, shot size and subject position; with text alone every generation frames it differently |
| last frame | no | — | this unit uses references to keep the product and people; the model takes no last frame alongside them |
| reference image | yes | `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots | the first frame only fixes frame one; reference images keep the product and people consistent after it |
| reference video | worth it | `@视频1` source clip 6.6–26.0s | follow the action, camera move and cutting rhythm; reference only, the picture is not copied |

- Single shot of 19.4s exceeds the Seedance 2.0 per-call limit of 15s: split into 2 parts at pauses in the action, each part starting from the previous part's last frame (S02)

```text
Horizontal 16:9; three-quarter key + fill (standard set-up), hard light (sharp shadow edge), neutral (about 5000K), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Painted retro kitchen: the farmer's X-ray belly; camera dives into his gut and it becomes a Pac-Man maze
```

**G2 · shots #15, #16, #18, #19 · 5.3s · multi-reference generation**

| Input | Needed | From | Why |
|---|---|---|---|
| text prompt | yes | see the prompt below | describes picture, action and camera; every other input only constrains it |
| first frame | worth it | source frame `shots/shot_015_first.jpg` (to change product, person or style, redraw it with an image model from the first-frame prompt below); this model takes frame inputs or references, not both: pass it as one more reference image and write “@图片2 as the first frame” in the prompt (Jimeng's omni-reference accepts this; most APIs do not, drop it if refused) | locks composition, shot size and subject position; with text alone every generation frames it differently |
| last frame | no | — | several shots in one call; a last frame would only constrain the final shot |
| reference image | yes | `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots | the first frame only fixes frame one; reference images keep the product and people consistent after it |
| reference video | worth it | `@视频1` source clip 99.3–102.3s, 102.4–104.7s (inserted shots removed, pieces joined) | follow the action, camera move and cutting rhythm; reference only, the picture is not copied |

- In the final cut these shots are separated by inserts: generate them back to back and put the inserts back in the edit

```text
Horizontal 16:9; three-quarter key + fill (standard set-up), hard light (sharp shadow edge), neutral (about 5000K), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1. Hard cuts between shots.
Shot 1 (0.0–1.4s): Painted 1950s gouache AI scene (farm, cave, barn, 19th-century lab), slow camera move
Shot 2 (1.4–3.0s): Painted 1950s gouache AI scene (farm, cave, barn, 19th-century lab), slow camera move
Shot 3 (3.0–3.4s): Painted 1950s gouache AI scene (farm, cave, barn, 19th-century lab), slow camera move
Shot 4 (3.4–5.3s): Painted 1950s gouache AI scene (farm, cave, barn, 19th-century lab), slow camera move
```

**G3 · shots #28 · 3.8s · multi-reference generation**

| Input | Needed | From | Why |
|---|---|---|---|
| text prompt | yes | see the prompt below | describes picture, action and camera; every other input only constrains it |
| first frame | worth it | source frame `shots/shot_028_first.jpg` (to change product, person or style, redraw it with an image model from the first-frame prompt below); this model takes frame inputs or references, not both: pass it as one more reference image and write “@图片2 as the first frame” in the prompt (Jimeng's omni-reference accepts this; most APIs do not, drop it if refused) | locks composition, shot size and subject position; with text alone every generation frames it differently |
| last frame | no | — | this unit uses references to keep the product and people; the model takes no last frame alongside them |
| reference image | yes | `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots | the first frame only fixes frame one; reference images keep the product and people consistent after it |
| reference video | worth it | `@视频1` source clip 132.2–136.0s | follow the action, camera move and cutting rhythm; reference only, the picture is not copied |

- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Horizontal 16:9; three-quarter key + fill (standard set-up), hard light (sharp shadow edge), neutral (about 5000K), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
AI camera dives into the overalls' belly, becoming the Pac-Man maze again
```

**G4 · shots #30–#32 · 4.3s · multi-reference generation**

| Input | Needed | From | Why |
|---|---|---|---|
| text prompt | yes | see the prompt below | describes picture, action and camera; every other input only constrains it |
| first frame | worth it | source frame `shots/shot_030_first.jpg` (to change product, person or style, redraw it with an image model from the first-frame prompt below); this model takes frame inputs or references, not both: pass it as one more reference image and write “@图片2 as the first frame” in the prompt (Jimeng's omni-reference accepts this; most APIs do not, drop it if refused) | locks composition, shot size and subject position; with text alone every generation frames it differently |
| last frame | no | — | several shots in one call; a last frame would only constrain the final shot |
| reference image | yes | `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots | the first frame only fixes frame one; reference images keep the product and people consistent after it |
| reference video | worth it | `@视频1` source clip 150.6–154.9s | follow the action, camera move and cutting rhythm; reference only, the picture is not copied |

```text
Horizontal 16:9; three-quarter key + fill (standard set-up), hard light (sharp shadow edge), neutral (about 5000K), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1. Hard cuts between shots.
Shot 1 (0.0–0.4s): Painted 1950s gouache AI scene (farm, cave, barn, 19th-century lab), slow camera move
Shot 2 (0.4–4.0s): Painted 1950s gouache AI scene (farm, cave, barn, 19th-century lab), slow camera move
Shot 3 (4.0–4.3s): Painted 1950s gouache AI scene (farm, cave, barn, 19th-century lab), slow camera move
```

**G5 · shots #34–#36 · 7.9s · multi-reference generation**

| Input | Needed | From | Why |
|---|---|---|---|
| text prompt | yes | see the prompt below | describes picture, action and camera; every other input only constrains it |
| first frame | worth it | source frame `shots/shot_034_first.jpg` (to change product, person or style, redraw it with an image model from the first-frame prompt below); this model takes frame inputs or references, not both: pass it as one more reference image and write “@图片2 as the first frame” in the prompt (Jimeng's omni-reference accepts this; most APIs do not, drop it if refused) | locks composition, shot size and subject position; with text alone every generation frames it differently |
| last frame | no | — | several shots in one call; a last frame would only constrain the final shot |
| reference image | yes | `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots | the first frame only fixes frame one; reference images keep the product and people consistent after it |
| reference video | worth it | `@视频1` source clip 155.3–163.2s | follow the action, camera move and cutting rhythm; reference only, the picture is not copied |

```text
Horizontal 16:9; three-quarter key + fill (standard set-up), hard light (sharp shadow edge), neutral (about 5000K), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1. Hard cuts between shots.
Shot 1 (0.0–4.1s): Painted 1950s gouache AI scene (farm, cave, barn, 19th-century lab), slow camera move
Shot 2 (4.1–4.5s): Painted 1950s gouache AI scene (farm, cave, barn, 19th-century lab), slow camera move
Shot 3 (4.5–7.9s): Painted 1950s gouache AI scene (farm, cave, barn, 19th-century lab), slow camera move
```

**G6 · shots #44 · 4.6s · multi-reference generation**

| Input | Needed | From | Why |
|---|---|---|---|
| text prompt | yes | see the prompt below | describes picture, action and camera; every other input only constrains it |
| first frame | worth it | source frame `shots/shot_044_first.jpg` (to change product, person or style, redraw it with an image model from the first-frame prompt below); this model takes frame inputs or references, not both: pass it as one more reference image and write “@图片2 as the first frame” in the prompt (Jimeng's omni-reference accepts this; most APIs do not, drop it if refused) | locks composition, shot size and subject position; with text alone every generation frames it differently |
| last frame | no | — | this unit uses references to keep the product and people; the model takes no last frame alongside them |
| reference image | yes | `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots | the first frame only fixes frame one; reference images keep the product and people consistent after it |
| reference video | worth it | `@视频1` source clip 193.6–198.2s | follow the action, camera move and cutting rhythm; reference only, the picture is not copied |

```text
Horizontal 16:9; three-quarter key + fill (standard set-up), hard light (sharp shadow edge), neutral (about 5000K), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Painted 1950s gouache AI scene (farm, cave, barn, 19th-century lab), slow camera move
```

**G7 · shots #46 · 5.2s · multi-reference generation**

| Input | Needed | From | Why |
|---|---|---|---|
| text prompt | yes | see the prompt below | describes picture, action and camera; every other input only constrains it |
| first frame | worth it | source frame `shots/shot_046_first.jpg` (to change product, person or style, redraw it with an image model from the first-frame prompt below); this model takes frame inputs or references, not both: pass it as one more reference image and write “@图片2 as the first frame” in the prompt (Jimeng's omni-reference accepts this; most APIs do not, drop it if refused) | locks composition, shot size and subject position; with text alone every generation frames it differently |
| last frame | no | — | this unit uses references to keep the product and people; the model takes no last frame alongside them |
| reference image | yes | `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots | the first frame only fixes frame one; reference images keep the product and people consistent after it |
| reference video | worth it | `@视频1` source clip 202.5–207.7s | follow the action, camera move and cutting rhythm; reference only, the picture is not copied |

```text
Horizontal 16:9; three-quarter key + fill (standard set-up), hard light (sharp shadow edge), neutral (about 5000K), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Painted 1950s gouache AI scene (farm, cave, barn, 19th-century lab), slow camera move
```

**G8 · shots #47 · 15.0s · multi-reference generation**

| Input | Needed | From | Why |
|---|---|---|---|
| text prompt | yes | see the prompt below | describes picture, action and camera; every other input only constrains it |
| first frame | worth it | source frame `shots/shot_047_first.jpg` (to change product, person or style, redraw it with an image model from the first-frame prompt below); this model takes frame inputs or references, not both: pass it as one more reference image and write “@图片2 as the first frame” in the prompt (Jimeng's omni-reference accepts this; most APIs do not, drop it if refused) | locks composition, shot size and subject position; with text alone every generation frames it differently |
| last frame | no | — | this unit uses references to keep the product and people; the model takes no last frame alongside them |
| reference image | yes | `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots | the first frame only fixes frame one; reference images keep the product and people consistent after it |
| reference video | worth it | `@视频1` source clip 207.7–222.7s | follow the action, camera move and cutting rhythm; reference only, the picture is not copied |

- Single shot of 15.0s exceeds the Seedance 2.0 per-call limit of 15s: split into 2 parts at pauses in the action, each part starting from the previous part's last frame (S02)

```text
Horizontal 16:9; three-quarter key + fill (standard set-up), hard light (sharp shadow edge), neutral (about 5000K), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Painted 1950s gouache AI scene (farm, cave, barn, 19th-century lab), slow camera move
```

**G9 · shots #73 · 3.1s · multi-reference generation**

| Input | Needed | From | Why |
|---|---|---|---|
| text prompt | yes | see the prompt below | describes picture, action and camera; every other input only constrains it |
| first frame | worth it | source frame `shots/shot_073_first.jpg` (to change product, person or style, redraw it with an image model from the first-frame prompt below); this model takes frame inputs or references, not both: pass it as one more reference image and write “@图片2 as the first frame” in the prompt (Jimeng's omni-reference accepts this; most APIs do not, drop it if refused) | locks composition, shot size and subject position; with text alone every generation frames it differently |
| last frame | no | — | this unit uses references to keep the product and people; the model takes no last frame alongside them |
| reference image | yes | `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots | the first frame only fixes frame one; reference images keep the product and people consistent after it |
| reference video | worth it | `@视频1` source clip 276.8–279.9s | follow the action, camera move and cutting rhythm; reference only, the picture is not copied |

- Generate 4s and trim to 3.1s (very short shots are unstable when generated on their own)

```text
Horizontal 16:9; three-quarter key + fill (standard set-up), hard light (sharp shadow edge), neutral (about 5000K), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Painted 1950s gouache AI scene (farm, cave, barn, 19th-century lab), slow camera move
```

**G10 · shots #75 · 7.5s · multi-reference generation**

| Input | Needed | From | Why |
|---|---|---|---|
| text prompt | yes | see the prompt below | describes picture, action and camera; every other input only constrains it |
| first frame | worth it | source frame `shots/shot_075_first.jpg` (to change product, person or style, redraw it with an image model from the first-frame prompt below); this model takes frame inputs or references, not both: pass it as one more reference image and write “@图片2 as the first frame” in the prompt (Jimeng's omni-reference accepts this; most APIs do not, drop it if refused) | locks composition, shot size and subject position; with text alone every generation frames it differently |
| last frame | no | — | this unit uses references to keep the product and people; the model takes no last frame alongside them |
| reference image | yes | `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots | the first frame only fixes frame one; reference images keep the product and people consistent after it |
| reference video | worth it | `@视频1` source clip 284.1–291.6s | follow the action, camera move and cutting rhythm; reference only, the picture is not copied |

```text
Horizontal 16:9; three-quarter key + fill (standard set-up), hard light (sharp shadow edge), neutral (about 5000K), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Painted 1950s gouache AI scene (farm, cave, barn, 19th-century lab), slow camera move
```

**G11 · shots #82 · 6.2s · multi-reference generation**

| Input | Needed | From | Why |
|---|---|---|---|
| text prompt | yes | see the prompt below | describes picture, action and camera; every other input only constrains it |
| first frame | worth it | source frame `shots/shot_082_first.jpg` (to change product, person or style, redraw it with an image model from the first-frame prompt below); this model takes frame inputs or references, not both: pass it as one more reference image and write “@图片2 as the first frame” in the prompt (Jimeng's omni-reference accepts this; most APIs do not, drop it if refused) | locks composition, shot size and subject position; with text alone every generation frames it differently |
| last frame | no | — | this unit uses references to keep the product and people; the model takes no last frame alongside them |
| reference image | yes | `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots | the first frame only fixes frame one; reference images keep the product and people consistent after it |
| reference video | worth it | `@视频1` source clip 319.6–325.8s | follow the action, camera move and cutting rhythm; reference only, the picture is not copied |

```text
Horizontal 16:9; three-quarter key + fill (standard set-up), hard light (sharp shadow edge), neutral (about 5000K), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Book page 'The Newer Knowledge of Nutrition' with highlighter
```

**G12 · shots #85 · 1.2s · multi-reference generation**

| Input | Needed | From | Why |
|---|---|---|---|
| text prompt | yes | see the prompt below | describes picture, action and camera; every other input only constrains it |
| first frame | worth it | source frame `shots/shot_085_first.jpg` (to change product, person or style, redraw it with an image model from the first-frame prompt below); this model takes frame inputs or references, not both: pass it as one more reference image and write “@图片2 as the first frame” in the prompt (Jimeng's omni-reference accepts this; most APIs do not, drop it if refused) | locks composition, shot size and subject position; with text alone every generation frames it differently |
| last frame | no | — | this unit uses references to keep the product and people; the model takes no last frame alongside them |
| reference image | yes | `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots | the first frame only fixes frame one; reference images keep the product and people consistent after it |
| reference video | worth it | `@视频1` source clip 331.1–332.2s | follow the action, camera move and cutting rhythm; reference only, the picture is not copied |

- Generate 4s and trim to 1.2s (very short shots are unstable when generated on their own)
- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Horizontal 16:9; three-quarter key + fill (standard set-up), hard light (sharp shadow edge), neutral (about 5000K), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Old USDA document on a wooden desk, push-in
```

**G13 · shots #86 · 13.4s · multi-reference generation**

| Input | Needed | From | Why |
|---|---|---|---|
| text prompt | yes | see the prompt below | describes picture, action and camera; every other input only constrains it |
| first frame | worth it | source frame `shots/shot_086_first.jpg` (to change product, person or style, redraw it with an image model from the first-frame prompt below); this model takes frame inputs or references, not both: pass it as one more reference image and write “@图片2 as the first frame” in the prompt (Jimeng's omni-reference accepts this; most APIs do not, drop it if refused) | locks composition, shot size and subject position; with text alone every generation frames it differently |
| last frame | no | — | this unit uses references to keep the product and people; the model takes no last frame alongside them |
| reference image | yes | `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots | the first frame only fixes frame one; reference images keep the product and people consistent after it |
| reference video | worth it | `@视频1` source clip 332.2–345.7s | follow the action, camera move and cutting rhythm; reference only, the picture is not copied |

- Alternative: a 3D project. Have an LLM write a Blender script or a Three.js scene; model the characters / props once and render each shot from its own camera. Best for multiple angles and character consistency, and changing copy or shots is just a code change

```text
Horizontal 16:9; three-quarter key + fill (standard set-up), hard light (sharp shadow edge), neutral (about 5000K), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Archive 'Milk for Health Campaign' poster, push-in
```

**G14 · shots #88 · 2.5s · multi-reference generation**

| Input | Needed | From | Why |
|---|---|---|---|
| text prompt | yes | see the prompt below | describes picture, action and camera; every other input only constrains it |
| first frame | worth it | source frame `shots/shot_088_first.jpg` (to change product, person or style, redraw it with an image model from the first-frame prompt below); this model takes frame inputs or references, not both: pass it as one more reference image and write “@图片2 as the first frame” in the prompt (Jimeng's omni-reference accepts this; most APIs do not, drop it if refused) | locks composition, shot size and subject position; with text alone every generation frames it differently |
| last frame | no | — | this unit uses references to keep the product and people; the model takes no last frame alongside them |
| reference image | yes | `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots | the first frame only fixes frame one; reference images keep the product and people consistent after it |
| reference video | worth it | `@视频1` source clip 347.4–350.0s | follow the action, camera move and cutting rhythm; reference only, the picture is not copied |

- Generate 4s and trim to 2.5s (very short shots are unstable when generated on their own)
- Alternative: a 2D animation project. Split the character into layers and rig it in Live2D / Spine, or animate in After Effects; simple flat-style animation can also be Lottie / Canvas code written by an LLM. More controllable than a video model when lip sync and motion must be frame-accurate (R19)

```text
Horizontal 16:9; three-quarter key + fill (standard set-up), hard light (sharp shadow edge), neutral (about 5000K), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Cartoon clip (Tom and Jerry: the cat drinking milk)
```

**G15 · shots #89 · 0.8s · multi-reference generation**

| Input | Needed | From | Why |
|---|---|---|---|
| text prompt | yes | see the prompt below | describes picture, action and camera; every other input only constrains it |
| first frame | worth it | source frame `shots/shot_089_first.jpg` (to change product, person or style, redraw it with an image model from the first-frame prompt below); this model takes frame inputs or references, not both: pass it as one more reference image and write “@图片2 as the first frame” in the prompt (Jimeng's omni-reference accepts this; most APIs do not, drop it if refused) | locks composition, shot size and subject position; with text alone every generation frames it differently |
| last frame | no | — | this unit uses references to keep the product and people; the model takes no last frame alongside them |
| reference image | yes | `@图片1` character reference images (one frontal face + one half-body per character) so the look stays consistent across shots | the first frame only fixes frame one; reference images keep the product and people consistent after it |
| reference video | worth it | `@视频1` source clip 350.0–350.8s | follow the action, camera move and cutting rhythm; reference only, the picture is not copied |

- Generate 4s and trim to 0.8s (very short shots are unstable when generated on their own)
- Alternative: a 2D animation project. Split the character into layers and rig it in Live2D / Spine, or animate in After Effects; simple flat-style animation can also be Lottie / Canvas code written by an LLM. More controllable than a video model when lip sync and motion must be frame-accurate (R19)

```text
Horizontal 16:9; three-quarter key + fill (standard set-up), hard light (sharp shadow edge), neutral (about 5000K), background clearly blurred (shallow depth of field / portrait mode). Characters follow @图片1. Follow the action, camera movement and cutting rhythm of @视频1.
Cartoon clip (Tom and Jerry)
```

### Shooting scenes

Shoot every shot of one scene before moving to the next; within a scene, shoot the wider sizes first and the close-ups last so the lighting is set only once. Leave about 1s of handle at both ends of every take.

**S1**: shots #1, #3, #5–#7, #9, #10, #14, #20, #24–#27, #29, #37–#39, #41, #43, #45, #48–#50, #54–#61, #71, #72, #74, #76–#81, #83, #84, #87, #90–#92 (189.16s on screen); Presenter at his desk (same set-up as 0-4 min)
- Lighting: three-quarter key + fill (standard set-up), key light frame left, three-quarter front, warm (about 3000–4000K)
- Setup medium shot · moving camera (gimbal / handheld pan) · pull-out/push-in: shots #25, #26, #78, 7.44s on screen, shoot about 13.4s
- Setup medium close-up · moving camera (gimbal / handheld pan) · push-in: shots #58, #59, 2.96s on screen, shoot about 7.0s
- Setup close-up · fixed camera (tripod / mount / on the desk) · static: shots #1, #3, #5, #7, #10, #14, #20, #24, #27, #29, #37, #39, #41, #43, #45, #48–#50, #54, #60, #71, #72, #74, #76, #77, #79, #81, #83, #84, #87, #90–#92, 164.36s on screen, shoot about 230.4s
- Setup close-up · handheld · pan / track: shots #55, 2.16s on screen, shoot about 4.2s
- Setup close-up · moving camera (gimbal / handheld pan) · pull-out/static: shots #56, #57, #80, 7.36s on screen, shoot about 13.4s
- Setup extreme close-up · moving camera (gimbal / handheld pan) · pan / track: shots #6, #9, #38, #61, 4.88s on screen, shoot about 12.9s

**S2**: shots #12 (1.0s on screen); Stock: rain on trees
- Lighting: soft frontal light (flat light), key light frontal, cool (daylight / cool-white LED)
- Setup medium close-up · moving camera (gimbal / handheld pan) · static: shots #12, 1.0s on screen, shoot about 3.0s

**S3**: shots #33 (0.4s on screen); Painted 1950s gouache AI scene (farm, cave, barn, 19th-century lab), slow camera move
- Lighting: soft frontal light (flat light), key light frontal, warm (about 3000–4000K)
- Setup medium shot · handheld · pan / track: shots #33, 0.4s on screen, shoot about 2.4s

### Code composition

One Remotion / HTML project rebuilt from the text tracks and layout (text and UI are 100% controllable; changing copy is a data change). An LLM can write this project directly.

- Part 1: shots #4 (34.9–51.9s)
- Part 2: shots #8 (66.6–84.4s)
- Part 3: shots #21 (112.8–115.5s)
- Part 4: shots #40 (169.5–174.1s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame
- data chart: SVG / D3 scales for axes and marks, numbers counted up with interpolate(), bars / lines grown with spring()

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #4 | 34.9–51.9s | vector shapes | Custom Pac-Man arcade explainer: lactase (Pac-Man) eats lactose; lives run out, lactose reaches gut bacteria (ghosts) -> 'GAS!' | static | ground #061327 · #a45c5a #24384f #122338 #374665 · drawn #a25d59 #44636b #091628 #dfc791 | 1UP / HIGH SCORE / LACTASE / 000500 |
| #8 | 66.6–84.4s | data chart | Animated vintage map: lactose-tolerance percent legend, Arabic label «بيقدر يهضم الحليب», red pins drop on Europe / Middle East | static | white | %08-09 / 80-100% / 0-15% / 15-30% / 30-50% |
| #21 | 112.8–115.5s | vector shapes | Same map, camera moves to Africa / Middle East, 60-80% legend | static frame, elements move inside it | ground #a39d89 · #bab09b #0f3a60 #cdc1a8 #18274f · drawn #142e56 #d3c6ac #09665d | 60-80% / 0-15% |
| #40 | 169.5–174.1s | data chart | Evidence card: Smithsonian article header + paragraph with highlighter | push in 4%/s, picture drifts left | white | MAGAZINE / Smithsonian |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) |
|---|---|---|---|---|---|---|---|
| scene_05 | #4 | 34.9–39.2s | #091526 | #52404a, centre (0.50, 0.68), radius 0.27 | #9c595b #395976 | 45 | 0.00 0.14 0.99 0.92 |
| scene_06 | #4 | 39.2–51.9s | #19304a | #824f56, centre (0.50, 0.95), radius 0.12 | #9c5558 #457273 #e5d29e | 52 | 0.07 0.14 0.93 0.98 |
| scene_07 | #21 | 112.8–115.5s | #a19b85 | #262c4e, centre (0.62, 0.41), radius 0.26 | #183654 #d3caaf | 84 | 0.02 0.07 0.97 0.98 |

When built, score it with `rea-video compare original remake --scenes frames/scenes.json -o dir` (each side's drawn layer is taken against its own ground, so a new ground colour still compares) and fix the lowest-scoring scenes first, from `compare_worst.jpg`.

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

**Motion #4 34.9–51.9s · 4 events**

- Ground #061327; other main colours #a45c5a #24384f #122338 #374665; drawn layer #a25d59 #44636b #091628 #dfc791
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- S1. never moves: horizontal line · x 0%–100%, y 0%–12% · #051122 · text “1UP / HIGH SCORE / LACTASE” · [crop](shots/shot_004_st_01.jpg)
- S2. never moves: shape / text block · x 47%–51%, y 76%–84% · #06162b · [crop](shots/shot_004_st_02.jpg)
- S3. never moves: shape / text block · x 47%–51%, y 92%–100% · #061328 · [crop](shots/shot_004_st_03.jpg)
1. 42.32–43.19s · middle right (x 40%–96%, y 20%–92%) · changes, scales up, ease-in-out · #59484d · text “FERST! / GAS!” · [crop](shots/shot_004_el_01.jpg)
2. 45.05–45.12s · top (x 38%–62%, y 28%–32%) · disappears, instant · #cbba50 · text “FERST! / GAS!” · [crop](shots/shot_004_el_02.jpg)
3. 46.05–51.79s · middle (x 24%–71%, y 44%–76%) · changes, moves rightward, ease-out · #08162c · [crop](shots/shot_004_el_03.jpg)
4. 50.39–51.85s · middle (x 27%–71%, y 20%–76%) · changes, moves upward, ease-in · #364246 · text “FERST! / GAS!” · [crop](shots/shot_004_el_04.jpg)

**Motion #8 66.6–84.4s · 0 events**

- No element motion measured (still picture or only slight changes)

**Motion #21 112.8–115.5s · 8 events**

- Ground #a39d89; other main colours #bab09b #0f3a60 #cdc1a8 #18274f; drawn layer #142e56 #d3c6ac #09665d
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

- [crop L1](shots/shot_021_ly_01.jpg) [crop L2](shots/shot_021_ly_02.jpg) · Continuous layer: 76% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow
1. 112.97–113.71s · middle left (x 0%–18%, y 24%–100%) · changes, moves downward, ease-in-out · #aea38e · [crop](shots/shot_021_el_01.jpg)
2. 112.97–114.04s · bottom right (x 73%–91%, y 76%–100%) · changes, moves rightward, ease-in-out · #b2a692 · text “60-80%” · [crop](shots/shot_021_el_02.jpg)
3. 113.37–114.84s · top left (x 0%–31%, y 0%–24%) · changes, unfolds upward (draw-on / grow / wipe), ease-in-out · #beb49c · [crop](shots/shot_021_el_03.jpg)
4. 113.51–114.37s · bottom left (x 22%–31%, y 72%–96%) · changes, unfolds leftward (draw-on / grow / wipe), ease-out · #4f4c60 · [crop](shots/shot_021_el_04.jpg)
5. 113.77–113.91s · top right (x 78%–87%, y 4%–12%) · appears, slides leftward, instant · #016150 · [crop](shots/shot_021_el_05.jpg)
6. 114.04–115.44s · middle left (x 0%–20%, y 24%–96%) · changes, moves downward, ease-in · #142d4e · [crop](shots/shot_021_el_06.jpg)
7. 114.37–114.57s · bottom right (x 87%–98%, y 80%–96%) · disappears, moves upward, ease-out · #2b584b · [crop](shots/shot_021_el_07.jpg)
8. 114.77–115.44s · bottom right (x 62%–73%, y 80%–100%) · appears, slides rightward, ease-in-out · #202554 · text “60-80%” · [crop](shots/shot_021_el_08.jpg)

**Motion #40 169.5–174.1s · 0 events**

- No element motion measured (still picture or only slight changes)

### Local rebuild

- #11 still image + pan/zoom 1.7s; #13 still image + pan/zoom 1.3s; #17 static hold 0.1s; #22 still image + pan/zoom 2.4s; #23 still image + pan/zoom 1.7s: one image + the measured zoom / pan parameters, rendered straight from ffmpeg

### Film / TV source

- These shots are cut from existing films or series: find the same clips in the source and cut them; rights belong to the studio and commercial use needs a licence. Without the source, shoot them yourself with the same shot size, camera setup and lighting, or approximate them with AI

- 179.9–186.7s 1 shot
- 237.4–242.5s 3 shots
- 259.8–268.0s 9 shots

### Real material in the picture (the original files are needed)

65 shots, 217.72s (60%) contain real material (screen recordings, screenshots, photos, embedded video); a model cannot stand in for them:

- **live footage** (whole frame): shots #1, #3, #5–#7, #9, #10, #12, #14, #20, #24–#27, #29, #33, #37–#39, #41, #43, #45, #48–#50, #54–#61, #71, #72, #74, #76–#81, #83, #84, #87, #90–#92, 190.6s in all
- **photo** (whole frame): shots #11, #13, #22, #23, 7.0s in all
- **clip from a film / series** (whole frame): shots #42, #51–#53, #62–#70, 20.1s in all
