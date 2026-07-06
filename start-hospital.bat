@echo off
cd /d "%~dp0"
echo.
echo Building S Hospital website...
call npm run build
if errorlevel 1 (
  echo.
  echo Build failed. Read the error above.
  pause
  exit /b 1
)
echo.
echo Starting S Hospital on http://127.0.0.1:5000/
echo.
echo Keep this window open while using the website.
echo If the browser shows an old/blank page, press Ctrl+F5 once.
echo.
call npm start
pause
