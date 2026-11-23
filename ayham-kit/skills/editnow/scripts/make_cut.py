"""Take selection → edit-plan.json + selects.csv (edits-talking-head rules: last complete take of each thought).

usage: python make_cut.py <project_dir>
Input: <project>/takes.json, written by Claude after reading work/src/timeline.txt:
{ "source": "raw/<file>", "fps": 25, "width": 1920, "height": 1080,
  "keep": [ {"beat": "hook", "regions": [[5.42, 7.02], [7.27, 8.94]], "reason": "why this take / what was dropped"}, ... ],
  "alternatives": [ {"beat": "intro-alt", "in": 122.2, "out": 127.3, "note": "take with his name"} ] }
regions = speech regions (from timeline.txt) of ONE kept thought, in story order. Rests inside a thought are kept up
to MAXGAP; longer ones are tightened to LEAD+TAIL. Every cut is snapped to the frame grid.
"""
import csv, json, sys
from pathlib import Path
try:
    sys.stdout.reconfigure(encoding="utf-8"); sys.stderr.reconfigure(encoding="utf-8")
except Exception:
    pass

P = Path(sys.argv[1]).resolve()
T = json.loads((P / "takes.json").read_text(encoding="utf-8"))
FPS = T.get("fps", 25)
LEAD, TAIL, MAXGAP = T.get("lead", .10), T.get("tail", .16), T.get("maxgap", .55)
words = json.loads((P / "work/words_source.json").read_text(encoding="utf-8"))
snap = lambda t: round(t * FPS) / FPS
text_for = lambda a, b: " ".join(w["text"] for w in words if w["start"] < b and w["end"] > a)

cuts = []
for k in T["keep"]:
    regs = k["regions"]
    runs = [[regs[0][0], regs[0][1]]]
    for a, b in regs[1:]:
        if a - runs[-1][1] > MAXGAP:
            runs.append([a, b])
        else:
            runs[-1][1] = b
    for n, (a, b) in enumerate(runs):
        cuts.append({"beat_id": k["beat"] if len(runs) == 1 else f"{k['beat']}-{n + 1}", "source": T["source"],
                     "source_in": snap(a - LEAD), "source_out": snap(b + TAIL), "text": text_for(a, b),
                     "reason": k.get("reason", "") if n == 0 else "Long internal pause tightened."})
for x, y in zip(cuts, cuts[1:]):            # never overlap two pieces
    if y["source_in"] < x["source_out"] and y["source_in"] > x["source_in"]:
        y["source_in"] = x["source_out"]

ep = P / "edit-plan.json"
plan = json.loads(ep.read_text(encoding="utf-8")) if ep.exists() else {"version": 1}
plan.update({"status": "spoken-cut", "output": {"width": T.get("width", 1920), "height": T.get("height", 1080), "fps": FPS},
             "notes": "Take selection by the editnow skill (last complete take). Source in/out in seconds on the frame grid.",
             "cuts": cuts})
ep.write_text(json.dumps(plan, ensure_ascii=False, indent=2), encoding="utf-8")
with open(P / "selects.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["beat_id", "source_in", "source_out", "kept", "note"])
    for c in cuts:
        w.writerow([c["beat_id"], c["source_in"], c["source_out"], "yes", c["reason"]])
    for a in T.get("alternatives", []):
        w.writerow([a["beat"], a["in"], a["out"], "alternative", a.get("note", "")])
print(f"{len(cuts)} cuts · kept {sum(c['source_out'] - c['source_in'] for c in cuts):.2f} s")
