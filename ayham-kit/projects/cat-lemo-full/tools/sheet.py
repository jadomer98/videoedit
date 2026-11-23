# usage: sheet.py out.jpg cols w img1[|label] img2[|label] ...  (labels drawn under each tile)
import sys
from PIL import Image, ImageDraw, ImageFont
out, cols, w = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
items = [a.split('|', 1) + [''] for a in sys.argv[4:]]
ims = [Image.open(p).convert('RGB') for p, *_ in items]
h = int(w * 9 / 16); lab = 22
rows = (len(ims) + cols - 1) // cols
S = Image.new('RGB', (cols * w, rows * (h + lab)), (20, 20, 20)); d = ImageDraw.Draw(S)
try: font = ImageFont.truetype('C:/Windows/Fonts/consola.ttf', 15)
except Exception: font = None
for i, (im, (p, l, *_)) in enumerate(zip(ims, items)):
    im = im.copy(); im.thumbnail((w, h)); x, y = (i % cols) * w, (i // cols) * (h + lab)
    S.paste(im, (x + (w - im.width) // 2, y + (h - im.height) // 2)); d.text((x + 6, y + h + 3), l or p.split('/')[-1][:60], fill=(230, 230, 230), font=font)
S.save(out, quality=88)
