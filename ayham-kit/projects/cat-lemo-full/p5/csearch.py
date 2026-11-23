# Commons search -> commons/<tag>.json + labelled contact sheet commons/sheet_<tag>.jpg (licence shown)
import json, os, sys, urllib.parse, urllib.request, time
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(HERE, 'commons')
UA = {'User-Agent': 'cat-broll-research/1.0 (personal video project)'}
def get(u):
    for k in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40).read()
        except Exception as e: time.sleep(4 + 5 * k)
    raise RuntimeError('fail ' + u)
tag, qs = sys.argv[1], sys.argv[2:]
res = []
for q in qs:
    u = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'format': 'json', 'generator': 'search', 'gsrsearch': q + ' filetype:bitmap', 'gsrnamespace': 6, 'gsrlimit': 8,
        'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata', 'iiurlwidth': 400})
    d = json.loads(get(u)); time.sleep(1)
    for p in (d.get('query', {}).get('pages', {}) or {}).values():
        ii = p['imageinfo'][0]; m = ii.get('extmetadata', {})
        res.append({'title': p['title'], 'q': q, 'w': ii['width'], 'h': ii['height'], 'url': ii['url'], 'thumb': ii['thumburl'], 'page': ii['descriptionurl'],
                    'lic': m.get('LicenseShortName', {}).get('value', '?'), 'date': (m.get('DateTimeOriginal', {}).get('value', '') or '')[:30]})
json.dump(res, open(os.path.join(D, tag + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
W, H = 400, 260; cols = 4; rows = (len(res) + 3) // 4
sh = Image.new('RGB', (cols * W, rows * (H + 30)), 'black'); dr = ImageDraw.Draw(sh)
for i, r in enumerate(res):
    f = os.path.join(D, f'{tag}_{i}.jpg')
    try:
        if not os.path.exists(f): open(f, 'wb').write(get(r['thumb'])); time.sleep(0.5)
        im = Image.open(f).convert('RGB'); im.thumbnail((W, H))
    except Exception: continue
    x, y = (i % cols) * W, (i // cols) * (H + 30); sh.paste(im, (x, y))
    dr.text((x + 3, y + H + 2), f"{i} {r['lic'][:18]} {r['w']}x{r['h']}", fill='yellow'); dr.text((x + 3, y + H + 15), r['title'][5:60], fill='white')
sh.save(os.path.join(D, f'sheet_{tag}.jpg'), quality=85); print(tag, len(res))
