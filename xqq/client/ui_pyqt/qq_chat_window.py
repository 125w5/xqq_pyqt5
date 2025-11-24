"""
QQ 风格聊天窗口 - PyQt5 版本
基于 QQ-HAP 官方设计规范

Author: QQ Chat Team
Date: 2025-01-24
Version: 2.0
"""
import socket
import json
import base64
import os
import io
import logging
from datetime import datetime
from typing import Dict, Any, Optional

from PyQt5.QtWidgets import (
    QWidget, QLabel, QPushButton, QTextEdit,
    QVBoxLayout, QHBoxLayout, QFileDialog, 
    QMessageBox, QApplication, QListWidget,
    QListWidgetItem, QTextBrowser, QFrame
)
from PyQt5.QtCore import Qt, QThread, pyqtSignal
from PyQt5.QtGui import QPixmap, QTextCursor
from PIL import Image
import sys

# 配置日志
logging.basicConfig(
    level=logging.WARNING,
    format='%(asctime)s - %(levelname)s - %(message)s'
)

# QQ 官方颜色
QQ_COLORS = {
    'brand_standard': '#0099FF',
    'brand_pressed': '#008AE5',
    'text_primary': '#1A1C1E',
    'text_secondary': '#909094',
    'text_tertiary': '#CCCCCC',
    'text_white': '#FFFFFF',
    'bg_nav_secondary': '#FFFFFF',
    'bg_aio': '#EEEDF1',
    'bg_bottom_light': '#FFFFFF',
    'bubble_host': '#A6E3FF',  # 更柔和的浅蓝色，类似QQ官方
    'bubble_guest': '#FFFFFF',
    'icon_toolbar': '#2F3033',
    'feedback_success': '#15D173',
}


class MessageReceiver(QThread):
    """
    消息接收线程
    
    负责从服务器接收消息并通过信号发送给主线程
    """
    message_received = pyqtSignal(dict)
    
    def __init__(self, client_socket: socket.socket):
        """
        初始化消息接收器
        
        Args:
            client_socket: 客户端 socket连接
        """
        super().__init__()
        self.client_socket: socket.socket = client_socket
        self.running: bool = True
    
    def run(self):
        while self.running:
            try:
                length_data = self.client_socket.recv(4)
                if not length_data:
                    break
                
                msg_length = int.from_bytes(length_data, byteorder='big')
                data = b''
                while len(data) < msg_length:
                    chunk = self.client_socket.recv(min(msg_length - len(data), 4096))
                    if not chunk:
                        break
                    data += chunk
                
                if len(data) == msg_length:
                    message = json.loads(data.decode('utf-8'))
                    self.message_received.emit(message)
            except Exception as e:
                if self.running:
                    logging.error(f'接收消息错误: {e}')
                break
    
    def stop(self):
        self.running = False


class QQChatWindow(QWidget):
    """QQ 聊天窗口"""
    
    def __init__(self, client_socket, username, user_info):
        super().__init__()
        self.client_socket = client_socket
        self.username = username
        self.user_info = user_info
        self.online_users = []
        self.profile_panel_visible = False
        self.last_sender = None  # 跟踪上一条消息的发送者
        self.last_message_time = None  # 跟踪上一条消息的时间
        
        self.setWindowTitle(f'QQ - {username}')
        self.setMinimumSize(980, 680)
        
        self.setup_ui()
        self.load_styles()
        self.center_window()
        
        # 启动接收线程
        self.receiver = MessageReceiver(client_socket)
        self.receiver.message_received.connect(self.handle_message)
        self.receiver.start()
        
        # 请求在线用户
        self.request_online_users()
    
    def setup_ui(self):
        """设置UI"""
        main_layout = QHBoxLayout(self)
        main_layout.setContentsMargins(0, 0, 0, 0)
        main_layout.setSpacing(0)
        
        # 左侧联系人列表
        self.create_contacts_panel(main_layout)
        
        # 右侧聊天区域
        self.create_chat_panel(main_layout)
    
    def create_contacts_panel(self, layout):
        """创建联系人面板"""
        contacts = QWidget()
        contacts.setObjectName("contactsPanel")
        contacts.setFixedWidth(260)
        contacts_layout = QVBoxLayout(contacts)
        contacts_layout.setContentsMargins(0, 0, 0, 0)
        contacts_layout.setSpacing(0)
        
        # 个人信息卡片
        self.create_profile_card(contacts_layout)
        
        # 分隔线
        line = QFrame()
        line.setFrameShape(QFrame.HLine)
        line.setStyleSheet(f"background-color: {QQ_COLORS['text_tertiary']};")
        line.setFixedHeight(1)
        contacts_layout.addWidget(line)
        
        # 在线用户标题
        title_widget = QWidget()
        title_layout = QHBoxLayout(title_widget)
        title_layout.setContentsMargins(15, 10, 15, 10)
        
        title = QLabel("在线用户")
        title.setObjectName("contactsTitle")
        title_layout.addWidget(title)
        
        self.online_count_label = QLabel("(0)")
        self.online_count_label.setObjectName("onlineCount")
        title_layout.addWidget(self.online_count_label)
        
        title_layout.addStretch()
        contacts_layout.addWidget(title_widget)
        
        # 用户列表
        self.users_list = QListWidget()
        self.users_list.setObjectName("usersList")
        contacts_layout.addWidget(self.users_list)
        
        layout.addWidget(contacts)
    
    def create_profile_card(self, layout):
        """创建个人信息卡片"""
        card = QPushButton()
        card.setObjectName("profileCard")
        card.setCursor(Qt.PointingHandCursor)
        card.clicked.connect(self.toggle_profile_panel)
        
        card_layout = QHBoxLayout(card)
        card_layout.setContentsMargins(15, 15, 15, 15)
        
        # 头像
        self.profile_avatar = QLabel()
        self.profile_avatar.setFixedSize(50, 50)
        self.profile_avatar.setAlignment(Qt.AlignCenter)
        self.profile_avatar.setScaledContents(True)
        self.profile_avatar.setStyleSheet(f"""
            background-color: #E5E5E5;
            border-radius: 25px;
        """)
        card_layout.addWidget(self.profile_avatar)
        
        # 用户信息
        info_widget = QWidget()
        info_layout = QVBoxLayout(info_widget)
        info_layout.setContentsMargins(12, 0, 0, 0)
        info_layout.setSpacing(2)
        
        self.profile_username_label = QLabel(self.username)
        self.profile_username_label.setObjectName("profileUsername")
        info_layout.addWidget(self.profile_username_label)
        
        signature = self.user_info.get('signature', '这个人很懒，什么都没留下')
        self.profile_sig_label = QLabel(signature)
        self.profile_sig_label.setObjectName("profileSignature")
        info_layout.addWidget(self.profile_sig_label)
        
        card_layout.addWidget(info_widget)
        card_layout.addStretch()
        
        layout.addWidget(card)
    
    def create_chat_panel(self, layout):
        """创建聊天面板"""
        # 右侧容器（聊天区 + 个人资料面板）
        right_container = QWidget()
        right_layout = QHBoxLayout(right_container)
        right_layout.setContentsMargins(0, 0, 0, 0)
        right_layout.setSpacing(0)
        
        # 聊天主区域
        chat = QWidget()
        chat.setObjectName("chatPanel")
        chat_layout = QVBoxLayout(chat)
        chat_layout.setContentsMargins(0, 0, 0, 0)
        chat_layout.setSpacing(0)
        
        # 顶部标题栏
        self.create_chat_header(chat_layout)
        
        # 消息显示区域
        self.message_display = QTextBrowser()
        self.message_display.setObjectName("messageDisplay")
        self.message_display.setOpenExternalLinks(False)
        chat_layout.addWidget(self.message_display)
        
        # 工具栏
        self.create_toolbar(chat_layout)
        
        # 输入框
        self.message_input = QTextEdit()
        self.message_input.setObjectName("messageInput")
        self.message_input.setFixedHeight(120)
        self.message_input.setPlaceholderText("输入消息...")
        self.message_input.installEventFilter(self)  # 安装事件过滤器
        chat_layout.addWidget(self.message_input)
        
        # 发送按钮区域
        self.create_send_area(chat_layout)
        
        right_layout.addWidget(chat)
        
        # 个人资料面板（初始隐藏，从右侧出现）
        self.profile_panel = self.create_profile_panel()
        right_layout.addWidget(self.profile_panel)
        
        layout.addWidget(right_container)
    
    def create_chat_header(self, layout):
        """创建聊天顶部栏"""
        header = QWidget()
        header.setObjectName("chatHeader")
        header.setFixedHeight(60)
        header_layout = QHBoxLayout(header)
        header_layout.setContentsMargins(20, 0, 20, 0)
        
        title = QLabel("QQ 聊天室")
        title.setObjectName("chatTitle")
        header_layout.addWidget(title)
        
        header_layout.addStretch()
        
        profile_btn = QPushButton("👤")
        profile_btn.setObjectName("headerBtn")
        profile_btn.setCursor(Qt.PointingHandCursor)
        profile_btn.clicked.connect(self.show_profile)
        header_layout.addWidget(profile_btn)
        
        layout.addWidget(header)
    
    def create_toolbar(self, layout):
        """创建工具栏"""
        toolbar = QWidget()
        toolbar.setObjectName("toolbar")
        toolbar.setFixedHeight(50)
        toolbar_layout = QHBoxLayout(toolbar)
        toolbar_layout.setContentsMargins(10, 10, 10, 10)
        
        # 表情按钮
        emoji_btn = QPushButton("😊")
        emoji_btn.setObjectName("toolBtn")
        emoji_btn.setCursor(Qt.PointingHandCursor)
        emoji_btn.clicked.connect(self.show_emoji_panel)
        toolbar_layout.addWidget(emoji_btn)
        
        # 图片按钮
        image_btn = QPushButton("🖼️")
        image_btn.setObjectName("toolBtn")
        image_btn.setCursor(Qt.PointingHandCursor)
        image_btn.clicked.connect(self.send_image)
        toolbar_layout.addWidget(image_btn)
        
        # 文件按钮
        file_btn = QPushButton("📎")
        file_btn.setObjectName("toolBtn")
        file_btn.setCursor(Qt.PointingHandCursor)
        file_btn.clicked.connect(self.send_file)
        toolbar_layout.addWidget(file_btn)
        
        toolbar_layout.addStretch()
        
        layout.addWidget(toolbar)
    
    def create_send_area(self, layout):
        """创建发送区域"""
        send_area = QWidget()
        send_area.setObjectName("sendArea")
        send_area.setFixedHeight(50)
        send_layout = QHBoxLayout(send_area)
        send_layout.setContentsMargins(15, 8, 15, 8)
        
        hint = QLabel("按 Enter 发送, Shift+Enter 换行")
        hint.setObjectName("sendHint")
        send_layout.addWidget(hint)
        
        send_layout.addStretch()
        
        send_btn = QPushButton("发送")
        send_btn.setObjectName("sendBtn")
        send_btn.setCursor(Qt.PointingHandCursor)
        send_btn.clicked.connect(self.send_message)
        send_layout.addWidget(send_btn)
        
        layout.addWidget(send_area)
    
    def load_styles(self):
        """加载样式"""
        self.setStyleSheet(f"""
            QWidget#contactsPanel {{
                background-color: {QQ_COLORS['bg_nav_secondary']};
            }}
            QPushButton#profileCard {{
                background-color: {QQ_COLORS['bg_nav_secondary']};
                border: none;
                text-align: left;
            }}
            QPushButton#profileCard:hover {{
                background-color: #F5F5F5;
            }}
            QLabel#contactsTitle {{
                font-size: 11pt;
                font-weight: bold;
                color: {QQ_COLORS['text_primary']};
                font-family: 'Microsoft YaHei';
            }}
            QLabel#onlineCount {{
                font-size: 10pt;
                color: {QQ_COLORS['text_secondary']};
                font-family: 'Microsoft YaHei';
            }}
            QLabel#profileUsername {{
                font-size: 12pt;
                font-weight: bold;
                color: {QQ_COLORS['text_primary']};
                font-family: 'Microsoft YaHei';
            }}
            QLabel#profileSignature {{
                font-size: 9pt;
                color: {QQ_COLORS['text_secondary']};
                font-family: 'Microsoft YaHei';
            }}
            QListWidget#usersList {{
                background-color: {QQ_COLORS['bg_nav_secondary']};
                border: none;
                outline: none;
                font-size: 11pt;
                color: {QQ_COLORS['text_primary']};
                font-family: 'Microsoft YaHei';
            }}
            QListWidget#usersList::item {{
                padding: 10px;
                border: none;
            }}
            QListWidget#usersList::item:hover {{
                background-color: #F0F0F0;
            }}
            QWidget#chatPanel {{
                background-color: {QQ_COLORS['bg_aio']};
            }}
            QWidget#chatHeader {{
                background-color: {QQ_COLORS['bg_nav_secondary']};
            }}
            QLabel#chatTitle {{
                font-size: 14pt;
                font-weight: bold;
                color: {QQ_COLORS['text_primary']};
                font-family: 'Microsoft YaHei';
            }}
            QPushButton#headerBtn {{
                background-color: transparent;
                border: none;
                font-size: 16pt;
                padding: 5px 10px;
            }}
            QPushButton#headerBtn:hover {{
                background-color: #F0F0F0;
            }}
            QTextBrowser#messageDisplay {{
                background-color: #EEEDF1;
                border: none;
                padding: 0px;
                font-size: 11pt;
                color: {QQ_COLORS['text_primary']};
                font-family: 'Microsoft YaHei';
            }}
            QWidget#toolbar {{
                background-color: {QQ_COLORS['bg_bottom_light']};
            }}
            QPushButton#toolBtn {{
                background-color: transparent;
                border: none;
                font-size: 16pt;
                padding: 5px 8px;
            }}
            QPushButton#toolBtn:hover {{
                background-color: #F0F0F0;
            }}
            QTextEdit#messageInput {{
                background-color: {QQ_COLORS['bg_bottom_light']};
                border: none;
                padding: 10px 15px;
                font-size: 11pt;
                color: {QQ_COLORS['text_primary']};
                font-family: 'Microsoft YaHei';
            }}
            QWidget#sendArea {{
                background-color: {QQ_COLORS['bg_bottom_light']};
            }}
            QLabel#sendHint {{
                font-size: 9pt;
                color: {QQ_COLORS['text_tertiary']};
                font-family: 'Microsoft YaHei';
            }}
            QPushButton#sendBtn {{
                background-color: {QQ_COLORS['brand_standard']};
                color: {QQ_COLORS['text_white']};
                border: none;
                border-radius: 5px;
                padding: 8px 30px;
                font-size: 11pt;
                font-weight: bold;
                font-family: 'Microsoft YaHei';
            }}
            QPushButton#sendBtn:hover {{
                background-color: {QQ_COLORS['brand_pressed']};
            }}
            QWidget#profilePanel {{
                background-color: white;
                border-left: 1px solid #E5E5E5;
            }}
            QPushButton#profilePanelBtn {{
                background-color: {QQ_COLORS['brand_standard']};
                color: white;
                border: none;
                border-radius: 5px;
                padding: 8px 20px;
                font-size: 10pt;
                font-family: 'Microsoft YaHei';
            }}
            QPushButton#profilePanelBtn:hover {{
                background-color: {QQ_COLORS['brand_pressed']};
            }}
            QTextEdit#profileSignatureEdit {{
                border: 1px solid #E5E5E5;
                border-radius: 5px;
                padding: 8px;
                font-size: 10pt;
                color: {QQ_COLORS['text_primary']};
                font-family: 'Microsoft YaHei';
            }}
            QPushButton#profileSaveBtn {{
                background-color: {QQ_COLORS['feedback_success']};
                color: white;
                border: none;
                border-radius: 5px;
                padding: 10px 20px;
                font-size: 11pt;
                font-weight: bold;
                font-family: 'Microsoft YaHei';
            }}
            QPushButton#profileSaveBtn:hover {{
                background-color: #12B963;
            }}
        """)
    
    def center_window(self):
        """窗口居中"""
        screen = QApplication.desktop().screenGeometry()
        x = (screen.width() - self.width()) // 2
        y = (screen.height() - self.height()) // 2
        self.move(x, y)
    
    def eventFilter(self, obj, event):
        """事件过滤器 - 拦截输入框的Enter键"""
        if obj == self.message_input and event.type() == event.KeyPress:
            if event.key() == Qt.Key_Return or event.key() == Qt.Key_Enter:
                if event.modifiers() == Qt.ShiftModifier:
                    # Shift+Enter 换行,返回False让事件继续处理
                    return False
                else:
                    # Enter 发送消息
                    self.send_message()
                    return True  # 阻止事件继续传播
        return super().eventFilter(obj, event)
    
    def send_message(self):
        """发送消息"""
        message = self.message_input.toPlainText().strip()
        if not message:
            return
        
        try:
            timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
            
            msg_data = {
                'type': 'chat',
                'content': message,
                'timestamp': timestamp
            }
            
            msg_json = json.dumps(msg_data, ensure_ascii=False).encode('utf-8')
            msg_length = len(msg_json).to_bytes(4, byteorder='big')
            self.client_socket.sendall(msg_length + msg_json)
            
            # 立即在本地显示自己发送的消息（包含头像）
            self.display_chat_message({
                'sender': self.username,
                'nickname': self.user_info.get('nickname', self.username),
                'content': message,
                'timestamp': timestamp,
                'avatar': self.user_info.get('avatar', '')
            })
            
            self.message_input.clear()
        except Exception as e:
            QMessageBox.critical(self, '错误', f'发送失败: {e}')
    
    def send_image(self):
        """发送图片"""
        file_path, _ = QFileDialog.getOpenFileName(
            self, '选择图片', '', 
            'Images (*.png *.jpg *.jpeg *.gif *.bmp)'
        )
        if not file_path:
            return
        
        try:
            # 检查文件大小 (限制为5MB)
            file_size = os.path.getsize(file_path)
            if file_size > 5 * 1024 * 1024:
                QMessageBox.warning(self, '提示', '图片大小不能超过5MB')
                return
            
            with open(file_path, 'rb') as f:
                image_data = base64.b64encode(f.read()).decode('utf-8')
            
            timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
            
            msg_data = {
                'type': 'image',
                'data': image_data,
                'filename': os.path.basename(file_path),
                'timestamp': timestamp
            }
            
            msg_json = json.dumps(msg_data, ensure_ascii=False).encode('utf-8')
            msg_length = len(msg_json).to_bytes(4, byteorder='big')
            self.client_socket.sendall(msg_length + msg_json)
            
            # 发送成功后立即在自己的窗口显示（包含头像）
            self.display_image_message({
                'sender': self.username,
                'nickname': self.user_info.get('nickname', self.username),
                'data': image_data,
                'timestamp': timestamp,
                'avatar': self.user_info.get('avatar', '')
            })
            
        except Exception as e:
            QMessageBox.critical(self, '错误', f'发送图片失败: {e}')
    
    def send_file(self):
        """发送文件"""
        file_path, _ = QFileDialog.getOpenFileName(self, '选择文件', '')
        if not file_path:
            return
        
        try:
            with open(file_path, 'rb') as f:
                file_data = base64.b64encode(f.read()).decode('utf-8')
            
            msg_data = {
                'type': 'file',
                'data': file_data,
                'filename': os.path.basename(file_path)
            }
            
            msg_json = json.dumps(msg_data, ensure_ascii=False).encode('utf-8')
            msg_length = len(msg_json).to_bytes(4, byteorder='big')
            self.client_socket.sendall(msg_length + msg_json)
        except Exception as e:
            QMessageBox.critical(self, '错误', f'发送文件失败: {e}')
    
    def show_emoji_panel(self):
        """显示表情面板"""
        from client.ui_pyqt.emoji_panel import EmojiPanel
        
        panel = EmojiPanel(self)
        panel.emoji_selected.connect(self.insert_emoji)
        
        # 在工具栏按钮下方显示
        toolbar_btn = self.sender()
        if toolbar_btn:
            pos = toolbar_btn.mapToGlobal(toolbar_btn.rect().bottomLeft())
            panel.show_at(pos)
    
    def _get_avatar_html(self, username: str, nickname: str, is_self: bool = False, avatar_data: str = '') -> str:
        """
        生成头像 HTML - 固定大小的圆形头像 (40x40px)
        
        Args:
            username: 用户名
            nickname: 昵称
            is_self: 是否是当前用户
            avatar_data: 头像base64数据
            
        Returns:
            头像HTML字符串
        """
        # 尝试使用真实头像
        avatar_to_use = ''
        
        # 如果是自己，使用本地user_info中的头像
        if is_self and hasattr(self, 'user_info') and 'avatar' in self.user_info and self.user_info['avatar']:
            avatar_to_use = self.user_info['avatar']
        # 否则使用消息中携带的头像
        elif avatar_data:
            avatar_to_use = avatar_data
        
        if avatar_to_use:
            try:
                # 解码并压缩为圆形小图
                temp_dir = 'client/temp'
                os.makedirs(temp_dir, exist_ok=True)
                temp_avatar = os.path.join(temp_dir, f'avatar_{username}_circle.png')
                
                # 使用PIL厊缩为圆形
                avatar_bytes = base64.b64decode(avatar_to_use)
                img = Image.open(io.BytesIO(avatar_bytes))
                
                # 厊缩到 40x40
                img = img.resize((40, 40), Image.Resampling.LANCZOS)
                
                # 保存为 PNG
                img.save(temp_avatar, 'PNG')
                
                abs_path = os.path.abspath(temp_avatar).replace('\\', '/')
                return f"<img src='file:///{abs_path}' style='width: 40px; height: 40px; min-width: 40px; min-height: 40px; border-radius: 50%; object-fit: cover; flex-shrink: 0;'>"
            except Exception as e:
                logging.error(f"加载头像失败: {e}")
        
        # 如果没有真实头像，使用首字母（固定大小圆形）
        return f"""
        <div style='width: 40px; height: 40px; min-width: 40px; min-height: 40px; 
                    border-radius: 50%; background-color: #07C160; 
                    flex-shrink: 0; display: flex; align-items: center; justify-content: center;
                    font-size: 14px; font-weight: bold; color: #FFFFFF;'>
            {nickname[0] if nickname else 'U'}
        </div>
        """
    
    def insert_emoji(self, emoji):
        """插入表情"""
        cursor = self.message_input.textCursor()
        cursor.insertText(emoji)
        self.message_input.setFocus()
    
    def create_profile_panel(self):
        """创建个人资料面板"""
        panel = QWidget()
        panel.setObjectName("profilePanel")
        panel.setMinimumWidth(280)
        panel.setMaximumWidth(350)
        panel.setVisible(False)
        
        layout = QVBoxLayout(panel)
        layout.setContentsMargins(20, 20, 20, 20)
        layout.setSpacing(20)
        
        # 标题
        title = QLabel("个人资料")
        title.setStyleSheet("font-size: 14pt; font-weight: bold; color: #1A1C1E;")
        layout.addWidget(title)
        
        # 头像区域
        avatar_container = QWidget()
        avatar_layout = QVBoxLayout(avatar_container)
        avatar_layout.setSpacing(10)
        
        self.profile_panel_avatar = QLabel()
        self.profile_panel_avatar.setFixedSize(100, 100)
        self.profile_panel_avatar.setAlignment(Qt.AlignCenter)
        self.profile_panel_avatar.setScaledContents(True)
        self.profile_panel_avatar.setStyleSheet("background-color: #E5E5E5; border-radius: 50px;")
        
        # 加载服务器头像（如果有）
        self.load_avatar_from_server()
        
        avatar_layout.addWidget(self.profile_panel_avatar, 0, Qt.AlignCenter)
        
        change_avatar_btn = QPushButton("更换头像")
        change_avatar_btn.setObjectName("profilePanelBtn")
        change_avatar_btn.setCursor(Qt.PointingHandCursor)
        change_avatar_btn.clicked.connect(self.change_avatar)
        avatar_layout.addWidget(change_avatar_btn)
        
        layout.addWidget(avatar_container)
        
        # 用户名
        username_label = QLabel("用户名")
        username_label.setStyleSheet("font-size: 10pt; color: #909094;")
        layout.addWidget(username_label)
        
        self.profile_panel_username = QLabel(self.username)
        self.profile_panel_username.setStyleSheet("font-size: 12pt; color: #1A1C1E; padding: 8px; background-color: #F5F5F5; border-radius: 5px;")
        layout.addWidget(self.profile_panel_username)
        
        # 个性签名
        sig_label = QLabel("个性签名")
        sig_label.setStyleSheet("font-size: 10pt; color: #909094;")
        layout.addWidget(sig_label)
        
        self.profile_panel_signature = QTextEdit()
        self.profile_panel_signature.setObjectName("profileSignatureEdit")
        self.profile_panel_signature.setFixedHeight(80)
        self.profile_panel_signature.setPlainText(self.user_info.get('signature', '这个人很懒，什么都没留下'))
        layout.addWidget(self.profile_panel_signature)
        
        # 保存按钮
        save_btn = QPushButton("保存修改")
        save_btn.setObjectName("profileSaveBtn")
        save_btn.setCursor(Qt.PointingHandCursor)
        save_btn.clicked.connect(self.save_profile)
        layout.addWidget(save_btn)
        
        layout.addStretch()
        
        return panel
    
    def toggle_profile_panel(self):
        """切换个人资料面板显示"""
        self.profile_panel_visible = not self.profile_panel_visible
        self.profile_panel.setVisible(self.profile_panel_visible)
    
    def change_avatar(self) -> None:
        """
        更换头像，厊缩为圆形小图
        """
        file_path, _ = QFileDialog.getOpenFileName(
            self, "选择头像", "", "图片文件 (*.png *.jpg *.jpeg *.bmp)"
        )
        
        if file_path:
            try:
                # 加载图片
                image = Image.open(file_path)
                
                # 裁剪为正方形
                width, height = image.size
                size = min(width, height)
                left = (width - size) // 2
                top = (height - size) // 2
                image = image.crop((left, top, left + size, top + size))
                
                # 厊缩到 100x100（用于存储）
                image = image.resize((100, 100), Image.Resampling.LANCZOS)
                
                # 保存到临时文件
                temp_dir = 'client/temp'
                os.makedirs(temp_dir, exist_ok=True)
                temp_file = os.path.join(temp_dir, f'avatar_{self.username}.png')
                image.save(temp_file, 'PNG')
                
                # 显示预览（圆形）
                pixmap = QPixmap(temp_file)
                self.profile_panel_avatar.setPixmap(pixmap.scaled(100, 100, Qt.KeepAspectRatio, Qt.SmoothTransformation))
                self.profile_avatar.setPixmap(pixmap.scaled(50, 50, Qt.KeepAspectRatio, Qt.SmoothTransformation))
                
                # 保存到user_info并立即上传到服务器
                with open(temp_file, 'rb') as f:
                    avatar_data = base64.b64encode(f.read()).decode('utf-8')
                self.user_info['avatar'] = avatar_data
                
                # 立即上传到服务器
                self._upload_avatar_to_server(avatar_data)
                
            except Exception as e:
                QMessageBox.warning(self, "错误", f"头像上传失败: {str(e)}")
    
    def _upload_avatar_to_server(self, avatar_data: str) -> None:
        """
        立即上传头像到服务器
        
        Args:
            avatar_data: 头像base64数据
        """
        try:
            update_data = {
                'type': 'update_profile',
                'avatar': avatar_data
            }
            
            msg_json = json.dumps(update_data, ensure_ascii=False).encode('utf-8')
            msg_length = len(msg_json).to_bytes(4, byteorder='big')
            self.client_socket.sendall(msg_length + msg_json)
            logging.info("头像已上传到服务器")
        except Exception as e:
            logging.error(f"上传头像失败: {e}")
    
    def load_avatar_from_server(self) -> None:
        """从服务器加载头像"""
        if 'avatar' in self.user_info and self.user_info['avatar']:
            try:
                avatar_data = base64.b64decode(self.user_info['avatar'])
                pixmap = QPixmap()
                pixmap.loadFromData(avatar_data)
                if not pixmap.isNull():
                    self.profile_panel_avatar.setPixmap(pixmap.scaled(100, 100, Qt.KeepAspectRatio, Qt.SmoothTransformation))
                    self.profile_avatar.setPixmap(pixmap.scaled(50, 50, Qt.KeepAspectRatio, Qt.SmoothTransformation))
            except Exception as e:
                logging.error(f"加载头像失败: {e}")
    
    def save_profile(self) -> None:
        """
        保存个人资料到服务器（签名和头像）
        """
        new_signature = self.profile_panel_signature.toPlainText().strip()
        
        try:
            # 准备更新数据（总是包含签名和头像）
            update_data = {
                'type': 'update_profile',
                'signature': new_signature,
                'avatar': self.user_info.get('avatar', '')
            }
            
            # 发送到服务器
            msg_json = json.dumps(update_data, ensure_ascii=False).encode('utf-8')
            msg_length = len(msg_json).to_bytes(4, byteorder='big')
            self.client_socket.sendall(msg_length + msg_json)
            
            # 更新本地显示
            self.user_info['signature'] = new_signature
            self.profile_sig_label.setText(new_signature)
            
            logging.info(f"个人资料已保存: 签名={new_signature}, 头像大小={len(self.user_info.get('avatar', ''))}")
            
            # 不弹窗，直接关闭面板
            self.toggle_profile_panel()
            
        except Exception as e:
            logging.error(f"保存失败: {e}")
            QMessageBox.warning(self, "错误", f"保存失败: {str(e)}")
    
    def show_profile(self):
        """显示个人资料 - 打开侧边栏"""
        self.toggle_profile_panel()
    
    def request_online_users(self):
        """请求在线用户"""
        try:
            msg_data = {'type': 'get_users'}
            msg_json = json.dumps(msg_data, ensure_ascii=False).encode('utf-8')
            msg_length = len(msg_json).to_bytes(4, byteorder='big')
            self.client_socket.sendall(msg_length + msg_json)
        except:
            pass
    
    def handle_message(self, message):
        """处理接收到的消息"""
        msg_type = message.get('type')
        
        if msg_type == 'chat':
            self.display_chat_message(message)
        elif msg_type == 'image':
            self.display_image_message(message)
        elif msg_type == 'file':
            self.display_file_message(message)
        elif msg_type == 'users_list':
            users = message.get('users', [])
            usernames = [u['username'] if isinstance(u, dict) else u for u in users]
            self.update_online_users(usernames)
        elif msg_type == 'system':
            self.display_system_message(message.get('content', ''))
        elif msg_type == 'user_online':
            self.display_system_message(f"{message.get('nickname', message.get('username', '用户'))} 上线了")
            self.request_online_users()
        elif msg_type == 'user_offline':
            self.display_system_message(f"{message.get('nickname', message.get('username', '用户'))} 下线了")
            self.request_online_users()
    
    def display_chat_message(self, message: Dict[str, Any]) -> None:
        """
        显示聊天消息
        - 连续同一发送者的消息不显示头像
        - 超过3分钟显示时间戳
        - 头像下显示用户名
        
        Args:
            message: 消息字典
        """
        sender = message.get('sender', message.get('username', '未知'))
        nickname = message.get('nickname', sender)
        content = message.get('content', '').replace('\n', '<br>').replace(' ', '&nbsp;')
        timestamp = message.get('timestamp', '')
        
        # 判断是否是自己发送的
        is_self = (sender == self.username)
        
        # 检查时间间隔（超过3分钟显示时间戳）
        current_time = datetime.now()
        show_timestamp = False
        if self.last_message_time:
            time_diff = (current_time - self.last_message_time).total_seconds()
            if time_diff > 180:  # 3分钟 = 180秒
                show_timestamp = True
        self.last_message_time = current_time
        
        # 判断是否与上一条消息同一发送者
        show_avatar = (sender != self.last_sender)
        self.last_sender = sender
        
        # 获取头像数据
        avatar_data = message.get('avatar', '')
        
        html = ''
        
        # 显示时间戳（如果超过3分钟）
        if show_timestamp:
            time_str = current_time.strftime('%H:%M')
            html += f"""
            <div style='text-align: center; margin: 8px 0;'>
                <span style='background-color: #FFFFFF;
                             color: #000000;
                             padding: 2px 8px;
                             border-radius: 3px;
                             font-size: 9pt;
                             display: inline-block;
                             border: 1px solid #E0E0E0;'>
                    {time_str}
                </span>
            </div>
            """
        
        if is_self:
            # 当前用户的消息 - 右对齐
            if show_avatar:
                avatar_html = self._get_avatar_html(sender, nickname, is_self, avatar_data)
                html += f"""
                <div style='display: flex; flex-direction: row-reverse; align-items: center; padding: 0 15px; margin: 0; line-height: 0;'>
                    <div style='display: flex; align-items: center;'>
                        <div style='width: 40px; height: 40px;'>{avatar_html}</div>
                        <div style='font-size: 8pt; color: #999999; margin-right: 4px;'>{nickname}</div>
                    </div>
                    <div style='max-width: 400px; background-color: #0099FF; color: #000000;
                                padding: 6px 10px; border-radius: 4px; word-wrap: break-word; margin-right: 4px;'>
                        <span style='font-size: 10pt; line-height: 1.5;'>{content}</span>
                    </div>
                </div>
                """
            else:
                # 连续消息，不显示头像
                html += f"""
                <div style='text-align: right; padding: 0 15px; margin: 0; line-height: 0;'>
                    <div style='display: inline-block; max-width: 400px; background-color: #0099FF; color: #000000;
                                padding: 6px 10px; border-radius: 4px; word-wrap: break-word; text-align: left;'>
                        <span style='font-size: 10pt; line-height: 1.5;'>{content}</span>
                    </div>
                </div>
                """
        else:
            # 其他用户的消息 - 左对齐
            if show_avatar:
                avatar_html = self._get_avatar_html(sender, nickname, is_self, avatar_data)
                html += f"""
                <div style='display: flex; align-items: center; padding: 0 15px; margin: 0; line-height: 0;'>
                    <div style='display: flex; align-items: center;'>
                        <div style='width: 40px; height: 40px;'>{avatar_html}</div>
                        <div style='font-size: 8pt; color: #999999; margin-left: 4px;'>{nickname}</div>
                    </div>
                    <div style='max-width: 400px; background-color: #FFFFFF; color: #000000;
                                padding: 6px 10px; border-radius: 4px; word-wrap: break-word; margin-left: 4px;'>
                        <span style='font-size: 10pt; line-height: 1.5;'>{content}</span>
                    </div>
                </div>
                """
            else:
                # 连续消息，不显示头像
                html += f"""
                <div style='padding: 0 15px; margin: 0; line-height: 0;'>
                    <div style='display: inline-block; max-width: 400px; background-color: #FFFFFF; color: #000000;
                                padding: 6px 10px; border-radius: 4px; word-wrap: break-word;'>
                        <span style='font-size: 10pt; line-height: 1.5;'>{content}</span>
                    </div>
                </div>
                """
        
        current_html = self.message_display.toHtml()
        self.message_display.setHtml(current_html + html)
        self.message_display.moveCursor(QTextCursor.End)
    
    def display_image_message(self, message: Dict[str, Any]) -> None:
        """
        显示图片消息
        
        Args:
            message: 消息字典
        """
        sender = message.get('sender', message.get('username', '未知'))
        nickname = message.get('nickname', sender)
        image_data = message.get('data', '')
        timestamp = message.get('timestamp', '')
        
        # 判断是否是自己发送的
        is_self = (sender == self.username)
        
        # 检查时间间隔
        current_time = datetime.now()
        show_timestamp = False
        if self.last_message_time:
            time_diff = (current_time - self.last_message_time).total_seconds()
            if time_diff > 180:
                show_timestamp = True
        self.last_message_time = current_time
        
        # 判断是否与上一条消息同一发送者
        show_avatar = (sender != self.last_sender)
        self.last_sender = sender
        
        # 获取头像数据
        avatar_data = message.get('avatar', '')
        
        try:
            # 保存图片到临时文件
            img_bytes = base64.b64decode(image_data)
            
            # 使用PIL压缩图片
            image = Image.open(io.BytesIO(img_bytes))
            image.thumbnail((300, 200), Image.Resampling.LANCZOS)
            
            # 保存为临时文件
            temp_dir = 'client/temp'
            os.makedirs(temp_dir, exist_ok=True)
            temp_file = os.path.join(temp_dir, f'img_{datetime.now().strftime("%Y%m%d%H%M%S%f")}.png')
            image.save(temp_file, 'PNG')
            
            # 转换为绝对路径
            abs_path = os.path.abspath(temp_file).replace('\\', '/')
            
            html = ''
            
            # 显示时间戳
            if show_timestamp:
                time_str = current_time.strftime('%H:%M')
                html += f"""
                <div style='text-align: center; margin: 8px 0;'>
                    <span style='background-color: #FFFFFF; color: #000000; padding: 2px 8px;
                                 border-radius: 3px; font-size: 9pt; display: inline-block; border: 1px solid #E0E0E0;'>
                        {time_str}
                    </span>
                </div>
                """
            
            if is_self:
                # 当前用户的图片 - 右对齐
                if show_avatar:
                    avatar_html = self._get_avatar_html(sender, nickname, is_self, avatar_data)
                    html += f"""
                    <div style='display: flex; flex-direction: row-reverse; align-items: center; padding: 0 15px; margin: 0; line-height: 0;'>
                        <div style='display: flex; align-items: center;'>
                            <div style='width: 40px; height: 40px;'>{avatar_html}</div>
                            <div style='font-size: 8pt; color: #999999; margin-right: 4px;'>{nickname}</div>
                        </div>
                        <div style='margin-right: 4px;'><img src='file:///{abs_path}' style='max-width: 280px; max-height: 180px; border-radius: 4px; display: block;'></div>
                    </div>
                    """
                else:
                    html += f"""
                    <div style='text-align: right; padding: 0 15px; margin: 0; line-height: 0;'>
                        <img src='file:///{abs_path}' style='max-width: 280px; max-height: 180px; border-radius: 4px; display: inline-block;'>
                    </div>
                    """
            else:
                # 其他用户的图片 - 左对齐
                if show_avatar:
                    avatar_html = self._get_avatar_html(sender, nickname, is_self, avatar_data)
                    html += f"""
                    <div style='display: flex; align-items: center; padding: 0 15px; margin: 0; line-height: 0;'>
                        <div style='display: flex; align-items: center;'>
                            <div style='width: 40px; height: 40px;'>{avatar_html}</div>
                            <div style='font-size: 8pt; color: #999999; margin-left: 4px;'>{nickname}</div>
                        </div>
                        <div style='margin-left: 4px;'><img src='file:///{abs_path}' style='max-width: 280px; max-height: 180px; border-radius: 4px; display: block;'></div>
                    </div>
                    """
                else:
                    html += f"""
                    <div style='padding: 0 15px; margin: 0; line-height: 0;'>
                        <img src='file:///{abs_path}' style='max-width: 280px; max-height: 180px; border-radius: 4px; display: inline-block;'>
                    </div>
                    """
            
            current_html = self.message_display.toHtml()
            self.message_display.setHtml(current_html + html)
            
        except Exception as e:
            logging.error(f'显示图片失败: {e}')
            if is_self:
                html = f"<div style='text-align: right; color: red;'>[图片发送失败]</div>"
            else:
                html = f"<div>{nickname} 发送了图片 [加载失败]</div>"
            current_html = self.message_display.toHtml()
            self.message_display.setHtml(current_html + html)
        
        self.message_display.moveCursor(QTextCursor.End)
    

    
    def display_system_message(self, content: str) -> None:
        """
        显示系统消息（白底黑字居中）
        
        Args:
            content: 系统消息内容
        """
        # 系统消息重置发送者跟踪和时间
        self.last_sender = None
        self.last_message_time = None
        
        html = f"""
        <div style='text-align: center; margin: 8px 0;'>
            <span style='background-color: #FFFFFF;
                         color: #000000;
                         padding: 3px 8px;
                         border-radius: 3px;
                         font-size: 9pt;
                         display: inline-block;
                         border: 1px solid #E0E0E0;'>
                {content}
            </span>
        </div>
        """
        current_html = self.message_display.toHtml()
        self.message_display.setHtml(current_html + html)
        self.message_display.moveCursor(QTextCursor.End)
    
    def update_online_users(self, users):
        """更新在线用户列表"""
        self.online_users = users
        self.online_count_label.setText(f"({len(users)})")
        
        self.users_list.clear()
        for user in users:
            item = QListWidgetItem(f"● {user}")
            self.users_list.addItem(item)
    
    def closeEvent(self, event):
        """关闭窗口"""
        self.receiver.stop()
        try:
            self.client_socket.close()
        except:
            pass
        event.accept()


if __name__ == '__main__':
    # 测试用
    app = QApplication(sys.argv)
    window = QQChatWindow(None, 'TestUser', {})
    window.show()
    sys.exit(app.exec_())
