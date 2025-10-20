@echo off
title Breathe: The Weight of Air - Server

echo.
echo 🫁 Breathe: The Weight of Air - Interactive Prototype
echo ====================================================
echo.

REM Check if Python is available
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python not found! Please install Python 3.6+ from python.org
    echo.
    pause
    exit /b 1
)

echo 🐍 Python found! Starting server...
echo.

REM Try to start the custom server first
if exist start-server.py (
    python start-server.py
) else (
    REM Fallback to simple HTTP server
    echo 📡 Starting simple HTTP server on port 8000...
    echo 🌐 Open http://localhost:8000/demo.html in your browser
    echo.
    echo Press Ctrl+C to stop the server
    echo.
    python -m http.server 8000
)

pause