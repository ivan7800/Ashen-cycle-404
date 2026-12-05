@echo off
setlocal EnableExtensions
set "SRC=%~dp0"
set "DEST=%USERPROFILE%\Ashen-cycle-404-git"
set "REMOTE=https://github.com/ivan7800/Ashen-cycle-404.git"
where git >nul 2>&1 || (echo Instala Git for Windows primero.& goto :fail)
where node >nul 2>&1 || (echo Instala Node.js 20 o superior primero.& goto :fail)
where npm >nul 2>&1 || (echo npm no disponible.& goto :fail)
if not exist "%SRC%src\engine.js" (echo Extrae todo el ZIP antes de ejecutar.& goto :fail)
if exist "%DEST%" (echo La carpeta de destino ya existe: "%DEST%". No se modificara.& goto :fail)
call git clone --branch main "%REMOTE%" "%DEST%" || goto :fail
cd /d "%DEST%" || goto :fail
rem Refuse to overwrite any existing project files.
set "UNEXPECTED="
for /f "delims=" %%F in ('git ls-tree --name-only HEAD') do if not "%%F"=="ROADMAP.md" set "UNEXPECTED=1"
if defined UNEXPECTED (echo El remoto ya contiene otros archivos. Importacion cancelada.& goto :fail)
robocopy "%SRC%." "%DEST%" /E /XD .git node_modules public __pycache__ /XF IMPORTAR-GITHUB.cmd
if errorlevel 8 goto :fail
call npm test || goto :fail
call git add --all || goto :fail
call git commit -m "feat: import Ashen Cycle 404 v0.1.1 RC foundation" || goto :fail
call git push origin main || goto :fail
echo.
echo Importacion completada. Abre Settings - Pages y selecciona GitHub Actions.
echo https://github.com/ivan7800/Ashen-cycle-404/actions
pause
exit /b 0
:fail
echo.
echo No se ha confirmado la importacion. Revisa el error anterior.
echo Se conserva la carpeta de trabajo, si existe. No se ha usado force push.
pause
exit /b 1
