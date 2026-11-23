# usage: python -I -X utf8 tools/tx.py a b  -> transcript lines "start text" split at pauses > 0.5 s or 12 words
import json, sys
a, b = float(sys.argv[1]), float(sys.argv[2])
W = [w for w in json.load(open('words.json', encoding='utf-8')) if a <= w['s'] < b]
line, st, last = [], None, None
for w in W:
    if st is None: st = w['s']
    if last is not None and (w['s'] - last > 0.5 or len(line) >= 12): print(f'{st:.2f} ' + ' '.join(line)); line, st = [], w['s']
    line.append(w['t']); last = w['e']
if line: print(f'{st:.2f} ' + ' '.join(line))
