# US map plate for R7 (from data/usa48.js, Natural Earth PD) + DC / LA positions by an Albers fit. usage: python -I -X utf8 p7/usmap.py
import json, math, os, re
from PIL import Image, ImageDraw, ImageFilter
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(HERE, 'data', 'usa48.js'), encoding='utf-8').read()
U = json.loads(re.search(r'const USA48 = (\[.*?\]\]\]);', src, re.S).group(1)); H0 = float(re.search(r'USA48_H = ([\d.]+)', src).group(1))
def alb(lon, lat, p1=29.5, p2=45.5, l0=-96, f0=23):
    r = math.radians; n = (math.sin(r(p1)) + math.sin(r(p2))) / 2; C = math.cos(r(p1)) ** 2 + 2 * n * math.sin(r(p1))
    rho = lambda f: math.sqrt(C - 2 * n * math.sin(r(f))) / n; th = n * r(lon - l0); return rho(f0) and (rho(lat) * math.sin(th), rho(f0) - rho(lat) * math.cos(th))
pts = [alb(-124.7, 48.4), alb(-67.0, 44.8), alb(-81.0, 25.1), alb(-95.15, 49.38), alb(-97.4, 25.9)]
x0 = min(p[0] for p in pts); x1 = max(p[0] for p in pts); ytop = max(p[1] for p in pts); ybot = min(p[1] for p in pts)
k = 1 / (x1 - x0); ky = H0 / (ytop - ybot)
norm = lambda lon, lat: ((alb(lon, lat)[0] - x0) * k, (ytop - alb(lon, lat)[1]) * ky)
DC, LA = norm(-77.04, 38.91), norm(-118.24, 34.05)
# plate: map width 1500 px centred, dark ink land, thin light borders, on near-black paper
W0 = 1500; ox = 960 - W0 / 2; oy = 560 - W0 * H0 / 2
im = Image.new('RGB', (1920, 1080), (12, 13, 16)); d = ImageDraw.Draw(im)
for P in U: d.polygon([(ox + x * W0, oy + y * W0) for x, y in P], fill=(38, 42, 48))
for P in U: d.line([(ox + x * W0, oy + y * W0) for x, y in P] + [(ox + P[0][0] * W0, oy + P[0][1] * W0)], fill=(120, 126, 134), width=2)
im.save(os.path.join(HERE, 'assets', 'p7', 'usmap.png'))
geo = {'DC': [round(ox + DC[0] * W0, 1), round(oy + DC[1] * W0, 1)], 'LA': [round(ox + LA[0] * W0, 1), round(oy + LA[1] * W0, 1)]}
json.dump(geo, open(os.path.join(HERE, 'p7', 'usmap.json'), 'w')); print(geo)
chk = im.copy(); dd = ImageDraw.Draw(chk); [dd.ellipse((x - 8, y - 8, x + 8, y + 8), outline=(255, 60, 40), width=3) for x, y in geo.values()]; chk.resize((960, 540)).save(os.path.join(HERE, 'p7', 'cand', 'usmap_chk.jpg'))
