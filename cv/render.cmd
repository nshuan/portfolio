@echo off
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0render.ps1" %*
exit /b %errorlevel%
