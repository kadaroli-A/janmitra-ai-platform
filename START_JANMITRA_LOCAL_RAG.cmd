@echo off
setlocal
cd /d "%~dp0"
if exist ".venv\Scripts\python.exe" goto prepared
where py >nul 2>nul
if errorlevel 1 goto python
py -3 scripts\run_local_rag.py
goto finish
:python
python scripts\run_local_rag.py
goto finish
:prepared
".venv\Scripts\python.exe" scripts\run_local_rag.py
:finish
if errorlevel 1 pause
