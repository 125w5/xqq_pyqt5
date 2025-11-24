# 项目结构说明

## 目录结构

```
xqq/
├── client/                      # 客户端代码
│   ├── ui_pyqt/                # PyQt5 UI界面
│   │   ├── qq_chat_window.py   # 聊天窗口
│   │   ├── qq_login_window.py  # 登录窗口
│   │   └── ...
│   └── ...
│
├── server/                      # 服务器端代码
│   └── server.py               # 主服务器程序
│
├── docs/                        # 文档目录
│   ├── guides/                 # 使用指南
│   │   ├── GUIDE.md
│   │   ├── IMAGE_FIX_GUIDE.md
│   │   └── 启动指南.md
│   ├── reference/              # 参考资料
│   │   └── QQ-HAP/            # QQ HAP相关资料
│   ├── CODE_STANDARDS.md       # 代码规范
│   ├── OPTIMIZATION_TODO.md    # 优化待办
│   └── CHANGELOG.md            # 更新日志
│
├── main_pyqt.py                 # PyQt5客户端启动入口
├── start_qq.ps1                 # PowerShell启动脚本
├── start_qq.bat                 # Windows批处理启动脚本
├── requirements.txt             # Python依赖列表
└── README.md                    # 项目说明

```

## 主要模块说明

### 客户端 (client/)
- **ui_pyqt/**: PyQt5实现的图形界面
  - `qq_chat_window.py`: 聊天窗口,包含消息显示、发送等功能
  - `qq_login_window.py`: 登录窗口,处理用户认证
  - 其他UI组件文件

### 服务器 (server/)
- `server.py`: 主服务器程序,处理客户端连接、消息转发、用户管理等

### 文档 (docs/)
- **guides/**: 使用和开发指南
- **reference/**: 技术参考资料
- 核心文档: 代码规范、优化清单、更新日志

## 启动方式

1. **使用PowerShell脚本**: `.\start_qq.ps1`
2. **使用批处理文件**: `start_qq.bat`
3. **手动启动**:
   ```powershell
   # 启动服务器
   python server/server.py
   
   # 启动客户端
   python main_pyqt.py
   ```

## 技术栈

- **前端**: PyQt5
- **后端**: Python Socket编程
- **数据库**: MySQL 8.0
- **依赖管理**: pip (requirements.txt)

## 最近更新

### 项目重构 (2024)
- ✅ 删除废弃的UI实现 (client/ui/)
- ✅ 移除旧的JSON存储系统 (client/data/)
- ✅ 清理无用的模型类 (client/models/)
- ✅ 删除过时的网络代码 (client/network/)
- ✅ 整理文档到docs/目录
- ✅ 规范化目录结构
- ✅ 更新启动脚本路径

### UI优化
- ✅ 消除消息间距,实现紧凑布局
- ✅ 优化头像和用户名水平排列
- ✅ 实现连续消息分组显示
- ✅ 添加3分钟时间戳逻辑
- ✅ 统一系统消息样式

## 注意事项

- 服务器必须在客户端之前启动
- 确保MySQL服务正在运行
- 检查requirements.txt中的依赖是否完整安装
