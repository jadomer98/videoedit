@echo off
cd /d "%~dp0"
echo Opening the B-roll Factory browser. Log in to meta.ai and vibes.ai, then close the window.
node factory.mjs login
pause
