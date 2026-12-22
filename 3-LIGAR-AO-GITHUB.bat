@echo off
chcp 65001 >nul
title Vale das Cinzas - GitHub (so na primeira vez)
cd /d "%~dp0"
where git >nul 2>nul
if errorlevel 1 (
  echo.
  echo   Falta instalar o Git. Abra o Terminal do Windows e rode:
  echo.
  echo     winget install --id Git.Git
  echo.
  echo   Depois feche esta janela e abra de novo.
  pause
  exit /b
)
node online.js pagina
cd pagina
echo.
echo   Repositorio: https://github.com/manomandrakeninja-ux/Vale-das-cinzas
echo   Aperte Enter para usar este, ou cole o endereco de outro.
echo.
set REPO=https://github.com/manomandrakeninja-ux/Vale-das-cinzas.git
set /p REPO="  Endereco: "
if not exist .git git init -b main
git config user.name "Vale das Cinzas"
git config user.email "vale@localhost"
git remote remove origin >nul 2>nul
git remote add origin "%REPO%"
git fetch origin main >nul 2>nul && git reset --soft FETCH_HEAD
git add -A
git commit -m "Vale das Cinzas"
git push -u origin main
echo.
echo   Se deu certo, abra o repositorio no GitHub: Settings, Pages, Branch: main, Save.
echo   O link dos amigos sera https://manomandrakeninja-ux.github.io/Vale-das-cinzas/
echo.
pause
