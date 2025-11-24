# QQ聊天室项目代码规范

## 版本信息
- **项目版本**: 2.0
- **更新日期**: 2025-01-24
- **Python版本**: 3.8+

## 代码风格规范

### 1. 导入规范
```python
# 标准库导入
import os
import sys
import json
from typing import Dict, List, Optional, Any

# 第三方库导入
import pymysql
from PyQt5.QtWidgets import QWidget, QLabel

# 本地导入
from client.ui_pyqt.qq_login_window import QQLoginWindow
```

### 2. 类型注解
所有函数和方法都应使用类型注解：

```python
def send_message(self, client_socket: socket.socket, message: Dict[str, Any]) -> bool:
    """发送消息到客户端"""
    pass
```

### 3. 文档字符串
使用Google风格的文档字符串：

```python
def example_method(self, param1: str, param2: int) -> bool:
    """
    方法简短描述
    
    详细描述方法的功能和用途
    
    Args:
        param1: 参数1的说明
        param2: 参数2的说明
        
    Returns:
        返回值说明
        
    Raises:
        Exception: 异常说明
    """
    pass
```

### 4. 命名规范

#### 类名
- 使用PascalCase（大驼峰命名）
- 例如：`ChatServer`, `QQChatWindow`, `MessageReceiver`

#### 函数和方法名
- 使用snake_case（下划线命名）
- 例如：`send_message`, `handle_login`, `display_chat_message`

#### 变量名
- 使用snake_case
- 例如：`user_info`, `client_socket`, `online_users`

#### 常量
- 使用UPPER_SNAKE_CASE
- 例如：`MAX_FILE_SIZE`, `DEFAULT_PORT`, `QQ_COLORS`

#### 私有方法
- 使用单下划线前缀
- 例如：`_init_mysql`, `_get_db_connection`, `_remove_client`

### 5. 代码注释

#### 单行注释
```python
# 初始化数据库连接
conn = self._get_db_connection()
```

#### 块注释
```python
"""
这是一个多行注释块
用于解释复杂的逻辑
或算法流程
"""
```

### 6. 异常处理

#### 具体异常处理
```python
try:
    conn = self._get_db_connection()
except pymysql.Error as e:
    logging.error(f"数据库连接失败: {e}")
    return False
except Exception as e:
    logging.error(f"未知错误: {e}")
    raise
finally:
    if conn:
        conn.close()
```

#### 避免空异常处理
```python
# 不推荐
try:
    some_operation()
except:
    pass

# 推荐
try:
    some_operation()
except SpecificException as e:
    logging.error(f"操作失败: {e}")
```

### 7. 日志规范

#### 日志级别使用
```python
logging.debug("调试信息")      # 详细的调试信息
logging.info("操作成功")       # 一般信息
logging.warning("警告信息")    # 警告但不影响运行
logging.error("错误信息")      # 错误但程序可以继续
logging.critical("严重错误")   # 严重错误，程序可能终止
```

#### 日志格式
```python
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('app.log'),
        logging.StreamHandler()
    ]
)
```

## 项目结构规范

```
xqq/
├── client/                 # 客户端代码
│   ├── ui_pyqt/           # PyQt5界面
│   │   ├── qq_login_window.py
│   │   ├── qq_chat_window.py
│   │   └── emoji_panel.py
│   └── temp/              # 临时文件
├── server/                # 服务器代码
│   └── uploads/          # 上传文件
├── QQ-HAP/               # QQ设计规范参考
├── server.py             # 服务器主程序
├── main_pyqt.py          # 客户端主程序
├── requirements.txt      # 依赖包
└── README.md            # 项目说明
```

## 数据库规范

### 1. 表命名
- 使用小写和下划线
- 例如：`users`, `chat_messages`, `online_users`

### 2. 字段命名
- 使用小写和下划线
- 例如：`user_id`, `created_at`, `updated_at`

### 3. 索引规范
```sql
-- 主键索引
PRIMARY KEY (id)

-- 唯一索引
UNIQUE INDEX idx_username (username)

-- 普通索引
INDEX idx_created_at (created_at)
```

### 4. 字符集
```sql
-- 数据库级别
CREATE DATABASE qq_chat 
DEFAULT CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

-- 表级别
CREATE TABLE users (
    ...
) ENGINE=InnoDB 
DEFAULT CHARSET=utf8mb4 
COLLATE=utf8mb4_unicode_ci;
```

## Git提交规范

### 提交信息格式
```
<type>(<scope>): <subject>

<body>

<footer>
```

### Type类型
- **feat**: 新功能
- **fix**: 修复bug
- **docs**: 文档更新
- **style**: 代码格式调整
- **refactor**: 重构代码
- **test**: 测试相关
- **chore**: 构建/工具变动

### 示例
```
feat(chat): 添加表情面板功能

- 创建EmojiPanel类
- 实现表情选择和插入
- 添加表情面板样式

Closes #123
```

## 性能优化建议

### 1. 数据库连接池
```python
from DBUtils.PooledDB import PooledDB

pool = PooledDB(
    creator=pymysql,
    maxconnections=10,
    **db_config
)
```

### 2. 消息队列
```python
import queue

message_queue = queue.Queue(maxsize=100)
```

### 3. 缓存机制
```python
from functools import lru_cache

@lru_cache(maxsize=100)
def get_user_info(username: str) -> Dict[str, Any]:
    # 缓存用户信息
    pass
```

## 安全规范

### 1. 密码存储
```python
import hashlib

def hash_password(password: str) -> str:
    """使用SHA256哈希密码"""
    return hashlib.sha256(password.encode()).hexdigest()
```

### 2. SQL注入防护
```python
# 使用参数化查询
cursor.execute(
    "SELECT * FROM users WHERE username = %s", 
    (username,)
)
```

### 3. 文件上传限制
```python
MAX_FILE_SIZE = 5 * 1024 * 1024  # 5MB
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif'}
```

## 测试规范

### 1. 单元测试
```python
import unittest

class TestChatServer(unittest.TestCase):
    def setUp(self):
        self.server = ChatServer()
    
    def test_send_message(self):
        result = self.server.send_message(client, msg)
        self.assertTrue(result)
    
    def tearDown(self):
        self.server.close()
```

### 2. 测试覆盖率
```bash
# 安装coverage
pip install coverage

# 运行测试
coverage run -m pytest

# 生成报告
coverage report
coverage html
```

## 代码审查检查清单

- [ ] 代码符合PEP 8规范
- [ ] 所有函数都有类型注解
- [ ] 所有函数都有文档字符串
- [ ] 异常处理完善
- [ ] 日志记录充分
- [ ] 没有硬编码的配置
- [ ] 单元测试通过
- [ ] 代码review通过

## 持续集成

### GitHub Actions示例
```yaml
name: Python CI

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Set up Python
      uses: actions/setup-python@v2
      with:
        python-version: 3.8
    - name: Install dependencies
      run: |
        pip install -r requirements.txt
    - name: Run tests
      run: pytest
    - name: Lint check
      run: pylint **/*.py
```

## 参考资源

- [PEP 8 -- Style Guide for Python Code](https://www.python.org/dev/peps/pep-0008/)
- [Google Python Style Guide](https://google.github.io/styleguide/pyguide.html)
- [PyQt5 Documentation](https://www.riverbankcomputing.com/static/Docs/PyQt5/)
- [MySQL Best Practices](https://dev.mysql.com/doc/)
