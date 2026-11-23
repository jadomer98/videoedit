"""Does a video start from this photo? (So the tool never keeps someone else's / an older video.)

usage: python samecheck.py <video> <photo>
prints JSON {"diff": 0..255}: mean difference of the first frame and the photo, both centre-cropped to the video's
shape and shrunk to 64 px wide, in grey. Same picture ~ <20; a different picture ~ >40.
"""
import json
import sys

import cv2
import numpy as np


def read_img(p):
    return cv2.imdecode(np.fromfile(p, dtype=np.uint8), cv2.IMREAD_COLOR)   # handles Arabic paths


def crop_to(img, aspect):
    h, w = img.shape[:2]
    if w / h > aspect:
        nw = int(h * aspect); x = (w - nw) // 2; return img[:, x:x + nw]
    nh = int(w / aspect); y = (h - nh) // 2; return img[y:y + nh, :]


def small(img, aspect):
    g = cv2.cvtColor(crop_to(img, aspect), cv2.COLOR_BGR2GRAY)
    return cv2.resize(g, (64, max(8, int(64 / aspect))), interpolation=cv2.INTER_AREA).astype(np.float32)


frame = read_img(sys.argv[1])          # a picture (e.g. a Vibes grid thumbnail) ...
ok = frame is not None
if not ok:                             # ... or a video: its first frame
    cap = cv2.VideoCapture(sys.argv[1])
    ok, frame = cap.read()
    cap.release()
photo = read_img(sys.argv[2])
if not ok or photo is None:
    print(json.dumps({"diff": 255, "error": "unreadable"}))
    sys.exit(0)
aspect = frame.shape[1] / frame.shape[0]
a, b = small(frame, aspect), small(photo, aspect)
b = cv2.resize(b, (a.shape[1], a.shape[0]))
print(json.dumps({"diff": round(float(np.mean(np.abs(a - b))), 1)}))
