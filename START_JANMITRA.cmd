@echo off
setlocal
cd /d "%~dp0"
if exist ".venv\Scripts\python.exe" goto prepared
python -c "import sys; assert sys.version_info >= (3, 8)" >nul 2>nul
if errorlevel 1 goto try_py
python -X utf8 scripts\run_demo.py
goto finish
:try_py
py -3 -X utf8 scripts\run_demo.py
goto finish
:prepared
".venv\Scripts\python.exe" -X utf8 scripts\run_demo.py
:finish
if errorlevel 1 pause
