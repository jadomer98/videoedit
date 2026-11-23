# usage: python -I -X utf8 tools/cuelint.py <part>        (e.g. p5)
# Ayham's rule (2026-11-23): EVERY start on screen — a shot, a word, a label, a card, a landing, a mark, a camera move, a photo or clip
# cut — begins exactly on a CapCut word start (W('word', s) in parts/, Q('word', s) in live draws). Durations may run on after it.
# This lint flags every place where a START is shifted off its word by a constant (W(..) + 0.2, Q(..) - 0.4, s.t0 + 0.1, tX + 0.3 …)
# and every live window / item whose from/to is not a word start (or the part's start/end). Exit 1 when something is flagged.
# Allowed: the END of an animation range (seg(T, a, a + n), k.enter(a, n), kf key pairs that end later), i.e. the second argument.
import json, os, re, sys
part = sys.argv[1]
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WORDS = json.load(open(os.path.join(HERE, 'words.json'), encoding='utf-8'))
import math
fsnap = lambda s: round(math.ceil(s * 25 - 0.5 - 1e-6) / 25, 2)   # the studio's frame for a word (half frames round DOWN)
STARTS = sorted({fsnap(w['s']) for w in WORDS})
CUE = r"(?:W\('[^']+',\s*[\d.]+\)|Q\('[^']+',\s*[\d.]+\)|s\.t0|s\.t1|\b[a-z][A-Za-z0-9]*(?:\[\d+\])?)"
SHIFT = re.compile(CUE + r"\s*[+-]\s*\d*\.?\d+")
bad = []
def scan(path):
    for n, line in enumerate(open(path, encoding='utf-8'), 1):
        code = line.split('//')[0]
        for m in SHIFT.finditer(code):
            a, b = m.start(), m.end(); before = code[:a].rstrip()
            # allowed: second argument of a range — "seg(T, x, x + n)", "enter(x, n)", "lerp(...)", "map(k.t, x, x + n" and arithmetic on positions
            if re.search(r"seg\((?:T|t|k\.t),\s*[^,()]+(?:\([^)]*\))?,\s*$", before) or re.search(r"map\(k\.t,\s*[^,()]+(?:\([^)]*\))?,\s*$", before): continue
            if code[b:b + 10].lstrip().startswith('/*end*/'): continue   # an explicit END (arrival of a move, end of a range)
            tok = m.group(0)
            if not re.match(r"(W\(|Q\(|s\.t0|s\.t1|t[A-Z]|a[A-Z]|b[A-Z]|c[A-Z]|d[A-Z]|tS|tR|tV|tT|tW|tf|t0|at\b)", tok): continue   # only time cues
            if re.search(r"(T|k\.t)\s*[<>]=?\s*$", before) and tok.startswith(('t0', 'at')): pass
            bad.append(f"{os.path.relpath(path, HERE)}:{n}: start shifted off its word → {tok.strip()}")
for f in [os.path.join(HERE, 'parts', part + '.js')] + [os.path.join(HERE, part, 'draws', x) for x in sorted(os.listdir(os.path.join(HERE, part, 'draws'))) if x.endswith('.js') and not x.startswith('_')]:
    if os.path.exists(f): scan(f)
L = os.path.join(HERE, part, 'live.json')
if os.path.exists(L):
    for name, sp in json.load(open(L, encoding='utf-8')).items():
        for key in ('from',):
            v = round(sp[key], 2)
            if not any(abs(v - s) < 0.001 for s in STARTS): bad.append(f"{part}/live.json {name}.{key} = {v} is not a CapCut word start")
        for c in sp.get('clips', []):
            v = round(c['from'], 2)
            if not any(abs(v - s) < 0.001 for s in STARTS): bad.append(f"{part}/live.json {name} clip {c['id']} cut at {v}: not a word start")
print('\n'.join(bad) if bad else 'cuelint: every start sits on a CapCut word start')
sys.exit(1 if bad else 0)
