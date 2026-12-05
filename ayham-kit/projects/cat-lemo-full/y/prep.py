# Yazan look assets for the cat video, 1802-2140 (method: yazan-motion-graphic cutouts.py / textures.py, rewritten for 16:9 + grey backgrounds)
# usage: python -I y/prep.py   -> assets/y/c_*.png (scissor-cut B&W objects), assets/y/f_*.jpg (B&W prints), assets/y/t_*.png + paper*.jpg
import os, numpy as np, cv2
from PIL import Image
H0 = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'y'); SRC = os.path.join(H0, 'src'); COM = os.path.join(H0, 'com')
rng = np.random.default_rng(7)
def noise(h, w, s, seed=0):
    r = np.random.default_rng(seed); a = r.normal(size=(max(2, h // s + 2), max(2, w // s + 2))).astype('f4'); return cv2.resize(a, (w, h), interpolation=cv2.INTER_CUBIC)
def tone(g):   # warm archival B&W: contrast, slight lift, grain
    t = g.astype('f4') / 255; t = np.clip((t - .5) * 1.15 + .5, 0, 1); t = np.clip(t + rng.normal(0, .02, t.shape), 0, 1)
    return np.stack([t * 240 + 10, t * 238 + 10, t * 232 + 10], -1)
def cut(name, tol=16, crop=None, maxw=1100, keep_frac=0.02):
    im = cv2.imread(os.path.join(SRC, name + '.jpg'), cv2.IMREAD_UNCHANGED); alpha = None
    if im.shape[2] == 4:   # a transparent PNG: its own alpha is the object
        alpha = im[..., 3]; im = (im[..., :3] * (alpha[..., None] / 255.) + 255 * (1 - alpha[..., None] / 255.)).astype('u1')
    if crop: h, w = im.shape[:2]; x0, y0, x1, y1 = crop; im = im[int(y0 * h):int(y1 * h), int(x0 * w):int(x1 * w)]
    s = min(1, maxw / im.shape[1]); im = cv2.resize(im, None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
    g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY); h, w = g.shape; pad = 40
    G = cv2.copyMakeBorder(g, pad, pad, pad, pad, cv2.BORDER_REPLICATE); C = cv2.copyMakeBorder(im, pad, pad, pad, pad, cv2.BORDER_REPLICATE)
    blur = cv2.GaussianBlur(C, (0, 0), 1.2)
    ff = np.zeros((G.shape[0] + 2, G.shape[1] + 2), 'u1'); bg = np.zeros(G.shape, bool)
    for p in [(2, 2), (G.shape[1] - 3, 2), (2, G.shape[0] - 3), (G.shape[1] - 3, G.shape[0] - 3)]:
        f2 = ff.copy(); cv2.floodFill(blur.copy(), f2, p, (0, 0, 0), (tol,) * 3, (tol,) * 3, cv2.FLOODFILL_MASK_ONLY | cv2.FLOODFILL_FIXED_RANGE | 8 | (255 << 8)); bg |= f2[1:-1, 1:-1] > 0
    m = (~bg).astype('u1')
    if alpha is not None: m = (cv2.copyMakeBorder(cv2.resize(alpha, (w, h)), pad, pad, pad, pad, cv2.BORDER_CONSTANT, value=0) > 128).astype('u1')
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((5, 5), 'u1'))
    N, lab, st, _ = cv2.connectedComponentsWithStats(m); keep = np.zeros_like(m)
    big = st[1:, 4].max() if N > 1 else 0
    for i in range(1, N):
        if st[i, 4] > keep_frac * big: keep[lab == i] = 1
    m = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, np.ones((9, 9), 'u1'))
    d = cv2.distanceTransform(1 - m, cv2.DIST_L2, 5); lim = 8 + 3 * noise(*m.shape, 40, 3)
    a = cv2.GaussianBlur(((d < lim) | (m > 0)).astype('f4'), (0, 0), 1.2); a = np.clip((a - .3) / .4, 0, 1)
    inner = cv2.GaussianBlur(m.astype('f4'), (0, 0), 1.0)
    rgb = tone(G) * inner[..., None] + np.array([247, 245, 239], 'f4') * (1 - inner[..., None])
    ys, xs = np.where(a > .02); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    out = np.dstack([rgb, a * 255]).clip(0, 255).astype('u1')[y0:y1, x0:x1]
    Image.fromarray(out, 'RGBA').save(os.path.join(H0, f'c_{name}.png')); print('c_' + name, out.shape[1], out.shape[0])
def full(name, src=None, maxw=1500, color=False):
    im = cv2.imread(src or os.path.join(SRC, name + '.jpg')); s = min(1, maxw / im.shape[1]); im = cv2.resize(im, None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
    g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY); g = cv2.addWeighted(g, 1.3, cv2.GaussianBlur(g, (0, 0), 2.5), -.3, 0)
    rgb = tone(g)[..., ::-1]; cv2.imwrite(os.path.join(H0, f'f_{name}.jpg'), rgb.clip(0, 255).astype('u1'), [cv2.IMWRITE_JPEG_QUALITY, 92]); print('f_' + name, im.shape[1], im.shape[0])
# ---- paper world (16:9) ----
def textures():
    H, W = 1700, 3000
    gy, gx = np.gradient(noise(H, W, 420, 5))
    p = np.full((H, W), 243., 'f4') + 2.2 * noise(H, W, 300, 1) + 1.6 * noise(H, W, 60, 2) + 1.3 * noise(H, W, 9, 3) + rng.normal(0, 2.2, (H, W)) + np.clip((gx + gy) * 700, -7, 7)
    q = p.copy()
    for x in range(30, W, 64): q[:, x:x + 2] -= 20
    for y in range(30, H, 64): q[y:y + 2, :] -= 20
    Image.fromarray(np.stack([q + 1, q, q - 5], -1).clip(0, 255).astype('u1')).save(os.path.join(H0, 'paper.jpg'), quality=92)
    d = np.full((H, W), 24., 'f4') + 2 * noise(H, W, 200, 11) + 1.5 * noise(H, W, 20, 12) + rng.normal(0, 2.5, (H, W)) + np.clip((gx + gy) * 350, -6, 8)
    Image.fromarray(np.stack([d + 1, d, d], -1).clip(0, 255).astype('u1')).save(os.path.join(H0, 'dark.jpg'), quality=92)
    r = (p - 243) / 243 + 1
    Image.fromarray(np.stack([225 * r, 37 * r, 27 * r], -1).clip(0, 255).astype('u1')).save(os.path.join(H0, 'red.jpg'), quality=92)
    def edge(L, s):
        x = np.arange(L); r = np.random.default_rng(s); e = np.zeros(L)
        for sc, am in ((220, 16), (70, 9), (22, 5), (7, 2.5), (2, 1.2)): e += am * np.interp(x, np.arange(0, L + sc, sc), r.normal(size=len(np.arange(0, L + sc, sc))))
        return e
    def torn(nm, w, h, col, seed, sides='tb', fib=14):
        Y, X = np.mgrid[0:h, 0:w].astype('f4'); a = np.ones((h, w), 'f4') * 999; M = 46
        if 't' in sides: a = np.minimum(a, Y - (M + edge(w, seed))[None, :])
        if 'b' in sides: a = np.minimum(a, (h - M - edge(w, seed + 1))[None, :] - Y)
        if 'l' in sides: a = np.minimum(a, X - (M + edge(h, seed + 2))[:, None])
        if 'r' in sides: a = np.minimum(a, (w - M - edge(h, seed + 3))[:, None] - X)
        f = fib + 7 * noise(h, w, 16, seed + 9); al = np.clip(a + .5, 0, 1); ink = np.clip((a - f) / 2, 0, 1)
        g = 1 + .02 * noise(h, w, 120, seed) + .018 * noise(h, w, 8, seed + 1) + np.random.default_rng(seed).normal(0, .016, (h, w))
        c = np.array(col, 'f4')[None, None] * g[..., None]; fi = np.array([246, 243, 236], 'f4')[None, None] * g[..., None]
        Image.fromarray(np.dstack([c * ink[..., None] + fi * (1 - ink[..., None]), al * 255]).clip(0, 255).astype('u1'), 'RGBA').save(os.path.join(H0, nm))
    RED = (225, 37, 27)
    torn('t_red.png', 1600, 420, RED, 21); torn('t_black.png', 1600, 420, (22, 21, 21), 41); torn('t_white.png', 1600, 900, (248, 246, 241), 51, 'tblr', 10)
    torn('t_kraft.png', 1100, 700, (201, 178, 141), 71, 'tblr'); torn('t_sheet.png', 1300, 1700, (244, 242, 236), 81, 'tb')
    torn('t_wipe.png', 700, 2200, (244, 242, 236), 91, 'l')   # the torn edge of the page wipe (edge on its left side)
    h = w = 1100; Y, X = np.mgrid[0:h, 0:w].astype('f4'); th = np.arctan2(Y - 550, X - 550); R = np.hypot(Y - 550, X - 550)
    e = 520 + 4 * np.sin(3 * th + 1) + 3 * np.sin(7 * th) + 2.5 * noise(h, w, 14, 91); al = np.clip(e - R, 0, 1); g = 1 + .03 * noise(h, w, 90, 92) + .03 * noise(h, w, 6, 93)
    Image.fromarray(np.dstack([np.array(RED, 'f4')[None, None] * g[..., None], al * 255]).clip(0, 255).astype('u1'), 'RGBA').save(os.path.join(H0, 'disc.png'))
CUTS = {'cam': {}, 'ticket': {'tol': 12}, 'sack': {'tol': 22}, 'news': {}, 'pins': {'crop': (0.05, 0.1, 0.32, 0.95)}, 'box': {'tol': 10}, 'cat': {'tol': 14},
        'phone': {'tol': 10, 'crop': (0.37, 0.12, 0.6, 0.84)}, 'sugar': {'tol': 12}, 'plane': {}, 'loupe': {'tol': 12}, 'scale': {'tol': 12}, 'fork': {'tol': 14}, 'book': {'tol': 14}}
FULLS = ['gate', 'redw', 'lake', 'table', 'door', 'map', 'gov', 'web', 'torch', 'pinto']
COMS = ['cremation1907', 'tavernier1881', 'owlshrine', 'tepee1918', 'panorama1918']
if __name__ == '__main__':   # python -I y/prep.py [names...]   (no names: everything)
    import sys; only = set(sys.argv[1:])
    if not only or 'textures' in only: textures()
    for n, kw in CUTS.items():
        if not only or n in only: cut(n, **kw)
    for n in FULLS:
        if not only or n in only: full(n)
    for n in COMS:
        if not only or n in only: full(n, os.path.join(COM, n + '.jpg'))
