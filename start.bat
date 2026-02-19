@echo off
REM Startup script for Customer Support Bot (Windows)
REM This script starts both backend and frontend servers

echo ==================================
echo Customer Support Bot - Startup
echo ==================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo X Python is not installed. Please install Python 3.8+
    pause
    exit /b 1
)

REM Check if Node is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo X Node.js is not installed. Please install Node.js 16+
    pause
    exit /b 1
)

echo ✓ Python found
echo ✓ Node.js found
echo.

REM Start backend in new window
echo Starting Flask backend...
start "Customer Bot - Backend" cmd /k python api.py
echo ✓ Backend started in new window
echo.

REM Wait for backend to be ready
echo Waiting for backend to be ready...
timeout /t 3 /nobreak >nul

REM Start frontend in new window
echo Starting React frontend...
start "Customer Bot - Frontend" cmd /k "cd frontend && npm run dev"
echo ✓ Frontend started in new window
echo.

echo ==================================
echo ✅ Both servers are running!
echo ==================================
echo.
echo Backend API: http://localhost:5000
echo Frontend UI: http://localhost:3000
echo.
echo Two new windows have been opened for the servers.
echo Close those windows to stop the servers.
echo.
pause
