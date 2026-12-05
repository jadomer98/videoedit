# find-style.py — the cheap way to choose a design: search ALL designs (style-catalog.json), best quality first.
# usage: python -I -X utf8 find-style.py "<words for what the scene needs>" [--video cat] [--fit high] [--n 12] [--all-tiers]
#   --video NAME   skip looks already used in THAT video (used-styles.json: {"cat": ["security-xray", ...]}); other videos may reuse them
#   --fit high     only designs that suit serious documentary B-roll (default: high + mid)
#   --all-tiers    include tier D community prompts (otherwise only when nothing better matches)
# Prints: rank · score · tier · fit · id · family · path to open (open ONLY the one you pick).
# --sections STYLE [KEYS]   print only the parts of a Lemo STYLE.md needed to BUILD it (2026-11-23).
#   STYLE = folder name (archive-lighttable), lemo:<id>, or a path to a STYLE.md.
#   Default = Essence, Materials & rendering, Colour, Motion, Camera, Native moves, Pitfalls
#   (drops Type/subtitles: no captions · Sound: no SFX/music · Engine: own canvas engine · Variation).
#   KEYS = comma list of section numbers or words to keep instead, e.g. "1,5,9" or "motion,camera".
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
args = sys.argv[1:]
if '--sections' in args:
    i = args.index('--sections'); rest = args[i + 1:]
    if not rest: sys.exit('usage: find-style.py --sections STYLE [KEYS]')
    st = rest[0].split(':', 1)[1] if rest[0].startswith('lemo:') else rest[0]
    path = st if st.lower().endswith('.md') else os.path.join(HERE, 'repos', 'lemo-opuscar', 'styles', st, 'STYLE.md')
    if not os.path.exists(path): sys.exit(f'no STYLE.md at {path}')
    keys = [k.strip().lower() for k in rest[1].split(',')] if len(rest) > 1 else None
    SKIP = re.compile(r'\b(type|subtitle|sound|engine|variation)', re.I)
    parts = re.split(r'(?m)^(?=## )', open(path, encoding='utf-8').read())
    out = [parts[0].splitlines()[0]] if parts and parts[0].startswith('# ') else []
    for sec in parts:
        if not sec.startswith('## '): continue
        h = sec.splitlines()[0][3:].strip(); num = re.match(r'(\d+)', h); num = num.group(1) if num else ''
        keep = any(k == num or (not k.isdigit() and k in h.lower()) for k in keys) if keys else not SKIP.search(h)
        if keep: out.append(sec.rstrip())
    print('\n\n'.join(out)); sys.exit()
def opt(k, d=None):
    if k in args: i = args.index(k); v = args[i + 1] if i + 1 < len(args) and not args[i + 1].startswith('--') else True; del args[i:i + (2 if v is not True else 1)]; return v
    return d
video, fit, n, alltiers = opt('--video'), opt('--fit'), int(opt('--n', 12)), opt('--all-tiers', False)
q = ' '.join(args).lower()
cat = json.load(open(os.path.join(HERE, 'style-catalog.json'), encoding='utf-8'))
used = set()
if video:
    U = json.load(open(os.path.join(HERE, 'used-styles.json'), encoding='utf-8')) if os.path.exists(os.path.join(HERE, 'used-styles.json')) else {}
    used = {u.lower() for u in U.get(video, [])}
words = [w for w in re.split(r'[\s,/]+', q) if len(w) > 2]
def match(it):
    h = (it['name'] + ' ' + it['id'] + ' ' + it['family'] + ' ' + it['desc']).lower()
    return sum((3 if w in (it['name'] + it['id'] + it['family']).lower() else 1) for w in words if w in h) if words else 1
ufam = {it['family'] for it in cat if it['id'].split(':', 1)[1].lower() in used} | used   # a used look blocks all its copies (same video only)
def blocked(it):
    k = it['id'].split(':', 1)[1].lower()
    return k in used or it['family'].lower() in ufam
hits = []
for it in cat:
    if blocked(it): continue
    if fit and it['fit'] != fit: continue
    if not fit and it['fit'] == 'low': continue
    m = match(it)
    if m: hits.append((m, it))
best = [h for h in hits if h[1]['tier'] != 'D'] if not alltiers else hits
if not best: best = hits
phr = lambda it: 300 if q and (q in (it['name'] + ' ' + it['family']).lower() or q.replace(' ', '-') in it['id'].lower()) else 0
best.sort(key=lambda h: (-(h[1]['score'] + 40 * h[0] + phr(h[1]))))
seen = set(); k = 0
for m, it in best:
    if it['family'] in seen and not it['family'].startswith('community'): continue   # one line per family: its best source
    seen.add(it['family']); k += 1
    print(f"{k:2d}. {it['score'] + 40*m + phr(it):5d} {it['tier']} {it['fit']:<4} {it['id']:<38} [{it['family']}] {it['path']}" + (f"  · {it['note']}" if it['note'] else ''))
    if k >= n: break
if not k: print('nothing matched; try other words or --all-tiers')
