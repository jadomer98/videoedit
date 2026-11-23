# ayham-kit: everything needed to work on a new PC

This folder holds everything except raw footage and renders:
- `memory/`: Claude's memory notes. Start with MEMORY.md.
- `skills/`: all personal Claude skills.
- `style-library/`: every style source, with the menu in CHOOSE-PER-SCENE.md.
- `projects/cat-lemo-full/`: the cat B-roll engine and parts.
- `editnow/editnow-app.bundle`: Editnow Pro with full git history (live branch editnow-1.0.31).
- `editnow-app/`: a readable copy of the Editnow Pro source.
- `tools/`, `reference/`, `research/` (notes only).

## New PC (Windows, Git Bash)
1. Clone this repo (private: github.com/jadomer98/videoedit, branch `development`) into `~/Desktop/mattpaige68/ai-video-studio-0.1.0-beta.13`.
2. In Git Bash, run `bash ~/Desktop/mattpaige68/ai-video-studio-0.1.0-beta.13/ayham-kit/install.sh`. It:
   - installs the skills and memory into ~/.claude for the project folder ~/Desktop/mattpaige68;
   - copies the kit to ~/Desktop/Ayham Video Kit;
   - restores the cat project code;
   - restores Editnow Pro from the bundle;
   - places CLAUDE.md;
   - installs the render engine (~/lemo-opuscar, which turns the animation code into video).
3. Open Claude Code in `~/Desktop/mattpaige68` and start a new chat.

Not included, so copy them yourself (external drive): raw videos and renders (Documents/video-edit/projects/*/raw, out/), API keys (~/.config/broll-keys/pixabay.txt) and browser logins.

## Keep it current (Claude does this at the end of a session)
Run `bash ayham-kit/sync-from-pc.sh`, then commit and push.
