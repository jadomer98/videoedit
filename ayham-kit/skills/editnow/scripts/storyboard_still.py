"""Storyboard photos: how the finished video looks at given moments (his frame + layout + scene + khaam captions).

usage: python3 storyboard_still.py <project_dir> <out_dir> <id>=<seconds> [<id>=<seconds> ...] [--width 1280]
<seconds> are on the cut clock (the same times as SCENES). Writes <out_dir>/<id>.jpg for each.
- base = his frame from exports/cut.mp4 at that time
- layout from `render.js --dump`:
  - split: speaker re-framed into the right half (vertical videos: the bottom half)
  - full / card / tag: the overlay sits on top
- the overlay = render.js at that exact frame (scene key frame, panel background and captions, same code as the final scenes)
- emphasis beats from punch.json get the 1.24x punch, like the composite
Cheap: one frame per card, no video encode. Pass the frame you want to show, usually 60-70 % into the scene, once it has built up.
"""
import json, subprocess, sys, tempfile, shutil
from pathlib import Path

try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

P = Path(sys.argv[1]).resolve()
out_dir = Path(sys.argv[2]).resolve()
out_dir.mkdir(parents=True, exist_ok=True)
width = int(sys.argv[sys.argv.index("--width") + 1]) if "--width" in sys.argv else 1280
pairs = [a.split("=", 1) for a in sys.argv[3:] if "=" in a and not a.startswith("--")]
dump = json.loads(subprocess.run(["node", "src/render.js", "--dump"], cwd=P / "motion", capture_output=True,
                                 text=True, encoding="utf-8", check=True).stdout)
FPS = dump["fps"]
W, H = dump.get("W", 1920), dump.get("H", 1080)
words = {w["i"]: w for w in json.loads((P / "work/words_cut.json").read_text(encoding="utf-8"))}
pj = P / "motion/src/punch.json"
EMPH = json.loads(pj.read_text(encoding="utf-8")) if pj.exists() else []
emph = [(words[a]["start"] - .05, words[b]["start"] - .05) for a, b in EMPH if a in words and b in words]
base_video = next((p for p in [P / "exports/cut.mp4", *sorted((P / "exports").glob("spoken-cut*.mp4"))] if p.exists()), None)
if not base_video:
    sys.exit("no spoken cut in exports/ (cut.mp4)")


def layout_at(t):
    return next((s["layout"] for s in dump["scenes"] if s["start"] <= t < s["end"]), "none")


tmp = Path(tempfile.mkdtemp(prefix="sb-"))
try:
    for sid, ts in pairs:
        t = float(ts)
        f0 = round(t * FPS) / FPS
        ov = tmp / sid
        subprocess.run(["node", "src/render.js", "--from", f"{f0:.4f}", "--to", f"{f0 + 1 / FPS:.4f}", "--fps", str(FPS),
                        "--out", str(ov)], cwd=P / "motion", check=True, capture_output=True)
        png = next(ov.glob("*.png"))
        lay = layout_at(t)
        punch = any(a <= t < b for a, b in emph)
        if W >= H:   # wide: the composite's numbers (C0402)
            zoom = "crop=1548:872:194:40,scale=1920:1080:flags=lanczos" if punch else "scale=1920:1080"
            spk, at = "crop=880:990:532:30,scale=960:1080:flags=lanczos", "x=960:y=0"
        else:        # vertical: speaker in the bottom half for split
            zoom = f"crop=iw/1.24:ih/1.24,scale={W}:{H}:flags=lanczos" if punch else f"scale={W}:{H}"
            spk, at = f"crop=iw:ih/2:0:ih/5,scale={W}:{H // 2}", f"x=0:y={H // 2}"
        if lay == "split":
            fg = f"[0:v]split=2[v0][v1];[v0]{zoom}[b];[v1]{spk}[s];[b][s]overlay={at}[b2];[b2][1:v]overlay=format=auto,scale={width}:-2[o]"
        else:
            fg = f"[0:v]{zoom}[b2];[b2][1:v]overlay=format=auto,scale={width}:-2[o]"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{f0:.3f}", "-i", str(base_video), "-i", str(png),
                        "-filter_complex", fg, "-map", "[o]", "-frames:v", "1", "-q:v", "3", str(out_dir / f"{sid}.jpg")], check=True)
        print(f"{sid}: {t:.2f}s {lay}{' punch' if punch else ''} → {out_dir / (sid + '.jpg')}")
finally:
    shutil.rmtree(tmp, ignore_errors=True)
