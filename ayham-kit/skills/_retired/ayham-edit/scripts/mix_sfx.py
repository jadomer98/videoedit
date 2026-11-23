"""Place SFX cues (motion/src/sfx.js via render.js --dump) into one 48 kHz stereo track: work/sfx-<ver>.wav.
Also writes sound-cues.csv. usage: <python with numpy+soundfile> mix_sfx.py <project_dir> <out.wav>"""
import csv, json, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
try:
    sys.stdout.reconfigure(encoding="utf-8"); sys.stderr.reconfigure(encoding="utf-8")
except Exception:
    pass

P = Path(sys.argv[1]).resolve()
out = P / sys.argv[2]
d = json.loads(subprocess.run(["node", "src/render.js", "--dump"], cwd=P / "motion", capture_output=True,
                              text=True, encoding="utf-8", check=True).stdout)
SR = 48000
buf = np.zeros((int((d["duration"] + 1) * SR), 2))
rows = []
for c in d["cues"]:
    wav = P / "motion/cache/sfxwav" / f"{c['sfx']}.wav"
    if not wav.exists():
        wav.parent.mkdir(parents=True, exist_ok=True)
        src = next((P / "motion/assets/sfx").glob(c["sfx"] + ".*"))
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-ar", "48000", "-ac", "2", str(wav)], check=True)
    x, sr = sf.read(wav, always_2d=True)
    assert sr == SR
    m = np.abs(x).max(1)
    onset = int(np.argmax(m > m.max() * .1))
    start = max(0, int(round(c["t"] * SR)) - onset)
    seg = x[: max(0, min(len(x), len(buf) - start))] * c["gain"]
    buf[start:start + len(seg)] += seg
    rows.append([round(c["t"], 3), c["sfx"], c["gain"], round(onset / SR * 1000, 1), c["why"]])
buf = buf[: int(d["duration"] * SR)]
sf.write(out, buf, SR, subtype="PCM_16")
with open(P / "sound-cues.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["output_time_s", "sound", "linear_gain", "onset_trim_ms", "event"])
    w.writerows(rows)
print(out, len(rows), "cues, peak", round(20 * np.log10(np.abs(buf).max() + 1e-9), 1), "dBFS")
