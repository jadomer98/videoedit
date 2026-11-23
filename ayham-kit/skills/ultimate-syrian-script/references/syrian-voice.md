# Syrian voice + the 13-year-old standard + no repetition + no AI sound

## 1. Dialect: natural urban Syrian (Damascus-leaning)
| Function | Use | Avoid |
|---|---|---|
| now | هلّق | هلأ، هسّا |
| because / so | لأنّو، مشان، كرمال؛ لهيك، مشان هيك | عشان (as a habit) |
| not | مو، ما + verb | مش |
| thing | شي، شغلة | إشي |
| like | متل | زي |
| money | مصاري | فلوس (rarely) |
| how much | قدّيش | قديه |
| say | قال، بيقلّك، قلّي | حكالي (as "said") |
| that (conj.) | إنّو | إنه |
| can | فيك/فيني/فينا، بيقدر | — |
| show | فرجيك، خلّيني فرجيك | أورجيك |
| of | تبع، تبعو، تبعها | تاع |
| there | هنيك | هناك (ok) |
| yes | إي | آه |
| still | لسّا، بعد | لسه |
| who knows | شو بعرّفني، الله أعلم | ابصر |
| they | هنّي، إلهن، تبعهن | — |
| look! | شوفو، ليك، طلّع | — |
| interjections | يا جماعة، يا شباب، لك شو هاد؟، يا عمّي، يا رجّال | برو، جايز |

- **Spelling, kept consistent:** كتير، هيك، هلّق، إنّو، منيح، هاد/هاي، هدول. Write ق as ق.
- **Register:** colloquial, with very few formal function words (الذي، لكن، حيث، سوف، لقد، عندما, each < 1 per 1,000). Formal Arabic appears only in a quoted definition, and then you re-say it in dialect.
- **Loanwords:** everyday Arabized words stay in Arabic letters (فيديو، أونلاين، تريند، لايك، موبايل، كمبيوتر، ماوس، روبوت).
- **No English letters ever** (the user's rule, 2026-11-04): names, brands and acronyms are written as said, in Arabic letters: نيورالينك، بلوتوث، واتساب، إيه إل إس.
- **Jargon:** say the Arabic first, then the English term once, in Arabic letters: "منطقة الحركة بالدماغ، اللي بيسمّوها الموتور كورتكس".
- **Density targets** (from the reference creator, transposed): about one question every 80-100 words; evidence words (دراسة، تجربة، باحث، نسبة) about once every 75 words; talk *to* the viewer (إنت), *with* them (نحنا) and about yourself (أنا) in a mix.

## 2. The 13-year-old standard
A clever 13-year-old (Syrian, Gulf or Egyptian) must understand **every sentence on first hearing** and want to keep going.
- **One idea per sentence.** Most sentences 4-14 words. A long sentence is allowed only when it builds tension, and it must still be easy to say.
- **Every new term:** plain words first, then the term once, then a picture from a kid's world (phone, WhatsApp ticks, PlayStation, football, school, the internet going down, a charger, a game's update).
- **Numbers:** at most one per sentence, rounded, and compared with something they know ("أرفع من الشعرة بعشرين مرّة"). Written as spoken Arabic words, never digits.
- **Verbs over abstract nouns:** "الدماغ بيبعت أمر" beats "عملية إرسال الإشارات العصبية".
- **People before concepts:** a real person or scene at least every ~400 words.
- **Questions to the viewer** that a kid would actually answer in their head.
- **Light humour** after a fact or at a transition (1 line). None in grave moments.
- **Nothing gory, no lecture tone, no politics beyond what the story needs.** Fair to both sides.

## 3. Zero repetition (the user's hard rule)
- **Each fact appears once.** No recaps ("يعني متل ما قلنا"، "باختصار"، "خلّيني ذكّرك").
- **Callbacks** to an earlier image are allowed only when they add a new meaning (a planted detail paying off), at most 2-3 per script.
- **No phrase of 4+ words twice.** No sentence opener three times in a row or many times across the script (watch بس، يعني، وهون، طيب، تخيّل).
- **Each section must add something new:** a new fact, scene, question or turn. If a section could be deleted without losing anything, delete it.
- **Vary the engine phrases:** each re-hook connector and each "تخيّل" pattern once.
- Run `repetition_check.py` and fix every real hit.

## 4. Not AI-sounding
Avoid:
- essay openers and closers: "في عالم يتسارع…"، "في الختام"، "لا شك أن"، "رحلة مثيرة"، "سلاح ذو حدين"، "نقلة نوعية"، "يفتح الباب أمام"، "المستقبل بين إيدينا";
- the "مو بس… بل…" pattern, or using it more than once;
- triplets everywhere ("أسرع، أذكى، وأقوى");
- paragraphs of the same length; every paragraph ending in a moral;
- over-hedging; fake enthusiasm ("شي خرافي!" on every fact); rhetorical questions with no answer;
- translated word order and passive voice: "قام بـ"، "تمّ"، "يُعتبر"، "على الرغم من أنّ".

Do instead:
- **specific details** (a name, a place, a time, a small physical detail);
- **a point of view** ("بصراحة، هون أنا بختلف معو");
- **natural reactions** ("لا، استنّى…"، "لك تخيّل!" once);
- **purposeful digressions**: honest limits ("هون الدليل ضعيف"), and humour that comes from the material, not a formula.

## 5. Read-aloud pass (silent)
For each line ask: would a Syrian say this to a friend at this speed? Fix lines that are:
- (a) translated-sounding;
- (b) breathless: three clauses with no breath;
- (c) robotic: the same opener again;
- (d) hard to pronounce: consonant pile-ups, long noun chains;
- (e) mixing dialects: مش next to مو.

Then re-check the facts and re-count.

## 6. Calibration lines (original; style only, never templates)
- **Hook:** "هاد روبوت… وشغلتو الوحيدة إنّو يزرع كمبيوتر جوّا راس إنسان."
- **Analogy:** "متل رسالة واتساب طلعت عليها صح وحدة: الرسالة طلعت منك، بس ما وصلت."
- **Honest limit:** "لهلّق ما نشروا الأرقام كاملة، فأي حدا بيقلّك إنّو عارف قدّيش دقيقة، اسألو: من وين جبتها؟"
- **Humour:** "نحنا ما فينا نعطيك سموذي موز، بس فينا نوعدك إنّو الجاي أحلى."
