@echo off
setlocal
cd /d "%~dp0"
title d-reaming Portfolio Studio
where node.exe >nul 2>nul
if errorlevel 1 (
  echo Please install Node.js and npm first.
  pause
  exit /b 1
)
if not exist "node_modules\vite\bin\vite.js" (
  echo Preparing the first run...
  call npm.cmd ci
  if errorlevel 1 (
    pause
    exit /b 1
  )
)
echo d-reaming / Portfolio Studio
echo Keep this window open while editing.
echo http://127.0.0.1:5186/TAfolio/studio/
call npm.cmd run studio
if errorlevel 1 pause
