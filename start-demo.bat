@echo off
title School ERP - Local Demo & Public Tunnel
echo ===================================================
echo   School ERP Prototype - Local & Public Demo
echo ===================================================
echo.
echo 1. Starting Vite Dev Server on port 3000...
start "Vite Dev Server (Port 3000)" cmd /k "npm run dev"

echo.
echo 2. Waiting 3 seconds for local server to initialize...
timeout /t 3 /nobreak >nul

echo.
echo 3. Launching Cloudflare Public Tunnel...
echo ---------------------------------------------------
echo Look for your public HTTPS link (ending in .trycloudflare.com)!
echo Share that link with your college group for testing.
echo (Press Ctrl+C in this window when you want to stop the tunnel)
echo ---------------------------------------------------
echo.
.\cloudflared.exe tunnel --url http://localhost:3000
