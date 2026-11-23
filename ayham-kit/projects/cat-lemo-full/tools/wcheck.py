# usage: python -I -X utf8 tools/wcheck.py parts/p6.js  -> every W('word', t) that fails (±2.5 s), with the nearest real times
import json, re, sys
W = json.load(open('words.json', encoding='utf-8'))
tr = str.maketrans('أإآٱةىؤئ', 'ااااهيوي')
norm = lambda x: re.sub(r'[ًٌٍَُِّْـ؟?!.,،:"«»]', '', x).translate(tr)
for m in re.finditer(r"W\('([^']+)',\s*([\d.]+)\)", open(sys.argv[1], encoding='utf-8').read()):
    t, near = m.group(1), float(m.group(2))
    hits = [w['s'] for w in W if norm(w['t']) == norm(t)]
    if not any(abs(h - near) <= 2.5 for h in hits):
        close = sorted(hits, key=lambda h: abs(h - near))[:3]
        ctx = ' '.join(w['t'] for w in W if near - 3 <= w['s'] <= near + 3)
        print(f'FAIL «{t}» {near}: nearest {close} | context: {ctx}')
