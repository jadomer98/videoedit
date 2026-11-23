---
videomd: 1
part: sound
tokens: 811
---

## Sound

- loudness -16.3 dBFS, peak 0.0 dBFS; sound runs across cuts, laid in post as one bed (background changes 8.7dB at cuts vs 7.7dB within shots)
- Sources: Video type: live footage (location sound + music added in post) → voice: human recording; music: stock library music (leaning, to confirm); SFX: location sound

**Voice**

- 62% of the duration; pitch about 125.3Hz (male-leaning)
- Source: human recording (human recording 73%, TTS voice-over 20%, native dialogue from the AI video model 7%)
  - 53% of the picture is live footage: the voice is most likely location sound or a human voice-over
- Remake: record it yourself: phone or lavalier mic close to the mouth, in a quiet room; rewrite the lines from the script table

**Music**

- Tempo: 145.6 BPM (or 72.8/291.2); key F major (confidence 0.853); 29% of the duration (47.0–327.0s); section changes at 8.5s, 52.5s, 58.0s, 62.5s, 67.0s, 190.0s, 194.0s, 210.5s; ending: ends_early
- Cuts vs beat: 9% of cuts land on a beat (chance: about 10%)
- Source: to confirm (stock library music 60%, AI-generated music 20%, well-known song 20%)
  - The music is a bed under the picture: in a regular video the bed usually comes from a stock library (prior)
  - The voice is speech / narration, not singing (sustained-pitch ratio 0.11): a regular "voice-over + music bed" video
  - Nothing about this track beyond the format prior and weak cues like the ending (no source heard, no platform music tag): source to confirm; an AI-generated bed cannot be told from a library bed here
  - How to confirm: Check the music tag on the original Douyin / Xiaohongshu / TikTok post: a song title → existing track; "original sound - @creator" → uploaded by the creator (for music videos, usually an AI song)
  - How to confirm: Run it through Shazam / ACRCloud or another song-ID service: a hit means an existing song
- Remake: The original track leans stock library music: search a library by BPM / mood / key for a similar track, or generate a royalty-free track in a similar style with AI

**Sound effects** (20 hits, 9 distinct sounds)

| Sound | Listen | Type | Times used | At | On screen |
|---|---|---|---|---|---|
| F1 | [listen](sfx/sfx_01.wav) | pop | 1 | 25.5s | subtitle "strictAth" appears |
| F2 | [listen](sfx/sfx_02.wav) | ding | 2 | 34.2s, 236.6s | subtitle "1UP 000500" appears |
| F3 | [listen](sfx/sfx_03.wav) | pop | 1 | 42.2s | — |
| F4 | [listen](sfx/sfx_04.wav) | click | 1 | 69.8s | — |
| F5 | [listen](sfx/sfx_05.wav) | whoosh | 4 | 70.6s, 75.0s, 75.8s, 83.7s | — |
| F6 | [listen](sfx/sfx_06.wav) | other | 4 | 72.4s, 81.5s, 82.0s, 162.1s | — |
| F7 | [listen](sfx/sfx_07.wav) | click | 1 | 73.2s | — |
| F8 | [listen](sfx/sfx_08.wav) | pop | 5 | 77.8s, 82.9s, 114.1s, 217.2s, 332.2s | text label "FEEI" appears; cut |
| F9 | [listen](sfx/sfx_09.wav) | ding | 1 | 270.6s | text label "DistrictAth" appears |

- Remake: play each sound first (separated out, without voice or music), find one similar effect in the editor's library, and place it at every time listed under “At”

- Separated stems: `stems/original.wav` (original), `stems/vocals.wav` (dry voice), `stems/music.wav` (music + ambience), `stems/effects.wav` (effects track)
<!--stems-->
