# Build the LIVE draw codes: <part>/live/<name>.js = draws/_lib.js + "const C = {word id: seconds after the draw starts}" + draws/<name>.js
# Compact (comment lines and indentation dropped, only the cue keys the draw uses). The output is exactly what goes into
# the studio's draw tool (at = spec.from, dur = spec.to - spec.from).  usage: python -I -X utf8 p4/mkdraws.py [partdir]
import json, os, re, sys
HERE = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
WORDS = json.load(open(os.path.join(ROOT, 'words.json'), encoding='utf-8'))
L = json.load(open(os.path.join(HERE, 'live.json'), encoding='utf-8'))
LIBDIR = os.path.join(ROOT, 'p4', 'draws')
lib = open(os.path.join(LIBDIR, '_lib.js'), encoding='utf-8').read()
if os.path.abspath(os.path.join(HERE, 'draws')) != os.path.abspath(LIBDIR) and os.path.exists(os.path.join(HERE, 'draws', '_lib.js')):
    lib += chr(10) + open(os.path.join(HERE, 'draws', '_lib.js'), encoding='utf-8').read()   # the part's own helpers (p5+: sayW/headW word by word)
mini = lambda t: '\n'.join(l.strip() for l in t.splitlines() if l.strip() and not l.strip().startswith('//'))
import math
fsnap = lambda s: math.ceil(s * 25 - 0.5 - 1e-6) / 25   # the frame the studio shows the word on (exact half frames round DOWN)
os.makedirs(os.path.join(HERE, 'live'), exist_ok=True)
for name, sp in L.items():
    a, b = sp['from'], sp['to']
    src = os.path.join(HERE, 'draws', sp['draw'])
    if not os.path.exists(src): src = os.path.join(LIBDIR, sp['draw'])
    body = open(src, encoding='utf-8').read()
    def norm(x): return re.sub(r'[ًٌٍَُِّْـ؟?!.,،:"«»]', '', x).translate(str.maketrans('أإآٱةىؤئ', 'اااايهيوي'.replace('ايهيوي','اهيوي') if False else 'ااااهيوي'))
    def q(m):
        t, near = m.group(1), float(m.group(2)); best = min((w for w in WORDS if norm(w['t']) == norm(t) and abs(w['s'] - near) <= 2.5), key=lambda w: abs(w['s'] - near), default=None)
        if best is None: raise SystemExit(f'{name}: word «{t}» not near {near}')
        return f"{round(fsnap(best['s']) - a, 2)}"
    body = re.sub(r"Q\('([^']+)',\s*([\d.]+)\)", q, body)
    for k, v in (sp.get('vars') or {}).items(): body = body.replace('$' + k, v)
    used = set(re.findall(r'C\.(w_\d+)', body))
    cues = {w['id']: round(fsnap(w['s']) - a, 2) for w in WORDS if w['id'] in used}
    code = mini(lib) + '\nconst C = ' + json.dumps(cues, separators=(',', ':')) + ';\n' + mini(body)
    open(os.path.join(HERE, 'live', sp['draw']), 'w', encoding='utf-8').write(code)
    print(name, sp['draw'], f'{b - a:.2f}s', len(code), 'chars')
