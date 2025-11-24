# QQ 聊天室启动脚本

Write-Host "=== QQ 聊天室启动 ===" -ForegroundColor Cyan

# 检查 Python
$python = Get-Command python -ErrorAction SilentlyContinue
if (-not $python) {
    Write-Host "错误: 未找到 Python，请先安装 Python 3.8+" -ForegroundColor Red
    pause
    exit 1
}

# 检查依赖
Write-Host "检查依赖..." -ForegroundColor Yellow
python -c "import tkinter, PIL" 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "安装依赖 Pillow..." -ForegroundColor Yellow
    pip install Pillow -q
}

# 启动服务器
Write-Host "启动服务器..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "python server/server.py"

# 等待服务器启动
Start-Sleep -Seconds 2

# 启动客户端
Write-Host "启动客户端..." -ForegroundColor Green
python test_start.py

Write-Host "`n按任意键退出..." -ForegroundColor Cyan
pause
