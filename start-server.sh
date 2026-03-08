#!/bin/bash

# SafeRoute-360 - Simple HTTP Server Launcher
# This script starts a local HTTP server to properly serve images and assets

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "SafeRoute-360 HTTP Server"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

cd "$(dirname "$0")"

# Kill any existing server on port 8000
if lsof -Pi :8000 -sTCP:LISTEN -t >/dev/null; then
    echo "Stopping existing server on port 8000..."
    kill $(lsof -t -i:8000) 2>/dev/null
    sleep 1
fi

echo ""
echo "Starting HTTP server on port 8000..."
echo "Press Ctrl+C to stop"
echo ""

# Start Python HTTP server
if command -v python3 &> /dev/null; then
    python3 -m http.server 8000 --directory .
elif command -v python &> /dev/null; then
    python -m SimpleHTTPServer 8000
else
    echo "Error: Python not found"
    exit 1
fi
