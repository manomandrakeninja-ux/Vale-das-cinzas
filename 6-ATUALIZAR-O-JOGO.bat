@echo off
chcp 65001 >nul
title Vale das Cinzas - atualizar
cd /d "%~dp0"
where git >nul 2>nul
if errorlevel 1 (
  echo.
  echo   Falta instalar o Git. Abra o Terminal do Windows e rode:
  echo.
  echo     winget install --id Git.Git
  echo.
  pause
  exit /b
)
(
  echo.
  echo   Feche a janela do servidor antes de continuar.
  echo   Suas contas e saves, na pasta dados, nao sao tocados.
  echo.
  pause
  if not exist .git git init -q -b pc
  git remote remove origin >nul 2>nul
  git remote add origin https://github.com/manomandrakeninja-ux/Vale-das-cinzas.git
  git fetch --depth 1 origin pc && git reset -q --hard FETCH_HEAD && echo. && echo   Jogo atualizado. Abra o servidor de novo.
  echo.
  pause
  exit /b
)
