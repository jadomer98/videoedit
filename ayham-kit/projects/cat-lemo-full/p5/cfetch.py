# fetch Commons files as 1920px thumbs (standard size, no 429): python -I -X utf8 p5/cfetch.py <out.jpg> "<File:title>" ...pairs
import json, sys, urllib.parse, urllib.request, time
from PIL import Image
UA = {'User-Agent': 'cat-broll-research/1.0 (personal video project)'}
def get(u):
    for k in range(5):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read()
        except Exception as e: err = e; time.sleep(6 + 6 * k)
    raise RuntimeError(repr(err) + u)
a = sys.argv[1:]
for out, title in zip(a[::2], a[1::2]):
    q = lambda w: next(iter(json.loads(get('https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'format': 'json', 'titles': title, 'prop': 'imageinfo', 'iiprop': 'url|size', 'iiurlwidth': w})))['query']['pages'].values()))['imageinfo'][0]
    ii = q(1920); w = next(x for x in (1920, 1280, 960, 500) if x < ii['width'])
    u = (ii if w == 1920 else q(w))['thumburl']
    open(out, 'wb').write(get(u)); print(out, Image.open(out).size); time.sleep(2)
