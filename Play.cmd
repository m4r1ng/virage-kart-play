@echo off
setlocal
chcp 65001 >nul
title VIRAGE - Kart Club
pushd "%~dp0" || exit /b 1
set "HOST=127.0.0.1"
set "PORT=8087"
if /i "%~1"=="--lan" (
  set "HOST=0.0.0.0"
  set "PORT=8080"
  echo Игра по локальной сети. Друзьям нужен адрес из строки «Для участников».
)
if /i "%~1"=="--check" set "VIRAGE_CHECK=1"
if /i "%~2"=="--check" set "VIRAGE_CHECK=1"
if /i "%~1"=="--no-open" set "VIRAGE_NO_OPEN=1"
if /i "%~2"=="--no-open" set "VIRAGE_NO_OPEN=1"
if not exist "run.cjs" goto Missing
if not exist "dist\server.cjs" goto Missing
if not exist "dist\client\index.html" goto Missing
if exist "runtime\node.exe" (
  "runtime\node.exe" "run.cjs"
) else (
  where.exe node.exe >nul 2>nul
  if errorlevel 1 goto NoNode
  node.exe "run.cjs"
)
set "rc=%errorlevel%"
if "%rc%"=="10" set "rc=0"
if not "%rc%"=="0" if not defined VIRAGE_CHECK pause
popd
exit /b %rc%
:NoNode
echo Скачайте полный архив для Windows или установите Node.js 24.
echo https://github.com/m4r1ng/virage-kart-play/releases/latest
goto Failed
:Missing
echo Распакуйте весь архив, затем запустите Play.cmd из папки Virage.
:Failed
if not defined VIRAGE_CHECK pause
popd
exit /b 1
