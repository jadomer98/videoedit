"""Does an image or video show a human face? (He wants B-roll with no faces / eyes.)

usage: python facecheck.py <file> [--frames 6]
prints JSON: {"faces": n, "max_area": 0..1, "where": [seconds...]}; exit 0 always.
Uses OpenCV YuNet (model already cached by rea-video), falls back to the Haar cascade.
A face counts when it covers >= 0.4 % of the frame (small background faces still count; he wants none).
"""
import json
import sys
from pathlib import Path

import cv2

MODEL = Path.home() / ".cache/rea-video/models/face_detection_yunet_2023mar.onnx"
MIN_AREA = 0.004


def detector():
    if MODEL.is_file() and hasattr(cv2, "FaceDetectorYN"):
        return "yunet", cv2.FaceDetectorYN.create(str(MODEL), "", (320, 320), 0.7, 0.3, 50)
    return "haar", cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")


KIND, DET = detector()


def faces(img):
    h, w = img.shape[:2]
    s = 960 / max(h, w)
    if s < 1:
        img = cv2.resize(img, (int(w * s), int(h * s)))
        h, w = img.shape[:2]
    if KIND == "yunet":
        DET.setInputSize((w, h))
        _, res = DET.detect(img)
        boxes = [] if res is None else [r[2] * r[3] / (w * h) for r in res]
    else:
        g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        boxes = [bw * bh / (w * h) for (x, y, bw, bh) in DET.detectMultiScale(g, 1.1, 6)]
    return [float(a) for a in boxes if a >= MIN_AREA]


def main():
    f = Path(sys.argv[1])
    n = int(sys.argv[sys.argv.index("--frames") + 1]) if "--frames" in sys.argv else 6
    hits, where, mx = 0, [], 0.0
    if f.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp"):
        # cv2.imread cannot open Arabic (non-ASCII) paths on Windows: read the bytes ourselves
        import numpy as np
        img = cv2.imdecode(np.fromfile(str(f), dtype=np.uint8), cv2.IMREAD_COLOR)
        if img is None:
            print(json.dumps({"faces": -1, "error": "could not read image"}))
            return
        fs = faces(img)
        hits, mx = len(fs), max(fs, default=0.0)
    else:
        cap = cv2.VideoCapture(str(f))
        total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT)) or 1
        fps = cap.get(cv2.CAP_PROP_FPS) or 25
        for k in range(n):
            idx = int((k + 0.5) * total / n)
            cap.set(cv2.CAP_PROP_POS_FRAMES, idx)
            ok, img = cap.read()
            if not ok:
                continue
            fs = faces(img)
            if fs:
                hits += len(fs)
                mx = max(mx, max(fs))
                where.append(round(idx / fps, 2))
        cap.release()
    print(json.dumps({"faces": hits, "max_area": round(mx, 4), "where": where, "detector": KIND}))


main()
