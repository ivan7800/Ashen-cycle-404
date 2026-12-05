@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 goto python
py -3 -m http.server 8080 --bind 127.0.0.1
goto end
:python
python -m http.server 8080 --bind 127.0.0.1
:end
pause
