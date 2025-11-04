#!/usr/bin/env powershell

Write-Host "🧹 Cleaning up running processes..." -ForegroundColor Yellow

# Kill all Node.js processes
Write-Host "Stopping all Node.js processes..." -ForegroundColor Cyan
try {
    taskkill /F /IM node.exe 2>$null
    Write-Host "✅ Node.js processes stopped" -ForegroundColor Green
} catch {
    Write-Host "ℹ️  No Node.js processes were running" -ForegroundColor Blue
}

# Kill all npm processes
Write-Host "Stopping all npm processes..." -ForegroundColor Cyan
try {
    taskkill /F /IM npm.exe 2>$null
    Write-Host "✅ npm processes stopped" -ForegroundColor Green
} catch {
    Write-Host "ℹ️  No npm processes were running" -ForegroundColor Blue
}

# Check if ports are still in use
Write-Host "Checking ports 3000, 3001, 4200..." -ForegroundColor Cyan
$ports = netstat -ano | findstr ":3000 :3001 :4200"
if ($ports) {
    Write-Host "⚠️  Some ports are still in use:" -ForegroundColor Yellow
    Write-Host $ports
} else {
    Write-Host "✅ All target ports are free" -ForegroundColor Green
}

Write-Host "🎉 Cleanup complete! Ready to start your app." -ForegroundColor Green
