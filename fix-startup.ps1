# Quick fix script for WhatsApp bot startup issues
Write-Host "🔧 Fixing WhatsApp bot startup issues..." -ForegroundColor Cyan
Write-Host ""

# Step 1: Kill hanging Chrome processes
Write-Host "1️⃣ Killing hanging Chrome processes..." -ForegroundColor Yellow
Get-Process -Name "chrome" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Get-Process -Name "chromium" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2
Write-Host "   ✅ Done" -ForegroundColor Green
Write-Host ""

# Step 2: Kill hanging Node processes
Write-Host "2️⃣ Killing hanging Node processes..." -ForegroundColor Yellow
Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2
Write-Host "   ✅ Done" -ForegroundColor Green
Write-Host ""

# Step 3: Ask about cache cleanup
Write-Host "3️⃣ Cache cleanup..." -ForegroundColor Yellow
$cleanCache = Read-Host "   Delete .wwebjs_auth folder? (y/n)"
if ($cleanCache -eq "y" -or $cleanCache -eq "Y") {
    if (Test-Path ".wwebjs_auth") {
        Remove-Item -Path ".wwebjs_auth" -Recurse -Force
        Write-Host "   ✅ Deleted .wwebjs_auth folder" -ForegroundColor Green
    } else {
        Write-Host "   ℹ️  .wwebjs_auth folder not found" -ForegroundColor Gray
    }
} else {
    Write-Host "   ⏭️  Skipped" -ForegroundColor Gray
}
Write-Host ""

# Step 4: Ready to start
Write-Host "✅ Cleanup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Next steps:" -ForegroundColor Cyan
Write-Host "   1. Make sure LM Studio is running with a model loaded"
Write-Host "   2. Make sure LM Studio 'Start Server' is enabled"
Write-Host "   3. Run: npm start"
Write-Host ""

