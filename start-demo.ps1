Write-Host "===================================================" -ForegroundColor Cyan
Write-Host "  School ERP Prototype - Local & Public Demo" -ForegroundColor Yellow
Write-Host "===================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Starting Vite Dev Server on port 3000..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev"

Write-Host "2. Waiting 3 seconds for local server..." -ForegroundColor Green
Start-Sleep -Seconds 3

Write-Host "3. Starting Cloudflare Public Tunnel..." -ForegroundColor Green
Write-Host "Copy the https://*.trycloudflare.com URL shown below and share with your group!" -ForegroundColor Yellow
Write-Host "---------------------------------------------------" -ForegroundColor Gray
.\cloudflared.exe tunnel --url http://localhost:3000
