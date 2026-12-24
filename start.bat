@echo off
cd /d "%~dp0"

py -3 --version >nul 2>nul
if %errorlevel%==0 (
    py -3 serve.py %1
    goto :end
)

python --version >nul 2>nul
if %errorlevel%==0 (
    python serve.py %1
    goto :end
)

python3 --version >nul 2>nul
if %errorlevel%==0 (
    python3 serve.py %1
    goto :end
)

echo Khong tim thay Python 3. Hay cai dat Python 3 tai https://www.python.org/downloads/
:end
pause
