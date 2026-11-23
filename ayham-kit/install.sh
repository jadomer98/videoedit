#!/bin/bash
# install.sh — make this PC / this Windows user ready: the kit is the MASTER copy. Run in Git Bash:
#   bash "~/Desktop/Ayham Video Kit/install.sh" [project folder, default ~/Desktop/mattpaige68]
# 1) every skill in skills/ -> ~/.claude/skills   (old installed copies moved to ~/.claude/skills-old, nothing deleted)
# 2) memory/ -> ~/.claude/projects/<project slug>/memory   (Claude's auto-memory for that project folder; newer notes kept)
# 3) cat B-roll project code (projects/cat-lemo-full) -> ~/Documents/video-edit/projects/cat/lemo-full if missing
# 4) Editnow Pro: checks the app repo, else tells how to restore it from editnow/editnow-app.bundle
# The style library stays in this kit (style-library/); CHOOSE-PER-SCENE.md there is the one style menu.
# Skills and memory live in ~/.claude, which every Claude account signed in on this Windows user shares.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; CL="${CLAUDE_CONFIG_DIR:-$HOME/.claude}"; DEST="$CL/skills"; OLD="$CL/skills-old"
STAMP="$(date +%Y%m%d-%H%M%S)"; mkdir -p "$DEST" "$OLD"
for p in "$HERE"/skills/*/; do
  s="$(basename "$p")"; [ "$s" = "_retired" ] && continue
  if [ -e "$DEST/$s" ]; then
    if diff -rq "$HERE/skills/$s" "$DEST/$s" >/dev/null 2>&1; then echo "= skill $s: same"; continue; fi
    mv "$DEST/$s" "$OLD/$s-$STAMP"; cp -r "$HERE/skills/$s" "$DEST/$s"; echo "↺ skill $s: updated (old one in $OLD)"
  else cp -r "$HERE/skills/$s" "$DEST/$s"; echo "✓ skill $s: installed"; fi
done
# memory for the project folder Claude Code is opened in (slug = full path with : \ / turned into -)
PROJ="${1:-$HOME/Desktop/mattpaige68}"; mkdir -p "$PROJ"
WIN="$(cd "$PROJ" && pwd -W 2>/dev/null || pwd)"
SLUG="$(printf '%s' "$WIN" | sed -E 's#^([A-Za-z]):#\L\1-#; s#[\\/:]#-#g')"
MEM="$CL/projects/$SLUG/memory"; mkdir -p "$MEM"
for f in "$HERE"/memory/*.md; do
  b="$(basename "$f")"
  if [ ! -e "$MEM/$b" ] || [ "$f" -nt "$MEM/$b" ]; then cp "$f" "$MEM/$b"; echo "✓ memory $b"; fi
done
echo "= memory folder: $MEM"
# cat B-roll project code
LF="$HOME/Documents/video-edit/projects/cat/lemo-full"
if [ ! -d "$LF" ]; then mkdir -p "$(dirname "$LF")"; cp -r "$HERE/projects/cat-lemo-full" "$LF"; echo "✓ lemo-full project restored to $LF (renders are rebuilt with tools/render_part.sh)"; fi
# the Lemo render engine (turns the animation code into video frames with a hidden Chrome)
if [ ! -d "$HOME/lemo-opuscar" ]; then cp -r "$HERE/style-library/repos/lemo-opuscar" "$HOME/lemo-opuscar"; echo "✓ render engine copied to ~/lemo-opuscar"; fi
if [ ! -d "$HOME/lemo-opuscar/node_modules" ]; then (cd "$HOME/lemo-opuscar" && npm install --silent >/dev/null 2>&1 && echo "✓ render engine packages installed") || echo "! run 'npm install' in ~/lemo-opuscar (needs Node.js)"; fi
# Editnow Pro (git repo, branch editnow-1.0.31; backup bundle in editnow/)
APP="${STUDIO_DATA:-$HOME/Documents/video-edit/studio}/app"
if [ -d "$APP/.git" ]; then echo "= Editnow Pro: $(git -C "$APP" rev-parse --abbrev-ref HEAD) @ $(git -C "$APP" log -1 --format=%h)"
elif [ -d "$APP" ]; then echo "! $APP exists but is not the Editnow Pro repo. Ask Claude to follow editnow/UPDATES.md §Restore."
else mkdir -p "$(dirname "$APP")"; git clone -q -b editnow-1.0.31 "$HERE/editnow/editnow-app.bundle" "$APP" && echo "✓ Editnow Pro restored to $APP (branch editnow-1.0.31, full history). Run its setup (edit-studio skill: «ثبّت الاستوديو») for node_modules."; fi
[ -f "$PROJ/CLAUDE.md" ] || { cp "$HERE/WORKSPACE-CLAUDE.md" "$PROJ/CLAUDE.md"; echo "✓ CLAUDE.md placed in $PROJ"; }
[ -d "$HOME/Desktop/Ayham Video Kit" ] || { cp -r "$HERE" "$HOME/Desktop/Ayham Video Kit"; echo "✓ kit copied to ~/Desktop/Ayham Video Kit (the paths in memory point there)"; }
echo "Done. Open Claude Code in $PROJ and start a new chat."
