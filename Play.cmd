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
  echo Share the address marked "LAN players" with friends on your network.
)
if /i "%~1"=="--check" set "VIRAGE_CHECK=1"
if /i "%~2"=="--check" set "VIRAGE_CHECK=1"
if /i "%~1"=="--no-open" set "VIRAGE_NO_OPEN=1"
if /i "%~2"=="--no-open" set "VIRAGE_NO_OPEN=1"
if not exist "run.cjs" goto Missing
if not exist "dist\server.cjs" goto Missing
if not exist "dist\client\index.html" goto Missing
if not exist "runtime\node.exe" (
  echo Preparing the included Node.js runtime for the first launch...
  call :PrepareNode
  if errorlevel 1 goto Incomplete
)
call :CheckNode
if errorlevel 1 goto Incomplete
"runtime\node.exe" "run.cjs"
set "rc=%errorlevel%"
if "%rc%"=="10" set "rc=0"
if not "%rc%"=="0" if not defined VIRAGE_CHECK pause
popd
exit /b %rc%
:PrepareNode
pushd "runtime" || exit /b 1
set "archive=virage-node-%RANDOM%-%RANDOM%.zip"
if exist "%archive%" goto UnpackFailed
copy /b "node-v26.15.0-win-x64.zip.001"+"node-v26.15.0-win-x64.zip.002"+"node-v26.15.0-win-x64.zip.003"+"node-v26.15.0-win-x64.zip.004"+"node-v26.15.0-win-x64.zip.005"+"node-v26.15.0-win-x64.zip.006"+"node-v26.15.0-win-x64.zip.007"+"node-v26.15.0-win-x64.zip.008"+"node-v26.15.0-win-x64.zip.009"+"node-v26.15.0-win-x64.zip.010"+"node-v26.15.0-win-x64.zip.011"+"node-v26.15.0-win-x64.zip.012"+"node-v26.15.0-win-x64.zip.013"+"node-v26.15.0-win-x64.zip.014"+"node-v26.15.0-win-x64.zip.015"+"node-v26.15.0-win-x64.zip.016" "%archive%" >nul
if errorlevel 1 goto UnpackFailed
"%SystemRoot%\System32\certutil.exe" -hashfile "%archive%" SHA256 | "%SystemRoot%\System32\findstr.exe" /i /c:"879421a4c4fc4c77a55c8e12ac1e1dadb3c4d4a52292d89d86a853468ba97f53" >nul
if errorlevel 1 goto UnpackFailed
"%SystemRoot%\System32\tar.exe" -xf "%archive%" --strip-components=1 "node-v26.15.0-win-x64/node.exe"
if errorlevel 1 goto UnpackFailed
del /q "%archive%"
popd
exit /b 0
:UnpackFailed
popd
exit /b 1
:CheckNode
"%SystemRoot%\System32\certutil.exe" -hashfile "runtime\node.exe" SHA256 | "%SystemRoot%\System32\findstr.exe" /i /c:"0f5adbd4ce3862a1e2105a32f0eeef8343ce57292547ca2e41b2f82ffb86dc73" >nul
exit /b %errorlevel%
:Incomplete
echo Failed to prepare or verify the included runtime.
echo Extract the entire ZIP into a writable folder on Windows 10 or 11 x64.
goto Failed
:Missing
echo Extract the entire ZIP and run Play.cmd.
:Failed
if not defined VIRAGE_CHECK pause
popd
exit /b 1
