@echo off
cd /d "%~dp0"
echo Camp Freaks -- starting up (first run takes a minute or two)...
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
  echo Node.js is not installed. Please install it from https://nodejs.org, then run this again.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Installing dependencies ^(first run only^)...
  call npm install
)

call npx prisma generate

echo.
echo Starting the server. Once you see "Ready", open http://localhost:3000 in your browser.
echo Keep this window open while using the site. Press Ctrl+C here to stop it.
echo.

call npm run dev
