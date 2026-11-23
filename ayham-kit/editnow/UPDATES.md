# Bringing an upstream update into Editnow Pro (for Claude)

Editnow Pro started as B Studio 1.0.23. The app folder `C:\Users\Ayham\Documents\video-edit\studio\app` is a git repo
(a backup of it lives next to this file: `editnow-app.bundle`, which holds every branch):

| Branch | What it holds |
|---|---|
| `upstream` | the original, untouched (first commit = 1.0.23) |
| `editnow` | Ayham's version (the branch that runs) |

The app shows «تحديث جديد من المصدر الأصلي» when the original author publishes a release. The old `update.sh` / `setup.sh --install` refuse to run over the app; this file replaces them.

## Steps (never skip the explanation, never merge without his yes)
1. **Download, check, nothing installed.** Make sure the app is not exporting or building (`bash scripts/studio.sh` busy check). Download the release with the same URLs `scripts/update.sh` uses (`<releases>/latest/download/SHA256SUMS`, then the `edit-studio-<v>.tar.gz` it names). Verify the SHA-256. Extract it into a temp folder.
2. **Put it on its own branch:**
   ```
   git switch upstream
   # replace studio/ and scripts/ + manifest.json + LICENSE.md with the release's copies (rsync --delete, keep .git)
   git add -A
   git commit -m "upstream <v>"
   git switch editnow
   git switch -c try-upstream-<v>
   git merge upstream
   ```
   Do not touch `editnow`.
3. **Understand it.** Read `git diff <old upstream>..upstream`. The code is minified, so use prettier on copies in a scratch folder. List each change in plain words: what it does for him and where it would appear.
4. **Explain to Ayham, short, in his language.** For each new feature:
   - what it is
   - whether he needs it
   - how it would look in OUR view: which tab, which button, or nothing visible
   - any conflict with our changes (`ui/editnow/`, `server/editnow.mjs`, `root.mjs` hook, `assistant.js` visibility line, `index.html`, `brand.*`, i18n names, the scripts' guards)

   Ask which ones he wants. **Stop.**
5. **Bring in only what he said yes to**, on `try-upstream-<v>`:
   - fix the conflicts
   - re-apply the rename where the update brought «B Studio» or his name back (app.title, index.html, manifest title, i18n, start.mjs `V`, server strings, scripts)
   - for features he wants that the new view does not show yet, add them to the new view in the same style
6. **Test:**
   - `node --check` on every changed file
   - restart (`scripts/studio.sh stop`, then `scripts/start.sh --no-open`)
   - screenshots of the home, the editor, a dialog, and both languages (Playwright, channel chrome)
7. **Finish:**
   - `node scripts/editnow-rehash.mjs`, commit
   - after he approves the result: `git switch editnow && git merge try-upstream-<v>`
   - refresh the backup: `git bundle create "<kit>/editnow/editnow-app.bundle" --all`

## Restore from the backup
```
git clone -b editnow "<kit>/editnow/editnow-app.bundle" app
```
Then put that folder at `C:\Users\Ayham\Documents\video-edit\studio\app`.
