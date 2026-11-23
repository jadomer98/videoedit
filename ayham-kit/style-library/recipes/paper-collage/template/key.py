import sys, numpy as np
from PIL import Image, ImageFilter
for f in sys.argv[1:]:
    im = np.asarray(Image.open(f).convert('RGB')).astype(np.float32)
    r,g,b = im[...,0],im[...,1],im[...,2]
    # green dominance -> background
    gd = g - np.maximum(r,b)
    a = np.clip(1 - (gd-18)/30, 0, 1)  # gd>48 fully transparent
    m = Image.fromarray((a*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    a = np.asarray(m).astype(np.float32)/255
    # despill
    g2 = np.where(gd>0, np.maximum(r,b)+0.3*gd*0, g)
    out = np.dstack([r, np.minimum(g, np.maximum(r,b)+4), b, a*255]).clip(0,255).astype(np.uint8)
    o = Image.fromarray(out, 'RGBA'); bb = o.getbbox(); o = o.crop(bb)
    o.save(f.replace('_raw',''))
    print(f, o.size)
