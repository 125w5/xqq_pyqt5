"""
QQ聊天室服务器 - MySQL版本
支持多用户在线聊天、文件传输、图片发送等功能
使用MySQL数据库存储所有数据

Author: QQ Chat Team
Date: 2025-01-24
Version: 2.0
"""
import socket
import threading
import json
import base64
import os
import logging
from datetime import datetime
from typing import Dict, Optional, Any, Tuple

import pymysql
from pymysql.cursors import DictCursor

# 配置日志
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)

class ChatServer:
    """
    QQ聊天室服务器主类
    
    负责处理客户端连接、消息转发、用户认证等功能
    所有数据存储在MySQL数据库中
    """
    
    def __init__(self, host: str = '0.0.0.0', port: int = 5555, db_config: Optional[Dict[str, Any]] = None):
        """
        初始化服务器
        
        Args:
            host: 监听地址，默认0.0.0.0
            port: 监听端口，默认5555
            db_config: MySQL数据库配置
        """
        self.host: str = host
        self.port: int = port
        self.server_socket: Optional[socket.socket] = None
        self.clients: Dict[socket.socket, Dict[str, Any]] = {}  # {client_socket: {'username': str, 'address': tuple}}
        self.lock: threading.Lock = threading.Lock()
        
        # MySQL配置
        self.db_config: Dict[str, Any] = db_config or {
            'host': 'localhost',
            'user': 'root',
            'password': '',
            'database': 'qq_chat',
            'charset': 'utf8mb4',
            'cursorclass': DictCursor
        }
        
        # 初始化上传目录
        self.uploads_dir: str = 'server/uploads'
        os.makedirs(self.uploads_dir, exist_ok=True)
        
        # 初始化MySQL数据库
        self._init_mysql()
        logging.info("QQ聊天室服务器 (MySQL模式) 已初始化")
        
    def _init_mysql(self):
        """初始化MySQL数据库"""
        try:
            # 先连接MySQL服务器（不指定数据库）
            conn = pymysql.connect(
                host=self.db_config['host'],
                user=self.db_config['user'],
                password=self.db_config['password'],
                charset='utf8mb4'
            )
            cursor = conn.cursor()
            
            # 创建数据库
            cursor.execute(f"CREATE DATABASE IF NOT EXISTS {self.db_config['database']} DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci")
            cursor.execute(f"USE {self.db_config['database']}")
            
            # 创建用户表
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS users (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    username VARCHAR(50) NOT NULL UNIQUE,
                    password VARCHAR(100) NOT NULL,
                    nickname VARCHAR(50) NOT NULL,
                    signature VARCHAR(200) DEFAULT '这个人很懒，什么都没写~',
                    avatar TEXT,
                    status ENUM('online', 'offline') DEFAULT 'offline',
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    INDEX idx_username (username),
                    INDEX idx_status (status)
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            """)
            
            # 创建聊天记录表
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS chat_messages (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    sender VARCHAR(50) NOT NULL,
                    content TEXT NOT NULL,
                    message_type ENUM('text', 'image', 'file') DEFAULT 'text',
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    INDEX idx_sender (sender),
                    INDEX idx_created_at (created_at)
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            """)
            
            # 创建在线用户表
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS online_users (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    username VARCHAR(50) NOT NULL UNIQUE,
                    login_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    last_active TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    INDEX idx_username (username)
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            """)
            
            # 检查是否有默认管理员账号
            cursor.execute("SELECT COUNT(*) as count FROM users WHERE username='admin'")
            result = cursor.fetchone()
            if result[0] == 0:
                cursor.execute("""
                    INSERT INTO users (username, password, nickname, signature) 
                    VALUES ('admin', 'admin123', '管理员', '欢迎来到聊天室！')
                """)
                logging.info("创建默认管理员账号: admin/admin123")
            
            conn.commit()
            cursor.close()
            conn.close()
            
            logging.info("MySQL数据库初始化成功")
            
        except Exception as e:
            logging.error(f"MySQL数据库初始化失败: {e}")
            raise
    
    def _get_db_connection(self) -> pymysql.connections.Connection:
        """
        获取MySQL数据库连接
        
        Returns:
            pymysql.connections.Connection: 数据库连接对象
            
        Raises:
            pymysql.Error: 数据库连接失败
        """
        return pymysql.connect(**self.db_config)
    
    def start(self):
        """启动服务器"""
        try:
            self.server_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            self.server_socket.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
            self.server_socket.bind((self.host, self.port))
            self.server_socket.listen(5)
            
            logging.info(f"服务器启动成功，监听 {self.host}:{self.port}")
            info_msg = f"\n{'='*50}\n  QQ聊天室服务器已启动\n  地址: {self.host}:{self.port}\n  等待客户端连接...\n{'='*50}\n"
            print(info_msg)
            
            while True:
                try:
                    client_socket, address = self.server_socket.accept()
                    logging.info(f"新连接来自: {address}")
                    
                    # 为每个客户端创建新线程
                    client_thread = threading.Thread(
                        target=self.handle_client,
                        args=(client_socket, address)
                    )
                    client_thread.daemon = True
                    client_thread.start()
                    
                except Exception as e:
                    logging.error(f"接受连接时出错: {e}")
                    
        except Exception as e:
            logging.error(f"服务器启动失败: {e}")
        finally:
            if self.server_socket:
                self.server_socket.close()
    
    def handle_client(self, client_socket, address):
        """处理客户端连接"""
        username = None
        
        try:
            while True:
                # 接收数据
                data = self.receive_message(client_socket)
                if not data:
                    break
                
                # 解析消息
                message = json.loads(data)
                msg_type = message.get('type')
                
                # 处理不同类型的消息
                if msg_type == 'login':
                    username = self.handle_login(client_socket, address, message)
                elif msg_type == 'register':
                    self.handle_register(client_socket, message)
                elif msg_type == 'logout':
                    break
                elif msg_type == 'chat':
                    self.handle_chat(client_socket, message)
                elif msg_type == 'image':
                    self.handle_image(client_socket, message)
                elif msg_type == 'file':
                    self.handle_file(client_socket, message)
                elif msg_type == 'get_users':
                    self.handle_get_users(client_socket)
                elif msg_type == 'update_profile':
                    self.handle_update_profile(client_socket, message)
                    
        except Exception as e:
            logging.error(f"处理客户端 {address} 时出错: {e}")
        finally:
            # 清理连接
            self.disconnect_client(client_socket, username)
    
    def receive_message(self, client_socket):
        """接收完整消息"""
        try:
            # 先接收消息长度 (4字节)
            length_data = client_socket.recv(4)
            if not length_data:
                return None
            
            msg_length = int.from_bytes(length_data, byteorder='big')
            
            # 接收完整消息
            data = b''
            while len(data) < msg_length:
                chunk = client_socket.recv(min(msg_length - len(data), 4096))
                if not chunk:
                    return None
                data += chunk
            
            return data.decode('utf-8')
        except Exception as e:
            logging.error(f"接收消息失败: {e}")
            return None
    
    def send_message(self, client_socket, message):
        """发送消息"""
        try:
            msg_data = json.dumps(message, ensure_ascii=False).encode('utf-8')
            msg_length = len(msg_data).to_bytes(4, byteorder='big')
            client_socket.sendall(msg_length + msg_data)
            return True
        except Exception as e:
            logging.error(f"发送消息失败: {e}")
            return False
    
    def handle_login(self, client_socket, address, message):
        """处理登录"""
        username = message.get('username')
        password = message.get('password')
        
        try:
            conn = self._get_db_connection()
            cursor = conn.cursor()
            
            cursor.execute("SELECT * FROM users WHERE username = %s", (username,))
            user = cursor.fetchone()
            
            if user:
                if user['password'] == password:
                    # 检查是否已经在线
                    cursor.execute("SELECT COUNT(*) as count FROM online_users WHERE username = %s", (username,))
                    online = cursor.fetchone()['count'] > 0
                    
                    if online:
                        self.send_message(client_socket, {
                            'type': 'login_response',
                            'status': 'fail',
                            'message': '该账号已在其他地方登录'
                        })
                        cursor.close()
                        conn.close()
                        return None
                    
                    # 登录成功
                    with self.lock:
                        self.clients[client_socket] = {'username': username, 'address': address}
                    
                    cursor.execute("UPDATE users SET status = 'online' WHERE username = %s", (username,))
                    cursor.execute("INSERT INTO online_users (username) VALUES (%s)", (username,))
                    conn.commit()
                    
                    self.send_message(client_socket, {
                        'type': 'login_response',
                        'status': 'success',
                        'message': '登录成功',
                        'user_info': {
                            'username': username,
                            'nickname': user['nickname'],
                            'signature': user['signature'],
                            'avatar': user.get('avatar', '')
                        }
                    })
                    
                    self.broadcast_message({
                        'type': 'user_online',
                        'username': username,
                        'nickname': user['nickname']
                    }, exclude=client_socket)
                    
                    logging.info(f"用户 {username}({user['nickname']}) 登录成功")
                    cursor.close()
                    conn.close()
                    return username
                else:
                    self.send_message(client_socket, {
                        'type': 'login_response',
                        'status': 'fail',
                        'message': '密码错误'
                    })
            else:
                self.send_message(client_socket, {
                    'type': 'login_response',
                    'status': 'fail',
                    'message': '用户名不存在'
                })
            
            cursor.close()
            conn.close()
        except Exception as e:
            logging.error(f"MySQL登录失败: {e}")
            self.send_message(client_socket, {
                'type': 'login_response',
                'status': 'fail',
                'message': f'登录失败: {str(e)}'
            })
        return None
    
    def handle_register(self, client_socket, message):
        """MySQL方式处理注册"""
        username = message.get('username')
        password = message.get('password')
        nickname = message.get('nickname', username)
        
        try:
            conn = self._get_db_connection()
            cursor = conn.cursor()
            
            cursor.execute("SELECT COUNT(*) as count FROM users WHERE username = %s", (username,))
            exists = cursor.fetchone()['count'] > 0
            
            if exists:
                self.send_message(client_socket, {
                    'type': 'register_response',
                    'status': 'fail',
                    'message': '用户名已存在'
                })
            else:
                cursor.execute(
                    "INSERT INTO users (username, password, nickname) VALUES (%s, %s, %s)",
                    (username, password, nickname)
                )
                conn.commit()
                
                self.send_message(client_socket, {
                    'type': 'register_response',
                    'status': 'success',
                    'message': '注册成功'
                })
                
                logging.info(f"新用户 {username}({nickname}) 注册成功")
            
            cursor.close()
            conn.close()
        except Exception as e:
            logging.error(f"MySQL注册失败: {e}")
            self.send_message(client_socket, {
                'type': 'register_response',
                'status': 'fail',
                'message': f'注册失败: {str(e)}'
            })
    

    
    def handle_chat(self, client_socket, message):
        """处理聊天消息"""
        sender = self.clients.get(client_socket, {}).get('username', 'Unknown')
        content = message.get('content')
        timestamp = message.get('timestamp', datetime.now().strftime('%Y-%m-%d %H:%M:%S'))
        
        # 获取昵称和头像，并保存到数据库
        try:
            conn = self._get_db_connection()
            cursor = conn.cursor()
            cursor.execute("SELECT nickname, avatar FROM users WHERE username = %s", (sender,))
            result = cursor.fetchone()
            nickname = result['nickname'] if result else sender
            avatar = result.get('avatar', '') if result else ''
            
            # 保存到数据库
            cursor.execute(
                "INSERT INTO chat_messages (sender, content, message_type, created_at) VALUES (%s, %s, 'text', %s)",
                (sender, content, timestamp)
            )
            conn.commit()
            cursor.close()
            conn.close()
        except Exception as e:
            logging.error(f"保存消息失败: {e}")
            nickname = sender
            avatar = ''
        
        # 构建消息（包含头像）
        chat_msg = {
            'type': 'chat',
            'sender': sender,
            'nickname': nickname,
            'content': content,
            'timestamp': timestamp,
            'avatar': avatar
        }
        
        # 广播消息给其他用户（不包括发送者）
        self.broadcast_message(chat_msg, exclude=client_socket)
        logging.info(f"{sender}: {content}")
    
    def handle_image(self, client_socket, message):
        """处理图片消息"""
        sender = self.clients.get(client_socket, {}).get('username', 'Unknown')
        image_data = message.get('data')
        timestamp = message.get('timestamp', datetime.now().strftime('%Y-%m-%d %H:%M:%S'))
        
        # 获取昵称和头像
        nickname = sender
        avatar = ''
        try:
            conn = self._get_db_connection()
            cursor = conn.cursor()
            cursor.execute("SELECT nickname, avatar FROM users WHERE username = %s", (sender,))
            result = cursor.fetchone()
            if result:
                nickname = result['nickname']
                avatar = result.get('avatar', '')
            cursor.close()
            conn.close()
        except Exception as e:
            logging.error(f"获取用户信息失败: {e}")
        
        # 保存图片
        filename = f"img_{datetime.now().strftime('%Y%m%d_%H%M%S')}_{sender}.png"
        filepath = os.path.join(self.uploads_dir, filename)
        
        try:
            with open(filepath, 'wb') as f:
                f.write(base64.b64decode(image_data))
            
            # 广播图片消息给其他用户（不包括发送者），包含头像
            img_msg = {
                'type': 'image',
                'sender': sender,
                'nickname': nickname,
                'data': image_data,
                'filename': filename,
                'timestamp': timestamp,
                'avatar': avatar
            }
            
            self.broadcast_message(img_msg, exclude=client_socket)
            logging.info(f"{sender} 发送了图片: {filename}")
            
        except Exception as e:
            logging.error(f"保存图片失败: {e}")
    
    def handle_file(self, client_socket, message):
        """处理文件传输"""
        sender = self.clients.get(client_socket, {}).get('username', 'Unknown')
        filename = message.get('filename')
        file_data = message.get('data')
        
        # 获取昵称
        nickname = sender
        try:
            conn = self._get_db_connection()
            cursor = conn.cursor()
            cursor.execute("SELECT nickname FROM users WHERE username = %s", (sender,))
            result = cursor.fetchone()
            if result:
                nickname = result['nickname']
            cursor.close()
            conn.close()
        except Exception as e:
            logging.error(f"获取用户昵称失败: {e}")
        
        # 保存文件
        filepath = os.path.join(self.uploads_dir, f"{sender}_{filename}")
        
        try:
            with open(filepath, 'wb') as f:
                f.write(base64.b64decode(file_data))
            
            # 广播文件消息
            file_msg = {
                'type': 'file',
                'sender': sender,
                'nickname': nickname,
                'filename': filename,
                'data': file_data,
                'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
            }
            
            self.broadcast_message(file_msg)
            logging.info(f"{sender} 上传了文件: {filename}")
            
        except Exception as e:
            logging.error(f"保存文件失败: {e}")
    
    def handle_get_users(self, client_socket):
        """获取在线用户列表"""
        try:
            conn = self._get_db_connection()
            cursor = conn.cursor()
            cursor.execute("""
                SELECT u.username, u.nickname, u.signature 
                FROM users u 
                INNER JOIN online_users o ON u.username = o.username
            """)
            
            online_users = []
            for row in cursor.fetchall():
                online_users.append({
                    'username': row['username'],
                    'nickname': row['nickname'],
                    'signature': row['signature']
                })
            
            self.send_message(client_socket, {
                'type': 'users_list',
                'users': online_users
            })
            
            cursor.close()
            conn.close()
        except Exception as e:
            logging.error(f"获取在线用户失败: {e}")
    
    def handle_update_profile(self, client_socket: socket.socket, message: Dict[str, Any]) -> None:
        """
        处理更新个人资料（签名和头像）
        
        Args:
            client_socket: 客户端socket
            message: 更新消息
        """
        username = self.clients.get(client_socket, {}).get('username')
        
        if not username:
            logging.warning("未找到用户名，无法更新资料")
            return
        
        try:
            conn = self._get_db_connection()
            cursor = conn.cursor()
            
            signature = message.get('signature')
            avatar_data = message.get('avatar')
            
            # 同时更新签名和头像
            if signature is not None and avatar_data is not None:
                cursor.execute(
                    "UPDATE users SET signature = %s, avatar = %s WHERE username = %s",
                    (signature, avatar_data, username)
                )
                logging.info(f"用户 {username} 更新资料: 签名={signature[:30]}..., 头像大小={len(avatar_data)}")
            elif signature is not None:
                cursor.execute(
                    "UPDATE users SET signature = %s WHERE username = %s",
                    (signature, username)
                )
                logging.info(f"用户 {username} 更新签名: {signature}")
            elif avatar_data is not None:
                cursor.execute(
                    "UPDATE users SET avatar = %s WHERE username = %s",
                    (avatar_data, username)
                )
                logging.info(f"用户 {username} 更新头像: 大小={len(avatar_data)}")
            
            conn.commit()
            cursor.close()
            conn.close()
            
            self.send_message(client_socket, {
                'type': 'update_profile_response',
                'status': 'success',
                'message': '个人资料已保存到服务器'
            })
            
        except Exception as e:
            logging.error(f"更新个人资料失败: {e}")
            self.send_message(client_socket, {
                'type': 'update_profile_response',
                'status': 'fail',
                'message': f'更新失败: {str(e)}'
            })
    
    def broadcast_message(self, message, exclude=None):
        """广播消息给所有客户端"""
        with self.lock:
            disconnected = []
            for client_socket in self.clients.keys():
                if client_socket != exclude:
                    if not self.send_message(client_socket, message):
                        disconnected.append(client_socket)
            
            # 清理断开的连接
            for client_socket in disconnected:
                username = self.clients.get(client_socket, {}).get('username')
                self.disconnect_client(client_socket, username)
    
    def disconnect_client(self, client_socket, username):
        """断开客户端连接"""
        with self.lock:
            if client_socket in self.clients:
                del self.clients[client_socket]
        
        if username:
            try:
                conn = self._get_db_connection()
                cursor = conn.cursor()
                
                cursor.execute("UPDATE users SET status = 'offline' WHERE username = %s", (username,))
                cursor.execute("DELETE FROM online_users WHERE username = %s", (username,))
                
                # 获取昵称用于通知
                cursor.execute("SELECT nickname FROM users WHERE username = %s", (username,))
                result = cursor.fetchone()
                nickname = result['nickname'] if result else username
                
                conn.commit()
                cursor.close()
                conn.close()
                
                self.broadcast_message({
                    'type': 'user_offline',
                    'username': username,
                    'nickname': nickname
                })
                
                logging.info(f"用户 {username} 已断开连接")
            except Exception as e:
                logging.error(f"断开连接处理失败: {e}")
        
        try:
            client_socket.close()
        except:
            pass

def main():
    """服务器主函数"""
    try:
        import pymysql
    except ImportError:
        logging.error("pymysql模块未安装，请运行: pip install pymysql")
        return
    
    info_msg = "\n" + "="*60 + "\n  QQ聊天室服务器 (MySQL模式)\n" + "="*60
    print(info_msg)
    server = ChatServer(host='0.0.0.0', port=5555)
    
    try:
        server.start()
    except KeyboardInterrupt:
        logging.info("\n服务器已停止")
    except Exception as e:
        logging.error(f"服务器错误: {e}")

if __name__ == '__main__':
    main()