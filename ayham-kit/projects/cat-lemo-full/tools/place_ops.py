# usage: python -I -X utf8 tools/place_ops.py <part> <project_summary.txt> <stock-label-regex> > ops.json
# Builds ONE apply's operations: remove old stock items in the part range, add the rendered blocks at their CapCut
# frames, clear old move keys on face clips, add the planned zoom keys (punch / push). Frames = round(s * 25).
import json, re, sys, os
FPS = 25
part, summ, stock_re = sys.argv[1], sys.argv[2], re.compile(sys.argv[3])
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ev = json.load(open(os.path.join(here, 'out', part, 'events.json'), encoding='utf-8'))['ev']
blocks = [e for e in ev if e['type'] == 'block']; faces = [e for e in ev if e['type'] == 'face']
lines = open(summ, encoding='utf-8').read().splitlines()
clips, items = [], []
for l in lines:
    if l.startswith('{"id":"c_'): clips.append(json.loads(l))
    elif l.startswith('{"id":"x_'): items.append(json.loads(l))
p0, p1 = min(b['from'] for b in blocks + faces), max(b['to'] for b in blocks + faces)
fr = lambda s: int(round(s * FPS))
ops = []
rm = [i['id'] for i in items if stock_re.search(i.get('label', '')) and i['from'] < p1 and i['to'] > p0]
if rm: ops.append({'name': 'remove', 'args': {'ids': rm}})
for b in blocks: ops.append({'name': 'addItems', 'args': {'files': [{'asset': f"a_{part}_b{b['i']}"}], 'f': fr(b['from'])}})
def clip_at(f): return next(c for c in clips if fr(c['from']) <= f < fr(c['to']))
def overl(a, b): return [c for c in clips if c['from'] < b - 1e-6 and c['to'] > a + 1e-6]
touched = {}
for w in faces:
    for c in overl(w['from'], w['to']): touched[c['id']] = c
for cid, c in touched.items():
    n = c.get('moveKeys', 0)
    if n: ops.append({'name': 'removeMoveKey', 'args': {'clip': cid, 'k': list(range(n))}})
keys = []
for w in faces:
    z = w.get('zoom')
    if not z: continue
    ws, we = w['from'], w['to']
    if z['kind'] == 'punch':
        f = fr(z['at']); keys += [(clip_at(f - 1)['id'], f - 1, 1.0, None), (clip_at(f)['id'], f, 1.15, None)]
        for c in overl(z['at'], we):
            if fr(c['from']) > f: keys.append((c['id'], fr(c['from']), 1.15, None))
    else:
        zt = lambda t: round(1 + 0.08 * (t - ws) / (we - ws), 4)
        for c in overl(ws, we):
            a, b = max(ws, c['from']), min(we, c['to'])
            keys += [(c['id'], fr(a), zt(a), 'linear'), (c['id'], fr(b) - 1, zt(b), 'linear')]
    wf = fr(we); c = clip_at(wf) if any(fr(c['from']) <= wf < fr(c['to']) for c in clips) else None
    if c and fr(c['from']) < wf and c['to'] > we: keys.append((c['id'], wf, 1.0, None))   # reset, hidden under the B-roll
for cid, f, zz, ease in keys:
    a = {'f': f, 'clip': cid, 'z': zz}
    if ease: a['ease'] = ease
    ops.append({'name': 'addMoveKey', 'args': a})
json.dump(ops, sys.stdout, ensure_ascii=False)
sys.stderr.write(f'remove {len(rm)} stock items, add {len(blocks)} blocks, clear keys on {sum(1 for c in touched.values() if c.get("moveKeys"))} clips, {len(keys)} zoom keys\n')
