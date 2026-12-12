@echo off
rem Abre o Estudando com o progresso salvo na pasta do projeto (progresso\progresso.json).
rem Deixe esta janela aberta enquanto estuda.
cd /d "%~dp0"
start "" http://localhost:5197
node servidor.js 5197
pause
