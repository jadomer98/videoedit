# usage: pix.py "<query>" <prefix> [n]  -> downloads Pixabay photos to assets/dl, prints id + tags
import sys, json, urllib.request, urllib.parse, os
KEY = open(os.path.expanduser('~/.config/broll-keys/pixabay.txt')).read().strip()
q, pre = sys.argv[1], sys.argv[2]; n = int(sys.argv[3]) if len(sys.argv) > 3 else 6
UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36'}
url = 'https://pixabay.com/api/?' + urllib.parse.urlencode({'key': KEY, 'q': q, 'image_type': 'photo', 'orientation': 'horizontal', 'per_page': max(3, n), 'safesearch': 'true'})
d = json.load(urllib.request.urlopen(urllib.request.Request(url, headers=UA)))
out = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets', 'dl')
for i, h in enumerate(d['hits'][:n]):
    fn = os.path.join(out, f"{pre}_{i}_px{h['id']}.jpg")
    urllib.request.urlretrieve if False else None
    data = urllib.request.urlopen(urllib.request.Request(h['largeImageURL'], headers=UA)).read()
    open(fn, 'wb').write(data)
    print(os.path.basename(fn), h['imageWidth'], h['imageHeight'], h['tags'])
