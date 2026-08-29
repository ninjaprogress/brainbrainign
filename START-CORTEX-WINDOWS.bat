@echo off
setlocal
where node >nul 2>nul
if %errorlevel%==0 (
  call npm run build
  start "" http://localhost:5173
  python -m http.server 5173 -d dist
) else (
  echo Node.js 20+ is required for the repository build.
  echo Install Node.js, then run this file again.
  pause
)
