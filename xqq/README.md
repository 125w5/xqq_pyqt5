# QQ聊天室项目

一个基于PyQt5和MySQL的仿QQ聊天应用。

## 技术架构

### 通信协议
- **传输层**: TCP Socket (端口 5555)
- **应用层协议**: 4字节长度前缀 + JSON格式消息体
- **消息格式**: 
  ```json
  {
    "type": "chat|login|register|image|file|get_users",
    "sender": "username",
    "content": "message content",
    "timestamp": "2025-11-23 10:30:00"
  }
  ```

### 技术栈

**服务器端:**
- Python 3.x
- Socket网络编程
- MySQL 8.0 数据库
- pymysql 数据库驱动
- 多线程并发处理

**客户端:**
- PyQt5 GUI框架
- Socket网络通信
- Pillow 图片处理
- JSON本地缓存

## 数据存储

### 服务器端 (MySQL)
所有用户数据和聊天记录存储在MySQL数据库中:

**数据库表结构:**
- `users` - 用户信息表 (username, password, nickname, signature, status)
- `chat_messages` - 聊天消息表 (sender, content, message_type, created_at)
- `online_users` - 在线用户表 (username, login_time)

### 客户端
客户端仅保存本地缓存文件 (不影响服务器):
- `client/data/users.json` - 本地用户列表缓存
- `client/data/login_history.json` - 登录历史记录
- `client/temp/` - 临时图片文件

## 安装运行

### 1. 安装依赖

```powershell
# 服务器端依赖
pip install pymysql

# 客户端依赖
pip install PyQt5 Pillow
```

### 2. 配置MySQL数据库

确保MySQL 8.0已安装并运行,然后创建数据库:

```sql
CREATE DATABASE qq_chat CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

**数据库配置** (在 `server.py` 中):
```python
'host': 'localhost',
'port': 3306,
'user': 'root',
'password': '',  # 根据实际情况修改
'database': 'qq_chat'
```

### 3. 启动服务器

```powershell
python server.py
```

服务器会自动创建所需的数据库表结构。

### 4. 启动客户端

```powershell
python client.py
```

## 功能特性

### 已实现功能
- ✅ 用户注册/登录 (MySQL验证)
- ✅ 实时聊天消息
- ✅ 图片发送和显示 (Base64编码传输,最大5MB)
- ✅ 表情包支持 (分页显示,增大间距)
- ✅ 在线用户列表
- ✅ **QQ官方样式气泡** (参考QQ-HAP设计规范)
  - 自己: #0099FF蓝色气泡，白色文字
  - 他人: 白色气泡，黑色文字
  - 圆角气泡，一角为直角（仿QQ）
  - 轻微阴影效果
- ✅ 回车发送,Shift+Enter换行
- ✅ 聊天记录持久化 (MySQL)
- ✅ 多客户端并发连接
- ✅ 个人资料侧边栏 (右侧弹出，自适应宽度)
- ✅ 头像上传和更换 (同步到服务器MySQL)
- ✅ 个性签名修改 (同步到服务器MySQL)
- ✅ 头像显示在每条消息旁

### 默认账号
服务器首次启动会自动创建管理员账号:
- 用户名: `admin`
- 密码: `admin123`

## 项目结构

```
xqq/
├── server.py              # 服务器主程序 (MySQL模式)
├── client.py              # 客户端入口
├── README.md              # 项目文档
├── client/                # 客户端代码
│   ├── ui_pyqt/          # PyQt5界面
│   │   ├── qq_login_window.py    # 登录窗口
│   │   ├── qq_chat_window.py     # 聊天窗口
│   │   └── emoji_panel.py        # 表情面板
│   ├── network/          # 网络通信层
│   │   └── client.py     # Socket客户端
│   ├── data/             # 本地缓存数据
│   └── temp/             # 临时文件 (图片)
└── server/
    └── uploads/          # 服务器上传文件存储
```

## 关键设计说明

### 为什么使用JSON作为网络协议?
JSON是客户端和服务器之间的**通信协议格式**,不是数据存储格式。这是业界主流做法:

**优势:**
1. 人类可读,易于调试
2. 跨平台兼容性好
3. 解析简单高效
4. 支持嵌套结构

**替代方案对比:**
- Protocol Buffers: 需要预定义schema,适合大型系统
- MessagePack: 二进制格式,比JSON快,但可读性差
- XML: 冗余度高,已过时

**架构清晰:**
```
客户端本地缓存    网络传输协议      服务器数据存储
    (JSON)   ←→   (JSON/TCP)   ←→   (MySQL)
```

### 网络协议设计
采用**长度前缀+内容**的协议,避免TCP粘包问题:
1. 发送端: `[4字节长度][JSON消息体]`
2. 接收端: 先读4字节获取长度,再精确读取完整消息

## 使用指南

### 个人资料修改
1. 点击左上角的个人信息卡片
2. 侧边栏会展开显示个人资料面板
3. 点击"更换头像"按钮选择图片文件
4. 修改个性签名后点击"保存修改"
5. 再次点击个人信息卡片可关闭侧边栏

### 表情使用
- 表情面板分为2页,每页48个表情
- 点击"第1页"或"第2页"切换
- 表情间距已优化,更易点击

### 消息气泡
- 自己发送的消息: 浅蓝色气泡,右对齐
- 他人发送的消息: 白色气泡,左对齐
- 颜色参考QQ官方设计规范

## 常见问题

**Q: 为什么客户端还有JSON文件?**  
A: 客户端的JSON文件是本地缓存,用于快速显示用户列表,不影响服务器的MySQL存储。

**Q: 能否不用JSON传输数据?**  
A: 可以,但JSON是当前Web/移动应用最主流的API协议格式。除非有特殊性能要求,否则不建议更换。

**Q: MySQL连接失败怎么办?**  
A: 检查MySQL是否运行,用户名密码是否正确,数据库是否已创建。

**Q: 图片为什么不显示?**  
A: 确保客户端有`client/temp/`目录写入权限,图片大小不超过5MB。

**Q: 头像如何显示为圆形?**  
A: 代码中已使用border-radius实现圆角效果,支持的图片格式包括PNG、JPG、JPEG、BMP。

## 开发者信息

本项目采用纯MySQL模式,去除了旧版JSON文件存储方式。所有用户数据、聊天记录都持久化存储在MySQL数据库中,确保数据安全和高性能查询。
