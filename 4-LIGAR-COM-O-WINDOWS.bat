@echo off
chcp 65001 >nul
title Vale das Cinzas - ligar junto com o Windows
cd /d "%~dp0"
set "ATALHO=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\Vale das Cinzas.lnk"
if exist "%ATALHO%" (
  del "%ATALHO%"
  echo.
  echo   Pronto: o servidor NAO abre mais sozinho com o Windows.
  echo.
  pause
  exit /b
)
powershell -NoProfile -Command "$s=(New-Object -ComObject WScript.Shell).CreateShortcut($env:ATALHO);$s.TargetPath=(Join-Path (Get-Location) '1-ABRIR-SERVIDOR.bat');$s.WorkingDirectory=(Get-Location).Path;$s.WindowStyle=7;$s.Save()"
echo.
if exist "%ATALHO%" (
  echo   Pronto: o servidor abre sozinho, minimizado, quando voce ligar o PC.
  echo   Para desfazer, abra este arquivo de novo.
) else (
  echo   Nao consegui criar o atalho. Tente de novo.
)
echo.
pause
