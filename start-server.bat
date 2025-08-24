@echo off
echo ========================================
echo    Quiz Master - Server Starter
echo ========================================
echo.

echo Checking for Python...
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo ✅ Python found! Starting server...
    echo.
    echo 🚀 Server will start at: http://localhost:8000
    echo 📱 Mobile access: http://YOUR_IP:8000
    echo 🛑 Press Ctrl+C to stop the server
    echo.
    python -m http.server 8000
) else (
    echo ❌ Python not found. Checking for Node.js...
    node --version >nul 2>&1
    if %errorlevel% == 0 (
        echo ✅ Node.js found! Starting server...
        echo.
        echo 🚀 Server will start at: http://localhost:8000
        echo 📱 Mobile access: http://YOUR_IP:8000
        echo 🛑 Press Ctrl+C to stop the server
        echo.
        node server.js
    ) else (
        echo ❌ Neither Python nor Node.js found.
        echo.
        echo Please install one of the following:
        echo 1. Python: https://www.python.org/downloads/
        echo 2. Node.js: https://nodejs.org/
        echo.
        echo Or manually open index.html in your browser.
        pause
    )
) 