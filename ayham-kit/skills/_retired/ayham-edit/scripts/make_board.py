"""usage: python make_board.py <project_dir> <export.mp4> <out.srt>
Storyboard stills from the actual export + captions SRT. Writes graphics/storyboard/*.jpg, work/board.json,
exports/<name>.ar.srt."""
import json, subprocess, sys
from pathlib import Path
try:
    sys.stdout.reconfigure(encoding="utf-8"); sys.stderr.reconfigure(encoding="utf-8")
except Exception:
    pass

P = Path(sys.argv[1]).resolve()
video = P / sys.argv[2]
srt_out = P / sys.argv[3]
d = json.loads(subprocess.run(["node", "src/render.js", "--dump"], cwd=P / "motion", capture_output=True,
                              text=True, encoding="utf-8", check=True).stdout)
NOTES = json.loads((P / "motion/src/scene-notes.json").read_text(encoding="utf-8"))   # {id: [spoken line, visual]}
LAYOUT = {"full": "Full screen", "split": "Split (animation / speaker)", "card": "Card over background", "tag": "Overlay tag"}
out = P / "graphics/storyboard"
out.mkdir(parents=True, exist_ok=True)
frames = []
for k, s in enumerate(d["scenes"]):
    t = s["start"] + (s["end"] - s["start"]) * (.8 if s["id"] not in ("nature", "dig") else .55)
    f = out / f"{k + 1:02d}-{s['id']}.jpg"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", str(video), "-frames:v", "1",
                    "-vf", "scale=1280:720", "-q:v", "3", str(f)], check=True)
    line, motion = NOTES[s["id"]]
    m, sec = divmod(s["start"], 60)
    frames.append({"path": str(f.relative_to(P)).replace("\\", "/"),
                   "title": f"{k + 1:02d} · {int(m)}:{sec:04.1f} · {LAYOUT[s['layout']]}",
                   "note": f"«{line}» — {motion}"})
(P / "work/board.json").write_text(json.dumps(frames, ensure_ascii=False, indent=1), encoding="utf-8")


def ts(x):
    h, r = divmod(x, 3600); m, s = divmod(r, 60)
    return f"{int(h):02d}:{int(m):02d}:{int(s):02d},{int(round((s % 1) * 1000)) % 1000:03d}"


srt_out.write_text("\n".join(f"{i + 1}\n{ts(g['start'])} --> {ts(g['end'])}\n{g['text']}\n"
                             for i, g in enumerate(d["groups"])), encoding="utf-8")
print(len(frames), "frames;", len(d["groups"]), "captions")
