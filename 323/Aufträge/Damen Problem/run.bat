@echo off
cd /d "%~dp0"
chcp 65001 >nul
java -cp target/classes ch.bbw.pr.dame.Application
