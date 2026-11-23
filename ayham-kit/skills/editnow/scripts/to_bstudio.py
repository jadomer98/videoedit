"""Bridge: an editnow work project (raw/ work/ exports/ motion/) → montage work folder → Editnow Pro.

usage: python to_bstudio.py <project_dir> <work_dir> [--name "<clip name>"] [--handle "<handle>"]
<project_dir> = .../ai-video-studio/projects/<slug>  (edit-plan.json, work/words_cut.json, motion/src, motion/assets)
<work_dir>    = <Editnow Pro data>/projects/<clip name>  (must already contain src.mov = the raw footage the cut refers to)

Writes the montage-skill files Editnow Pro's `studio.sh convert` reads, using the montage skill's OWN scripts
for captions/zoom/stage so the result opens as normal editable timeline pieces:
  cut.json · a.json + fixes.json → 02_captions.py → caps.json · theme.json (make_theme.py, wide) · style.json
  Scenes.tsx + formats.json (scenes_to_remotion.mjs) → 18_stage_from_scenes.py → stage.json
  sfx/<name>.wav + sfx_items.json + sfx.wav · plan.json · assets/ (canvas fonts)
Then: 03_cut_zoom.py (cutz.mp4 + voice.wav) and 04b_remotion.sh setup. Convert/open are separate (see SKILL.md).
"""
import json, os, shutil, subprocess, sys, wave
from pathlib import Path
try:
    sys.stdout.reconfigure(encoding="utf-8"); sys.stderr.reconfigure(encoding="utf-8")
except Exception:
    pass

if os.name == "nt" and not sys.flags.utf8_mode:
    os.environ["PYTHONUTF8"] = "1"
    sys.exit(subprocess.call([sys.executable, "-X", "utf8", *sys.orig_argv[1:]]))

P, W = Path(sys.argv[1]).resolve(), Path(sys.argv[2]).resolve()
opt = dict(zip(sys.argv[3::2], sys.argv[4::2]))
HERE = Path(__file__).resolve().parent
VE = Path.home() / ".claude/skills/video-edit/scripts"
MOT = P / "motion"
PY = sys.executable          # run this script with the montage skill's python3 (numpy, mediapipe)
assert (W / "src.mov").exists(), f"missing {W/'src.mov'} (hard-link or copy the raw footage first)"


def run(*cmd, cwd=None):
    print("→", " ".join(str(c) for c in cmd[:4]), "…", flush=True)
    r = subprocess.run([str(c) for c in cmd], cwd=cwd, capture_output=True, text=True, encoding="utf-8", errors="replace")
    tail = (r.stdout + r.stderr).strip().splitlines()[-6:]
    print("   " + "\n   ".join(tail))
    if r.returncode not in (0,):
        raise SystemExit(f"step failed ({r.returncode}): {cmd[1] if len(cmd) > 1 else cmd[0]}")
    return r.stdout


def wj(path, obj):
    Path(path).write_text(json.dumps(obj, ensure_ascii=False, indent=1), encoding="utf-8")


# ── 1 · the cut (take selection already done by the editnow skill) ──
plan = json.loads((P / "edit-plan.json").read_text(encoding="utf-8"))
keep = [[c["source_in"], c["source_out"]] for c in plan["cuts"]]
src_dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                                str(W / "src.mov")], capture_output=True, text=True).stdout)
wj(W / "cut.json", {"keep": keep, "total": round(sum(b - a for a, b in keep), 3), "src_dur": src_dur,
                    "_": "take selection by the editnow skill (last complete take), not silence detection"})

# ── 2 · words: source timings + corrected text, one segment per caption group, never across a cut ──
dump = json.loads(subprocess.run(["node", "src/render.js", "--dump"], cwd=MOT, capture_output=True, text=True,
                                 encoding="utf-8", check=True).stdout)
cut_words = {w["i"]: w for w in json.loads((P / "work/words_cut.json").read_text(encoding="utf-8"))}
by_i = {i: {"text": w["text"], "start": w["s0"], "end": w["e0"]} for i, w in cut_words.items()}


def keep_of(t):
    return next((k for k, (a, b) in enumerate(keep) if a - .02 <= t <= b + .02), None)


segs, fix, hot = [], [], []
for g in dump["groups"]:
    run_ = []
    for x in g["words"]:
        sw = by_i[x["i"]]
        k = keep_of((sw["start"] + sw["end"]) / 2)
        if run_ and k != run_[-1][2]:
            segs.append(run_); run_ = []
        run_.append((sw, x["t"], k))
    if run_:
        segs.append(run_)
a_json = {"language": "ar", "segments": []}
for i, r in enumerate(segs):
    ws = [{"word": " " + sw["text"], "start": round(max(sw["start"], keep[k][0]), 3),
           "end": round(min(sw["end"], keep[k][1]), 3), "probability": 1.0} for sw, _, k in r]
    a_json["segments"].append({"id": i, "start": ws[0]["start"], "end": ws[-1]["end"],
                               "text": " ".join(t for _, t, _ in r), "words": ws})
    fix.append([t for _, t, _ in r])
wj(W / "a.json", a_json)
wj(W / "fixes.json", {"fix": fix, "hot": hot,
                      "_": "CapCut word timings, spelling fixed by Claude (editnow)"})

# ── 3 · identity: wide frame, face on the right, night-lab colours ──
if not (W / "theme.json").exists():
    run(PY, VE / "make_theme.py", "--bg", "#0A0F1F", "--acc", "#FFD27A", "--ink", "#E8ECF8", "--font", "Alexandria",
        "--handle", opt.get("--handle", "أيهم"), "--bg-style", "dots", "--caption", "46", "--out", W / "theme.json")
th = json.loads((W / "theme.json").read_text(encoding="utf-8-sig"))
th.update({"frame": "wide", "faceSide": "right", "faceX": 0.505, "zoomAnchor": 0.1, "faceAnchor": 0.1,
           "noZoom": False, "grade": False})
wj(W / "theme.json", th)
wj(W / "style.json", {"style": "simple"})
run(PY, VE / "02_captions.py", W)

CUT_ONLY = "--cut-only" in sys.argv     # storyboard stage: cut + captions + plan cards (todo), no drawing yet
mode_file = W / "mode.json"
if CUT_ONLY:
    wj(mode_file, {"mode": "quick", "_": "editnow storyboard stage: scenes come after he approves the plan"})
elif mode_file.exists():
    mode_file.unlink()

# ── 4 · scenes: khaam canvas → Remotion components (one timeline piece each) ──
if not CUT_ONLY:
    run("node", HERE / "scenes_to_remotion.mjs", MOT / "src", W / "Scenes.tsx", W / "formats.json")
    run(PY, VE / "18_stage_from_scenes.py", W)
    (W / "assets").mkdir(exist_ok=True)
    for f in (MOT / "assets/fonts").rglob("*.ttf"):
        if "Italic" not in f.name:
            shutil.copy2(f, W / "assets" / f.name)

# ── 5 · sounds: each cue its own piece (sfx/<name>.wav at its gain) + the full mix ──
(W / "sfx").mkdir(exist_ok=True)
items, made = [], {}
for c in ([] if CUT_ONLY else dump["cues"]):
    key = f"{c['sfx']}-{int(round(c['gain'] * 100))}"
    if key not in made:
        src = MOT / "cache/sfxwav" / f"{c['sfx']}.wav"
        if not src.exists():
            (MOT / "cache/sfxwav").mkdir(parents=True, exist_ok=True)
            mp3 = next((MOT / "assets/sfx").glob(c["sfx"] + ".*"))
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(mp3), "-ar", "48000", "-ac", "2", str(src)], check=True)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-af", f"volume={c['gain']}",
                        "-c:a", "pcm_s16le", str(W / "sfx" / f"{key}.wav")], check=True)
        made[key] = True
    items.append([round(c["t"], 4), key])
if items:
    wj(W / "sfx_items.json", sorted(items))
    mix = P / "work" / "sfx-latest.wav"
    if mix.exists():
        shutil.copy2(mix, W / "sfx.wav")

# ── 6 · plan tab = the storyboard: one card per scene (A/B on the cut clock), from motion/src ──
names = json.loads((MOT / "src/scene-names.json").read_text(encoding="utf-8"))
nf = MOT / "src/scene-notes.json"
notes = json.loads(nf.read_text(encoding="utf-8")) if nf.exists() else {}      # {id: [spoken line, visual]}
LAY = {"full": "ملء الشاشة", "split": "نص ونص (الرسمة يسار ووجهك يمين)", "card": "كرت صغير فوق الخلفية", "tag": "علامة صغيرة"}
wj(W / "plan.json", {"title": opt.get("--name", W.name), "sections": [
    {"title": names.get(s["id"], s["id"]), "said": (notes.get(s["id"]) or [""])[0],
     "shown": f"{(notes.get(s['id']) or ['', ''])[1]} · {LAY.get(s['layout'], s['layout'])}",
     "A": round(s["start"], 2), "B": round(s["end"], 2), "status": "todo" if CUT_ONLY else "done"}
    for s in dump["scenes"]]})

# ── 7 · the montage skill's own cut/zoom render + Remotion link ──
# cutz.mp4 is only a preview for the old Remotion studio: Editnow Pro builds its project from src.mov + cut.json.
# Rendering it (and the yuv444 copy 04b makes from it) took ~2 h for a 38-min 4K cut on his PC (2026-11-21),
# so the cut-only (rough cut) stage never renders it. GENERATE renders it only if a scene really needs it.
if not CUT_ONLY and not (W / "cutz.mp4").exists():
    run(PY, VE / "03_cut_zoom.py", W)
run("bash", VE / "04b_remotion.sh", W, "setup")
# The Remotion template says FPS = 30. If the camera is 25 fps, Editnow Pro then "conforms" the WHOLE source to 30 fps
# as a lossless file (570 Mbit/s): on 2026-11-21 that filled his disk (48 GB after 11 of 72 min). Match the camera.
_r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate", "-of", "csv=p=0",
                     str(W / "src.mov")], capture_output=True, text=True).stdout.strip()
_n, _d = (_r.split("/") + ["1"])[:2]
_fps = round(int(_n) / int(_d)) if _n.isdigit() and _d.isdigit() and int(_d) else 25
_th = W / "remotion/src/theme.ts"
if _th.exists():
    import re as _re
    _th.write_text(_re.sub(r"export const FPS\s*=\s*\d+;", f"export const FPS   = {_fps};", _th.read_text(encoding="utf-8")), encoding="utf-8")
    print(f"project fps = camera fps ({_fps})")
print(f"✅ work folder ready: {W}\nnext: bash \"<Editnow Pro data>/studio/app/scripts/studio.sh\" convert \"{W}\" \"{opt.get('--name', W.name)}\"")
