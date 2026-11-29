@echo off
title Installing Dependencies - Discrete Mathematics CP
echo =======================================================================
echo Installing Python Backend Dependencies (PyMuPDF, SQLAlchemy, ReportLab, etc.)...
echo =======================================================================
python -m pip install fastapi uvicorn PyMuPDF sqlalchemy reportlab scikit-learn pandas numpy

echo.
echo =======================================================================
echo Installing Frontend Dependencies (Next.js, React, Tailwind, Lucide)...
echo =======================================================================
cd /d %~dp0frontend
call npm install

echo.
echo =======================================================================
echo All dependencies installed successfully!
echo You can now double-click start_project.bat to launch the application.
echo =======================================================================
pause
