#!/bin/bash
# sync-from-pc.sh — copy this PC's current memory, skills, kit, cat B-roll code and Editnow bundle into ayham-kit/ (then commit + push).
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; KIT="$HOME/Desktop/Ayham Video Kit"; CL="${CLAUDE_CONFIG_DIR:-$HOME/.claude}"
cp "$CL/projects/c--Users-Ayham-Desktop-mattpaige68/memory/"*.md "$HERE/memory/" && cp "$HERE/memory/"*.md "$KIT/memory/"
for s in "$CL"/skills/*/; do n="$(basename "$s")"; [ "$n" = synced ] && continue; rm -rf "$HERE/skills/$n"; cp -r "$s" "$HERE/skills/$n"; rm -rf "$HERE/skills/$n/node_modules"; done
LF="$HOME/Documents/video-edit/projects/cat/lemo-full"
python -I -c "import shutil,sys; shutil.rmtree(sys.argv[2],True); shutil.copytree(sys.argv[1],sys.argv[2],ignore=shutil.ignore_patterns('out','stills','prev','cand*','node_modules','*.bak.*'))" "$LF" "$HERE/projects/cat-lemo-full"
cp "$HOME/Documents/video-edit/projects/cat/used_broll.json" "$HERE/projects/cat-lemo-full/" 2>/dev/null || true
for f in CHOOSE-PER-SCENE.md STYLE-RANKED.md style-catalog.json used-styles.json find-style.py build-catalog.py quality-scores.json; do cp "$KIT/style-library/$f" "$HERE/style-library/"; done && cp -r "$KIT/style-library/recipes/." "$HERE/style-library/recipes/"
git -C "$HOME/Documents/video-edit/studio/app" bundle create "$HERE/editnow/editnow-app.bundle" --all
echo "synced. Now: git add ayham-kit && git commit -m 'kit sync' && git push"
