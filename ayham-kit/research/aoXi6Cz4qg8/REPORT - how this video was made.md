# Reverse‑engineering: YouTube aoXi6Cz4qg8 (first 10 minutes)

> **Update (10 minutes analysed).** Part 2 covers 4:00–10:00: 92 more shots, all checked by eye. Its tool report is `out2/report.html`. The 10‑minute numbers and the **hook vs. the rest** are in §0 just below. §1–§7 are the original 4‑minute analysis.

## 0. Ten minutes: hook vs. body

| | Hook 0:00–1:00 | Body 1:00–10:00 | Whole 10 min |
|---|---|---|---|
| Hard cut every | 4.3 s | 3.4 s | 3.4 s (175 shots) |
| B‑roll share | **62 %** (first 30 s: **73 %**) | 52 % | 53 % |
| Average B‑roll shot | **6.2 s**, long continuous AI camera moves | 3.1 s | 3.3 s |
| Visual change inside B‑roll | **every ≈2.5 s**: the camera move keeps revealing new things | every ≈3 s | |
| Average presenter shot | **2.5 s**: he only links the set pieces | 3.7 s; blocks ≈6 s | 3.6 s |

**The hook is not "faster cutting". It is denser pictures.**
- In the first minute he cuts *less* often than later, but almost two thirds of the screen is big AI set pieces.
- Each set piece is one continuous camera move whose content changes every 2–3 s:
  - dog, then the cow walks in, then the «٥ سنين» label
  - the painting becomes a photo on a fridge, the camera pulls into the kitchen, a 16 % → 65 % counter, then an X‑ray of the gut
- He himself appears in very short 2 s bursts. So the hook is about **60 s**, and the strongest part is the first 30 s.

**The body breathes in waves**, minute by minute:

| Minute | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Cut every (s) | 4.3 | 2.7 | 2.9 | 2.4 | **15** | 3.2 | 3.3 | **6.7** | 2.3 | 4.0 |
| B‑roll % | 62 | 39 | 50 | 68 | 61 | 56 | 40 | 57 | 42 | 53 |

The pattern:
- **Fast proof stretches** (minutes 2–4, 6, 9): a cut every 2.3–3.3 s, made of archive ads, stock, cards and the bottle gag.
- **One "explainer set piece" every 3–4 minutes:** a long animated graphic held 15–20 s.
  - **Minute 5:** a custom **Pac‑Man game**. The lactase enzyme is Pac‑Man eating lactose; its lives run out; the lactose reaches the gut bacteria (ghosts); «GAS!». Then an animated vintage **world map** with Arabic labels, % legend and pins.
  - **Minute 8:** a 19th‑century lab story, then old documents on a desk.
- Inside a set piece, something still happens every 1.5–3 s: a zoom, a label, a new element.
- **Presenter‑heavy minutes** (7, 9: about 40 % B‑roll) come right after a set piece, as a breather.

**New B‑roll types in 4:00–10:00:**
- **Game metaphor animation** (the Pac‑Man lactase explainer). It is code‑made and **we can build it in khaam.**
- **Animated maps** with Arabic labels, percentage legend and dropping pins (khaam).
- **More archive TV ads in the old‑TV frame:** 13 shots of the 1990s California milk ads, about 2 s each.
- **Documents:** an article card (Smithsonian) and a book page with a highlighter; a USDA document and an old poster on a wooden desk with a slow push.
- **Three vertical food clips side by side** (cheese pulls, social‑media style).
- **A cartoon clip** (Tom and Jerry). ⚠ Copyrighted: Content ID risk. We don't copy this.
- **A subscribe pop‑up card** near 9:55: his avatar and a subscribe button, over his shot.

**10‑minute share of screen time:**

| Type | Share |
|---|---|
| Presenter | 47 % |
| Painted AI scenes | 25 % |
| Archive | 7.4 % |
| Stock | 7 % |
| Animated graphics (game, maps) | 6.9 % |
| Document / article cards | 6.1 % |
| Screen recording | 0.5 % |

**Rules for us, updated:**
1. **Hook (first 45–60 s):** 60–75 % B‑roll, built from 2–3 big set pieces, each changing every 2–3 s. Use the presenter only in 2 s bursts between them, and put a number or a strange image in the first 10 s.
2. **Body:** about 50 % B‑roll, a hard cut every ~3.4 s, B‑roll shots about 3 s, presenter blocks about 6 s.
3. **Explainers:** one 15–20 s animated explainer every 3–4 minutes (a game or map metaphor), followed by a presenter breather.
4. **Proof:** always real — archive, documents with a highlighter, articles.

The video is an Arabic explainer: "is milk healthy?" It is 16:9, 25 fps, 4K, and runs 24 minutes. This report covers 0:00–4:00.

**How it was analysed:**
- **Tool:** rea‑video. It measured the cuts, sound, text and motion, and its full report is `out/report.html`.
- **Claude review:** I looked at every one of the 83 shots by eye and corrected the tool. Without a vision model it had called the presenter "AI video" and his voice "TTS". Both are wrong.

## 1. One‑line verdict
Half the screen time is the presenter, filmed live at his desk. The other half is B‑roll. Its signature is **AI‑generated painted scenes in one 1950s‑Americana gouache style**, animated by an AI video model with long camera moves. These are mixed with **real proof**: archive dairy ads in an old‑TV frame, stock footage, a study card with a synced highlighter, and a live Google search.

He uses **no running captions.** Numbers and keywords sit *inside* the picture instead.

## 2. The numbers (what you asked for: "how many B‑rolls per second")

| | Value |
|---|---|
| Shots in 4:00 | **83** → a new picture every **2.9 s** (20.5 cuts per minute) |
| B‑roll share of time | **55 %** (presenter 45 %) |
| B‑roll shots | 44 → one new B‑roll picture every **5.5 s** on average |
| B‑roll blocks | 22 blocks, average **6.0 s**, about **2 shots per block** (1.3–15.8 s) |
| Presenter blocks | 23 blocks, average **4.7 s** (0.6–16 s) |
| Average shot length | painted AI 3.3 s · stock 1.9 s · archive 3.5 s · presenter 2.8 s |
| Opening 30 s | **73 % B‑roll** (heaviest), last 30 s 74 %, the calmest stretch 20 % (1:00–1:30, the bottle gag) |

**B‑roll share and cuts, per 30 seconds:**

| Window | B‑roll | Cuts |
|---|---|---|
| 0:00–0:30 | 73 % | 7 |
| 0:30–1:00 | 51 % | 8 |
| 1:00–1:30 | 20 % | 11 |
| 1:30–2:00 | 59 % | 11 |
| 2:00–2:30 | 48 % | 6 |
| 2:30–3:00 | 51 % | 15 |
| 3:00–3:30 | 63 % | 10 |
| 3:30–4:00 | 74 % | 15 |

**Rhythm rule to copy:**
- Alternate presenter and B‑roll about every 5–6 s.
- Inside a B‑roll block, change picture every 2–3.5 s. Stock clips are shorter (≈2 s).
- One long "wow" shot is allowed per section: the painted camera move at 0:10 runs 13 s, the study card 11 s.
- Hold the presenter for long stretches (11–16 s) only when he does something physical (the milk‑bottle gag).

## 3. The six kinds of B‑roll, and how each was made

| Type | Share of time | How it was made | How we can do it |
|---|---|---|---|
| **A. Painted AI scenes** (dog and cow, retro kitchen, barn, history slide, X‑ray guts) | **29 %** (21 shots) | AI images in one fixed style (1950s gouache Americana, warm, soft), animated by an AI image‑to‑video model. The camera moves through the scene, and one scene turns into the next. | **Needs an AI image and video generator** (see §6). Fallback with no cost: a still image plus khaam camera moves and parallax. |
| **B. Archive footage** (1990s "America's Dairy Farmers" ads, 1920s print ad, black‑and‑white school‑milk film) | 9 % | Downloaded old ads and newsreels, put inside a **rounded old‑TV / film‑gate frame on black**, with grain, slow push‑in, and nudity pixelated | **Free:** agent‑reach YouTube search plus Internet Archive / Prelinger, yt‑dlp trim, then the TV frame drawn in khaam |
| **C. Stock footage** (cows and calves, drone herd, kids drinking milk, sunset milk pour, cave paintings, lab footage) | 11 % + 5 % photos | Royalty‑free stock clips and photos, cut short (≈2 s); photos get a slow zoom | **Free:** Pexels / Pixabay (a free key) or Wikimedia; his own B‑roll folder |
| **D. Evidence card** (BMJ studies) | 5 % (1 shot, 11 s) | Beige paper, journal logo, his own summary text. A yellow highlighter wipes the key phrases **in sync with his voice**. Citation, plus "not a verbatim quotation". | **Free:** khaam scene (we already sync to his words) |
| **E. Screen recording** (Google "turbo cow" search) | 1 % | A real dark‑mode Google search with typing, then a zoom on the suggestions | **Free:** Playwright records the typing; khaam adds the zoom |
| **F. In‑picture text** ("5 سنين" red 3D label with pointer, 16 % → 65 % counter, "250KG" leader line on the cow, "3X / PROTEIN %28", Arabic words around the glass) | inside A | Added in post, placed in the scene and tracking the object; counters roll up | **Free:** khaam (labels, counters, leader lines, Arabic type) |

**Transitions** (all from the AI scenes, not from the editor):
- **0:10:** the painting becomes a photo stuck on a fridge, and the camera pulls out into the kitchen.
- **3:30:** a fast sideways slide through history (Egypt → European village → 1950s farm).
- **0:31:** about 1 s of black before a section turn.

The cuts themselves are plain hard cuts.

## 4. The presenter shots
- **Set‑up:** one camera on a tripod, a medium close‑up at a desk.
- **Mic:** a RODE broadcast mic on a boom arm, in shot.
- **Background:** warm practical lamps and blinds.
- **Light:** a soft frontal key, warm (≈3000–4000 K), with a natural grade.
- **Punch‑ins:** the framing changes wide ↔ tight between cuts, which hides the jump cuts. We already do this (1.12× / 1.24× punches).
- **Prop:** a real milk bottle held up to the lens for a running gag.

## 5. Sound
- **Voice:** his own voice, recorded on set. The tool's "TTS" guess is wrong.
- **Music:** a light bed under only **28 %** of the time (124 BPM, F major, probably stock). It drops out for most talking.
- **Sound effects:** about 10 small dings and pops on text pop‑ins. **We skip these:** your rule is no SFX.

## 6. What this means for Editnow (your B‑roll)
**Already possible, free:**
- **Archive:** archive clips in an old‑TV frame (agent‑reach search works: tested "1950s milk commercial" → 3 real ads).
- **Stock and B‑roll:** stock clips and photos, and your own B‑roll folder.
- **Khaam scenes:** evidence cards with a synced highlighter; recorded Google or website searches; labels, counters and leader lines inside the picture.
- **Rhythm:** the 5–6 s alternation.

**The signature painted scenes (29 % of the screen) need an AI generator.** These cost money or credits. Your choices:
1. **Free web tools you click yourself.** Claude writes a fixed style prompt plus one prompt per scene. You paste them into a free image tool (Google Gemini / ImageFX, Bing Image Creator, Meta AI), then animate them with the free daily credits of a video tool (Kling, Hailuo, Vidu or Meta AI). Claude imports the results.
2. **Free, Claude only.** You make the still images (option 1) or Claude draws simpler ones. Claude animates them with khaam: camera push and slide, parallax layers, X‑ray reveals, labels. Cheaper and less alive than real AI video.
3. **Paid API** (for example Seedance, via the rea‑video remake): fully automatic, costs per clip. Only with your OK.

## 7. Shot list (my review)
The shot list is in `out/report.html` (each shot with pictures) and in `out/video/timeline.md`. Pictures of every shot: `out/shots/`; contact sheets: `sheets/`.

**Tool numbers to ignore:**
- The report's "34 subtitle lines" and "text labels ×100" are OCR noise: his T‑shirt, the mic and the logos.
- The "21 stickers" are scene crops. I marked them as not stickers.
