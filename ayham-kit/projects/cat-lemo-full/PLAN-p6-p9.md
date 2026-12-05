# Cat video · PLAN p6–p9 (planned 2026-11-23 in one chat; build each part with a helper agent)

Rules: memory `cat-broll-rules` (all of them). Facts: `p6/FACTS.md` … `p9/FACTS.md`. Every cue below is written «CapCut word»@exact-start (resolved by `tools/planres.py` from words.json; CapCut spelling for matching, the CORRECTED word goes on screen, see each FACTS file). Every start of every element = a cue. Only ends may run on.

**Shot codes:** FACE = his face window (zoom keys: punch/push, as p4/p5). LIVE = real footage/photo/doc built live in the studio (cutlive + draw), each with a different TREATMENT inside the part. ANIM = rendered block in the part's styles (engine + `st_<style>.js`). DOC = /paper-desk or /headline (gavana favourites; exempt from no-repeat, real documents only). BURST = one object through 7 renderers, vertical wipes.
**Mix target:** 60–65 % B-roll per part (p9 ≈ 45 %, it is the closing talk). If a part comes out above 65 %, shorten the windows marked (✂) first.
**Names / years on face windows:** listed per part; name-card.js / year-behind.js / backdrop-word, bound to word ids, ≥ 2.5 s.

## Styles for the whole rest of the video (none used before in the cat video; add to used-styles.json when placed)
| Part | Styles (each built from its Lemo STYLE.md via `find-style.py --sections <style>`) | Burst renderers (7) |
|---|---|---|
| p6 | **satellite-briefing** (lead), **microscope**, **ink-wash**, **telestrator** | stained-glass, ukiyoe, low-poly, origami, pixel-art, silkscreen-poster, crystal-glass |
| p7 | **kino-montage** (lead), **one-bit-dither**, **one-line**, **silent-film** | art-deco, bauhaus-shapes, risograph, scratch-film, pictogram, hd-2d, pen-plotter |
| p8 | **vintage-collage**, **tilt-shift**, **impasto**, **swiss-motion** | gilded-illumination, watercolor, neon-tubes, claymation, halftone (dossier), lidar-survey, colored-pencil |
| p9 | callbacks only: each file returns in ITS part's style (approved in the original plan); new treatment: contact sheet | — |

Real-footage TREATMENTS (no repeat inside a part; never two "clip + grade + headline" in a row):
p6: split screen · map with video inset · triptych · film strip · old CRT TV · torn-paper reveal · magnifier over a document · duotone + rotoscope line · rain-window mask.
p7: torn-paper reveal (book page) · magnifier · film strip · word cut-out mask · split screen · duotone + rotoscope · map with two insets · keyhole.
p8: phone screen · map with video inset · keyhole · slide-projector frame · split screen · word cut-out mask.

---------------------------------------------------------------------------------------------------

## p6 · Operation Popeye · 1101.52–1364.76
**MIX CUTS (do these; table sums to 70 %, target ≈ 64 %):** #9 M1 → FACE (the FACE of #10 then starts at «تلقيح»; microscope keeps only M2); #18 I2 → FACE; #31 L8 → FACE. Result ≈ 161/255 s = 63 %.
**Remove first (old rejected p6):** blocks x_e2vb0j p6_b0, x_6qwnun p6_b1, x_613u28 p6_b2, x_wylmig p6_b3, x_xo2dql p6_b4; live clips x_bmji5e M1, x_ekdwa6 M2, x_p3nvxi M3, x_4n5rbi M4, x_95k6pr M5, x_zdskdu M7, x_4h3tra M8; draws x_bvh29m M1, x_20lfog M2, x_yluny4 M3, x_jqo0q0 M4, x_e5vhe1 M5; old zoom keys on face clips in the range. Delete old `parts/p6.js` content, `p6/live.json`, `p6/draws/m*.js` (keep p6/picked.json: stock checked OK, except 30235 = Texas capitol, don't use).
**Names/years:** «فينسنت»@1165.13 name card فينسنت شيفر / كيميائي، مختبر جنرال إلكتريك · «1,971»@1272.61 → 1971 behind · «1,977»@1321.21 → 1977 behind · backdrop-word «فيتنام» at «لبنان»@1121.32 (CapCut misheard; audio says فيتنام).

| # | Window | He says | Shot | Sources |
|---|---|---|---|---|
| 1 | 1101.52 → «خيالية»@1108.05 | إذا سمعت حدا… قصة خيالية | FACE, slow push | — |
| 2 | «خيالية»@1108.05 → «اصلا»@1117.34 | تتحكم بكل الجو بكبسة زر / بغيوم موجودة | LIVE L1 **split screen**: left a drawn big switch over a clear sky (the fantasy, lands «بكبسة»@1111.17), right real storm clouds 291622 (lands «بغيوم»@1115.64); left half dims on «موجودة»@1116.78 | stock 291622 |
| 3 | «اصلا»@1117.34 → «القوات»@1121.98 | والفرق بين الاتنين مهم… بحرب فيتنام | FACE + backdrop «فيتنام» on «لبنان»@1121.32 | audio check |
| 4 | «القوات»@1121.98 → «كل»@1135.69 | القوات الأمريكية… طرق الإمداد… الشاحنات والشنوط والأكل والسلاح | ANIM satellite-briefing S1: Indochina from orbit, the trail network (Laos panhandle) draws on «طرق»@1128.21; jungle canopy on «غابات»@1131.08; four supply icons pin on «الشاحنات»@1132.38 «والشنوط»@1133.04 «والاكل»@1133.94 «والسلاح»@1134.54 | trail route from the 1974 hearing charts 4–11 + Natural Earth |
| 5 | «كل»@1135.69 → «الطريق»@1139.01 | كل هالشبكة… مو مهمة بسيطة | FACE, punch «بسيطة»@1137.90 | — |
| 6 | «الطريق»@1139.01 → «المطر»@1144.83 | الطريق اللي بتتعطل… بديل… بكرة | LIVE L2 **map with video inset**: S1's map holds; an inset of jungle aerial 191354 opens on the trail; a red road cut on «بتتعطل»@1139.65, a bypass draws on «بديل»@1143.13 (✂) | stock 191354 |
| 7 | «المطر»@1144.83 → «وهون»@1151.77 | المطر… الوحل وارتفاع المي وصعوبة مرور الشاحنات | LIVE L3 **triptych**: «الوحل»@1147.83 143788 · «وارتفاع»@1148.59 302862 · «وصعوبة»@1149.76 217279 | stock |
| 8 | «وهون»@1151.77 → «تلقيح»@1160.94 | وهون إجت الفكرة… ليش ما نحاول نطوّل مدته… تجارب على تقنية | FACE, punch «ليش»@1155.53 | — |
| 9 | «تلقيح»@1160.94 → «شفر»@1165.77 | تلقيح السحب | ANIM microscope M1: a supercooled droplet field under a microscope reticle, title-free; drop count grows (✂) | NYT 1972 explainer |
| 10 | «شفر»@1165.77 → «الجليد»@1167.57 | الكيميائي فينسنت شيفر | FACE + name card (at «فينسنت»@1165.13; the name card starts on «فينسنت» even though the FACE window starts later: start the FACE at «فينسنت» and M1 ends there) | FACTS |
| 11 | «الجليد»@1167.57 → «بس»@1183.67 | الجليد الجاف… بلورات الجليد… تدخل مواد معينة بسحابة… ينزل المطر | ANIM microscope M2: dry-ice pellet drops in on «الجليد»; hexagonal crystals bloom on «بلورات»@1170.64; silver-iodide lattice (similar to ice) on «مواد»@1176.07; crystals grow heavy and fall on «ينزل»@1182.27. One small source line: Schaefer, GE, 13 Nov 1946 | FACTS (NYT 1972 quote) |
| 12 | «بس»@1183.67 → «برنامج»@1191.69 | بس لازم تكون الظروف مناسبة… ما فيك تطلب غيمة ومطر على مزاجك | FACE, push | — |
| 13 | «برنامج»@1191.69 → «مواد»@1204.13 | برنامج سري… عملية بوباي… اختبارات بلشت بالستينات… لحد بداية السبعينيات… طائرات كانت تطلع | ANIM satellite-briefing S2: «بوباي»@1194.60 brings the code name as a typed briefing line (Arabic: «عملية بوباي»); test zone Laos panhandle on «اختبارات»@1195.30 (Oct 1966); timeline ticks 20 Mar 1967 → 5 Jul 1972 on «بالستينات»@1196.32 and «السبعينيات»@1201.26; aircraft tracks from Udorn on «طائرات»@1202.27 (2× WC-130 + 1× RF-4C per day) | Source A p.96 |
| 14 | «مواد»@1204.13 → «طرق»@1210.95 | مع مواد تلقيح للسحب منها يوديد الفضة… زيادة المطر | LIVE L4 **film strip**: real USAF photo of a WC-130 (Commons, PD) + plane-in-clouds 15271 + 374283 run through a film strip; «يديد»@1206.17 shows the label «يوديد الفضة» flat in Arabic | Commons WC-130 (USAF PD), stock |
| 15 | «طرق»@1210.95 → «تخيل»@1218.42 | طرق الإمداد… يضل الأرض وحل… الشاحنات والمؤن | ANIM ink-wash I1: brush road, rain strokes; ink bleeds into mud on «وحل»@1214.56; truck silhouette sinks on «الشاحنات»@1216.28 | — |
| 16 | «تخيل»@1218.42 → «بس»@1228.13 | تخيل الخطة… توقف شاحنة وحدة؟… الطريق كله أقل قابلية | ANIM+LIVE telestrator T1 over military truck footage 217278: a chalk circle around one truck on «شاحنة»@1222.32, crossed out; then the whole road gets a hatch line on «الطريق»@1224.49 / «كله»@1224.97 | stock 217278 |
| 17 | «بس»@1228.13 → «المنطقة»@1236.77 | بس لما نقول إن العملية حقيقية… قياس آثارها صعب | FACE | — |
| 18 | «المنطقة»@1236.77 → «قد»@1240.10 | المنطقة بتمطر طبيعيًا، فكيف بتعرف | ANIM ink-wash I2: monsoon rain in ink; only a few drops carry a red tint, unclear which (✂) | — |
| 19 | «قد»@1240.10 → «لهيك»@1254.25 | قد إيش زاد بسبب التدخل؟ حتى الوثائق الحكومية… شكوك وأسئلة عن الفعالية | DOC P1 /paper-desk: the real 1974 hearing page (Source A PDF p.106 scan) lands on «التدخل»@1244.28; red underline on "up to 30 percent above that predicted" on «الفعالية»@1251.37? (use «الوثائق»@1245.46 for the second page = cover line "[Top Secret hearing held on March 20, 1974; made public on May 19, 1974]") | Source A |
| 20 | «لهيك»@1254.25 → «انه»@1261.21 | عبارة "سيطروا على الطقس" مو صحيحة 100%… الشي اللي ما عليه نفس الغموض | BURST: one storm cloud through the 7 renderers, a wipe on each of «سيطروا»@1254.98 «الطقس»@1255.58 «عبارة»@1256.23 «كثير»@1257.00 «صحيحة»@1257.64 «100»@1258.12 (struck through) «الغموض»@1260.12 | — |
| 21 | «انه»@1261.21 → «بلش»@1270.49 | الشي اللي ما عليه غموض… محاولات عسكرية… كانت سرية… وبعد آلاف الطلعات | FACE + backdrop «سرية» on «سرية»@1265.89; on «الاف»@1267.24 a small flat counter beside him: 2,602 طلعة · 47,409 خرطوشة (source: Nature 1974) | FACTS |
| 22 | «1,971»@1272.61 → «تقارير»@1275.53 | بعام 1971 | FACE + 1971 behind him | — |
| 23 | «تقارير»@1275.53 → «نيويورك»@1280.97 | طلعت تقارير صحفية عن استخدام تعديل الطقس بالحرب | LIVE L5 **old CRT TV**: rain-window footage 28236 on a 1970s TV; the Anderson line types in English small + Arabic: «اللي عندهم تصريح سري للغاية بس كانوا بيعرفوا» on «تعديل»@1277.43 | Anderson, March 1971 (Source B) |
| 24 | «نيويورك»@1280.97 → «بالكونجرس»@1288.10 | نشرت نيويورك تايمز تحقيق عن صنع المطر كسلاح | DOC H1 /headline: NYT 3 July 1972 (typeset, no logo): headline "Rainmaking Is Used As Weapon by U.S." pushes in on «تحقيق»@1282.29; highlight the lead line on «كسلاح»@1285.45 | Source B p.16 |
| 25 | «بالكونجرس»@1288.10 → «تصريحات»@1292.51 | أسئلة بالكونجرس… مسؤولين ما كانوا مطلعين | LIVE L6 **torn-paper reveal**: the headline tears away to a US Capitol (Washington) clip/photo | new stock (NOT 30235) |
| 26 | «تصريحات»@1292.51 → «هون»@1302.33 | تصريحات حكومية سابقة أنكرت… بعدين إقرار رسمي وجلسات نقاش | DOC P2 /paper-desk: card with Laird, 18 April 1972: "We have never engaged in that type of activity over North Vietnam." on «انكرت»@1295.10; Laird's letter 28 Jan 1974 (scan p.112) lands on «اقرار»@1298.58; hearing cover on «وجلسات»@1300.53 | Sources A, B |
| 27 | «هون»@1302.33 → «المطر»@1312.61 | هون القلق… مين بيضمن حدود الضرر | FACE, punch «حدود»@1311.30 | — |
| 28 | «المطر»@1312.61 → «دهك»@1320.38 | المطر ما بيوقف عند لوحة… حدود دولة… الأرض الزراعية | ANIM ink-wash I3: an ink cloud drifts across a brushed border line on «حدود»@1315.38; rice paddies get wet on «الزراعية»@1316.89 | — |
| 29 | «دهك»@1320.38 → «دولية»@1325.26 | لهيك بعام 1977 انفتح باب التوقيع | FACE + 1977 behind him on «1,977»@1321.21 | ENMOD |
| 30 | «دولية»@1325.26 → «اما»@1336.67 | اتفاقية دولية تمنع… واسعة الانتشار أو طويلة الأمد أو شديدة | LIVE L7 **magnifier over a document**: ENMOD Article I (real text, Geneva 18 May 1977) on a desk; the loupe lands on "widespread" «واسعة»@1332.68, "long-lasting" «طويلة»@1334.19, "severe" «شديدة»@1335.90 with the Arabic word under each | ENMOD Art. I |
| 31 | «اما»@1336.67 → «فالقصة»@1344.66 | أما تلقيح السحب لأغراض مدنية فما اختفى… أبحاث ونقاشات | LIVE L8 **duotone + rotoscope line**: clouds timelapse 190332, a hand line traces the cloud edge on «مدنية»@1338.91 (✂) | stock 190332 |
| 32 | «فالقصة»@1344.66 → «زيادة»@1351.87 | القصة الحقيقية مو إنه حدا عنده ريموت للشتا والصيف | FACE | — |
| 33 | «زيادة»@1351.87 → «الجاية»@1357.77 | زيادة المطر بالحرب كانت موجودة… بس المطر ممكن يخبّي طريق | LIVE L9 **rain-window mask**: rain on glass 28236 (if used in L5, use 1844 + window frame) and through the wet glass a dark office corridor = bridge to p7 | stock |
| 34 | «الجاية»@1357.77 → 1364.76 | القصة الجاية عن منظمة… من جوا المكاتب | FACE, slow push into the card | — |

**BUILT 2026-11-23 (helper agent):** placed on the timeline, cuelint clean, 7 blocks + 8 live files + 16 live draws + 63 zoom keys.
- Blocks: x_iqs3i3 p6_b0 S1 satellite (1124.16) · x_a8pcu3 p6_b1 microscope (1168.12) · x_hek5kc p6_b2 S2 satellite (1191.68) · x_xirjds p6_b3 ink-wash I1 (1210.96) · x_isa44b p6_b4 /paper-desk P1 + style burst (1240.08–1261.20) · x_gorogn p6_b5 /paper-desk P2 (1292.52) · x_w8zoed p6_b6 ink-wash I3 (1312.6).
- Live files (muted 1080p): x_48ghov L1 split · x_xo4fz4 L2 map+inset · x_4uqpir L3 triptych (a_live_p6_l3_v2) · x_ey0z9x L4 film strip · x_xlfbbs T1 telestrator (a_live_p6_t1_v2) · x_tg08bh L5 CRT TV · x_alkegr L6 torn paper · x_rhm0fe L9 rain window.
- Live draws: x_axauh3 L1 · x_uw5b3b L2 · x_1l9zq9 L3 · x_wil4zf L4 · x_ogyfoy T1 · x_d0n4ev L5 · x_rphppx H1 /headline NYT · x_ecg2ah L6 · x_eabtbv L7 ENMOD magnifier · x_2y22es L9.
- Face items: x_6bfi3t «فيتنام» behind (1121.32) · x_lzv6nk name فينسنت شيفر (1165.12) · x_abyhmx «سرّية» behind (1265.88) · x_n7f6sd sortie counter 2,602 / 47,409 (1267.24) · x_qfu2r9 1971 behind (1272.6) · x_yofypa 1977 behind (1321.2). All 6 had landed 1 frame late → moved −1 frame, dur restored.
- Deviations: FACE #3 runs to «مشكلة»1124.16 (S1 starts there) so «فيتنام» holds 2.8 s; name card window: microscope starts at «الجاف»1168.12 (card holds 3.0 s); P1/P2 /paper-desk rendered in the engine (the studio draw can't show images; they use the real hearing scans); L6 reveals the 1972 Senate hearing cover instead of a Capitol photo (Statue of Freedom + visitors); L9 uses 28236 (rain) over a Pixabay corridor photo, L5 TV shows 278750 storm clouds; L3 truck panel cropped below the cab, T1 freeze windows tinted (people in the cab).
- Mix: 158.7 / 263.2 s = 60 % B-roll (live/doc 61 %, animated 39 %). Code: parts/p6.js, st_satbrief.js, st_microscope.js, st_inkwash.js, st_telestrator.js, p6/live.json, p6/draws/, p6/cutcomp.py (composite live files), p6/live_prev_p6.js; stills stills/p6/.

---------------------------------------------------------------------------------------------------

## p7 · Operation Snow White · 1367.76–1710.48
**MIX CUTS (do these; table sums to 78 %, target ≈ 65 %):** #6 R3 → FACE; #19 R6 → FACE; #25 O3 → FACE; #3 K1 starts at «الانتقادات» (FACE before it); #12 D2 starts at «ومع» (FACE before it); #22 F1 starts at «1,976» (FACE before it); #10 R5 ends at «ممكن» after «الملف» (FACE after it); #28 F2 starts at «حكم» (FACE before it). Result ≈ 219/336 s = 65 %. Snap the new edges with planres/cuelint.
**Remove first:** old stock in range: broll_last10_01…19 (x_ifewu9, x_6fdnoa, x_kc87ic, x_414fdk, x_vm62zr, x_m2e6kc, x_j7mde4, x_8p0fwu, x_3of9cy, x_cmnytq, x_3ofgxh, x_yowqto, x_rn2o1t) and stock28_01…10 (x_fmis3r, x_60l2ku, x_7hvt4d, x_vn809u, x_81826x, x_rhvpnf, x_50iqwo, x_ej0us0, x_4cgtb5, x_jeo5xy), plus their zoom keys if any. Add their source ids to used_broll.json only if reused (don't reuse).
**Names/years:** «الون»@1379.53 → ل. رون هابرد / مؤسس الساينتولوجي · «ماريس»@1502.59 → ماري سو هابرد / زوجة المؤسس، الرجل الثاني بالمنظمة · «بوليت»@1539.54 → بوليت كوبر / كاتبة وصحفية · backdrop «مكتب الحارس» on «مكتب»@1498.50. (1976 and 1977 fall in B-roll: shown inside the shots.)
**No women on screen** (Mary Sue Hubbard, Paulette Cooper: text only).

| # | Window | He says | Shot | Sources |
|---|---|---|---|---|
| 1 | 1367.76 → «الساينتولوجي»@1374.52 | الاسم بينذكّر بقصة أطفال… أبعد شي عن قصة أطفال | LIVE R1 **torn-paper reveal**: Grimm 1812 «Sneewittchen» first-edition page (Commons) pushes in on «اطفال»@1369.68; tears on «ابعد»@1372.17 to a dark row of filing cabinets (stock) | Grimm 1812 |
| 2 | «الساينتولوجي»@1374.52 → «وجزبة»@1388.03 | الساينتولوجي منظمة دينية أسّسها ل. رون هابرد… طريق بيساعد الشخص يفهم نفسه | FACE + name card on «الون»@1379.53 | FACTS |
| 3 | «وجزبة»@1388.03 → «الاعفاء»@1406.22 | جذبت أتباع… مع توسعها كترت الانتقادات… جهات حكومية صارت تدقق بوضعها المالي | ANIM kino-montage K1: red diagonal wedge grows on «اتباع»@1388.95; black counter-wedges on «الانتقادات»@1392.16; typeset block «جهات حكومية» slams on «حكومية»@1399.13; «المالي»@1401.95 | — |
| 4 | «الاعفاء»@1406.22 → «خلافات»@1416.51 | الإعفاء الضريبي: جهة دينية غير ربحية ولا في مصاري ومصالح | LIVE R2 **magnifier**: tax-form / ledger stock under a loupe; loupe lands on «الضريبي»@1406.85 and «مصاري»@1412.29 | stock |
| 5 | «خلافات»@1416.51 → «محامين»@1428.70 | خلافات ضريبية… هابرد كان بيعتبر إنه في استهداف إله | FACE, punch «استهداف»@1424.25 | — |
| 6 | «محامين»@1428.70 → «بالسبعينيات»@1432.16 | محامين واعتراضات وحملات علاقات عامة | LIVE R3 **film strip**: 3 frames land on «محامين» / «واعتراضات»@1429.30 / «وحملات»@1430.21 (court steps, microphones, typewriter — men only) (✂) | stock |
| 7 | «بالسبعينيات»@1432.16 → «اختراق»@1446.93 | بس بالسبعينيات مسار مختلف تمامًا: عملية سنو وايت… سجلات… التخلص من المعلومات | LIVE R4 **word cut-out mask**: «سنو وايت» huge cut-out on «سنو»@1436.26, a night office corridor + a drawer of files opening inside the letters; «سجلات»@1438.46 | stock |
| 8 | «اختراق»@1446.93 → «بعض»@1463.84 | اختراق لمكاتب حكومية وسرقة وثائق… مصلحة الضرائب ووزارة العدل… الملف اللي بدها تعرف شو مكتوب فيه | ANIM kino-montage K2: photo cut-outs of the IRS HQ and the DOJ (RFK) building (Commons), red diagonals pierce them on «اختراق»; «الضرائب»@1454.49; «العدل»@1456.18; one file pulled out on «الملف»@1458.38. Small data line: «136 جهة حكومية وسفارة» | FACTS |
| 9 | «بعض»@1463.84 → «تخيل»@1480.14 | بعض المشاركين وصلوا لجوا عبر وظائف… وسائل دخول غير قانونية… توصل للمعلومة | ANIM one-bit-dither D1: 1-bit photocopier: a light bar scans pages on «وظائف»@1466.12 (label «كاتب طابعة بمصلحة الضرائب»); a forged ID card + lock pick on «غير»@1469.35; stack grows to 20 inches (51 cm) on «للمعلومة»@1476.14 with a ruler | FACTS (Dec 1974) |
| 10 | «تخيل»@1480.14 → «الزراعة»@1494.66 | فيك تطعن بقرار قدام المحكمة… بس لما تدخل على المكتب وتسرق ورقة… ما يعرف أصلًا | LIVE R5 **split screen**: left courtroom (public) on «المحكمة»@1482.71; right a dark office door + hand on a file on «المكتب»@1486.31 / «وتسرق»@1486.63 | stock (men only) |
| 11 | «الزراعة»@1494.66 → «العملية»@1505.99 | الذراع اللي تولّت العملية: مكتب الحارس… ماري سو هابرد | FACE + backdrop «مكتب الحارس» on «مكتب»@1498.50 + name card on «ماريس»@1502.59 | FACTS |
| 12 | «العملية»@1505.99 → «وهون»@1520.45 | العملية امتدت… إخفاء الأدلة وعرقلة التحقيقات… كل خطوة لإزالة معلومة… معلومات جديدة | ANIM one-bit-dither D2: each removed page spawns two new memos (dithered copies multiplying) from «لازالة»@1514.90 to «جديدة»@1518.17 | — |
| 13 | «وهون»@1520.45 → «المراسلات»@1527.21 | وهون المفارقة… خطط وتعليمات ومراسلات | FACE, punch «المفارقة»@1520.97 | — |
| 14 | «المراسلات»@1527.21 → «بس»@1532.48 | المراسلات بتصير المشكلة أكبر من الملف | DOC P1 /paper-desk: Mary Sue Hubbard's 1975 instruction line "use any method at our disposal to win the battle and gain our non-profit (tax) status" lands on «المراسلات»; red underline on «اكبر»@1529.31 | FACTS (Stipulation 1979) |
| 15 | «بس»@1532.48 → «بكتاب»@1542.77 | الاستهداف ما كان محصور بالمؤسسات… بوليت كوبر | FACE + name card on «بوليت»@1539.54 | — |
| 16 | «بكتاب»@1542.77 → «تعرضت»@1549.91 | بكتاب اسمه فضيحة الساينتولوجي… بحسب شهادتها ووثائق | ANIM one-line O1: one continuous line draws a 1971 paperback; title "The Scandal of Scientology" + «فضيحة الساينتولوجي، 1971» writes on «فضيحة»@1544.34 | FACTS |
| 17 | «تعرضت»@1549.91 → «فكر»@1571.29 | دعاوى ومضايقات… محاولة لتلفيق تهديدات… ورق عليه بصماتها… رسائل تهديد… هي اللي بعتتها | ANIM one-line O2: line draws court papers «لتعاوي»@1550.51, a phone «ومضايقات»@1551.24; stolen stationery «الورق»@1562.82; a fingerprint whorl «بصمات»@1563.81; a typed threat letter «تهديد»@1565.60; envelope sent «بعتته»@1570.53. Dates in small type: Dec 1972 | FACTS |
| 18 | «فكر»@1571.29 → «ورقة»@1574.48 | فكّر بالورطة… إنت عم تقول إنك بريء | FACE | — |
| 19 | «ورقة»@1574.48 → «يقدم»@1578.51 | قدامك ورقة عليها بصمتك ورسالة تهديد | LIVE R6 **duotone + rotoscope**: fingerprint macro stock, a hand line traces the ridges on «بصمتك»@1575.36 (✂) | stock |
| 20 | «يقدم»@1578.51 → «كوبر»@1585.39 | طرف تاني بيقدم حاله كضحية… مو مقنعة كتير | FACE | — |
| 21 | «كوبر»@1585.39 → «وهون»@1593.65 | كوبر واجهت اتهامات وخطر ملاحقة… انكشف جزء أوسع | DOC P2 /paper-desk: typed docket card "The United States of America vs. Paulette Marcia Cooper" lands on «اتهامات»@1586.59 · «17 أيار 1973 اتهام» · on «انكشف»@1590.02: «16 أيلول 1975: إسقاط الدعوى» | FACTS |
| 22 | «وهون»@1593.65 → «وبالف»@1614.98 | بنرجع لعملية الاختراق: بعام 1976 انكشف شخصين داخل مبنى قضائي بواشنطن بأوراق دخول مزورة… تحقيق وصل لشبكة أكبر | ANIM silent-film F1: intertitle «واشنطن · 11 حزيران 1976» on «1,976»@1598.17; two male silhouettes in a courthouse corridor on «شخصين»@1601.73; a forged ID close-up on «مزورة»@1608.89; iris-out to a network of dots on «لشبكة»@1613.37 | FACTS |
| 23 | «وبالف»@1614.98 → «وانضبطت»@1622.36 | وبـ1977 داهم الـFBI مكاتب الساينتولوجي بواشنطن ولوس أنجلوس | LIVE R7 **map with two insets**: US map; insets open on «بوشنطن»@1620.08 (DC street / 2125 S Street NW photo) and «انجلوس»@1621.27 (LA aerial); «1977» flat on «وبالف» | Commons + stock |
| 24 | «وانضبطت»@1622.36 → «يعني»@1641.89 | انضبطت كميات كبيرة من الوثائق… تعليمات ومراسلات… استهداف منتقدين ومن ضمنهم كوبر | ANIM kino-montage K3: diagonal paper flood; «156 عميل» on «كميات»@1623.43, «21 ساعة»… «شاحنة 16 طن» (each on its own word: «كبيرة»@1624.11, «الوسائل»@1624.75); labels «تعليمات»@1629.53 «مراسلات»@1630.09; a folder «كوبر» pulled out on «كوبر»@1641.18 | FACTS |
| 25 | «يعني»@1641.89 → «القضية»@1650.02 | الورق اللي كان ممكن يدمر سمعة شخص… ورق بيكشف كيف انبنت الخدعة | ANIM one-line O3: the stationery from O2 (left) and a seized memo (right); the line re-draws from one to the other on «بيكشف»@1647.23 (✂) | — |
| 26 | «القضية»@1650.02 → «مارسو»@1664.97 | وصلت لإدانات… ماري سو هابرد… التآمر وسرقة ممتلكات حكومية وعرقلة العدالة | DOC P3 /paper-desk: "United States v. Mary Sue Hubbard et al., Crim. No. 78-401, D.D.C." card on «لادانات»@1651.22; the three charges tick on «التامر»@1658.47 «وسرقة»@1659.27 «وعرقلت»@1661.27; the 1980 memo quote "No building, office, desk, or files was safe from their snooping and prying." on «ملفه»@1664.14 | FACTS |
| 27 | «مارسو»@1664.97 → «ولهيك»@1670.88 | ماري سو حُكم عليها بالسجن، بينما هابرد ما كان ضمن المدانين | FACE + small flat card beside him «5 سنوات · 10,000 $» on «بالسجن»@1666.37 | FACTS |
| 28 | «ولهيك»@1670.88 → «العملية»@1683.93 | لازم نفرق بين الدور المنسوب… وبين حكم جنائي… ابتعد هابرد عن الظهور | ANIM silent-film F2: intertitle «ل. رون هابرد: "شريك متآمر غير متّهم"» on «حكم»@1675.96; small line «حسب الادعاء الفيدرالي» | FACTS |
| 29 | «العملية»@1683.93 → «هون»@1693.68 | العملية ضلت مثال عن منظمة حاولت تتحكم بالمعلومات… اختراق جهات حكومية وإخفاء أدلة | BURST: one paper file folder through the 7 renderers, wipes on «مثال»@1685.38 «منظمة»@1686.18 «تتحكم»@1687.30 «بالمعلومات»@1687.86 «اختراق»@1689.88 «حكومية»@1691.19 «ادلة»@1692.83 | — |
| 30 | «هون»@1693.68 → «مداهمات»@1699.04 | هون ما عم نحكي عن شخص شاف صورة وربطها بصورة | FACE | — |
| 31 | «مداهمات»@1699.04 → «وباقي»@1703.21 | مداهمات ووثائق ومحاكمات وإدانات | ANIM kino-montage K4: four slabs, one per word: «مداهمات» «ووثائق»@1700.00 «ومحاكمات»@1701.06 «وايدانات»@1702.09 | — |
| 32 | «وباقي»@1703.21 → 1710.48 | وباقي الملف الأخير: غابة وتمثال بومة… وسؤال مهم | LIVE R8 **keyhole**: night redwoods through a keyhole on «يغابي»@1705.14; an owl silhouette on «بمويه»@1707.05; FACE from «سؤال»@1708.33 to the card | stock |

---------------------------------------------------------------------------------------------------

## p8 · Bohemian Grove · 1713.48–2029.21
**MIX CUTS (do these; table sums to 68 %, target ≈ 64 %):** #19 I2 → FACE; #29 G6 → FACE. Result ≈ 192/305 s = 63 %.
**Remove first:** stock28_11…20 (x_t5aih2, x_l336i8, x_1gel01, x_w4tegb, x_ag733m, x_8qkeyx, x_ov62sv, x_3abapy, x_m56lkg, x_f1ujfj) and stock29_01…20 (x_ud7bxk, x_abys61, x_jftwwl, x_gqhkj4, x_9l7yz3, x_64lk1h, x_0agutu, x_ic9ck1, x_gejlfl, x_dym2nd, x_jma6is, x_swzedp, x_bxek62, x_rwy49q, x_f1po3o, x_2759ql, x_xw71kx, x_nm0wcr, x_9sqhnt, x_tg8jph) + their zoom keys.
**Names/years:** «1,000»@1752.24 → 1872 behind · «1,989»@1842.89 → 1989 behind · «فيليب»@1846.15 → فيليب وايس / صحفي، مجلة Spy · «ويليام»@1947.49 → ويليام دومهوف / عالم اجتماع · backdrop «إحراق الهموم» on «احراق»@1901.14.

| # | Window | He says | Shot | Sources |
|---|---|---|---|---|
| 1 | 1713.48 → «صورة»@1724.48 | أكيد سمعت… أغنى الناس وأقواهم… بالسر… مين بيحكم… الحروب… العالم | LIVE G1 **phone screen**: a phone feed playing a dark candle-lit room clip (no people/faces); flat words on «بالسر»@1719.06 «يحكم»@1720.42 «الحروب»@1722.11 «العالم»@1723.88 | stock |
| 2 | «صورة»@1724.48 → «مؤسسات»@1728.61 | صورة جذابة بأي قصة غامضة | FACE | — |
| 3 | «مؤسسات»@1728.61 → «وبسة»@1736.64 | مؤسسات وخلافات ومصالح… غرفة واحدة أو اجتماع واحد | ANIM swiss-motion W1: grid of many boxes «مؤسسات» «وخلافات»@1729.33 «ومصالح»@1730.01 collapse into one box on «غرفة»@1732.41; «اجتماع»@1733.38 | — |
| 4 | «وبسة»@1736.64 → «ترجع»@1747.29 | وبوهيميان غروف مكان حقيقي… غابة بشمال كاليفورنيا… تجمع خاص… أصحاب النفوذ | LIVE G2 **map with video inset**: California map, pin Monte Rio; redwood forest clip opens in the inset on «غابة»@1741.57; «النفوس»@1746.25 | stock redwoods + Natural Earth |
| 5 | «ترجع»@1747.29 → «بالبداية»@1755.16 | ترجع القصة لنادي بوهيميان… سان فرانسيسكو… 1872 | FACE + 1872 behind on «1,000»@1752.24 | FACTS |
| 6 | «بالبداية»@1755.16 → «شهرة»@1769.42 | فنانين وكتّاب وموسيقيين… دخل رجال أعمال ومحامين وسياسيين | ANIM vintage-collage V1: PD 1870s San Francisco (Muybridge 1877 panorama) + PD engravings of a writer, painter, musician land on «بالفنانين»@1756.89 «والكتاب»@1757.66 «والموسيقيين»@1758.66; then top hats/briefcases (men) on «رجال»@1763.32 «ومحامون»@1764.24 «وسياسيون»@1765.54 | Commons PD |
| 7 | «شهرة»@1769.42 → «بدا»@1776.11 | ناس عندهم شهرة… مصاري… وصول لمراكز القرار | FACE + three small flat words beside him on «شهرة» «مصاري»@1771.27 «وصول»@1773.06 | — |
| 8 | «بدا»@1776.11 → «كل»@1790.54 | بدأ بفكرة فنية… بأواخر القرن 19 موقع بين أشجار الريدوود… بوهيميان غروف | ANIM vintage-collage V2: a 1899 land-sale clipping (typeset: «1899: النادي يشتري الأرض من ملفن ميكر») on «بواخر»@1782.19; redwood cut-outs rise on «الريد»@1785.82; «2,700 أكر» on «جروف»@1789.85 | FACTS |
| 9 | «كل»@1790.54 → «ومن»@1802.21 | كل صيف مخيّم… حوالي أسبوعين… فعاليات وعروض وحديث | ANIM tilt-shift T1: a miniature camp under giant redwoods (tents, a stage, a lake); calendar strip «منتصف تموز» on «صيف»@1790.82; «أسبوعين»@1794.33; stage lights on «وعروض»@1798.90 | FACTS |
| 10 | «ومن»@1802.21 → «طبيعي»@1810.50 | رؤساء أمريكيين وشخصيات سياسية واقتصادية | DOC P1 /paper-desk: the 1967 Owls Nest photo (Commons; men only; check licence) slides in on «رؤساء»@1805.61 with its real caption names; a 1950 card «آيزنهاور ونيكسون أول لقاء، ضيوف هوفر» on «سياسية»@1808.39 | FACTS |
| 11 | «طبيعي»@1810.50 → «بس»@1815.35 | لما تجتمع أسماء بهالحجم… فضول الناس | FACE | — |
| 12 | «بس»@1815.35 → «المكان»@1823.87 | الدخول مو مفتوح… صحفي ما فيه يشتري بطاقة ويفوت يصوّر… ما فيك تقرر تصير عضو | LIVE G3 **keyhole**: a closed gate / private-road sign seen through a keyhole; «مفتوح»@1816.47; «بطاقة»@1818.58; «عضو»@1823.11 | stock |
| 13 | «المكان»@1823.87 → «فيليب»@1846.15 | قواعد ودعوات وخصوصية… الفراغ يتعبى بالتوقعات… عام 1989 | FACE + 1989 behind on «1,989»@1842.89 | — |
| 14 | «فيليب»@1846.15 → «وقضى»@1849.11 | الصحفي فيليب وايس قدر يدخل للمخيم | FACE + name card | FACTS |
| 15 | «وقضى»@1849.11 → «بس»@1862.14 | قضى حوالي أسبوع… نشر بمجلة سباي تقرير… سياسيين ورجال أعمال… أحاديث | DOC H1 /headline: «Spy · November 1989 · pp. 58–76» + title "Masters of the Universe Go to Camp: Inside the Bohemian Grove" push-in on «سباي»@1852.62; highlight on «تقرير»@1853.23; «7 أيام» on «اسبوع»@1850.31 | FACTS |
| 16 | «بس»@1862.14 → «تخيل»@1866.57 | بس المشهد اللي صار الأشهر… افتتاح المخيم | FACE, punch «الاشهر»@1863.57 | — |
| 17 | «تخيل»@1866.57 → «وعند»@1881.02 | واقف بالغابة بعد ما عتمت… بحيرة… موكب… أثواب وغطا للراس… المشاعل… شي بيشبه التابوت | ANIM impasto I1: thick night oil painting: forest «بالغابة»@1867.37; lake «وحيرة»@1869.49; robed hooded procession «موكب»@1872.37; torches «المشاعل»@1877.80; the bier «التابوت»@1879.97 | FACTS |
| 18 | «وعند»@1881.02 → «المشهد»@1889.86 | وعند البحيرة تمثال بومة… 40 قدم… 12 متر | LIVE G4 **slide-projector frame**: the real Owl Shrine photo (Commons) in a 1960s slide frame, slow push up on «بومة»@1883.07; height bar «40 قدم» on «40»@1885.38, «≈ 12 م» on «12»@1888.17 | FACTS (30 vs 40 ft) |
| 19 | «المشهد»@1889.86 → «هاي»@1898.71 | موسيقى وأصوات وإضاءة وكأنه عرض مسرحي | ANIM impasto I2: stage light shafts through the painted trees on «واضاءة»@1891.98; the scene framed like a theatre on «مسرحي»@1893.41 (✂) | — |
| 20 | «هاي»@1898.71 → «والشي»@1903.21 | هاي المراسم معروفة باسم إحراق الهموم | FACE + backdrop «إحراق الهموم» | FACTS |
| 21 | «والشي»@1903.21 → «والمراسم»@1918.01 | بينحرق دمية بتمثل أعباء الحياة… بيتركوا مسؤولياتهم برّا | ANIM impasto I3: the effigy «دمية»@1904.97 on the pyre, flames rise on «بينحرق»@1903.77…; «مسؤولياتهم»@1911.09 shown as small painted bundles left behind at a gate | FACTS (Dull Care) |
| 22 | «والمراسم»@1918.01 → «وجود»@1933.74 | المراسم موجودة بس اللي بينحرق دمية… ما في دليل على تضحية بشرية… نشر وايس تقريره | FACE (long, push) | — |
| 23 | «وجود»@1933.74 → «ضل»@1939.17 | وجود الأثواب والبومة والنار خلّى القصة تنتشر… مشهد واحد كان كافي | BURST: the owl through the 7 renderers on «الاسواق»@1934.10 «والبومة»@1934.66 «والنار»@1935.22 «تنتشر»@1936.21 «بشهد»@1937.34 «واحد»@1937.90 «كافي»@1938.61 | — |
| 24 | «ضل»@1939.17 → «درسه»@1948.70 | بس وايس مو المصدر الوحيد: الباحث ويليام دومهوف | FACE + name card on «ويليام»@1947.49 | — |
| 25 | «درسه»@1948.70 → «السؤال»@1957.81 | درسه كمساحة اجتماعية للنخبة… أعضائه وفعالياته والروابط | DOC P2 /paper-desk: Domhoff, *The Bohemian Grove and Other Retreats: A Study in Ruling-Class Cohesiveness*, Harper & Row, 1974 (title page typeset) on «درسه»; motto card "Weaving Spiders Come Not Here" on «والروابط»@1953.33 | FACTS |
| 26 | «السؤال»@1957.81 → «اذا»@1980.67 | السؤال الأول… مفهوم وقابل للبحث. السؤال التاني: هل عنا دليل… كل حرب وكل رئيس… وجود مكان وضيوف وطقوس ما بيعطينا الدليل | ANIM swiss-motion W2: two columns «السؤال الأول» on «السؤال»; «قابل للبحث» on «وقابل»@1967.18; «السؤال التاني»@1968.53; «دليل؟» on «دليل»@1970.69; three items «كل حرب»@1973.62 «كل رئيس»@1973.62 «كل حدث»@1973.62 fade; empty box on «الدليل»@1979.25 | — |
| 27 | «اذا»@1980.67 → «وبنفس»@1994.08 | إذا شفت رجال أعمال عم يتعشّوا سوا… شو القرار ومين شارك وشو الدليل | LIVE G5 **split screen**: men dining (no women anywhere) on «يتعشوا»@1982.22; right half three flat lines «القرار»@1989.60 «ومين»@1989.96 «وشو»@1991.18 | stock |
| 28 | «وبنفس»@1994.08 → «كيف»@2004.04 | الخصوصية ما بتمنع الأسئلة… أصحاب مال وسياسة | FACE | — |
| 29 | «كيف»@2004.04 → «الواقعي»@2011.33 | كيف بتنبنى العلاقات ومين عنده فرصة يحضر ومين برّا الباب | LIVE G6 **word cut-out mask**: «برّا الباب» cut-out with a closing heavy wooden gate inside the letters on «برا»@2009.32 (✂) | stock |
| 30 | «الواقعي»@2011.33 → «فبوهيميا»@2016.63 | السؤال الواقعي قوي لحاله | FACE | — |
| 31 | «فبوهيميا»@2016.63 → «تمثال»@2029.21 | بوهيميان غروف حقيقي والضيوف حقيقيين… كل خيوط العالم تنشد من هالغابة… قفزة | ANIM swiss-motion W3: «حقيقي» ✓ on «حقيقي»@2018.18, «حقيقيين» on «حقيقيين»@2019.81; threads from a world grid converge on one dot «خيوط»@2023.61; the threads snap and a gap marked «قفزة» on «قفزة»@2027.17 | — |

---------------------------------------------------------------------------------------------------

## p9 · Ending · 2029.21–2140.48 (≈ 45 % B-roll: it is his closing talk)
**Callbacks:** each file returns for ~2–4 s in ITS part's style (reuse on purpose; the original plan approved «each file returns in its own style»). Build them as one ANIM block E0 of 7 shots using the existing style files (st_xray2, st_keynote, st_pinto/st_blueprint, st_lighttable, p6 satellite, p7 kino, p8 impasto).

| # | Window | He says | Shot |
|---|---|---|---|
| 1 | «تمثال»@2029.21 → «قطة»@2034.65 | ما بيكفي لإثباتها تمثال بومة وكم صورة. وهون نرجع لكل الملفات اللي فتحناها | FACE |
| 2 | «قطة»@2034.65 → «تفسير»@2041.21 | قطة حاطين عليها جهاز تنصّت… آيفون انخفض أداؤه | E0a x-ray cat on «قطة»; E0b keynote phone + battery on «ايفون»@2039.26 |
| 3 | «تفسير»@2041.21 → «سيارة»@2046.39 | بس تفسير اللي صار بدون فرق بين البطارية والشفافية والنية | FACE |
| 4 | «سيارة»@2046.39 → «خيال»@2064.13 | سيارة فيها خطر… الأبحاث عن الأكل… زيادة المطر بالحرب… منظمة وصلت لمكاتب الحكومة… تجمع خاص | E0c Pinto blueprint on «سيارة»; E0d light table letters on «والابحاث»@2052.19; E0e satellite seeding tracks on «لزيادة»@2056.60; E0f kino IRS/DOJ diagonal on «ومنظمة»@2058.29; E0g impasto owl on «وتجمع»@2061.40 |
| 5 | «خيال»@2064.13 → «الصورة»@2071.50 | خيال أكبر من الأدلة. اللي بيجمع هالقصص مو بس السرية | FACE |
| 6 | «الصورة»@2071.50 → «في»@2078.25 | الفرق بين الصورة اللي وصلت للناس بالبداية واللي بان بعدين من الوثائق | LIVE E1 **contact sheet**: 7 frames (one per file) flip from the "rumour" image to the real document on «الوسائل»@2076.36 |
| 7 | «في»@2078.25 → «جملة»@2098.70 | فرق كبير بين إنك تسأل سؤال صعب… أحيانًا تحقيق بيثبت إنه الشك كان بمحله… | FACE (long, slow push) |
| 8 | «جملة»@2098.70 → «يعني»@2105.47 | جملة وحدة تستاهل تضل معك: شو بنعرف وكيف بنعرفه | FACE + backdrop words, one per word: «شو»@2103.17 «بنعرف»@2103.57 «وكيف»@2104.25 «بنعرفه»@2104.73 |
| 9 | «يعني»@2105.47 → «هيك»@2119.37 | شوف الوثيقة… شو مكتوب فعلًا… بشو اعترفت تحديدًا… مين حكم وعلى شو حكم | DOC P1 /paper-desk: three real documents from earlier parts: «الوثيقة»@2109.23 = Laird 1972 quote + 1974 letter (p6); «اعترفت»@2113.58 = Apple's or Ford's real admission (from p3/p4 sources, verbatim); «حكم»@2117.29 = the 1980 sentencing memo (p7) |
| 10 | «هيك»@2119.37 → «اي»@2127.82 | هيك الفضول بيضل موجود… بدون ما نحكي تفاصيل ما بنقدر ندافع عنها. وهلا دورك | FACE |
| 11 | «اي»@2127.82 → «بتحب»@2136.05 | أي قصة من هالسبعة كانت أغرب: القطة ولا المطر ولا اختراق المكاتب؟ اكتبلي بالتعليقات | FACE + live draw beside him: the 7 file cards (from parts/cards.js titles) as small cards; «القطة»@2131.09, «المطر»@2132.17, «اختراق»@2133.03 light up one by one; «بالتعليقات»@2135.29 |
| 12 | «بتحب»@2136.05 → 2140.48 | اشترك بالقناة… سلام | FACE |

---------------------------------------------------------------------------------------------------

## How each helper agent builds its part (step 5 of NEXT-CHAT-PLAN)
1. Read: its section above, its `<part>/FACTS.md`, memory `cat-broll-rules` (in `Ayham Video Kit/memory/` if not loaded), and p5 as the working example (`parts/p5.js`, `p5/live.json`, `p5/draws/_lib.js`, `p4/mkdraws.py`). Style recipes: `python -I -X utf8 "~/Desktop/Ayham Video Kit/style-library/find-style.py" --sections <style>` (only the 7 build sections).
2. Remove the old items listed, in small applies (≤ 25 removes per apply; check with overview before retrying a timed-out apply).
3. Stock: `p4/psearch.py` style search (Pixabay key file), check every candidate by eye for women; add ids to `../used_broll.json`; never reuse an id. Real archive: Commons 1280/1920 thumbs via `p5/cfetch.py`.
4. Write `parts/<part>.js` (ANIM shots with W(), LV() for live windows), `<part>/live.json`, `<part>/draws/*.js`; run `python -I -X utf8 tools/cuelint.py <part>` until clean; one stills sheet (≤ 8 frames, 480 px); `sh tools/render_part.sh <part>`; `tools/cutlive.py <part>`; place with `tools/partops.py` (≤ 6 addItems / ≤ 25 move keys per apply); live draws from `<part>/live_min` (drawmin) with bindWords; `get` each placed item; fix 1-frame-late face draws with moveItems -1.
5. Reply in ≤ 15 lines: ids placed, % B-roll, styles, open items.
