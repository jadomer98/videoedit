"""Speech map of the raw footage: 10 ms loudness envelope + speech regions with the words inside each.

usage: <montage python3> analyze_audio.py <project_dir> [--src raw/<file>] [--thr dB]
Reads work/words_source.json (CapCut or Whisper words, source seconds). Writes:
  work/src/audio.wav · work/src/env10ms.npy · work/src/speech_regions.json · work/src/timeline.txt
timeline.txt is what you read to choose takes: one line per speech region «start-end  words».
Threshold default = noise floor (10th percentile) + 10 dB.
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
try:
    sys.stdout.reconfigure(encoding="utf-8"); sys.stderr.reconfigure(encoding="utf-8")
except Exception:
    pass

P = Path(sys.argv[1]).resolve()
opt = dict(zip(sys.argv[2::2], sys.argv[3::2]))
src = P / opt["--src"] if "--src" in opt else next((P / "raw").iterdir())
(P / "work/src").mkdir(parents=True, exist_ok=True)
wav = P / "work/src/audio.wav"
if not wav.exists():
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-map", "0:a:0", "-ac", "1", "-ar", "48000",
                    "-c:a", "pcm_s16le", str(wav)], check=True)
x, sr = sf.read(wav)
hop = sr // 100
n = len(x) // hop
db = 20 * np.log10(np.sqrt((x[: n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12))
np.save(P / "work/src/env10ms.npy", db)
thr = float(opt.get("--thr", np.percentile(db, 10) + 10))
on = db > thr
regs, i = [], 0
while i < n:
    if on[i]:
        j = i
        while j < n and on[j]:
            j += 1
        regs.append([i / 100, j / 100]); i = j
    else:
        i += 1
merged = []
for r in regs:
    if merged and r[0] - merged[-1][1] < .15:
        merged[-1][1] = r[1]
    else:
        merged.append(r)
merged = [r for r in merged if r[1] - r[0] >= .08]
(P / "work/src/speech_regions.json").write_text(json.dumps(merged), encoding="utf-8")
words = json.loads((P / "work/words_source.json").read_text(encoding="utf-8"))
with open(P / "work/src/timeline.txt", "w", encoding="utf-8") as f:
    f.write(f"threshold {thr:.1f} dB · floor p10 {np.percentile(db, 10):.1f} · median {np.percentile(db, 50):.1f}\n")
    for a, b in merged:
        ws = [w["text"] for w in words if w["start"] < b and w["end"] > a]
        f.write(f"{a:7.2f}-{b:7.2f}  {' '.join(ws)}\n")
print(f"{len(merged)} speech regions → {P / 'work/src/timeline.txt'}")
