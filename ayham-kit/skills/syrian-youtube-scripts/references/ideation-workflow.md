# Topic ideation workflow (researched 2026-11-03; re-verify tools when used)

Goal: find **original, currently-rising** topics with a strong story and **no matching Arabic YouTube video found in documented searches**. Saved findings are not permanent proof of a trend or a gap — redo the dated checks for every new request.

## 1. What successful creators actually do (sources read 2026-11-03)
- **Study what is already working, then adapt with taste.** Strategists interviewed by CNBC (2026-05-10, "YouTube advisors…"): Paddy Galloway's team "analyze what's working on YouTube"; Aniket Mishra: "study what is already working in a certain niche and replicate it… Copy with taste"; ex-MrBeast ideation lead filtered "roughly 10,000 ideas"; Humphrey Yang's team spends ~30 minutes on one title.
- **Outlier test before committing.** Strategist April Lynn (The Futur workshop, 2026-07-21): judge an idea by reach and remarkability, check whether other videos on the topic beat their channel's normal views (outliers), avoid topics with a low view ceiling, then check feasibility and brand fit; tools named: 1of10, ChatGPT for title variants, YouTube's title A/B test; Ryan Tan generates ideas for 10 minutes daily.
- **Misconceptions and audience questions.** Derek Muller (Veritasium, Creator Handbook interview 2017): early topics came from "things that I knew people found hard to understand", plus books, conversations and "comments on other YouTube videos".
- **Crowdsourcing from the audience.** Johnny Harris (Vox Borders, journalism.co.uk 2017): 6,000+ audience suggestions; a Facebook group suggested places and people "I would have never been able to dig up with my Google skills".
- **Editorial process in Arabic science video.** Al-Dahih team (Sharjah Book Fair workshop, sharjah24.ae 2022-11-10): choose the idea → first draft → careful source research → internal comparison with the previous episode.
- **Observed in the reference channel itself** (20 transcripts): viewer messages, friends' questions, viral headlines/magazine covers, social-media images of a breaking event, a new film/series release, Google Trends charts shown on screen.
- **YouTube's own Research/Inspiration tab** (Social Media Examiner, 2023-02-07): searches across YouTube, "content gaps", your viewers' searches (last 28 days); the article notes the data reflected US users at the time. Requires the creator's own Studio login.

## 2. Tools & sites (status on 2026-11-03)
| Tool / site | Contribution | Access from Claude | Used? |
|---|---|---|---|
| Wikimedia Pageviews API (en + ar via interlanguage links) | Quantitative attention momentum, 7/30/90-day | Free, no key; Action API rate-limits bursts (429 → back off) | **Yes** — `trend_check.py wiki` |
| Hacker News (Algolia API) | Accelerating tech/science discussion, dated | Free | **Yes** — `trend_check.py hn` |
| Google Trends "Trending now" RSS per country | What spiked in the last ~24 h (approx. traffic) | Free RSS works; Explore/interest-over-time not tested here | **Yes** (light) — `trend_check.py gtrends` |
| YouTube search + metadata (yt-dlp) | Arabic/English coverage, outliers, spoken-language verification | Free | **Yes** — `yt_search.py` |
| Manual outlier scan (1of10/vidIQ method, done with yt-dlp) | Recent English videos beating their channel median | Free | **Yes** |
| Web search (Claude) incl. `youtube.com`-restricted | News verification; independent coverage route | Built-in | **Yes** |
| Agent Reach (`youtube subtitle/read`, web read) | Transcripts of candidate/reference videos; page reading fallback | Installed | **Yes** (captions) |
| Exploding Topics | Early-stage consumer trends | Homepage list free; full data paid | Lightly (homepage) |
| YouTube Studio Research/Inspiration tab | Content gaps, audience searches | Needs **the user's** login | No — recommend the user check it |
| vidIQ (Outliers, Daily Ideas) / 1of10 / ViewStats / Spotter | Outlier & keyword dashboards | Login/paid; vendor claims only | No |
| GDELT DOC API | News-volume timelines by language | Rate-limited (429) at test | No |
| Reddit | Community questions | Blocked (403) from this PC; Agent Reach reddit not configured | No |
| AI brainstorming (Claude) | Hypotheses only | — | Yes, never as evidence |

## 3. Repeatable workflow
1. **Discovery sweep (diverse pool, 20–40 leads):** Wikipedia top/rising articles (en + ar) for the last 7 days vs the previous month; HN stories > 400 points in 30 days; Google Trends RSS for US/GB/DE + SA/AE/EG/JO/IQ/MA; manual outlier scan of 20–30 English explainer channels (Veritasium, Kurzgesagt, Johnny Harris, SciShow, Cleo Abram, Dr Ben Miles, Phil Edwards, Coffeezilla, LEMMiNO, Hank Green, …); news searches for the leads. Ask the user for audience comments/DMs and their Studio Research tab if available.
2. **Explain each spike** (what happened, when): a lead without a cause is dropped.
3. **Fit filter:** hidden mechanism, documented contradiction, investigation or fresh perspective; human stakes; an Arab-audience bridge; material for ≈ 4,000 words; not a renamed version of `covered-topics.md`.
4. **Momentum test (primary list needs ≥ 2 independent dated signals, ≥ 1 quantitative):** e.g., Wikipedia last-7 or previous-30 average ≥ 3× baseline; a recent primary event (announcement, ruling, attack, death, release) with measurable audience response; recent outlier video (≥ 2× channel median, uploaded in the window; one snapshot ≠ growth rate); HN ≥ 400 points; national trending lists. State dates, geography, language and window. Label decaying spikes and estimate the remaining window (upcoming hooks: ceremonies, trials, releases, anniversaries).
5. **Arabic coverage check (before English):**
   - Queries: underlying question, central claim, named people/events/products, MSA + colloquial (Levantine/Egyptian/Gulf), transliteration variants, English terms Arabic creators keep. 5–8 queries.
   - Routes: direct YouTube search (`yt_search.py search …`) **and** web search restricted to youtube.com.
   - Verify each plausible match: spoken language via `yt_search.py verify` (original ASR track `ar-orig` or uploader language; **search titles can be machine-translated** — an Arabic title on an English video is not Arabic coverage); read title/description, and captions when the premise is unclear.
   - Judge semantic overlap (same story/central claim = match, even if short, low-view, a Short or dubbed; adjacent subject = partial). Count verified matching videos and unique channels; keep the ID list.
   - Classify: **Strong Arabic coverage** / **Related-partial** / **No substantial Arabic equivalent found in the documented searches (date, confidence)** / **Inconclusive**. Wording: "ما لقيت فيديو عربي عن نفس الفكرة ضمن البحث الموثّق لحد [التاريخ]" — never "nobody covered it".
6. **English coverage check** with the same standards: count matches + unique channels; note whether English videos supply research, prove interest, or show crowding. An English video is not required.
7. **Primary-source verification** of the central facts; reject premises that depend on unsupported claims.
8. **Present** (per option): Syrian working title + original hook; central question, fresh angle, human stakes, why it sustains the length; fit with the reference patterns and difference from its catalogue; dated trend evidence with numbers, baselines, confidence and opportunity lifetime; Arabic classification + search date + nearest Arabic links; Arabic/English match counts and unique channels; a few verified English references (title, channel, date, duration, why) stating metadata-only vs captions inspected; discovery tools that led to it; primary sources; narrative beats; difficulty; uncertainties. Start with a comparison table; rank up to three; keep near-misses separate; wait for the user's choice.

## 4. Pitfalls met during the 2026-11-03 run
- yt-dlp search returned Arabic machine-translated titles for English videos (e.g., Mayo Clinic, E! News) — always verify spoken language.
- Flat channel lists have no upload dates; Wikipedia's Action API rate-limits bursts; Reddit blocked; GDELT 429.
- Big spikes caused by celebrity deaths/releases decay within 1–2 weeks — plan production around the next hook date.
