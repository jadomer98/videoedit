# Flexible script blueprint + script format

Derived from the 20-video profile (`reference-profile.md`). Proportions are sample-wide approximations, not rules; choose the architecture that fits the material. Default length: **4,172 spoken words (± 200 acceptable)** (see `length-and-pacing.md`).

## Blueprint (≈ word budget at 4,172)
| Beat | Share | ≈ words | What happens | Reference basis |
|---|---|---|---|---|
| 1. Cold open | 2–4 % | 90–170 | Topic in sentence 1; one striking fact/image/claim; the tension; a promise + route ("بالآخر رح نعرف…") | hook patterns 20/20; promise ≥ 15/20 |
| 2. Why it matters / origin of the investigation | 3–6 % | 120–250 | Why you started digging (news, a question, a contradiction); your first assumption; one quick proof that "something is off" | belief-change engine; first evidence early |
| 3. Context / origin story | 12–20 % | 500–830 | How the thing came to be; scene-painting; first mechanism with an everyday analogy; plant 1–2 open loops | history chain; analogies 20/20 |
| 4. Core mechanism sections (2–4 sections) | 40–50 % | 1,670–2,090 | Each section: question → evidence (experiment as a scene / document / number) → analogy → consequence → escalation line into the next; voiced objection at least once per section | experiments ≥ 17/20; objections ≥ 15/20 |
| 5. Twist / counterweight | 10–18 % | 420–750 | The fact that complicates the story (reverses the villain, debunks the famous stat, shows the other side, or reframes the fear) | second-half twist, median ≈ 75 % of runtime |
| 6. Verdict + takeaway | 5–9 % | 210–380 | Answer the title question explicitly and with nuance; close every planted loop; one practical or reflective takeaway | explicit answers in 18/20 |
| 7. Outro | < 1 % | 15–40 | Ask for opinions on one specific question; brief sign-off in the user's own words | outro formula 20/20 (do not copy his) |
Optional: one mid-video CTA (≈ 40–60 words) between 25–55 % of the script, only if the user wants it; never invent a sponsor or giveaway.

## Quality bar for each section
- Every section starts from a question the viewer would actually ask at that moment.
- Every number is concrete (per day, per person, compared with something familiar) and sourced in the research notes.
- Every mechanism gets one original everyday analogy (Syrian life: الحارة، البقالية، السرفيس، الجامعة، المطبخ، العزيمة، الكهربا والأمبيرات…), chosen for accuracy, not decoration.
- At least one honest limit per script ("هون الدليل ضعيف", "ما حدا بيعرف لهلّق").
- Humor: 1–2 lines after a fact or at a transition; drop it in grave passages.

## Script file format (keeps the word count honest)
Write spoken voiceover as plain lines. Put everything non-spoken where the counter ignores it:
```
# 1. الافتتاحية                         ← heading (ignored)
[لقطة: صورة البرّاد السخن]               ← stage direction (ignored)
تخيّل تفوت عالسوبرماركت الصبح…          ← spoken (counted)
{مصدر: AP 2026-10-13}                    ← editor note (ignored)
> ملاحظة: تحقق من الرقم قبل التسجيل      ← note line (ignored)
```
Keep sources in a separate "مصادر" section or a notes file, not inside spoken lines.

## Workflow when writing a chosen topic
1. Re-check the topic's freshness and Arabic coverage (it may have changed since ideation).
2. Research: primary sources first; record each claim with source + date in research notes.
3. Outline with the blueprint (beats, loops planted/closed, twist, verdict).
4. Draft in Syrian per `syrian-voice.md` and the register targets in `language-profile.md`.
5. Silent read-aloud pass; fix translated/robotic/breathless lines.
6. Count: `python scripts/word_count.py script.md --target 4172 --wpm 150.55`. Range 4,172 ± 200 is fine (user preference, 2026-11-03). The user's approved method (see `approved-strategy.md`): write the complete draft in the v1 architecture, then deepen the existing sections with real explanation until the script is in range. Use another analogy, a voiced objection, both sides, a key term explained, or a planted detail that pays off. No repetition, recaps or random filler. The v1 architecture in `approved-strategy.md` overrides the generic table above when they differ.
7. Final fact check after rewriting; report: target count, verified actual count, estimated runtime range (stated wpm), open factual uncertainties.
