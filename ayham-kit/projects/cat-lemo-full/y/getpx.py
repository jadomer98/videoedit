# usage: python -I y/getpx.py name=id ...  -> assets/y/src/<name>.jpg (Pixabay 1280 px "large")
import sys, json, urllib.request, urllib.parse, os
KEY = open(os.path.expanduser('~/.config/broll-keys/pixabay.txt')).read().strip(); UA = {'User-Agent': 'Mozilla/5.0'}
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'y', 'src')
for a in sys.argv[1:]:
    n, i = a.split('=')
    h = json.load(urllib.request.urlopen(urllib.request.Request('https://pixabay.com/api/?' + urllib.parse.urlencode({'key': KEY, 'id': i}), headers=UA)))['hits'][0]
    open(os.path.join(out, n + '.jpg'), 'wb').write(urllib.request.urlopen(urllib.request.Request(h['largeImageURL'], headers=UA)).read()); print(n, i, h['tags'][:50])
