@echo off
chcp 65001 >nul
title QQ 聊天室启动 - PyQt5 版本

echo.
echo ====================================
echo       QQ 聊天室启动 - PyQt5 版本
echo ====================================
echo.

:: 检查 Python
python --version >nul 2>&1
if errorlevel 1 (
    echo [错误] 未找到 Python，请先安装 Python 3.8+
    pause
    exit /b 1
)

echo [1/3] 检查依赖...
:: 检查 PyQt5
python -c "import PyQt5" >nul 2>&1
if errorlevel 1 (
    echo [安装] PyQt5...
    pip install PyQt5 -q
)

:: 检查 Pillow
python -c "import PIL" >nul 2>&1
if errorlevel 1 (
    echo [安装] Pillow...
    pip install Pillow -q
)

echo [2/3] 启动服务器...
start "QQ服务器" cmd /k "python server/server.py"

:: 等待服务器启动
timeout /t 2 /nobreak >nul

echo [3/3] 启动客户端...
echo.
python main_pyqt.py

pause
