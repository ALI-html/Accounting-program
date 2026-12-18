@echo off
chcp 65001 >nul
where node >nul 2>nul || (echo ثبّت Node.js من https://nodejs.org اولا & pause & exit /b)
call npm install && call npm run build
echo. & echo الملفات الجاهزة داخل المجلد dist & pause
