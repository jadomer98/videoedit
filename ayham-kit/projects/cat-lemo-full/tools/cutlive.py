# usage: python -I -X utf8 tools/cutlive.py <part>   (reads <part>/live.json + <part>/picked.json)
# For every LIVE window with clips/photos: ONE muted 1920x1080 25 fps file out/<part>/live_<name>.mp4, the stock pieces cut
# on their timeline lengths (frame-exact, from each clip's `in`), photos moving (push / panL / split-left+right).
# Only the needed seconds are read from the HD source. The doc-kit callouts stay LIVE draws on top (never baked here).
import json, os, subprocess, sys
from PIL import Image
FPS = 25
part = sys.argv[1]
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PD = os.path.join(HERE, part); OUT = os.path.join(HERE, 'out', part); TMP = os.path.join(OUT, 'tmp'); os.makedirs(TMP, exist_ok=True)
L = json.load(open(os.path.join(PD, 'live.json'), encoding='utf-8'))
P = json.load(open(os.path.join(PD, 'picked.json'), encoding='utf-8'))
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36'
VF = 'scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080,setsar=1,fps=25'
ENC = ['-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', '25']
fr = lambda s: int(round(s * FPS))
def run(a): r = subprocess.run(['ffmpeg', '-v', 'error', '-y'] + a, capture_output=True, text=True); assert r.returncode == 0, r.stderr[-400:]
def photo_src(ph):
    f = os.path.join(HERE, 'assets', part, ph['file'])
    return Image.open(f).convert('RGB')
def cover(im, w, h, s=1.0):
    k = max(w / im.width, h / im.height) * s; im2 = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    x, y = (im2.width - w) // 2, (im2.height - h) // 2; return im2.crop((x, y, x + w, y + h))
for name, sp in L.items():
    if sp.get('face') or not (sp.get('clips') or sp.get('photos')): continue
    out = os.path.join(OUT, f'live_{part}_{name}{sp.get("suffix", "")}.mp4' if part != 'p4' else f'live_{name}.mp4')
    if os.path.exists(out): print('have', out); continue
    pieces = [(c['from'], 'clip', c) for c in sp.get('clips', [])]
    phs = sp.get('photos', []); seen = set()
    for ph in phs:
        key = (ph['from'], ph['to'])
        if key in seen: continue
        seen.add(key); pieces.append((ph['from'], 'photo', [p for p in phs if (p['from'], p['to']) == key]))
    pieces.sort(key=lambda x: x[0]); segs = []
    for i, (t0, kind, it) in enumerate(pieces):
        seg = os.path.join(TMP, f'{name}_{i}.mp4')
        if kind == 'clip':
            n = fr(it['to']) - fr(it['from'])
            vf = VF if not it.get('crop') else "crop=iw*{2}:ih*{3}:iw*{0}:ih*{1},".format(*it['crop']) + VF
            run(['-user_agent', UA, '-i', P[str(it['id'])]['hd'], '-ss', f"{it['in']:.3f}", '-frames:v', str(n), '-vf', vf] + ENC + [seg])
        else:
            n = fr(it[0]['to']) - fr(it[0]['from'])
            if it[0]['move'].startswith('split'):
                right = next(p for p in it if p['move'] == 'split-right'); left = next(p for p in it if p['move'] == 'split-left')
                base = Image.new('RGB', (3840, 2160)); base.paste(cover(photo_src(left), 1920, 2160), (0, 0)); base.paste(cover(photo_src(right), 1920, 2160), (1920, 0))
                z = "1.0+0.05*on/{n}".format(n=n)
            else:
                base = cover(photo_src(it[0]), 3840, 2160, 1.08)
                z = "1.0+0.08*on/{n}".format(n=n) if it[0]['move'] == 'push' else '1.06'
            png = os.path.join(TMP, f'{name}_{i}.png'); base.save(png)
            xe = "iw/2-(iw/zoom/2)" if it[0]['move'] != 'panL' else "(iw-iw/zoom)*(0.7-0.4*on/{n})".format(n=n)
            run(['-loop', '1', '-i', png, '-frames:v', str(n), '-vf', f"zoompan=z='{z}':x='{xe}':y='ih/2-(ih/zoom/2)':d=1:s=1920x1080:fps=25,setsar=1"] + ENC + [seg])
        segs.append(seg)
    lst = os.path.join(TMP, f'{name}.txt'); open(lst, 'w').write(''.join(f"file '{s}'\n" for s in segs))
    run(['-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', out])
    print('made', out, f"{sp['to'] - sp['from']:.2f}s")
