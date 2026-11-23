"""Read word timings from a CapCut project (auto captions) → words.json in SOURCE-video seconds.

usage: python capcut_words.py <CapCut project folder or draft_content.json> <out words.json> [--max SECONDS]
CapCut keeps projects in %LOCALAPPDATA%\\CapCut\\User Data\\Projects\\com.lveditor.draft\\<name>\\draft_content.json.
Works when the video is ONE unchanged clip at timeline 0, speed 1 (just "add video → auto captions"); it refuses
otherwise, because then timeline seconds ≠ source seconds. Read-only: the CapCut project is never written.
Output: [{"text", "start", "end", "probability": null}, ...] sorted by time (spaces dropped).
"""
import json, sys
from pathlib import Path
try:
    sys.stdout.reconfigure(encoding="utf-8"); sys.stderr.reconfigure(encoding="utf-8")
except Exception:
    pass

src = Path(sys.argv[1])
if src.is_dir():
    src = src / "draft_content.json"
out = Path(sys.argv[2])
mx = float(sys.argv[sys.argv.index("--max") + 1]) if "--max" in sys.argv else None
d = json.loads(src.read_text(encoding="utf-8"))
vids = [s for t in d["tracks"] if t["type"] == "video" for s in t["segments"]]
if len(vids) != 1 or vids[0]["target_timerange"]["start"] != 0 or (vids[0].get("speed") or 1) != 1 or \
        (vids[0].get("source_timerange") or {}).get("start", 0) != 0:
    sys.exit("refused: the CapCut timeline is not one unchanged clip at 0 (timeline time would not equal source time)")
texts = {m["id"]: m for m in d["materials"].get("texts", [])}
words = []
for t in d["tracks"]:
    if t["type"] != "text":
        continue
    for s in t["segments"]:
        m = texts.get(s["material_id"])
        if not m or not m.get("words") or not m["words"].get("text"):
            continue
        base = s["target_timerange"]["start"] / 1e6          # microseconds → s
        W = m["words"]
        for a, b, x in zip(W["start_time"], W["end_time"], W["text"]):
            if not x.strip():
                continue
            words.append({"text": x.strip(), "start": round(base + a / 1000, 3), "end": round(base + b / 1000, 3),
                          "probability": None})
words.sort(key=lambda w: w["start"])
if mx is not None:
    words = [w for w in words if w["start"] < mx]
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps(words, ensure_ascii=False, indent=0), encoding="utf-8")
print(f"{len(words)} words → {out}" + (f" (first {mx:.0f} s)" if mx else ""))
