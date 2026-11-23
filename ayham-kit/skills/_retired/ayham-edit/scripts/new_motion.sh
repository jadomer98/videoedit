#!/bin/bash
# new_motion.sh <project_dir> — set up <project>/motion from the ayham-edit motion kit (khaam-motion renderer).
# Copies: renderer + kit (lib, render.js, index.html), blank templates, OFL fonts, CC0 sounds, khaam tracking files,
# and points the renderer at the shared Playwright toolkit (~/.cache/khaam-motion/toolkit). Never overwrites.
set -euo pipefail
P="$(cd "$1" && pwd)"; KIT="$(cd "$(dirname "$0")/../motion-kit" && pwd)"; M="$P/motion"
[ -e "$M/src/main.js" ] && { echo "motion already set up: $M"; exit 0; }
mkdir -p "$M"/{src/lib,src/scenes,assets,cache,renders/previews,renders/final,renders/logs,.khaam}
cp "$KIT/lib/"*.js "$M/src/lib/"; cp "$KIT/render.js" "$KIT/index.html" "$M/src/"
cp -n "$KIT/template/"*.js "$KIT/template/"*.json "$M/src/"; cp -n "$KIT/template/scenes/"*.js "$M/src/scenes/"
cp -rn "$KIT/assets/fonts" "$KIT/assets/sfx" "$M/assets/"
[ -f "$KIT/assets/manifest.json" ] && cp -n "$KIT/assets/manifest.json" "$M/manifest.json"
cp -n "$KIT/TASTE.md" "$M/TASTE.md"
echo '{"type":"module","private":true}' > "$M/package.json"
printf '{\n  "toolkit_dir": "~/.cache/khaam-motion/toolkit"\n}\n' > "$M/.khaam/config.json"
printf '# PROGRESS – %s motion\nPhase: storyboard\nNext step: fill src/timeline.js + scene-names/notes, then the Editnow Pro plan\n' "$(basename "$P")" > "$M/PROGRESS.md"
: > "$M/LOG.md"
[ -f "$P/work/timemap.json" ] && [ -f "$P/work/words_source.json" ] && python "$(dirname "$0")/map_words.py" "$P" >/dev/null && echo "words.js written"
echo "✓ motion kit ready: $M"
