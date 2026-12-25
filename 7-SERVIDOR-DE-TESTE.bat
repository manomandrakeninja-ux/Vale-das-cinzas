@echo off
chcp 65001 >nul
title Vale das Cinzas - servidor de TESTE
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo   Falta instalar o Node.js: https://nodejs.org
  echo.
  pause
  exit /b
)
echo.
echo   Este servidor e uma COPIA para testar. Nada que acontecer aqui muda o jogo de verdade.
echo   Endereco: http://localhost:8091
echo.
if exist dados-teste rmdir /s /q dados-teste
if exist dados xcopy /e /i /q dados dados-teste >nul
if exist dados-teste\vale.db del /q dados-teste\vale.db* >nul 2>nul
set VALE_DADOS=%~dp0dados-teste
set PORTA=8091
node servidor.js
pause
