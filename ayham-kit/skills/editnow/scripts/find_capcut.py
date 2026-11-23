"""Find the CapCut project that holds this video's auto captions, without asking Ayham.

usage: python3 find_capcut.py <video> [--top 5]
Looks in CapCut's projects folder (Windows: %LOCALAPPDATA%\\CapCut\\User Data\\Projects\\com.lveditor.draft,
Mac: ~/Movies/CapCut/User Data/Projects/com.lveditor.draft), newest first, and scores each project:
  same video file name +3 · same length (±1.5 s) +3 · one unchanged clip at 0 +2 · has caption words +2 · newest +1
Prints JSON: {"best": {...} | null, "candidates": [...]}. best needs score ≥ 6 (name or length + captions + clip).
Usually it is the newest project; when it is not, the scores find the right one. Read-only.
"""
import json, os, subprocess, sys
from pathlib import Path

try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

video = Path(sys.argv[1])
top = int(sys.argv[sys.argv.index("--top") + 1]) if "--top" in sys.argv else 5
roots = [Path(os.environ.get("LOCALAPPDATA", "")) / "CapCut/User Data/Projects/com.lveditor.draft",
         Path.home() / "Movies/CapCut/User Data/Projects/com.lveditor.draft"]


def duration(p):
    try:
        r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)],
                           capture_output=True, text=True, timeout=30)
        return float(r.stdout.strip())
    except Exception:
        return None


vdur = duration(video) if video.exists() else None
vname = video.name.lower()
drafts = []
for root in roots:
    if not root.is_dir():
        continue
    for d in root.iterdir():
        f = d / "draft_content.json"
        if d.is_dir() and f.is_file():
            drafts.append((f.stat().st_mtime, d, f))
drafts.sort(reverse=True)

out = []
for rank, (mtime, d, f) in enumerate(drafts[:40]):
    try:
        if f.stat().st_size > 80 * 1024 * 1024:
            continue
        j = json.loads(f.read_text(encoding="utf-8"))
    except Exception:
        continue
    mats = j.get("materials") or {}
    vids = [v for v in mats.get("videos") or [] if v.get("path")]
    segs = [s for t in j.get("tracks") or [] if t.get("type") == "video" for s in t.get("segments") or []]
    single = len(segs) == 1 and (segs[0].get("target_timerange") or {}).get("start") == 0 and (segs[0].get("speed") or 1) == 1 \
        and (segs[0].get("source_timerange") or {}).get("start", 0) == 0
    words = sum(len(t.get("words") or {}) if isinstance(t.get("words"), list) else 1 for t in mats.get("texts") or [])
    names = [Path(str(v["path"]).replace("\\", "/")).name.lower() for v in vids]
    durs = [(v.get("duration") or 0) / 1e6 for v in vids]
    meta = {}
    try:
        meta = json.loads((d / "draft_meta_info.json").read_text(encoding="utf-8"))
    except Exception:
        pass
    score = (3 if vname in names else 0) + (3 if vdur and any(abs(x - vdur) < 1.5 for x in durs) else 0) \
        + (2 if single else 0) + (2 if words else 0) + (1 if rank == 0 else 0)
    out.append({"name": meta.get("draft_name") or d.name, "dir": str(d), "score": score, "newest_rank": rank,
                "video_files": names, "video_len": [round(x, 1) for x in durs], "one_clip_at_0": single,
                "has_captions": bool(words)})
out.sort(key=lambda x: (-x["score"], x["newest_rank"]))
best = out[0] if out and out[0]["score"] >= 6 else None
print(json.dumps({"video": str(video), "video_len": vdur, "best": best, "candidates": out[:top]}, ensure_ascii=False, indent=1))
