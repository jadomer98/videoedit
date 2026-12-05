# eye-check: 5 frames per candidate clip (tiny preview) -> p7/cand/chk.jpg ; also writes p7/picked.json
import json, os, subprocess, sys, glob
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); C = os.path.join(HERE, 'cand')
ids = [int(x) for x in sys.argv[1:]]
allc = {}
for f in glob.glob(os.path.join(C, '*.json')):
    for h in json.load(open(f, encoding='utf-8')): allc[h['id']] = h
pk = os.path.join(HERE, 'picked.json'); picked = json.load(open(pk, encoding='utf-8')) if os.path.exists(pk) else {}
for i in ids: picked[str(i)] = allc[i]
json.dump(picked, open(pk, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
W, H = 288, 162; sheet = Image.new('RGB', (W * 5, (H + 16) * len(ids)), 'black'); dr = ImageDraw.Draw(sheet)
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36'
for r, i in enumerate(ids):
    h = allc[i]; d = h['dur']
    for k in range(5):
        t = d * (k + 0.5) / 5; o = os.path.join(C, f'f_{i}_{k}.jpg')
        if not os.path.exists(o): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-user_agent', UA, '-ss', f'{t:.2f}', '-i', h['prev'], '-frames:v', '1', '-vf', f'scale={W}:{H}', o])
        try: sheet.paste(Image.open(o), (k * W, r * (H + 16)))
        except Exception: pass
    dr.text((4, r * (H + 16) + H + 2), f"{i} {h['dur']}s {h['tags'][:50]}", fill='yellow')
sheet.save(os.path.join(C, 'chk.jpg'), quality=80); print('ok', len(ids))
