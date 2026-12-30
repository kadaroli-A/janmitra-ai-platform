@echo off
setlocal
cd /d "%~dp0"
echo JanMitra local AI demo preparation - no AWS or paid model API calls.
echo Requires internet for the one-time 1.8 GB verified model and packages.
if exist ".venv\Scripts\python.exe" goto install
python -c "import struct,sys; assert sys.version_info[:2] in [(3,11),(3,12),(3,13)] and struct.calcsize('P') == 8" >nul 2>nul
if errorlevel 1 goto try_py
python -m venv .venv
if errorlevel 1 goto failed
goto install
:try_py
py -3.12 -m venv .venv
if errorlevel 1 goto python_missing
:install
".venv\Scripts\python.exe" -c "import struct,sys; assert sys.version_info[:2] in [(3,11),(3,12),(3,13)] and struct.calcsize('P') == 8"
if errorlevel 1 goto python_missing
".venv\Scripts\python.exe" -X utf8 -m pip install -r backend\requirements.txt httpx==0.28.1
if errorlevel 1 goto failed
rem Use the pinned official CPU runtime rather than a CPU-specific Python wheel.
".venv\Scripts\python.exe" -X utf8 scripts\setup_windows_runtime.py
if errorlevel 1 goto failed
".venv\Scripts\python.exe" -X utf8 scripts\setup_local_model.py --download
if errorlevel 1 goto failed
echo Verifying real local model on three languages. Initial CPU inference may take a few minutes.
".venv\Scripts\python.exe" -X utf8 scripts\verify_local_rag.py
if errorlevel 1 goto failed
echo PASS: verified local AI demo. Double-click START_JANMITRA_LOCAL_RAG.cmd.
pause
exit /b 0
:python_missing
echo Install 64-bit Python 3.11 or 3.12. An existing incompatible .venv is not deleted.
pause
exit /b 1
:failed
echo Preparation did not complete. Review the failure above. No cloud model fallback is enabled.
pause
exit /b 1
