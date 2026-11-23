# usage: python -I -X utf8 tools/cuecheck.py parts/<part>.js  -> every W()/PH() cue: the CapCut word it lands on, flags
import json, re, sys, os
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(os.path.join(here, 'words.json'), encoding='utf-8'))
def norm(s):
    for a, b in [('أ','ا'),('إ','ا'),('آ','ا'),('ٱ','ا'),('ة','ه'),('ى','ي'),('ؤ','و'),('ئ','ي')]: s = s.replace(a, b)
    s = re.sub('[ً-ْـ]', '', s); return re.sub('[؟?!.,،:"«»]', '', s)
src = open(sys.argv[1], encoding='utf-8').read()
bad = 0
for kind, text, near in re.findall(r"\b(W|PH)\('([^']+)',\s*([\d.]+)\)", src):
    near = float(near); first = text.split()[0]
    c = [(abs(w['s'] - near), i) for i, w in enumerate(W) if norm(w['t']) == norm(first) and abs(w['s'] - near) <= 2.5]
    if not c: print('NOT FOUND', kind, text, near); bad += 1; continue
    c.sort(); d, i = c[0]
    flag = ''
    if d > 0.2: flag += f' FAR({d:.2f})'
    if len(c) > 1 and c[1][0] < 1.0: flag += f' AMBIG(other at {W[c[1][1]]["s"]:.2f})'
    if kind == 'PH':
        for k, x in enumerate(text.split()):
            if norm(W[i + k]['t']) != norm(x): flag += f' BREAK@{x}'
    if flag: bad += 1
    print(f"{kind:2} {text:30} near {near:7.2f} -> {W[i]['s']:7.2f}{flag}")
print('flags:', bad)
