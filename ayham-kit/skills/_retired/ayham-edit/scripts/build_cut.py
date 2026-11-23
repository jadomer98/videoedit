"""Assemble edit-plan.json cuts with frame-exact lengths and short audio fades at every join.

usage: python build_cut.py <project_dir> <output.mp4> [--width 1920 --height 1080 --crf 18]
Writes <output>.time-map.json and <output>.spoken-script.txt (same shape as scripts/studio.py assemble).
"""
import json, subprocess, sys, tempfile
from pathlib import Path
try:
    sys.stdout.reconfigure(encoding="utf-8"); sys.stderr.reconfigure(encoding="utf-8")
except Exception:
    pass

P = Path(sys.argv[1]).resolve()
out = (Path(sys.argv[2]) if Path(sys.argv[2]).is_absolute() else P / sys.argv[2]).resolve()
args = dict(zip(sys.argv[3::2], sys.argv[4::2]))
plan = json.loads((P / "edit-plan.json").read_text(encoding="utf-8"))
W = int(args.get("--width", plan["output"]["width"]))
H = int(args.get("--height", plan["output"]["height"]))
FPS = plan["output"]["fps"]
CRF = args.get("--crf", "18")
FADE = 0.008
if out.exists():
    sys.exit(f"refusing to overwrite {out}")

timeline, pos = [], 0.0
with tempfile.TemporaryDirectory(prefix="cut-", dir=P / "work") as tmp:
    tmp = Path(tmp)
    for i, c in enumerate(plan["cuts"]):
        a, b = c["source_in"], c["source_out"]
        frames = round((b - a) * FPS)
        dur = frames / FPS
        vf = f"scale={W}:{H}:flags=lanczos,fps={FPS},setsar=1"
        af = (f"aresample=48000,apad,atrim=duration={dur},afade=t=in:d={FADE},"
              f"afade=t=out:st={dur - FADE:.4f}:d={FADE}")
        subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-ss", f"{a:.3f}", "-i", str(P / c["source"]),
                        "-t", f"{dur:.3f}", "-map", "0:v:0", "-map", "0:a:0", "-vf", vf, "-af", af,
                        "-frames:v", str(frames), "-c:v", "libx264", "-preset", "fast", "-crf", CRF,
                        "-pix_fmt", "yuv420p", "-color_primaries", "bt709", "-color_trc", "bt709",
                        "-colorspace", "bt709", "-c:a", "pcm_s16le", "-ac", "2", str(tmp / f"{i:04}.mov")],
                       check=True)
        timeline.append({"cut": i + 1, "beat_id": c["beat_id"], "source": c["source"], "source_in": a,
                         "source_out": b, "output_in": round(pos, 3), "output_out": round(pos + dur, 3),
                         "text": c["text"], "reason": c["reason"]})
        pos += dur
        print(f"{i+1}/{len(plan['cuts'])}", flush=True)
    (tmp / "list.txt").write_text("".join(f"file '{i:04}.mov'\n" for i in range(len(plan["cuts"]))))
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(tmp / "list.txt"),
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", str(out)], check=True)

out.with_suffix(".time-map.json").write_text(json.dumps(
    {"output": out.name, "duration": round(pos, 3), "fps": FPS, "cuts": timeline}, ensure_ascii=False, indent=2),
    encoding="utf-8")
out.with_suffix(".spoken-script.txt").write_text("\n\n".join(c["text"] for c in plan["cuts"]) + "\n", encoding="utf-8")
(P / "work").mkdir(exist_ok=True)
(P / "work/timemap.json").write_text(out.with_suffix(".time-map.json").read_text(encoding="utf-8"), encoding="utf-8")
print(out, round(pos, 2), "s")
