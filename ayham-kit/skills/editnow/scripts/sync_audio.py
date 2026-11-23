"""Sync a separately recorded mic file to the camera video and drop the camera audio.

usage: python3 sync_audio.py <video> <mic audio> <out.mov> [--report out.json]
How: both soundtracks → 8 kHz mono → coarse offset from the loudness envelopes over the whole file (FFT
cross-correlation), refined on the waveform at the start and at the end. The two refined offsets give the clock
drift between the two recorders; a drift above ~1 ms/min is corrected with atempo (pitch kept). The video stream is
copied untouched (no re-encode); the mic becomes the only audio track (48 kHz PCM). Free: numpy + ffmpeg only.
Exit 0 ok · 2 low confidence (the report says so: listen to the first seconds before using it).
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np

try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

SR = 8000
ENV_HZ = 100


def pcm(path, start=None, dur=None, sr=SR):
    cmd = ["ffmpeg", "-v", "error"]
    if start is not None:
        cmd += ["-ss", f"{max(0.0, start):.3f}"]
    if dur is not None:
        cmd += ["-t", f"{dur:.3f}"]
    cmd += ["-i", str(path), "-vn", "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"]
    out = subprocess.run(cmd, capture_output=True, check=True).stdout
    return np.frombuffer(out, dtype=np.float32).copy()


def duration(path):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
                       capture_output=True, text=True)
    return float(r.stdout.strip())


def envelope(x):
    hop = SR // ENV_HZ
    n = len(x) // hop
    e = np.sqrt((x[: n * hop].reshape(n, hop) ** 2).mean(1) + 1e-9)
    e = np.log(e)
    e -= np.median(e)
    return np.clip(e, 0, None)


def xcorr(a, b):
    """lag L maximising sum a[t] * b[t + L]  (b is later by L samples)."""
    n = 1 << int(np.ceil(np.log2(len(a) + len(b))))
    A = np.fft.rfft(a - a.mean(), n)
    B = np.fft.rfft(b - b.mean(), n)
    c = np.fft.irfft(np.conj(A) * B, n)
    c = np.concatenate([c[-(len(a) - 1):], c[: len(b)]])
    lags = np.arange(-(len(a) - 1), len(b))
    i = int(np.argmax(c))
    srt = np.sort(c)
    conf = float(c[i] / (abs(srt[-int(len(c) * 0.001) - 2]) + 1e-9)) if len(c) > 2000 else 1.0
    return int(lags[i]), conf


def refine(video, mic, cam_t, guess, win=20.0, search=0.25):
    """offset (mic time − camera time) near camera time cam_t, to the sample."""
    a = pcm(video, cam_t, win)
    b = pcm(mic, cam_t + guess - search, win + 2 * search)
    lag, conf = xcorr(a, b)
    return guess - search + lag / SR, conf


def main():
    video, mic, out = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
    report = Path(sys.argv[sys.argv.index("--report") + 1]) if "--report" in sys.argv else out.with_suffix(".sync.json")
    vd, md = duration(video), duration(mic)

    ev, em = envelope(pcm(video)), envelope(pcm(mic))
    lag, conf0 = xcorr(ev, em)
    coarse = lag / ENV_HZ                         # mic time = camera time + coarse

    t0 = max(5.0, min(60.0, vd * 0.05))
    t1 = max(t0 + 30, vd - 40.0)
    o0, c0 = refine(video, mic, t0, coarse)
    o1, c1 = (refine(video, mic, t1, o0) if t1 + 25 < vd and t1 + o0 + 25 < md else (o0, c0))
    ratio = 1.0 + (o1 - o0) / (t1 - t0) if t1 > t0 else 1.0   # mic seconds per camera second
    drift_ms_per_min = (ratio - 1.0) * 60000
    offset = o0 - (ratio - 1.0) * t0              # mic time at camera time 0

    # filter: start the mic at `offset` (pad with silence if the mic started after the camera), fix the drift
    af = []
    if offset >= 0:
        af.append(f"atrim=start={offset:.5f},asetpts=PTS-STARTPTS")
    else:
        ms = int(round(-offset * 1000))
        af.append(f"adelay={ms}:all=1")
    if abs(drift_ms_per_min) > 1.0:
        af.append(f"atempo={ratio:.7f}")
    af.append("aresample=48000")
    af.append(f"apad,atrim=end={vd:.5f}")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(video), "-i", str(mic),
                    "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-af", ",".join(af),
                    "-c:a", "pcm_s16le", "-ar", "48000", "-ac", "1", "-t", f"{vd:.5f}", str(out)], check=True)

    ok = min(c0, c1) >= 1.5
    rep = {"video": str(video), "mic": str(mic), "out": str(out), "offset_s": round(offset, 4),
           "drift_ms_per_min": round(drift_ms_per_min, 3), "atempo": ratio if abs(drift_ms_per_min) > 1.0 else None,
           "confidence": {"coarse": round(conf0, 2), "start": round(c0, 2), "end": round(c1, 2)}, "ok": ok}
    report.write_text(json.dumps(rep, indent=1, ensure_ascii=False), encoding="utf-8")
    print(json.dumps(rep, ensure_ascii=False))
    sys.exit(0 if ok else 2)


if __name__ == "__main__":
    main()
