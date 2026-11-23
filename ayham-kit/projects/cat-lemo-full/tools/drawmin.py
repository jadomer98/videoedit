# usage: python -I -X utf8 tools/drawmin.py <part> [draw.js ...] → <part>/live_min/<draw>.js: the built live draw with ONLY the helper
# functions/constants it uses (smaller to paste into the studio's draw tool). Behaviour identical to <part>/live/<draw>.js.
import os, re, sys
part = sys.argv[1]; HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(HERE, part, 'live'); OUT = os.path.join(HERE, part, 'live_min'); os.makedirs(OUT, exist_ok=True)
names = sys.argv[2:] or sorted(f for f in os.listdir(SRC) if f.endswith('.js'))
for f in names:
    s = open(os.path.join(SRC, f), encoding='utf-8').read()
    i = s.index('\nfunction draw('); head, body = s[:i], s[i:]
    blocks, cur, depth = [], '', 0          # TOP-LEVEL statements only, by brace depth (the built code has no indentation)
    for line in head.split('\n'):
        if depth == 0 and cur.strip() and re.match(r'(function |const )', line): blocks.append(cur); cur = ''
        cur += line + '\n'; depth += line.count('{') - line.count('}')
    if cur.strip(): blocks.append(cur)
    defs = {}
    for b in blocks:
        b = b.strip('\n'); m = re.match(r'(?:function\s+(\w+)|const\s+(\w+))', b)
        if m: defs[m.group(1) or m.group(2)] = b
    need, todo = [], [body]
    while todo:
        txt = todo.pop()
        for n, b in defs.items():
            if n not in need and re.search(r'\b' + n + r'\b', txt): need.append(n); todo.append(b)
    code = '\n'.join(defs[n] for n in defs if n in need) + body   # keeps the original order (INK/RED/AMB const first)
    open(os.path.join(OUT, f), 'w', encoding='utf-8').write(code)
    print(f, len(s), '→', len(code))
