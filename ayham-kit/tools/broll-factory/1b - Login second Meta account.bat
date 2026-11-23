@echo off
cd /d "%~dp0"
echo Opening a browser for your SECOND Meta account (photos only). Log in to meta.ai, then close the window.
node factory.mjs login --profile profile-meta2
pause
