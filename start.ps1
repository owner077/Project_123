Write-Host "Starting FMS Project..." -ForegroundColor Green
Write-Host ""

# Start Backend (port 3001)
Write-Host "[BACKEND] Starting on port 3001..." -ForegroundColor Yellow
$backendJob = Start-Process -FilePath "powershell" -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\backend-project'; node --watch server.js" -WindowStyle Normal -PassThru

Start-Sleep -Seconds 2

# Start Frontend (port 5173)
Write-Host "[FRONTEND] Starting on port 5173..." -ForegroundColor Cyan
$frontendJob = Start-Process -FilePath "powershell" -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\frontend-project'; npx vite --host" -WindowStyle Normal -PassThru

Write-Host ""
Write-Host "====================================" -ForegroundColor Green
Write-Host "  Backend:  http://localhost:3001" -ForegroundColor Yellow
Write-Host "  Frontend: http://localhost:5173" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Green
Write-Host ""
Write-Host "Press any key to stop both servers..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

# Cleanup
Stop-Process -Id $backendJob.Id -Force -ErrorAction SilentlyContinue
Stop-Process -Id $frontendJob.Id -Force -ErrorAction SilentlyContinue
Write-Host "Servers stopped." -ForegroundColor Red
