@echo off
setlocal
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 goto python
py -3 scripts\run_demo.py
goto finish
:python
where python >nul 2>nul
if errorlevel 1 (
  echo Python 3 is required to run the local demo.
  echo Install Python 3 from https://www.python.org/downloads/ and reopen this file.
  pause
  exit /b 1
)
python scripts\run_demo.py
:finish
if errorlevel 1 pause
