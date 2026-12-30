@echo off
setlocal
cd /d "%~dp0"
if exist ".venv\Scripts\python.exe" goto prepared
echo Run PREPARE_JANMITRA_LOCAL_RAG.cmd once before the local AI demo.
pause
exit /b 1
:prepared
".venv\Scripts\python.exe" -X utf8 scripts\run_local_rag.py
if errorlevel 1 pause
