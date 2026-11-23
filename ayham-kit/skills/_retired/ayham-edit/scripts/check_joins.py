"""Every cut edge must sit in silence: prints the loudest level within ±30 ms of each in/out point.
usage: <montage python3> check_joins.py <project_dir> [--limit -44]   → exit 3 if any edge is louder than the limit."""
import json, sys
from pathlib import Path
import numpy as np
try:
    sys.stdout.reconfigure(encoding="utf-8"); sys.stderr.reconfigure(encoding="utf-8")
except Exception:
    pass

P = Path(sys.argv[1]).resolve()
lim = float(sys.argv[sys.argv.index("--limit") + 1]) if "--limit" in sys.argv else -44.0
db = np.load(P / "work/src/env10ms.npy")
bad = 0
for c in json.loads((P / "edit-plan.json").read_text(encoding="utf-8"))["cuts"]:
    lv = []
    for t in (c["source_in"], c["source_out"]):
        i = int(t * 100)
        lv.append(float(db[max(0, i - 3):i + 3].max()))
    flag = " ⚠" if max(lv) > lim else ""
    bad += bool(flag)
    print(f"{c['beat_id']:26s} in {c['source_in']:8.2f} [{lv[0]:6.1f} dB]  out {c['source_out']:8.2f} [{lv[1]:6.1f} dB]{flag}")
print("all joins in silence" if not bad else f"{bad} join(s) louder than {lim} dB: move them to the quiet gap")
sys.exit(3 if bad else 0)
