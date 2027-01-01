@echo off
cd /d "%~dp0servidor"
where node >nul 2>nul || (echo Necesitas instalar Node.js desde https://nodejs.org ^(version LTS^) y volver a abrir este archivo. & pause & exit /b)
node servidor.js
pause
