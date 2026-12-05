# planres.py — snap every «word»~seconds cue in a plan file to the exact CapCut word start («word»@exact).
# usage: python -I -X utf8 tools/planres.py PLAN-p6-p9.md [--tol 6]
# Matches the CapCut spelling (normalised: no diacritics, alef/ya/ta-marbuta folded, digits/commas kept as digits).
# Rewrites the file in place; prints only problems (NOMATCH / FAR shift > 2 s / AMBIG two candidates < 1 s apart).
import json, re, sys, os
args = sys.argv[1:]
tol = float(args[args.index('--tol') + 1]) if '--tol' in args else 6.0
path = args[0]
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(os.path.join(HERE, 'words.json'), encoding='utf-8'))
def norm(s):
    s = re.sub(r'[ً-ْـ]', '', s)
    s = re.sub(r'[إأآا]', 'ا', s).replace('ى', 'ي').replace('ة', 'ه').replace('ؤ', 'و').replace('ئ', 'ي')
    return re.sub(r'[^\w]', '', s.replace(',', ''))
NW = [(norm(w['t']), w['s']) for w in W]
txt = open(path, encoding='utf-8').read()
probs = []; n = 0
def fix(m):
    global n
    word, t = m.group(1), float(m.group(3))
    k = norm(word.split()[0])
    c = [(abs(s - t), s) for (x, s) in NW if abs(s - t) <= tol and x == k]
    if not c: c = [(abs(s - t), s) for (x, s) in NW if abs(s - t) <= tol and (k in x or x in k) and len(x) > 1]
    if not c: probs.append(f'NOMATCH «{word}»~{t}'); return m.group(0)
    c.sort(); d, s = c[0]
    if d > 2: probs.append(f'FAR «{word}»~{t} -> {s:.2f}')
    if len(c) > 1 and c[1][0] - d < 1: probs.append(f'AMBIG «{word}»~{t}: {s:.2f} / {c[1][1]:.2f}')
    n += 1
    return f'«{word}»@{s:.2f}'
txt = re.sub(r'«([^»]+)»([~@])(\d+(?:\.\d+)?)', fix, txt)
open(path, 'w', encoding='utf-8').write(txt)
print(f'{n} cues resolved'); print('\n'.join(probs) if probs else 'no problems')
