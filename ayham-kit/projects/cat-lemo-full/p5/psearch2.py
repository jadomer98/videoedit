# p4 stock search: Pixabay videos per shot -> p4/cand/<shot>.json + thumbnails + a labelled contact sheet per shot.
import json, os, sys, urllib.parse, urllib.request, concurrent.futures as cf
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__)); CAND = os.path.join(HERE, 'cand2')
UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36'}
KEY = open(os.path.expanduser('~/.config/broll-keys/pixabay.txt'), encoding='utf-8').read().strip()
USED = set(json.load(open(os.path.join(HERE, '..', '..', 'used_broll.json'), encoding='utf-8'))) | {'pixabay:151868'}
SHOTS = json.load(open(os.path.join(HERE, 'shots_q2.json'), encoding='utf-8'))
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30).read()
def search(q, n=10):
    d = json.loads(get('https://pixabay.com/api/videos/?' + urllib.parse.urlencode({'key': KEY, 'q': q, 'per_page': n, 'safesearch': 'true'})))
    out = []
    for h in d.get('hits', []):
        if f"pixabay:{h['id']}" in USED: continue
        v = h['videos']; big = max((x for x in v.values() if x.get('url')), key=lambda x: x['width'])
        th = v.get('medium', {}).get('thumbnail') or v.get('small', {}).get('thumbnail') or v.get('tiny', {}).get('thumbnail')
        out.append({'id': h['id'], 'q': q, 'tags': h['tags'], 'dur': h['duration'], 'w': big['width'], 'hd': big['url'],
                    'prev': v.get('tiny', {}).get('url') or v['small']['url'], 'thumb': th, 'page': h['pageURL']})
    return out
only = sys.argv[1:]
for shot, qs in SHOTS.items():
    if only and shot not in only: continue
    seen, c = set(), []
    for q in qs:
        for h in search(q):
            if h["id"] not in seen and sum(1 for x in c if x["q"]==q) < int(os.environ.get("PQ", 4)): seen.add(h["id"]); c.append(h)
    c = c[:int(os.environ.get('PER', 12))]
    def th(h):
        f = os.path.join(CAND, f"{shot}_{h['id']}.jpg")
        import time
        for k in range(4):
            if os.path.exists(f) or not h['thumb']: break
            try: b = get(h['thumb']); open(f, 'wb').write(b)
            except Exception: time.sleep(3 + 4 * k)
        return f
    with cf.ThreadPoolExecutor(2) as ex: files = list(ex.map(th, c))
    json.dump(c, open(os.path.join(CAND, f'{shot}.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    cols, W = 4, 400; rows = (len(c) + cols - 1) // cols; H = 225
    sheet = Image.new('RGB', (cols * W, max(1, rows) * (H + 22)), 'black'); dr = ImageDraw.Draw(sheet)
    for i, (h, f) in enumerate(zip(c, files)):
        try: im = Image.open(f).convert('RGB'); im.thumbnail((W, H))
        except Exception: continue
        x, y = (i % cols) * W, (i // cols) * (H + 22); sheet.paste(im, (x, y))
        dr.text((x + 4, y + H + 4), f"{i}:{h['id']} {h['dur']}s {h['w']}p {h['tags'][:30]}", fill='yellow')
    sheet.save(os.path.join(CAND, f'sheet_{shot}.jpg'), quality=85)
    print(shot, len(c))
