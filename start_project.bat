@echo off
title Question Paper Analysis System - Discrete Mathematics Course Project
echo =======================================================================
echo QUESTION PAPER ANALYSIS SYSTEM USING DISCRETE MATHEMATICAL CONCEPTS
echo =======================================================================

set PATH=d:\DM cp\nodejs;C:\Python315;C:\Python315\Scripts;%PATH%

echo Starting FastAPI Backend (Port 8000)...
start "DM Analyzer Backend" cmd /k "cd /d %~dp0backend && set PATH=d:\DM cp\nodejs;C:\Python315;C:\Python315\Scripts;%PATH% && python -m uvicorn main:app --host 0.0.0.0 --port 8000"

echo Waiting 3 seconds for backend to initialize...
timeout /t 3 /nobreak >nul

echo Starting Next.js Frontend (Port 3000)...
start "DM Analyzer Frontend" cmd /k "cd /d %~dp0frontend && set PATH=d:\DM cp\nodejs;C:\Python315;C:\Python315\Scripts;%PATH% && npm run dev"

echo Waiting 4 seconds for frontend to start...
timeout /t 4 /nobreak >nul

echo Opening browser at http://localhost:3000...
start http://localhost:3000

echo.
echo =======================================================================
echo System is now RUNNING!
echo Local URL:    http://localhost:3000
echo Backend Docs: http://localhost:8000/docs
echo =======================================================================
pause
