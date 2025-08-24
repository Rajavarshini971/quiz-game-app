#!/bin/bash

echo "========================================"
echo "   Quiz Master - Server Starter"
echo "========================================"
echo

echo "Checking for Python..."
if command -v python3 &> /dev/null; then
    echo "✅ Python 3 found! Starting server..."
    echo
    echo "🚀 Server will start at: http://localhost:8000"
    echo "📱 Mobile access: http://YOUR_IP:8000"
    echo "🛑 Press Ctrl+C to stop the server"
    echo
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "✅ Python found! Starting server..."
    echo
    echo "🚀 Server will start at: http://localhost:8000"
    echo "📱 Mobile access: http://YOUR_IP:8000"
    echo "🛑 Press Ctrl+C to stop the server"
    echo
    python -m http.server 8000
else
    echo "❌ Python not found. Checking for Node.js..."
    if command -v node &> /dev/null; then
        echo "✅ Node.js found! Starting server..."
        echo
        echo "🚀 Server will start at: http://localhost:8000"
        echo "📱 Mobile access: http://YOUR_IP:8000"
        echo "🛑 Press Ctrl+C to stop the server"
        echo
        node server.js
    else
        echo "❌ Neither Python nor Node.js found."
        echo
        echo "Please install one of the following:"
        echo "1. Python: https://www.python.org/downloads/"
        echo "2. Node.js: https://nodejs.org/"
        echo
        echo "Or manually open index.html in your browser."
        read -p "Press Enter to continue..."
    fi
fi 