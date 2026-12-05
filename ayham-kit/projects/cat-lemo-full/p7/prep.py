# p7 asset prep: kino-montage print grade (ink -> paper, one percentile pair per picture, S-curve) and the silent-film redraw of the
# courthouse photo (grey wash steps + dark-side contours + 45deg hatching in the darks). usage: python -I -X utf8 p7/prep.py
import os, numpy as np
from PIL import Image, ImageFilter
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); A = os.path.join(HERE, 'assets', 'p7'); DL = os.path.join(HERE, 'assets', 'dl')
INK, PAPER = np.array([0x14, 0x12, 0x10], float), np.array([0xED, 0xE4, 0xD0], float)
def kino(src, out, crop=None, s=0.32, maxw=1600, lo=0.8, hi=99.4):
    im = Image.open(src).convert('L')
    if crop: W, H = im.size; im = im.crop((int(crop[0] * W), int(crop[1] * H), int(crop[2] * W), int(crop[3] * H)))
    if im.width > maxw: im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    x = np.asarray(im, float) / 255; a, b = np.percentile(x, lo), np.percentile(x, hi); x = np.clip((x - a) / (b - a), 0, 1)
    g = np.clip(x + s * (x - 0.5) * (1 - np.abs(2 * x - 1)) * 2, 0, 1)
    rgb = INK + (PAPER - INK) * g[..., None]; Image.fromarray(rgb.astype(np.uint8)).save(os.path.join(A, out), quality=92); print(out, im.size)
kino(os.path.join(A, 'irs.jpg'), 'km_irs.jpg', (0.03, 0.065, 0.955, 0.76))
kino(os.path.join(A, 'doj.jpg'), 'km_doj.jpg', (0.0, 0.0, 1.0, 0.80))
kino(os.path.join(DL, 'k1ledger_0_px1428230.jpg'), 'km_ledger.jpg')
kino(os.path.join(DL, 'k3box_0_px1850170.jpg'), 'km_boxes.jpg')
kino(os.path.join(DL, 'k3cab_1_px3930337.jpg'), 'km_files.jpg')
kino(os.path.join(DL, 'k3cab_3_px283251.jpg'), 'km_cards.jpg')
# silent film redraw (Prettyman courthouse, PD): 5 wash steps, contours on the dark side of edges, hatching (then crossed) in the darks
im = Image.open(os.path.join(A, 'prettyman.jpg')).convert('L'); W, H = im.size; im = im.crop((0, int(0.02 * H), W, int(0.86 * H)))
im = im.resize((1440, round(im.height * 1440 / im.width)), Image.LANCZOS); x = np.asarray(im, float) / 255
sm = np.asarray(im.filter(ImageFilter.GaussianBlur(2)), float) / 255
post = np.round(sm * 4) / 4; post = 0.07 + post * (0.93 - 0.07)
g1 = np.asarray(im.filter(ImageFilter.GaussianBlur(1.2)), float) / 255; g2 = np.asarray(im.filter(ImageFilter.GaussianBlur(3.2)), float) / 255
dog = g1 - g2; line = np.clip(-dog * 9, 0, 1)
yy, xx = np.mgrid[0:post.shape[0], 0:post.shape[1]]
h1 = ((xx + yy) % 7) < 1.6; h2 = ((xx - yy) % 7) < 1.6
dark = sm < 0.42; darker = sm < 0.24
out = post.copy(); out[dark & h1] *= 0.55; out[darker & h2] *= 0.55; out = out * (1 - 0.85 * line)
Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8)).save(os.path.join(A, 'sf_court.jpg'), quality=92); print('sf_court.jpg', out.shape)
