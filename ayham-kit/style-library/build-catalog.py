# build-catalog.py — builds style-catalog.json (EVERY design in the library, ranked) + STYLE-RANKED.md (short ranked list).
# Run again after adding a source:  python -I -X utf8 build-catalog.py
# Score = quality tier (how complete + proven the recipe is) + small bonuses. Fit = how well it suits serious documentary B-roll.
# Duplicates are grouped into a "family" (same look from several sources); the best-scored member leads the family.
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); R = lambda *p: os.path.join(HERE, *p)
items = []
def add(src, iid, name, path, tier, desc='', bonus=0, note=''):
    items.append({'id': f'{src}:{iid}', 'src': src, 'name': name, 'path': path, 'tier': tier, 'desc': re.sub(r'\s+', ' ', desc)[:220], 'bonus': bonus, 'note': note})
TIER = {'S': 1000, 'A': 800, 'B': 600, 'C': 400, 'D': 200}

# ---- proven in his own videos (engines already built in projects/cat/lemo-full) ----
PROVEN = {'security-xray': 'p2 cat', 'dark-keynote': 'p3 cat', 'visual-investigation': 'p4 cat', 'blueprint': 'p4 cat', 'thermal-camera': 'p4 cat',
          'engraving': 'p4 cat', 'double-exposure': 'hook cat', 'spy-titles': 'cards cat'}
FAV = {'headline-highlight': 'his favourite (doc-kit share)', 'paper-desk': 'his favourite (doc-kit share)'}

# ---- Lemo-Opuscar: full STYLE.md recipe + DEMO + working engine (tier A; S if proven) ----
desc = {}
for l in open(R('lemo-styles.tsv'), encoding='utf-8').read().splitlines()[1:]:
    p = l.split('\t'); desc[p[0]] = p[2] if len(p) > 2 else ''
LD = R('repos', 'lemo-opuscar', 'styles')
for s in sorted(os.listdir(LD)):
    f = os.path.join(LD, s, 'STYLE.md')
    if s.startswith('_') or not os.path.exists(f): continue
    kb = os.path.getsize(f) // 1000
    add('lemo', s, s, f'repos/lemo-opuscar/styles/{s}/STYLE.md', 'S' if s in PROVEN else 'A', desc.get(s, ''), bonus=min(kb, 25), note=('built in ' + PROVEN[s]) if s in PROVEN else '')

# ---- Notion viashaan: author-made cards with GIF previews (tier B; favourites S) ----
for l in open(R('recipes', 'notion-viashaan', 'INDEX.md'), encoding='utf-8'):
    m = re.match(r'\| `([^`]+)` \| ([^|]+)\| ([^|]+)\|', l)
    if not m: continue
    s, title = m.group(1), m.group(2).strip()
    body = open(R('recipes', 'notion-viashaan', s + '.md'), encoding='utf-8').read() if os.path.exists(R('recipes', 'notion-viashaan', s + '.md')) else ''
    add('notion', s, title, f'recipes/notion-viashaan/{s}.md', 'S' if s in FAV else 'B', body[:400], bonus=20, note=FAV.get(s, ''))

# ---- 3D Animator kit (12 looks, working three.js kit) ----
for l in open(R('recipes', '3d-animator', 'references', 'styles.md'), encoding='utf-8'):
    m = re.match(r'\| `([a-z]+)` \| ([^|]+)\| ([^|]+)\|', l)
    if m: add('3d', m.group(1), '3D ' + m.group(1), 'recipes/3d-animator/references/styles.md', 'B', m.group(2) + ' — ' + m.group(3), bonus=15)
# ---- Animation Studio (10 looks + quality rubric) ----
AS = R('recipes', 'animation-studio', 'references', 'styles')
for f in sorted(os.listdir(AS)):
    add('as', f[:-3], f[:-3], f'recipes/animation-studio/references/styles/{f}', 'B', open(os.path.join(AS, f), encoding='utf-8').read()[:400], bonus=10)
# ---- paper collage (Remotion template kit) ----
add('collage', 'paper-collage', 'paper collage', 'recipes/paper-collage/SKILL.md', 'B', open(R('recipes', 'paper-collage', 'SKILL.md'), encoding='utf-8').read()[:400], bonus=15)

# ---- its-applied-ai 86: 1–18 come from real reels with a repo (B); 19–86 are recreations / social variants (C) ----
t = open(R('recipes', 'its-applied-ai-86-styles.txt'), encoding='utf-8').read()
parts = re.split(r'^\s*(\d+)\.\s+', t, flags=re.M); seen = set()
for i in range(1, len(parts) - 1, 2):
    k, body = int(parts[i]), parts[i + 1]
    if k in seen or k > 86: continue
    seen.add(k); name = body.splitlines()[0].strip()[:60]
    add('86', k, name, f'recipes/its-applied-ai-86-styles.txt#{k}', 'B' if k <= 18 else 'C', body[:400], bonus=5 if k <= 18 else 0)

# ---- gavana collection (detailed technique prompts, untested here): C; its slash cards duplicate the Notion originals ----
g = open(R('recipes', 'gavana-75', 'gavana-styles-75.md'), encoding='utf-8').read()
pack = 0
for blk in re.split(r'^## ', g, flags=re.M)[1:]:
    head = blk.splitlines()[0].strip()
    if re.search(r'Setup|Base|PROMPT|Bonus|Make them', head):
        pack += 1; continue
    add('gavana', f'{pack}-{head[:28]}', head[:60], f'recipes/gavana-75/gavana-styles-75.md ("## {head[:40]}")', 'C', blk[:400], bonus=5)
for m in re.finditer(r'^- ([a-z-]+): (.+)$', g, re.M):
    add('gavana-fx', m.group(1), 'face effect: ' + m.group(1), 'recipes/gavana-75/gavana-styles-75.md (effects list)', 'C', m.group(2),
        bonus=30 if m.group(1) == 'backdrop-word' else 0, note='on his face windows' + (' · his pick' if m.group(1) == 'backdrop-word' else ''))
# ---- mahaan (9:16 6 s English skills: rebuild needed), tudor (burst method), skaleout ----
for s in sorted(os.listdir(R('recipes', 'mahaan-skills'))):
    add('mahaan', s, s, f'recipes/mahaan-skills/{s}/SKILL.md', 'C', open(R('recipes', 'mahaan-skills', s, 'SKILL.md'), encoding='utf-8').read()[:300])
for i, s in enumerate(['rubber hose', 'paper cutout', 'stained glass', 'blueprint', 'claymation', 'PS1 low poly', 'risograph', 'ink wash', 'game boy pixel', 'felt stop motion'], 1):
    add('tudor', i, s, 'recipes/tudor-knight-10-styles.txt', 'C', 'style-burst renderer (one rig, many looks): ' + s, note='best used inside a style burst')
add('skaleout', 'one-prompt', 'one prompt ten styles (6 s loop)', 'recipes/skaleout-one-prompt.txt', 'C', open(R('recipes', 'skaleout-one-prompt.txt'), encoding='utf-8').read()[:300])

# ---- community prompts: uneven quality (D); a successful remake on Skillry is the only quality signal ----
for x in json.load(open(R('repos', 'awesome-opus5-5-videos', 'data', 'videos.json'), encoding='utf-8')):
    add('community', x['slug'], f"{x['category']}: {x['prompt'][:50]}", f"repos/awesome-opus5-5-videos/prompts/{x['slug']}.md", 'D', x['prompt'], bonus=40 if x.get('has_remake') else 0,
        note='remade successfully' if x.get('has_remake') else '')
for i, x in enumerate(json.load(open(R('repos', 'opus-video-prompts', 'cases.json'), encoding='utf-8'))):
    add('opus-cases', i, x.get('title', ''), 'repos/opus-video-prompts/cases.json + prompts/', 'D', f"{x.get('category','')} {x.get('how','')}")

# ---- families: the same look from several sources ----
# exact duplicates across sources (gavana slash cards / mahaan = copies of the Notion originals, etc.)
SAME = {'headline': 'newspaper headline', 'headline-highlight': 'newspaper headline', 'paper-desk': 'evidence paper desk', 'teardown': 'exploded teardown',
 'exploded-teardown': 'exploded teardown', 'stat-chart': 'stat chart', 'map-route': '3D map route', '3d-map-route': '3D map route', 'ink-doodle': 'ink doodle',
 'neon-silhouette': 'neon silhouette', 'blue-grid': 'blue-grid 3D explainer', 'pov-doodle': 'pov doodle', 'red-relief': 'red relief map', 'glow-world': 'glow world',
 'versus': 'versus', 'globe': 'globe', 'globe-arcs': 'globe', 'scale': 'scale lineup', 'scale-lineup': 'scale lineup', 'bar-race': 'ranking bars', 'ranking-bars': 'ranking bars',
 'isometric-flow': 'isometric', 'zack-d-films': 'zack d films', 'zackdfilms': 'zack d films', 'dankoe': 'dan koe', 'ink-wash': 'ink wash / sumi-e'}
# the same LOOK from several sources (narrow looks only, never broad topics)
FAM = [('thermal camera', r'thermal'), ('x-ray', r'x-?ray'), ('blueprint', r'blueprint'), ('engraving / botanical plate', r'engrav|botanical'),
 ('paper cut-out', r'paper.?cut|papercut|cutout|cut-out|paper-popup|paper pop|origami|^paper$|3d paper'), ('claymation', r'clay|plasticine'),
 ('ink wash / sumi-e', r'ink.?wash|sumi'), ('watercolour', r'watercol'), ('ukiyo-e / woodblock', r'ukiyo|woodblock'), ('stained glass', r'stained'),
 ('hologram', r'hologram'), ('cyberpunk neon', r'cyberpunk|neon city|neon flight|neon-tubes|neon sign|neon ring|golden neon'), ('synthwave', r'synth'), ('isometric', r'isometric'),
 ('pop art / comic halftone', r'pop.?art|pop comic|comic art|comicart|comic book|comic halftone|comic-history'), ('anime cel', r'anime|ghibli'), ('pixel art', r'pixel|8-bit|game ?boy'),
 ('retro console PS1/PS2', r'ps[12]|ps2|retro console|ps1'), ('low poly', r'low.?poly|lowpoly'), ('chalkboard', r'chalk|tactics board'), ('glow sketch', r'glow ?sketch|glowsketch'),
 ('minimal line art', r'line diagram|minimal line|line-art|minimal mono|one-line'), ('flat vector', r'flat ?vector|flat poster|flatvector'),
 ('toy bricks / lego', r'lego|brick'), ('soft 3D explainer', r'soft 3d|explainer 3d|3d explainer|cgi motion|cgimotion|cinematic 3d|3d cartoon'),
 ('ASCII / CRT terminal', r'ascii|terminal|crt|retro-crt'), ('sunset silhouette', r'sunset silhouette|silhouette-rhythm'), ('stick figure', r'stick'),
 ('impasto oil', r'impasto|oil'), ('liquid chrome', r'chrome'), ('particles', r'particle'), ('risograph', r'riso'), ('rubber hose', r'rubber'), ('stop-motion felt', r'felt')]
def family(it):
    h = (it['name'] + ' ' + it['id']).lower(); key = it['id'].split(':', 1)[1].lower(); slash = re.match(r'\d+-\d+\. /([a-z-]+)', key)
    if it['src'] in ('community', 'opus-cases'): return 'community: ' + it['name'].split(':')[0]
    if slash and slash.group(1) in SAME: return SAME[slash.group(1)]
    if key in SAME: return SAME[key]
    for f, rx in FAM:
        if re.search(rx, h): return f
    return it['name'].lower()
# ---- fit for serious documentary B-roll ----
HI = r'archive|investigat|engrav|woodcut|silent|newsreel|news|dossier|map|satellite|x-?ray|thermal|blueprint|kino|double-exposure|ink|documentary|collage|headline|paper-desk|stat|timeline|relief|globe|deep-time|teardown|exploded|mechanism|lidar|microscope|briefing|spy|keynote|dither|scratch|printed|shadow|stained|silhouette|chalk|botanical|hologram|data|caption|transit|instruction|white-model|precise|dark|iceberg|receipt|money|versus|scale|lighttable|halftone|risograph|pen-plotter|telestrator|backdrop|countdown'
LO = r'crayon|toy|game-show|microgame|pixel-rpg|memphis|lego|brick|spin|basket|bag|billboard|battery|notification|social|app-mockup|laptop|product|coffee|emotions|fur|birthday|cute|kids|dog walk|pet|egg|marble|domino'
QS = json.load(open(R('quality-scores.json'), encoding='utf-8'))
for it in items:
    h = (it['name'] + ' ' + it['id'] + ' ' + it['desc']).lower()
    it['fit'] = 'high' if re.search(HI, it['name'].lower() + ' ' + it['id'].lower()) else 'low' if re.search(LO, h) else 'mid'
    it['family'] = family(it)
    # QUALITY first: visual score judged by eye from the previews (quality-scores.json); sources without previews get a default
    key = it['id'].split(':', 1)[1]
    if it['src'] in QS: q = QS[it['src']].get(key, 7)
    else: q = {'3d': 7, 'as': 6.5, 'collage': 7.5, 'gavana': 6, 'mahaan': 6, 'tudor': 6, 'skaleout': 5, 'opus-cases': 5}.get(it['src'], 6)
    if it['src'] == '86': q = 6.5 if int(key) <= 18 else 5.5
    if it['src'] == 'gavana-fx': q = 7.5 if key == 'backdrop-word' else 6
    if it['src'] == 'community': q = 5.5 if it['note'] else 4.5
    it['quality'] = q
    build = 60 if it['src'] == 'lemo' else 30 if it['src'] in ('notion', '3d', 'as', 'collage') else 0      # how ready-to-build the recipe is
    proven = 150 if (it['note'].startswith('built in') or 'favourite' in it['note'] or 'his pick' in it['note']) else 0
    it['score'] = int(q * 100 + build + proven + {'high': 40, 'mid': 0, 'low': -60}[it['fit']])
    it['tier'] = 'S' if it['score'] >= 980 else 'A' if it['score'] >= 880 else 'B' if it['score'] >= 780 else 'C' if it['score'] >= 580 else 'D'
items.sort(key=lambda x: -x['score'])
json.dump(items, open(R('style-catalog.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
# ---- STYLE-RANKED.md: one line per family (best member first), S/A/B/C only; D stays in the catalog (search it) ----
fams = {}
for it in items: fams.setdefault(it['family'], []).append(it)
from collections import Counter
lines = ['# STYLE-RANKED — every look, best source first (generated by build-catalog.py; do not edit by hand)', '',
 f"{len(items)} designs in {len(fams)} families, ordered by QUALITY. Quality = a 1–10 visual score judged by eye from each design's preview (99 Lemo posters, 60 Notion GIFs; quality-scores.json); sources without previews get a default (3D kit 7, paper-collage 7.5, Animation Studio 6.5, gavana / mahaan / tudor 6, 86-styles 6.5 for 1–18 and 5.5 after, community 4.5–5.5). Small extras: ready-to-build engine (+), built and approved in his videos or his favourite (+), documentary fit (±). Bands: S ≥ 980 · A ≥ 880 · B ≥ 780 · C ≥ 580 · D below (mostly community prompts: search them with --all-tiers).",
 'Fit = suits serious documentary B-roll (high / mid / low). **Use:** `python -I -X utf8 find-style.py "<what the scene needs>"` returns the best matches with the file to open; read this list only to browse.',
 'No-repeat rule is PER VIDEO: a look used earlier in the SAME video is skipped (`--video cat`); a new video may use every design.', '',
 '| # | family | best source (tier, fit) | path | also in |', '|---|---|---|---|---|']
n = 0
for f, mem in sorted(fams.items(), key=lambda kv: -kv[1][0]['score']):
    b = mem[0]
    if b['src'] in ('community', 'opus-cases'): continue
    n += 1; alt = ', '.join(sorted({m['src'] for m in mem[1:]}))
    lines.append(f"| {n} | {f} | {b['src']}:{b['id'].split(':',1)[1]} (q{b['quality']}, {b['tier']}, {b['fit']}){' · ' + b['note'] if b['note'] else ''} | `{b['path']}` | {alt} |")
open(R('STYLE-RANKED.md'), 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
print(len(items), 'designs ·', len(fams), 'families ·', n, 'families listed in STYLE-RANKED.md ·', dict(Counter(i['tier'] for i in items)), dict(Counter(i['fit'] for i in items)))
