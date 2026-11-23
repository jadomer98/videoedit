@echo off
cd /d "%~dp0"
rem Drag a prompts.json onto this file, or it uses the newest jobs\<name>\prompts.json
node factory.mjs run %1 --max-hours 10
pause
