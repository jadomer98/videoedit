# usage: python -I -X utf8 tools/partops.py <part> <summary>  -> out/<part>/ops_<n>.json chunks (≤ 22 ops): adds (blocks + live files), then zoom keys
import json, subprocess, sys, os
part, summ = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ops = json.loads(subprocess.run([sys.executable, '-I', '-X', 'utf8', os.path.join(HERE, 'tools', 'place_ops.py'), part, summ, 'NOMATCH_XYZ'], capture_output=True, text=True, encoding='utf-8').stdout)
L = json.load(open(os.path.join(HERE, part, 'live.json'), encoding='utf-8'))
adds = [o for o in ops if o['name'] == 'addItems']
for n, sp in L.items():
    if sp.get('face') or not (sp.get('clips') or sp.get('photos')): continue
    adds.append({'name': 'addItems', 'args': {'files': [{'asset': f'a_live_{part}_{n.lower()}'}], 'f': round(sp['from'] * 25)}})
keys = [o for o in ops if o['name'] != 'addItems']
allops = adds + keys; chunks = [allops[i:i + 22] for i in range(0, len(allops), 22)]
for i, c in enumerate(chunks): json.dump(c, open(os.path.join(HERE, 'out', part, f'ops_{i}.json'), 'w', encoding='utf-8'), separators=(',', ':'))
print(len(adds), 'adds', len(keys), 'keys', len(chunks), 'chunks')
