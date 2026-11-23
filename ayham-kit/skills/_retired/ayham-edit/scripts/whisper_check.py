import json, sys
sys.stdout.reconfigure(encoding="utf-8")
from faster_whisper import WhisperModel
src, out = sys.argv[1], sys.argv[2]
m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=12)
import soundfile as sf
audio = sf.read(src, dtype="float32")[0]
segs, info = m.transcribe(audio, language="ar", word_timestamps=True, vad_filter=False, beam_size=5,
                          condition_on_previous_text=False)
res = []
for s in segs:
    res.append({"start": s.start, "end": s.end, "text": s.text,
                "words": [{"w": w.word, "s": w.start, "e": w.end, "p": w.probability} for w in s.words]})
    print(f"{s.start:7.2f}-{s.end:7.2f} {s.text}", flush=True)
json.dump(res, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
