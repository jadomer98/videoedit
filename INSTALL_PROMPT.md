# One prompt to get started

Open Codex or Claude Code on your computer and paste:

```text
Set up AI Video Studio from https://github.com/jadomer98/videoedit
using the development branch in a new local folder.
Clone with git clone --branch development --single-branch
https://github.com/jadomer98/videoedit.git ai-video-studio
using an unused destination folder.
Confirm the checked-out branch is development and record the commit SHA.
Read SETUP.md and AGENTS.md from that checkout first.
Check prerequisites and guide me through any missing system tools
with my authorization.
Install project-local dependencies and configure local transcription
if supported, or explain available alternatives.
Run the tests and full synthetic smoke workflow, report available
and unavailable capabilities, and open my local studio.
Preserve existing files.
Use my own footage, references and accounts; ask before paid services
or system-wide changes.
Do not publish my work.
```

This prompt installs the current `development` branch of `jadomer98/videoedit`. Record the commit SHA because the branch can change without a new numbered release. The assistant should get that branch, read the included guide and run the checks. You may need to authorize prerequisite installation or sign in to a reference website in its connected browser. A missing optional feature should produce an explanation and an alternative, not invented analysis.

Already have the files? For a new installation, verify they came from this repository's `development` branch, then open the folder and ask the assistant to read SETUP.md and AGENTS.md and complete setup. Keep future chats in that folder so saved decisions remain available. For an existing studio, preserve its files and follow [the update guide](docs/UPDATING.md). See [the pilot checks](docs/PILOT.md).
