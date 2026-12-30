@echo off
setlocal
cd /d "%~dp0"
echo JanMitra local AI demo preparation - no AWS or paid model API calls.
echo Requires internet for the one-time 1.8 GB verified model and Python packages.
echo Prepare on the demo laptop before college review; do not run on Render.
if exist ".venv\Scripts\python.exe" goto install
where py >nul 2>nul
if errorlevel 1 goto python_missing
py -3.12 -m venv .venv
if errorlevel 1 goto python_missing
:install
".venv\Scripts\python.exe" -c "import struct, sys; assert sys.version_info[:2] == (3, 12) and struct.calcsize('P') == 8"
if errorlevel 1 goto python_missing
".venv\Scripts\python.exe" -m pip install -r backend\requirements.txt
if errorlevel 1 goto failed
rem Official pinned llama-cpp-python CPU wheel avoids a Windows compiler.
".venv\Scripts\python.exe" -m pip install --only-binary=:all: --extra-index-url https://abetlen.github.io/llama-cpp-python/whl/cpu -r backend\requirements-local-llm.txt
if errorlevel 1 goto failed
".venv\Scripts\python.exe" scripts\setup_local_model.py --download
if errorlevel 1 goto failed
echo Verifying real local model on three languages. Initial CPU inference may take a few minutes.
".venv\Scripts\python.exe" scripts\verify_local_rag.py
if errorlevel 1 goto failed
echo PASS: verified local AI demo. Double-click START_JANMITRA_LOCAL_RAG.cmd.
pause
exit /b 0
:python_missing
echo Install 64-bit Python 3.12 with the Python launcher. If an existing .venv uses another Python, prepare a fresh compatible environment; this script will not delete it.
pause
exit /b 1
:failed
echo Preparation did not complete. Review the failure above. No cloud model fallback is enabled.
pause
exit /b 1
