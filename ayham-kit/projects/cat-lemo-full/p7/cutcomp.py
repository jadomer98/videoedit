# p7 live files: ONE muted 1920x1080 25 fps file per LIVE window, frame-exact, out/p7/live_p7_<name>.mp4. Real footage only; the doc-kit
# callouts (words, rims, frames, masks) stay LIVE draws on top (p7/draws). Geometry here = geometry in the draws (keep both in step).
# usage: python -I -X utf8 p7/cutcomp.py [R1 R2 ...]
import json, math, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PD = os.path.join(HERE, 'p7'); OUT = os.path.join(HERE, 'out', 'p7'); os.makedirs(OUT, exist_ok=True); A = os.path.join(HERE, 'assets', 'p7')
L = json.load(open(os.path.join(PD, 'live.json'), encoding='utf-8')); P = json.load(open(os.path.join(PD, 'picked.json'), encoding='utf-8'))
WORDS = json.load(open(os.path.join(HERE, 'words.json'), encoding='utf-8'))
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36'
FR = lambda s: int(round(s * 25))
def fsnap(s): return math.ceil(s * 25 - 0.5 - 1e-6) / 25
def norm(x):
    import re; x = re.sub(r'[ً-ْـ؟?!.,،:"«»]', '', x); return x.translate(str.maketrans('أإآٱةىؤئ', 'ااااهيوي'))
def Wd(t, near): return fsnap(min((w for w in WORDS if norm(w['t']) == norm(t) and abs(w['s'] - near) <= 2.5), key=lambda w: abs(w['s'] - near))['s'])
def clip_frames(cid, t_in, n, speed=1.0, size=(1920, 1080)):
    w, h = size; vf = f"setpts=PTS/{speed},fps=25,scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos,crop={w}:{h},setsar=1"
    loc = os.path.join(OUT, 'src', f'{cid}.mp4'); src = ['-i', loc] if os.path.exists(loc) else ['-user_agent', UA, '-i', P[str(cid)]['hd']]   # local copy first (HTTP reads can truncate)
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', f'{t_in:.3f}'] + src + [ '-vf', vf, '-frames:v', str(n), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    last = None
    for _ in range(n):
        b = p.stdout.read(w * h * 3)
        if len(b) < w * h * 3: break
        last = np.frombuffer(b, np.uint8).reshape(h, w, 3); yield last
    p.stdout.close(); p.wait()
def writer(name):
    out = os.path.join(OUT, f'live_p7_{name}.mp4')
    return out, subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1920x1080', '-r', '25', '-i', '-', '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
def grade(a, dark=0.0, sat=1.0, tint=(1, 1, 1)):   # doc grade: desaturate, tint, darken
    f = a.astype(np.float32); g = f.mean(axis=2, keepdims=True); f = g + (f - g) * sat; f = f * np.array(tint, np.float32) * (1 - dark); return np.clip(f, 0, 255).astype(np.uint8)
def cover(im, w, h, s=1.0, fx=0.5, fy=0.5):
    k = max(w / im.width, h / im.height) * s; im2 = im.resize((max(w, round(im.width * k)), max(h, round(im.height * k))), Image.LANCZOS)
    x, y = int((im2.width - w) * fx), int((im2.height - h) * fy); return im2.crop((x, y, x + w, y + h))
only = sys.argv[1:]
def run(name):
    sp = L[name]; a, b = sp['from'], sp['to']; n = FR(b) - FR(a); out, wp = writer(name); c = sp.get('comp'); k = 0
    def put(arr):
        nonlocal k
        if k < n: wp.stdin.write(np.ascontiguousarray(arr, np.uint8).tobytes()); k += 1
    if name == 'R1':     # Grimm 1812 page (desk, slow push) → the page tears on «ابعد» → archive shelves (164603, slowed, before the hand comes in)
        tA = FR(Wd('ابعد', 1372.16)) - FR(a); page = Image.open(os.path.join(A, 'grimm238.jpg')).convert('RGB')
        bg = Image.new('RGB', (1920, 1080), (20, 18, 16)); vg = Image.new('L', (1920, 1080), 0); ImageDraw.Draw(vg).ellipse((-300, -400, 2220, 1480), fill=255); vg = vg.filter(ImageFilter.GaussianBlur(160))
        bg = Image.composite(bg, Image.new('RGB', (1920, 1080), (4, 3, 2)), vg)
        def pageframe(i):
            S = c['s0'] * (1 + c['push'] * i / tA); h = int(c['h'] * S); w = int(h * page.width / page.height); im = bg.copy()
            sh = Image.new('L', (1920, 1080), 0); x0, y0 = int(c['cx'] - w / 2), int(c['cy'] - h / 2); ImageDraw.Draw(sh).rectangle((x0 + 14, y0 + 22, x0 + w + 14, y0 + h + 22), fill=150)
            im.paste((0, 0, 0), (0, 0), sh.filter(ImageFilter.GaussianBlur(18))); im.paste(page.resize((w, h), Image.LANCZOS), (x0, y0)); return np.asarray(im)
        for i in range(tA): put(pageframe(i))
        last = pageframe(tA); arch = list(clip_frames(c['clip']['id'], c['clip']['in'], n - tA, c['clip']['speed']))
        tear = [(960 + 30 * math.sin(j * 2.1) + (24 if j % 2 else -20), -40 + j * 1160 / 24) for j in range(25)]
        mL = Image.new('L', (1920, 1080), 0); ImageDraw.Draw(mL).polygon([(-10, -60)] + tear + [(-10, 1140)], fill=255)
        for j, fr in enumerate(arch):
            fr = grade(fr, 0.12, 0.6, (0.95, 0.97, 1.05)); tp = min(1.0, j / c['tearF'])
            if tp < 1:
                e = tp * tp; base = Image.fromarray(fr); pg = Image.fromarray(last)
                for side, (dx, dy, rot) in ((0, (-760, -380, 14)), (1, (780, 460, -12))):
                    m = mL if side == 0 else Image.eval(mL, lambda v: 255 - v)
                    piece = Image.new('RGBA', (1920, 1080)); piece.paste(pg, (0, 0), m)
                    piece = piece.rotate(rot * e, resample=Image.BILINEAR, center=(960, 540), translate=(dx * e, dy * e))
                    base.paste(piece, (0, 0), piece)
                fr = np.asarray(base)
            put(fr)
    elif name == 'R2':   # the ledger (5441), graded; a loupe magnifies ×mag inside a circle at A (lands on «الضريبي»), glides to B on «مصاري»
        tA, tB = FR(Wd('الضريبي', 1406.84)) - FR(a), FR(Wd('مصاري', 1412.28)) - FR(a); r, mag = c['r'], c['mag']
        mask = Image.new('L', (2 * r, 2 * r), 0); ImageDraw.Draw(mask).ellipse((0, 0, 2 * r - 1, 2 * r - 1), fill=255)
        for i, fr in enumerate(clip_frames(c['clip']['id'], c['clip']['in'], n)):
            fr = grade(fr, 0.30, 0.45, (1.02, 0.98, 0.9)); im = Image.fromarray(fr)
            if i >= tA:
                u = min(1, max(0, (i - tB) / 12)); u = u * u * (3 - 2 * u); cx = c['A'][0] + (c['B'][0] - c['A'][0]) * u; cy = c['A'][1] + (c['B'][1] - c['A'][1]) * u
                rr = r * min(1, (i - tA + 1) / 6); sw = r / mag
                crop = im.crop((int(cx - sw), int(cy - sw), int(cx + sw), int(cy + sw))).resize((2 * r, 2 * r), Image.LANCZOS)
                crop = Image.fromarray(grade(np.asarray(crop), -0.25, 0.8)); m = mask.resize((max(1, int(2 * rr)),) * 2); crop = crop.resize(m.size)
                im.paste(crop, (int(cx - rr), int(cy - rr)), m)
            put(np.asarray(im))
    elif name == 'R5':   # split: left 17257 (columns), right 28237 (a dark doorway), each a 958 px half
        Lf = clip_frames(c['left']['id'], c['left']['in'], n, c['left'].get('speed', 1.0), (958, 1080)); Rf = clip_frames(c['right']['id'], c['right']['in'], n, c['right'].get('speed', 1.0), (958, 1080))
        for l, rr in zip(Lf, Rf):
            fr = np.zeros((1080, 1920, 3), np.uint8); fr[:, :958] = grade(l, 0.25, 0.35, (1.0, 0.97, 0.92)); fr[:, 962:] = grade(rr, 0.0, 0.6, (0.95, 1.0, 1.1)); put(fr)
    elif name == 'R7':   # US map plate (slow push) + two insets: DC (2125 S Street NW photo, push) on «بوشنطن», LA (132055 aerial) on «انجلوس»
        tD, tL = FR(Wd('بوشنطن', 1620.08)) - FR(a), FR(Wd('انجلوس', 1621.28)) - FR(a); plate = Image.open(os.path.join(A, 'usmap.png')).convert('RGB')
        ss = Image.open(os.path.join(A, 'sstreet.jpg')).convert('RGB'); la = list(clip_frames(c['la']['id'], c['la']['in'], n - tL, 1.0, tuple(c['boxL'][2:])))
        for i in range(n):
            z = 1 + 0.05 * i / n; im = plate.resize((int(1920 * z), int(1080 * z)), Image.BILINEAR); ox, oy = int((im.width - 1920) / 2), int((im.height - 1080) / 2); im = im.crop((ox, oy, ox + 1920, oy + 1080))
            for t0, box, src in ((tD, c['boxD'], 'dc'), (tL, c['boxL'], 'la')):
                if i < t0: continue
                x, y, w, h = box; rv = min(1, (i - t0 + 1) / 6)
                if src == 'dc': pic = cover(ss, w, h, 1 + 0.08 * (i - t0) / max(1, n - t0), 0.5, 0.62)
                else: pic = Image.fromarray(grade(la[min(i - t0, len(la) - 1)], 0.1, 0.75))
                hh = max(1, int(h * rv)); im.paste(pic.crop((0, 0, w, hh)), (x, y))
            put(np.asarray(im))
    else:                # plain sequences (R4, R8): clips cut on their words, graded per clip
        for cl in sp['clips']:
            m = FR(cl['to']) - FR(cl['from'])
            for fr in clip_frames(cl['id'], cl['in'], m, cl.get('speed', 1.0)): put(grade(255 - fr if cl.get('invert') else fr, cl.get('dark', 0.2), cl.get('sat', 0.6), tuple(cl.get('tint', (1, 1, 1)))))
    while k < n: put(np.zeros((1080, 1920, 3), np.uint8))   # never short
    wp.stdin.close(); wp.wait(); print('made', os.path.basename(out), n, 'frames')
for name, sp in L.items():
    if sp.get('face') or (only and name not in only): continue
    run(name)
