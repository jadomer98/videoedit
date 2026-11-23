"""Composite the khaam-motion overlay over the spoken cut.

usage: python composite.py <project_dir> <base.mp4> <overlay_png_dir> <out.mp4> [--sfx sfx.wav] [--preset p --crf n --gain dB --height 720]
(paths relative to the project; emphasis punch-ins: motion/src/punch.json = [[word_a, word_b], ...])
- speaker punch-ins alternate on every other cut (hides jump cuts), plus a stronger punch on emphasis words
- split layout: speaker re-framed into the right half; full/card/tag: overlay on top of the base
Reads the scene list from `node motion/src/render.js --dump` and cut times from the spoken-cut time map.
"""
import json, subprocess, sys
from pathlib import Path
try:
    sys.stdout.reconfigure(encoding="utf-8"); sys.stderr.reconfigure(encoding="utf-8")
except Exception:
    pass

P = Path(sys.argv[1]).resolve()
base, ovl, out = (P / sys.argv[2]), (P / sys.argv[3]), (P / sys.argv[4])
args = dict(zip(sys.argv[5::2], sys.argv[6::2]))
if "--sfx" in args:
    args["--sfx"] = str(P / args["--sfx"])
if out.exists():
    sys.exit(f"refusing to overwrite {out}")
dump = json.loads(subprocess.run(["node", "src/render.js", "--dump"], cwd=P / "motion", capture_output=True,
                                 text=True, encoding="utf-8", check=True).stdout)
tm = json.loads((P / "work/timemap.json").read_text(encoding="utf-8"))
FPS, DUR = dump["fps"], dump["duration"]
words = {w["i"]: w for w in json.loads((P / "work/words_cut.json").read_text(encoding="utf-8"))}

# punch-in schedule: every second cut at 1.12x; emphasis beats at 1.24x (word-anchored)
zoom = [(c["output_in"], c["output_out"]) for c in tm["cuts"] if c["cut"] % 2 == 0]
pj = P / "motion/src/punch.json"
EMPH = json.loads(pj.read_text(encoding="utf-8")) if pj.exists() else []   # [[word_a, word_b]]: stronger 1.24x punch
emph = [(words[a]["start"] - .05, words[b]["start"] - .05) for a, b in EMPH]
split = [(s["start"], s["end"]) for s in dump["scenes"] if s["layout"] == "split"]


def expr(rs):
    return "+".join(f"between(t,{a:.3f},{b - 0.001:.3f})" for a, b in rs) or "0"


fg = (
    "[0:v]split=4[b][z][e][s];"
    # 1.12x punch, framed a little high to keep the cap in shot
    "[z]crop=1714:964:110:30,scale=1920:1080:flags=lanczos[zz];"
    "[e]crop=1548:872:194:40,scale=1920:1080:flags=lanczos[ee];"
    # speaker for split: 880x990 around the face → 960x1080 in the right half
    "[s]crop=880:990:532:30,scale=960:1080:flags=lanczos[ss];"
    f"[b][zz]overlay=enable='{expr(zoom)}'[b1];"
    f"[b1][ee]overlay=enable='{expr(emph)}'[b2];"
    f"[b2][ss]overlay=x=960:y=0:enable='{expr(split)}'[b3];"
    "[b3][1:v]overlay=format=auto:eof_action=pass"
    + (f",scale=-2:{args['--height']}:flags=bicubic" if "--height" in args else "") + ",format=yuv420p[v]"
)
cmd = ["ffmpeg", "-nostdin", "-v", "error", "-stats", "-i", str(base),
       "-framerate", str(FPS), "-start_number", "0", "-i", str(ovl / "%05d.png")]
# voice (+ sfx) → +5 dB → limiter at -1.5 dBFS: ≈ -14 LUFS for YouTube without dynamic pumping
master = f"volume={args.get('--gain', '5')}dB,alimiter=limit=0.84:attack=5:release=60:level=disabled[a]"
if "--sfx" in args:
    cmd += ["-i", args["--sfx"]]
    fg += ";[0:a:0][2:a:0]amix=inputs=2:duration=first:normalize=0," + master
else:
    fg += ";[0:a:0]" + master
amap = "[a]"
cmd += ["-filter_complex", fg, "-map", "[v]", "-map", amap, "-t", f"{DUR:.3f}",
        "-c:v", "libx264", "-preset", args.get("--preset", "medium"), "-crf", args.get("--crf", "18"),
        "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709",
        "-c:a", "aac", "-b:a", "256k", "-ar", "48000", "-movflags", "+faststart", str(out)]
subprocess.run(cmd, check=True)
print(out)
