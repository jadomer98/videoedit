# B‑roll Factory (meta.ai photo → vibes.ai video), overnight and free

For each sentence of your script the tool:
1. Asks **meta.ai** for a photo, saves the best one, and keeps the other 3 as alternates.
2. Checks the photo for **faces or eyes**. A photo with a face is rejected and a new one is made.
3. Uploads the photo to **vibes.ai** as the **start frame**, writes the motion prompt, sets **720p** (the highest Vibes offers) and saves the video.
4. Checks the video for faces too. A video with a face goes to `rejected/`.
5. Names every file after the sentence: `03 - البقرة الحديثة بتعطي حليب أكتر.mp4`.

It runs for hours on its own:
- **Resumes:** finished files are skipped.
- **Daily limits:** it waits 45 minutes and tries again.
- **Pace:** it spaces requests like a person.
- **Awake:** it keeps the PC awake.
- **Stops cleanly:** if it fails 4 times in a row, for example after a logout or a site change, it stops and saves screenshots in `debug/`.

## The 4 modes (one per sentence, field `"mode"`)
| Mode | What happens on vibes.ai | Video |
|---|---|---|
| `start` | the photo becomes the **start frame** → your motion prompt → 720p → Generate | 1280×720, 5 s, 2 versions |
| `startend` | meta.ai makes a **second photo of the same scene** (`end_prompt`); start frame + end frame → prompt → Generate | 1280×720, 5 s |
| `auto` | click the photo → **Auto animate** (Vibes writes the motion itself) | 832×464, 5 s |
| `manual` | click the photo → **Manual animate** → your motion prompt → Animate | 832×464, 5 s, 2 versions |

Best quality: `start` and `startend` (720p). Every job gets its own new Vibes project; the photos are uploaded with **Upload media**.
**Safety:** a video is kept only when its first frame matches the photo that was uploaded (`samecheck.py`), so an older video in the project can never be taken by mistake.
Tested for real on 2026‑11‑14: all 4 modes worked (`jobs/test-modes/`).

## First time only (2 minutes)
1. Double‑click **`1 - Login.bat`**. A browser opens with two tabs: log in to **meta.ai** and **vibes.ai** with your Meta, Facebook or Instagram account, then close the window. The tool has its own browser profile (`profile/`). Your normal Chrome is not touched.
2. (Done on 2026‑11‑14: logged in, all 4 modes tested.) If Meta ever changes its pages and the tool stops with screenshots in `debug/`, double‑click **`2 - Check the sites (after login).bat`** and tell Claude «شيك البروب».

## Every video
1. Ask Claude: «اعمل برومبتات البي‑رول من السكربت». Claude writes `jobs\<video name>\prompts.json`, with one photo prompt and one motion prompt per sentence.
2. Before you sleep, double‑click **`3 - Start overnight.bat`**. It takes the newest job by itself.
3. In the morning the clips are in `jobs\<video name>\videos\`. In the storyboard, Claude uses the ones that fit, at the right second.

## Files in a job folder
| Path | What |
|---|---|
| `prompts.json` | the sheet (style + one row per sentence) |
| `images/` | the photo per sentence (start frames); `images/alt/` the other variants |
| `videos/` | the videos, named after the sentence |
| `rejected/` | anything that had a face or eyes |
| `log.txt` | what happened, with times |
| `debug/` | screenshots when something failed |

## Options (for Claude)
`node factory.mjs run <prompts.json> [--images-only | --videos-only] [--only 3,7] [--max-hours 10] [--cooldown 45] [--res 720p] [--image-source meta|vibes] [--headless]`
- `--image-source vibes` makes the photos in vibes.ai, if meta.ai stops working.
- A row can also give `"start_image": "C:\\path\\photo.jpg"` to animate your own picture.

## Self‑test (no login, no Meta)
`BROLL_MOCK=1 node factory.mjs run <copy of example/prompts.json>` runs the whole flow against fake copies of both sites (`selftest/mock.mjs`). It checks:
- photo → video
- the face‑photo and face‑video rejection
- the Arabic file names
- resuming a stopped run

Last pass: 2026‑11‑14, all correct.

## Good to know
- **Cost: free.** It uses your normal free Meta account. Meta does not publish its daily limit, and it varies by account. When the limit is hit, the tool waits and continues.
- **Risk:** automating Meta's website is against the spirit of their terms. The tool goes slowly like a person, but Meta could still limit the account. Use an account you don't mind that happening to.
- **Quality:**
  - Meta's photos are about 1024–1280 px.
  - Vibes videos are 720p at most, 5–10 s.
  - For a 4K edit they work as B‑roll, ideally full‑screen with a slow move, or in a split or card layout.
- **Not "zero faces" for animals:** the face check is for human faces (also painted ones). Prompts ask for animals seen from a distance.
