@echo off
chcp 65001 >nul
title Vale das Cinzas - servidor
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo   Falta instalar o Node.js, o programa que roda o servidor.
  echo   Baixe a versao LTS em https://nodejs.org , instale e abra este arquivo de novo.
  echo.
  pause
  exit /b
)
node servidor.js
pause
