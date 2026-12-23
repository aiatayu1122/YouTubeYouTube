@echo off
chcp 65001 > nul
title TubeQueue Local Server
echo TubeQueue を起動しています...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1" -OpenBrowser
if errorlevel 1 (
  echo.
  echo 起動に失敗しました。Enterキーで終了します。
  pause > nul
)
