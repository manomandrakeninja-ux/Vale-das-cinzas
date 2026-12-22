@echo off
chcp 65001 >nul
title Vale das Cinzas - amigos de fora
cd /d "%~dp0"
node online.js
pause
