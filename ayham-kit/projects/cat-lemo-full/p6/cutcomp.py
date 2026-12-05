# p6 composite live files (the windows tools/cutlive.py can't make: several clips on screen at once).
# usage: python -I -X utf8 p6/cutcomp.py [L2 L3 ...]  -> out/p6/live_p6_<name>.mp4 (muted, 1920x1080, 25 fps, frame-exact length)
# Geometry here = geometry in the live draws (p6/draws/*.js): keep both in step.
import json, os, subprocess, sys
from PIL import Image, ImageEnhance, ImageFilter
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PD = os.path.join(HERE, 'p6'); OUT = os.path.join(HERE, 'out', 'p6'); TMP = os.path.join(OUT, 'tmp'); os.makedirs(TMP, exist_ok=True)
A = os.path.join(HERE, 'assets', 'p6')
L = json.load(open(os.path.join(PD, 'live.json'), encoding='utf-8'))
P = json.load(open(os.path.join(PD, 'picked.json'), encoding='utf-8'))
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36'
ENC = ['-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', '25']
fr = lambda s: int(round(s * 25))
def run(a): r = subprocess.run(['ffmpeg', '-v', 'error', '-y'] + a, capture_output=True, text=True); assert r.returncode == 0, r.stderr[-600:]
def src(i): return ['-user_agent', UA, '-ss', '%.3f' % i['in'], '-i', P[str(i['id'])]['hd']]
only = sys.argv[1:]
for name, sp in L.items():
    c = sp.get('comp')
    if not c or (only and name not in only): continue
    out = os.path.join(OUT, f'live_p6_{name}{sp.get("suffix", "")}.mp4'); n = fr(sp['to']) - fr(sp['from'])
    if c['kind'] == 'inset':        # L2: the grey analyst map (Blue Marble crop) + a video inset
        lon0, lat1, ppd = c['lon0'], c['lat1'], c['ppd']
        bm = Image.open(os.path.join(A, 'bm_region.jpg')).convert('RGB')            # bbox 96..116 E, 6..26 N, 120 px / degree
        k = 120; box = ((lon0 - 96) * k, (26 - lat1) * k, (lon0 - 96) * k + 1920 / ppd * k, (26 - lat1) * k + 1080 / ppd * k)
        im = bm.crop(tuple(round(v) for v in box)).resize((1920, 1080), Image.LANCZOS)
        g = ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(0.18)).enhance(1.25)
        g = Image.blend(g, Image.new('RGB', g.size, (16, 22, 28)), 0.18); png = os.path.join(TMP, f'{name}_map.png'); g.save(png)
        x, y, w, h = c['box']; cl = c['clip']
        fc = f"[1:v]scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h},setsar=1,fps=25,eq=saturation=0.85[v];[0:v][v]overlay={x}:{y}:shortest=0,format=yuv420p"
        run(['-loop', '1', '-i', png] + src(cl) + ['-filter_complex', fc, '-frames:v', str(n)] + ENC + [out])
    elif c['kind'] == 'triptych':   # L3: three vertical panels, all playing
        ins, fcs, prev = [], [], '[0:v]'
        for j, (cl, (x, y, w, h)) in enumerate(zip(c['clips'], c['boxes'])):
            ins += src(cl); fx = cl.get('fx', 0.5); fy = cl.get('fy', 0); zm = cl.get('zoom', 1)
            fcs.append(f"[{j + 1}:v]scale=-2:{round(h * zm)},crop={w}:{h}:(iw-{w})*{fx}:(ih-{h})*{fy},setsar=1,fps=25[p{j}]")
            fcs.append(f"{prev}[p{j}]overlay={x}:{y}[o{j}]"); prev = f'[o{j}]'
        fc = ';'.join(fcs) + f";{prev}format=yuv420p"
        run(['-f', 'lavfi', '-i', 'color=c=0x0c0d0f:s=1920x1080:r=25'] + ins + ['-filter_complex', fc, '-frames:v', str(n)] + ENC + [out])
    elif c['kind'] == 'strip':      # L4: a film strip scrolling left -> right: cell i centre x = X0 - i*STEP + V*t
        X0, STEP, V, Y, CW, CH = c['x0'], c['step'], c['v'], c['y'], c['cw'], c['ch']
        ins, fcs, prev = [], [], '[0:v]'
        for j, cl in enumerate(c['cells']):
            if 'file' in cl:
                ph = Image.open(os.path.join(A, cl['file'])).convert('RGB'); s = max(CW * 1.12 / ph.width, CH * 1.12 / ph.height)
                ph = ph.resize((round(ph.width * s), round(ph.height * s)), Image.LANCZOS); ox, oy = (ph.width - CW) // 2, int((ph.height - CH) * cl.get('fy', 0.5))
                png = os.path.join(TMP, f'{name}_c{j}.png'); ph.crop((ox, oy, ox + CW, oy + CH)).save(png); ins += ['-loop', '1', '-i', png]
                fcs.append(f"[{j + 1}:v]fps=25,setsar=1[p{j}]")
            else:
                ins += src(cl); fcs.append(f"[{j + 1}:v]scale={CW}:{CH}:force_original_aspect_ratio=increase,crop={CW}:{CH},setsar=1,fps=25[p{j}]")
            fcs.append(f"{prev}[p{j}]overlay=x='{X0}-{j}*{STEP}+{V}*t-{CW}/2':y={Y}:eof_action=repeat[o{j}]"); prev = f'[o{j}]'
        fc = ';'.join(fcs) + f";{prev}format=yuv420p"
        run(['-f', 'lavfi', '-i', 'color=c=0x111214:s=1920x1080:r=25'] + ins + ['-filter_complex', fc, '-frames:v', str(n)] + ENC + [out])
    elif c['kind'] == 'tv':         # L5: the clip in a 4:3 CRT screen (slight barrel, low saturation); cabinet drawn live
        x, y, w, h = c['screen']; cl = c['clip']
        fc = (f"[1:v]scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h},setsar=1,fps=25,lenscorrection=k1=0.06:k2=0.02,"
              f"eq=saturation=0.55:contrast=1.12:brightness=-0.02,gblur=sigma=0.7[v];[0:v][v]overlay={x}:{y},format=yuv420p")
        run(['-f', 'lavfi', '-i', 'color=c=0x0b0a09:s=1920x1080:r=25'] + src(cl) + ['-filter_complex', fc, '-frames:v', str(n)] + ENC + [out])
    elif c['kind'] == 'rainwin':    # L9: a dark corridor seen through rain on glass (screen blend); sharpens on its word (c['sharp'] s in)
        cor = Image.open(os.path.join(A, c['photo'])).convert('RGB'); s = max(1920 * 1.1 / cor.width, 1080 * 1.1 / cor.height)
        cor = cor.resize((round(cor.width * s), round(cor.height * s)), Image.LANCZOS); ox, oy = (cor.width - 1920) // 2, (cor.height - 1080) // 2
        cor = ImageEnhance.Brightness(ImageEnhance.Color(cor.crop((ox, oy, ox + 1920, oy + 1080))).enhance(0.5)).enhance(0.62)
        p1 = os.path.join(TMP, f'{name}_sharp.png'); p2 = os.path.join(TMP, f'{name}_soft.png'); cor.save(p1); cor.filter(ImageFilter.GaussianBlur(14)).save(p2)
        st = c['sharp']; cl = c['clip']
        fc = (f"[0:v]fps=25,zoompan=z='1.0+0.05*on/{n}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1920x1080:fps=25,format=rgba[soft];"
              f"[1:v]fps=25,zoompan=z='1.0+0.05*on/{n}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1920x1080:fps=25,format=rgba,fade=in:st={st}:d=0.8:alpha=1[sh];"
              f"[soft][sh]overlay=0:0,format=gbrp[cor];"
              f"[2:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=25,format=gbrp[rain];"
              f"[cor][rain]blend=all_mode=screen:all_opacity=0.9,format=yuv420p")
        run(['-loop', '1', '-i', p2, '-loop', '1', '-i', p1] + src(cl) + ['-filter_complex', fc, '-frames:v', str(n)] + ENC + [out])
    print('made', out, f"{n} frames")
