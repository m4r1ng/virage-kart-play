@echo off
if /i "%~1"=="--check" set "VIRAGE_CHECK=1"
if /i "%~1"=="--no-open" set "VIRAGE_NO_OPEN=1"
call "%~dp0Play.cmd" --lan
