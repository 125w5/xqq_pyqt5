"""
QQ 风格登录窗口 - PyQt5 版本 (重新设计)
多头像切换、换页设计、动画效果
"""
from PyQt5.QtWidgets import (QWidget, QLabel, QPushButton, QLineEdit, QCheckBox,
                              QVBoxLayout, QHBoxLayout, QApplication, QMessageBox, QFileDialog,
                              QStackedWidget, QFrame)
from PyQt5.QtCore import Qt, pyqtSignal, QPoint, QPropertyAnimation, QEasingCurve, pyqtProperty, QTimer
from PyQt5.QtGui import QPixmap, QPainter, QPainterPath, QColor, QFont, QCursor
import socket
import json
import os
import sys
import base64
import shutil
from pathlib import Path

# QQ 官方颜色
QQ_COLORS = {
    'brand_standard': '#0099FF',
    'brand_pressed': '#008AE5',
    'text_primary': '#1A1C1E',
    'text_secondary': '#909094',
    'text_tertiary': '#CCCCCC',
    'text_white': '#FFFFFF',
    'bg_standard': '#F3F3F7',
    'bg_light': '#FFFFFF',
}


class CircleAvatar(QLabel):
    """圆形头像组件（支持缩放动画）"""
    clicked = pyqtSignal()
    
    def __init__(self, image_path='', size=100, parent=None):
        super().__init__(parent)
        self.image_path = image_path
        self.base_size = size
        self._scale = 1.0
        self.setFixedSize(size, size)
        self.setCursor(QCursor(Qt.PointingHandCursor))
        
        if image_path and os.path.exists(image_path):
            self.set_image(image_path)
        else:
            self.set_default_avatar()
    
    def set_image(self, image_path):
        """设置图片"""
        pixmap = QPixmap(image_path)
        if not pixmap.isNull():
            self.original_pixmap = pixmap
            self.update_display()
    
    def set_default_avatar(self):
        """设置默认头像"""
        pixmap = QPixmap(self.base_size, self.base_size)
        pixmap.fill(QColor('#E5E5E5'))
        self.original_pixmap = pixmap
        self.update_display()
    
    def update_display(self):
        """更新显示"""
        if hasattr(self, 'original_pixmap'):
            size = int(self.base_size * self._scale)
            self.setFixedSize(size, size)
            self.setPixmap(self._make_circle(self.original_pixmap, size))
    
    def _make_circle(self, pixmap, size):
        """将图片裁剪为圆形"""
        scaled = pixmap.scaled(size, size, Qt.KeepAspectRatioByExpanding, Qt.SmoothTransformation)
        
        target = QPixmap(size, size)
        target.fill(Qt.transparent)
        
        painter = QPainter(target)
        painter.setRenderHint(QPainter.Antialiasing)
        painter.setRenderHint(QPainter.SmoothPixmapTransform)
        
        path = QPainterPath()
        path.addEllipse(0, 0, size, size)
        painter.setClipPath(path)
        
        x = (scaled.width() - size) // 2
        y = (scaled.height() - size) // 2
        painter.drawPixmap(-x, -y, scaled)
        painter.end()
        
        return target
    
    @pyqtProperty(float)
    def scale(self):
        return self._scale
    
    @scale.setter
    def scale(self, value):
        self._scale = value
        self.update_display()
    
    def enterEvent(self, event):
        """鼠标进入 - 放大"""
        self.animate_scale(1.1)
        super().enterEvent(event)
    
    def leaveEvent(self, event):
        """鼠标离开 - 恢复"""
        self.animate_scale(1.0)
        super().leaveEvent(event)
    
    def animate_scale(self, target_scale):
        """缩放动画"""
        self.anim = QPropertyAnimation(self, b"scale")
        self.anim.setDuration(200)
        self.anim.setStartValue(self._scale)
        self.anim.setEndValue(target_scale)
        self.anim.setEasingCurve(QEasingCurve.OutCubic)
        self.anim.start()
    
    def mousePressEvent(self, event):
        """点击事件"""
        if event.button() == Qt.LeftButton:
            self.clicked.emit()
        super().mousePressEvent(event)


class QQLoginWindow(QWidget):
    """QQ 登录窗口"""
    login_success = pyqtSignal(object, str, dict)
    
    def __init__(self):
        super().__init__()
        self.setWindowTitle('QQ')
        self.setFixedSize(450, 650)
        self.setWindowFlags(Qt.FramelessWindowHint)
        
        # 数据目录
        self.data_dir = Path('client/data')
        self.avatar_dir = self.data_dir / 'avatars'
        self.users_file = self.data_dir / 'users.json'
        self.data_dir.mkdir(parents=True, exist_ok=True)
        self.avatar_dir.mkdir(exist_ok=True)
        
        # 加载用户
        self.current_users = []
        self.current_user_index = 0
        self.load_users()
        
        # 拖拽相关
        self.drag_position = None
        
        self.setup_ui()
        self.load_styles()
        self.center_window()
    
    def setup_ui(self):
        """设置UI"""
        main_layout = QVBoxLayout(self)
        main_layout.setContentsMargins(0, 0, 0, 0)
        main_layout.setSpacing(0)
        
        # 使用 QStackedWidget 实现换页
        self.stacked_widget = QStackedWidget()
        
        # 登录页面
        self.login_page = self.create_login_page()
        self.stacked_widget.addWidget(self.login_page)
        
        # 注册页面
        self.register_page = self.create_register_page()
        self.stacked_widget.addWidget(self.register_page)
        
        main_layout.addWidget(self.stacked_widget)
    
    def create_login_page(self):
        """创建登录页面"""
        page = QWidget()
        page.setObjectName("loginPage")
        layout = QVBoxLayout(page)
        layout.setContentsMargins(0, 0, 0, 0)
        layout.setSpacing(0)
        
        # 顶部标题栏
        self.create_title_bar(layout)
        
        # 头像区域
        self.create_avatar_area(layout)
        
        layout.addSpacing(40)
        
        # 登录按钮
        login_btn_container = QWidget()
        login_btn_layout = QVBoxLayout(login_btn_container)
        login_btn_layout.setContentsMargins(50, 0, 50, 0)
        
        self.main_login_btn = QPushButton("登录")
        self.main_login_btn.setObjectName("loginBtn")
        self.main_login_btn.setFixedHeight(50)
        self.main_login_btn.setCursor(Qt.PointingHandCursor)
        self.main_login_btn.clicked.connect(self.do_main_login)
        login_btn_layout.addWidget(self.main_login_btn)
        
        layout.addWidget(login_btn_container)
        layout.addSpacing(20)
        
        # 注册链接
        register_link = QPushButton("注册新账号")
        register_link.setObjectName("linkBtn")
        register_link.setCursor(Qt.PointingHandCursor)
        register_link.clicked.connect(self.show_register_page)
        layout.addWidget(register_link, 0, Qt.AlignCenter)
        
        layout.addSpacing(10)
        
        # 登录链接
        login_link = QPushButton("登录已有账号")
        login_link.setObjectName("linkBtn")
        login_link.setCursor(Qt.PointingHandCursor)
        login_link.clicked.connect(self.show_simple_login_page)
        layout.addWidget(login_link, 0, Qt.AlignCenter)
        
        layout.addStretch()
        
        return page
    
    def create_avatar_area(self, layout):
        """创建头像区域（支持多个头像）"""
        avatar_container = QWidget()
        avatar_container.setFixedHeight(180)
        avatar_layout = QHBoxLayout(avatar_container)
        avatar_layout.setContentsMargins(0, 20, 0, 20)
        avatar_layout.setSpacing(20)
        
        avatar_layout.addStretch()
        
        # 头像列表容器
        self.avatar_list_widget = QWidget()
        self.avatar_list_layout = QHBoxLayout(self.avatar_list_widget)
        self.avatar_list_layout.setContentsMargins(0, 0, 0, 0)
        self.avatar_list_layout.setSpacing(15)
        
        self.avatar_widgets = []
        self.update_avatar_list()
        
        avatar_layout.addWidget(self.avatar_list_widget)
        avatar_layout.addStretch()
        
        layout.addWidget(avatar_container)
    
    def update_avatar_list(self):
        """更新头像列表"""
        # 清空旧的
        for widget in self.avatar_widgets:
            widget.deleteLater()
        self.avatar_widgets.clear()
        
        # 如果没有本地用户,只显示"+"按钮
        if not self.current_users:
            add_btn = CircleAvatar('', 100)
            add_btn.setText("+")
            add_btn.setStyleSheet(f"""
                font-size: 40pt;
                color: {QQ_COLORS['text_secondary']};
                background-color: {QQ_COLORS['bg_standard']};
                border-radius: 50px;
            """)
            add_btn.setAlignment(Qt.AlignCenter)
            add_btn.clicked.connect(self.show_register_page)
            self.avatar_list_layout.addWidget(add_btn)
            self.avatar_widgets.append(add_btn)
            return
        
        # 最多显示3个用户头像
        visible_users = self.current_users[:3]
        
        for i, username in enumerate(visible_users):
            avatar_path = self.avatar_dir / f"{username}.png"
            avatar = CircleAvatar(str(avatar_path) if avatar_path.exists() else '', 100)
            avatar.clicked.connect(lambda idx=i: self.show_login_for_user(idx))
            self.avatar_list_layout.addWidget(avatar)
            self.avatar_widgets.append(avatar)
        
        # 添加"+"按钮（添加用户）
        add_btn = CircleAvatar('', 100)
        add_btn.setText("+")
        add_btn.setStyleSheet(f"""
            font-size: 40pt;
            color: {QQ_COLORS['text_secondary']};
            background-color: {QQ_COLORS['bg_standard']};
            border-radius: 50px;
        """)
        add_btn.setAlignment(Qt.AlignCenter)
        add_btn.clicked.connect(self.show_register_page)
        self.avatar_list_layout.addWidget(add_btn)
        self.avatar_widgets.append(add_btn)
    
    def do_main_login(self):
        """首页登录按钮 - 跳转到简单登录页面"""
        self.show_simple_login_page()
    
    def show_simple_login_page(self):
        """显示简单登录页面（用户名+密码）"""
        if not hasattr(self, 'simple_login_page'):
            self.simple_login_page = self.create_simple_login_page()
            self.stacked_widget.addWidget(self.simple_login_page)
        
        # 清空输入
        self.simple_username_input.clear()
        self.simple_password_input.clear()
        self.simple_remember_password.setChecked(False)
        
        self.stacked_widget.setCurrentWidget(self.simple_login_page)
    
    def create_simple_login_page(self):
        """创建简单登录页面（只有用户名和密码）"""
        page = QWidget()
        page.setObjectName("simpleLoginPage")
        layout = QVBoxLayout(page)
        layout.setContentsMargins(0, 0, 0, 0)
        layout.setSpacing(0)
        
        # 顶部标题栏（带返回按钮）
        header = QWidget()
        header.setFixedHeight(60)
        header_layout = QHBoxLayout(header)
        header_layout.setContentsMargins(15, 0, 15, 0)
        
        back_btn = QPushButton("‹")
        back_btn.setObjectName("backBtn")
        back_btn.setFixedSize(40, 40)
        back_btn.setCursor(Qt.PointingHandCursor)
        back_btn.clicked.connect(self.show_login_page)
        header_layout.addWidget(back_btn)
        
        title = QLabel("登录")
        title.setObjectName("pageTitle")
        header_layout.addWidget(title)
        
        header_layout.addStretch()
        
        # 关闭按钮
        close_btn = QPushButton("×")
        close_btn.setObjectName("closeBtn")
        close_btn.setFixedSize(40, 40)
        close_btn.setCursor(Qt.PointingHandCursor)
        close_btn.clicked.connect(self.close)
        header_layout.addWidget(close_btn)
        
        layout.addWidget(header)
        layout.addSpacing(80)
        
        # 表单容器
        form_container = QWidget()
        form_layout = QVBoxLayout(form_container)
        form_layout.setContentsMargins(50, 0, 50, 0)
        form_layout.setSpacing(20)
        
        # 用户名
        username_label = QLabel("用户名")
        username_label.setObjectName("formLabel")
        form_layout.addWidget(username_label)
        
        self.simple_username_input = QLineEdit()
        self.simple_username_input.setObjectName("formInput")
        self.simple_username_input.setPlaceholderText("请输入用户名")
        self.simple_username_input.setFixedHeight(50)
        form_layout.addWidget(self.simple_username_input)
        
        # 密码
        password_label = QLabel("密码")
        password_label.setObjectName("formLabel")
        form_layout.addWidget(password_label)
        
        self.simple_password_input = QLineEdit()
        self.simple_password_input.setObjectName("formInput")
        self.simple_password_input.setPlaceholderText("请输入密码")
        self.simple_password_input.setEchoMode(QLineEdit.Password)
        self.simple_password_input.setFixedHeight(50)
        self.simple_password_input.returnPressed.connect(self.do_simple_login)
        form_layout.addWidget(self.simple_password_input)
        
        # 记住密码
        self.simple_remember_password = QCheckBox("记住密码")
        self.simple_remember_password.setObjectName("rememberCheckbox")
        form_layout.addWidget(self.simple_remember_password)
        
        layout.addWidget(form_container)
        layout.addSpacing(40)
        
        # 登录按钮
        login_btn_container = QWidget()
        login_btn_layout = QVBoxLayout(login_btn_container)
        login_btn_layout.setContentsMargins(50, 0, 50, 0)
        
        login_btn = QPushButton("登录")
        login_btn.setObjectName("loginBtn")
        login_btn.setFixedHeight(50)
        login_btn.setCursor(Qt.PointingHandCursor)
        login_btn.clicked.connect(self.do_simple_login)
        login_btn_layout.addWidget(login_btn)
        
        layout.addWidget(login_btn_container)
        
        layout.addStretch()
        
        return page
    
    def do_simple_login(self):
        """执行简单登录"""
        username = self.simple_username_input.text().strip()
        password = self.simple_password_input.text().strip()
        
        if not username:
            QMessageBox.warning(self, '提示', '请输入用户名')
            return
        
        if not password:
            QMessageBox.warning(self, '提示', '请输入密码')
            return
        
        # 连接服务器
        try:
            client_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            client_socket.connect(('127.0.0.1', 5555))
            
            # 发送登录请求
            login_data = {
                'type': 'login',
                'username': username,
                'password': password
            }
            
            msg_json = json.dumps(login_data, ensure_ascii=False).encode('utf-8')
            msg_length = len(msg_json).to_bytes(4, byteorder='big')
            client_socket.sendall(msg_length + msg_json)
            
            # 接收响应
            length_data = client_socket.recv(4)
            msg_length = int.from_bytes(length_data, byteorder='big')
            response_data = client_socket.recv(msg_length)
            response = json.loads(response_data.decode('utf-8'))
            
            if response.get('status') == 'success':
                # 保存密码
                if self.simple_remember_password.isChecked():
                    self.save_password(username, password)
                
                # 添加到本地用户列表
                if username not in self.current_users:
                    self.current_users.append(username)
                    self.save_users()
                    self.update_avatar_list()
                
                # 发送登录成功信号
                user_info = response.get('user_info', {})
                self.login_success.emit(client_socket, username, user_info)
            else:
                client_socket.close()
        except Exception as e:
            pass  # 静默处理连接失败
    
    def show_login_for_user(self, index):
        """为指定用户显示登录页面"""
        if 0 <= index < len(self.current_users):
            self.current_user_index = index
            username = self.current_users[index]
            
            # 切换到登录输入页面
            self.show_user_login_page(username)
    
    def show_user_login_page(self, username):
        """显示用户登录页面"""
        # 创建用户登录页面
        if not hasattr(self, 'user_login_page'):
            self.user_login_page = self.create_user_login_page()
            self.stacked_widget.addWidget(self.user_login_page)
        
        # 更新用户信息
        self.login_username_label.setText(username)
        self.login_password_input.clear()
        
        # 加载头像
        avatar_path = self.avatar_dir / f"{username}.png"
        if avatar_path.exists():
            self.login_user_avatar.set_image(str(avatar_path))
        else:
            self.login_user_avatar.set_default_avatar()
        
        # 加载保存的密码
        saved_password = self.load_password(username)
        if saved_password:
            self.login_password_input.setText(saved_password)
            self.login_remember_password.setChecked(True)
        else:
            self.login_remember_password.setChecked(False)
        
        self.stacked_widget.setCurrentWidget(self.user_login_page)
    
    def create_user_login_page(self):
        """创建用户登录页面"""
        page = QWidget()
        page.setObjectName("userLoginPage")
        layout = QVBoxLayout(page)
        layout.setContentsMargins(0, 0, 0, 0)
        layout.setSpacing(0)
        
        # 顶部标题栏（带返回按钮）
        header = QWidget()
        header.setFixedHeight(60)
        header_layout = QHBoxLayout(header)
        header_layout.setContentsMargins(15, 0, 15, 0)
        
        back_btn = QPushButton("‹")
        back_btn.setObjectName("backBtn")
        back_btn.setFixedSize(40, 40)
        back_btn.setCursor(Qt.PointingHandCursor)
        back_btn.clicked.connect(self.show_login_page)
        header_layout.addWidget(back_btn)
        
        title = QLabel("登录")
        title.setObjectName("pageTitle")
        header_layout.addWidget(title)
        
        header_layout.addStretch()
        
        # 关闭按钮
        close_btn = QPushButton("×")
        close_btn.setObjectName("closeBtn")
        close_btn.setFixedSize(40, 40)
        close_btn.setCursor(Qt.PointingHandCursor)
        close_btn.clicked.connect(self.close)
        header_layout.addWidget(close_btn)
        
        layout.addWidget(header)
        layout.addSpacing(50)
        
        # 头像和用户名
        user_container = QWidget()
        user_layout = QVBoxLayout(user_container)
        user_layout.setAlignment(Qt.AlignCenter)
        
        self.login_user_avatar = CircleAvatar('', 100)
        user_layout.addWidget(self.login_user_avatar, 0, Qt.AlignCenter)
        user_layout.addSpacing(20)
        
        self.login_username_label = QLabel()
        self.login_username_label.setObjectName("usernameLabel")
        self.login_username_label.setAlignment(Qt.AlignCenter)
        user_layout.addWidget(self.login_username_label)
        
        layout.addWidget(user_container)
        layout.addSpacing(40)
        
        # 密码输入框
        form_container = QWidget()
        form_layout = QVBoxLayout(form_container)
        form_layout.setContentsMargins(50, 0, 50, 0)
        form_layout.setSpacing(15)
        
        password_label = QLabel("密码")
        password_label.setObjectName("formLabel")
        form_layout.addWidget(password_label)
        
        self.login_password_input = QLineEdit()
        self.login_password_input.setObjectName("formInput")
        self.login_password_input.setPlaceholderText("请输入密码")
        self.login_password_input.setEchoMode(QLineEdit.Password)
        self.login_password_input.setFixedHeight(50)
        self.login_password_input.returnPressed.connect(self.do_user_login)
        form_layout.addWidget(self.login_password_input)
        
        # 记住密码
        self.login_remember_password = QCheckBox("记住密码")
        self.login_remember_password.setObjectName("rememberCheckbox")
        form_layout.addWidget(self.login_remember_password)
        
        layout.addWidget(form_container)
        layout.addSpacing(30)
        
        # 登录按钮
        login_btn_container = QWidget()
        login_btn_layout = QVBoxLayout(login_btn_container)
        login_btn_layout.setContentsMargins(50, 0, 50, 0)
        
        login_btn = QPushButton("登录")
        login_btn.setObjectName("loginBtn")
        login_btn.setFixedHeight(50)
        login_btn.setCursor(Qt.PointingHandCursor)
        login_btn.clicked.connect(self.do_user_login)
        login_btn_layout.addWidget(login_btn)
        
        layout.addWidget(login_btn_container)
        
        layout.addStretch()
        
        return page
    
    def do_user_login(self):
        """执行用户登录"""
        username = self.login_username_label.text()
        password = self.login_password_input.text().strip()
        
        if not password:
            QMessageBox.warning(self, '提示', '请输入密码')
            return
        
        # 连接服务器
        try:
            client_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            client_socket.connect(('127.0.0.1', 5555))
            
            # 发送登录请求
            login_data = {
                'type': 'login',
                'username': username,
                'password': password
            }
            
            msg_json = json.dumps(login_data, ensure_ascii=False).encode('utf-8')
            msg_length = len(msg_json).to_bytes(4, byteorder='big')
            client_socket.sendall(msg_length + msg_json)
            
            # 接收响应
            length_data = client_socket.recv(4)
            msg_length = int.from_bytes(length_data, byteorder='big')
            response_data = client_socket.recv(msg_length)
            response = json.loads(response_data.decode('utf-8'))
            
            if response.get('status') == 'success':
                # 保存密码
                if self.login_remember_password.isChecked():
                    self.save_password(username, password)
                
                # 发送登录成功信号
                user_info = response.get('user_info', {})
                self.login_success.emit(client_socket, username, user_info)
            else:
                client_socket.close()
        except Exception as e:
            pass  # 静默处理连接失败
    
    def create_register_page(self):
        """创建注册页面"""
        page = QWidget()
        page.setObjectName("registerPage")
        layout = QVBoxLayout(page)
        layout.setContentsMargins(0, 0, 0, 0)
        layout.setSpacing(0)
        
        # 顶部标题栏（带返回按钮）
        header = QWidget()
        header.setFixedHeight(60)
        header_layout = QHBoxLayout(header)
        header_layout.setContentsMargins(15, 0, 15, 0)
        
        back_btn = QPushButton("‹")
        back_btn.setObjectName("backBtn")
        back_btn.setFixedSize(40, 40)
        back_btn.setCursor(Qt.PointingHandCursor)
        back_btn.clicked.connect(self.show_login_page)
        header_layout.addWidget(back_btn)
        
        title = QLabel("注册账号")
        title.setObjectName("pageTitle")
        header_layout.addWidget(title)
        
        header_layout.addStretch()
        
        # 关闭按钮
        close_btn = QPushButton("×")
        close_btn.setObjectName("closeBtn")
        close_btn.setFixedSize(40, 40)
        close_btn.setCursor(Qt.PointingHandCursor)
        close_btn.clicked.connect(self.close)
        header_layout.addWidget(close_btn)
        
        layout.addWidget(header)
        layout.addSpacing(30)
        
        # 头像选择
        avatar_container = QWidget()
        avatar_layout = QVBoxLayout(avatar_container)
        avatar_layout.setAlignment(Qt.AlignCenter)
        
        self.register_avatar = CircleAvatar('', 100)
        avatar_layout.addWidget(self.register_avatar, 0, Qt.AlignCenter)
        
        choose_avatar_btn = QPushButton("选择头像")
        choose_avatar_btn.setObjectName("linkBtn")
        choose_avatar_btn.setCursor(Qt.PointingHandCursor)
        choose_avatar_btn.clicked.connect(self.choose_register_avatar)
        avatar_layout.addWidget(choose_avatar_btn, 0, Qt.AlignCenter)
        
        layout.addWidget(avatar_container)
        layout.addSpacing(30)
        
        # 表单容器
        form_container = QWidget()
        form_layout = QVBoxLayout(form_container)
        form_layout.setContentsMargins(50, 0, 50, 0)
        form_layout.setSpacing(20)
        
        # 用户名
        username_label = QLabel("用户名")
        username_label.setObjectName("formLabel")
        form_layout.addWidget(username_label)
        
        self.register_username_input = QLineEdit()
        self.register_username_input.setObjectName("formInput")
        self.register_username_input.setPlaceholderText("请输入用户名")
        self.register_username_input.setFixedHeight(50)
        form_layout.addWidget(self.register_username_input)
        
        # 密码
        password_label = QLabel("密码")
        password_label.setObjectName("formLabel")
        form_layout.addWidget(password_label)
        
        self.register_password_input = QLineEdit()
        self.register_password_input.setObjectName("formInput")
        self.register_password_input.setPlaceholderText("请输入密码")
        self.register_password_input.setEchoMode(QLineEdit.Password)
        self.register_password_input.setFixedHeight(50)
        form_layout.addWidget(self.register_password_input)
        
        layout.addWidget(form_container)
        layout.addSpacing(30)
        
        # 注册按钮
        register_btn_container = QWidget()
        register_btn_layout = QVBoxLayout(register_btn_container)
        register_btn_layout.setContentsMargins(50, 0, 50, 0)
        
        register_btn = QPushButton("注册")
        register_btn.setObjectName("loginBtn")
        register_btn.setFixedHeight(50)
        register_btn.setCursor(Qt.PointingHandCursor)
        register_btn.clicked.connect(self.do_register)
        register_btn_layout.addWidget(register_btn)
        
        layout.addWidget(register_btn_container)
        
        layout.addStretch()
        
        return page
    
    def create_title_bar(self, layout):
        """创建标题栏"""
        title_bar = QWidget()
        title_bar.setObjectName("titleBar")
        title_bar.setFixedHeight(60)
        title_layout = QHBoxLayout(title_bar)
        title_layout.setContentsMargins(20, 0, 20, 0)
        
        title = QLabel("QQ")
        title.setObjectName("titleLabel")
        title_layout.addWidget(title)
        
        title_layout.addStretch()
        
        # 最小化按钮
        min_btn = QPushButton("—")
        min_btn.setObjectName("titleBtn")
        min_btn.setFixedSize(40, 40)
        min_btn.setCursor(Qt.PointingHandCursor)
        min_btn.clicked.connect(self.showMinimized)
        title_layout.addWidget(min_btn)
        
        # 关闭按钮
        close_btn = QPushButton("×")
        close_btn.setObjectName("closeBtn")
        close_btn.setFixedSize(40, 40)
        close_btn.setCursor(Qt.PointingHandCursor)
        close_btn.clicked.connect(self.close)
        title_layout.addWidget(close_btn)
        
        layout.addWidget(title_bar)
    
    def show_login_page(self):
        """显示登录页"""
        self.stacked_widget.setCurrentWidget(self.login_page)
    
    def show_register_page(self):
        """显示注册页"""
        self.register_username_input.clear()
        self.register_password_input.clear()
        self.register_avatar.set_default_avatar()
        self.register_avatar_path = ''
        self.stacked_widget.setCurrentWidget(self.register_page)
    
    def choose_register_avatar(self):
        """选择注册头像"""
        file_path, _ = QFileDialog.getOpenFileName(
            self, '选择头像', '', 
            'Images (*.png *.jpg *.jpeg *.gif *.bmp)'
        )
        if file_path:
            self.register_avatar.set_image(file_path)
            self.register_avatar_path = file_path
    
    def load_styles(self):
        """加载样式"""
        self.setStyleSheet(f"""
            QWidget#loginPage, QWidget#registerPage, QWidget#userLoginPage, QWidget#simpleLoginPage {{
                background-color: {QQ_COLORS['bg_light']};
            }}
            QWidget#titleBar {{
                background-color: {QQ_COLORS['bg_light']};
            }}
            QLabel#titleLabel {{
                font-size: 18pt;
                font-weight: bold;
                color: {QQ_COLORS['text_primary']};
                font-family: 'Microsoft YaHei';
            }}
            QLabel#usernameLabel {{
                font-size: 20pt;
                font-weight: bold;
                color: {QQ_COLORS['text_primary']};
                font-family: 'Microsoft YaHei';
            }}
            QLabel#pageTitle {{
                font-size: 18pt;
                font-weight: bold;
                color: {QQ_COLORS['text_primary']};
                font-family: 'Microsoft YaHei';
            }}
            QLabel#formLabel {{
                font-size: 14pt;
                color: {QQ_COLORS['text_primary']};
                font-family: 'Microsoft YaHei';
            }}
            QLineEdit#passwordInput, QLineEdit#formInput {{
                border: 2px solid {QQ_COLORS['text_tertiary']};
                border-radius: 8px;
                padding: 0 15px;
                font-size: 14pt;
                color: {QQ_COLORS['text_primary']};
                font-family: 'Microsoft YaHei';
                background-color: white;
            }}
            QLineEdit#passwordInput:focus, QLineEdit#formInput:focus {{
                border: 2px solid {QQ_COLORS['brand_standard']};
            }}
            QCheckBox#rememberCheckbox {{
                font-size: 12pt;
                color: {QQ_COLORS['text_secondary']};
                font-family: 'Microsoft YaHei';
            }}
            QPushButton#loginBtn {{
                background-color: {QQ_COLORS['brand_standard']};
                color: white;
                border: none;
                border-radius: 8px;
                font-size: 14pt;
                font-weight: bold;
                font-family: 'Microsoft YaHei';
            }}
            QPushButton#loginBtn:hover {{
                background-color: {QQ_COLORS['brand_pressed']};
            }}
            QPushButton#linkBtn {{
                background-color: transparent;
                color: {QQ_COLORS['brand_standard']};
                border: none;
                font-size: 13pt;
                font-family: 'Microsoft YaHei';
            }}
            QPushButton#linkBtn:hover {{
                color: {QQ_COLORS['brand_pressed']};
            }}
            QPushButton#backBtn {{
                background-color: transparent;
                border: none;
                font-size: 36pt;
                color: {QQ_COLORS['text_primary']};
            }}
            QPushButton#backBtn:hover {{
                background-color: {QQ_COLORS['bg_standard']};
                border-radius: 20px;
            }}
            QPushButton#titleBtn {{
                background-color: transparent;
                border: none;
                font-size: 18pt;
                color: {QQ_COLORS['text_primary']};
            }}
            QPushButton#titleBtn:hover {{
                background-color: {QQ_COLORS['bg_standard']};
                border-radius: 20px;
            }}
            QPushButton#closeBtn {{
                background-color: transparent;
                border: none;
                font-size: 24pt;
                color: {QQ_COLORS['text_primary']};
            }}
            QPushButton#closeBtn:hover {{
                background-color: #FF4444;
                color: white;
                border-radius: 20px;
            }}
        """)
    
    def center_window(self):
        """窗口居中"""
        screen = QApplication.desktop().screenGeometry()
        x = (screen.width() - self.width()) // 2
        y = (screen.height() - self.height()) // 2
        self.move(x, y)
    
    def mousePressEvent(self, event):
        """鼠标按下"""
        if event.button() == Qt.LeftButton:
            self.drag_position = event.globalPos() - self.frameGeometry().topLeft()
    
    def mouseMoveEvent(self, event):
        """鼠标移动"""
        if event.buttons() == Qt.LeftButton and self.drag_position:
            self.move(event.globalPos() - self.drag_position)
    
    def load_users(self):
        """加载用户列表"""
        if self.users_file.exists():
            try:
                with open(self.users_file, 'r', encoding='utf-8') as f:
                    data = json.load(f)
                    self.current_users = data.get('users', [])
            except:
                self.current_users = []
        
        if not self.current_users:
            self.current_users = []
    
    def save_users(self):
        """保存用户列表"""
        with open(self.users_file, 'w', encoding='utf-8') as f:
            json.dump({'users': self.current_users}, f, ensure_ascii=False, indent=2)
    
    def load_password(self, username):
        """加载保存的密码"""
        password_file = self.data_dir / f"{username}_pwd.txt"
        if password_file.exists():
            try:
                with open(password_file, 'r') as f:
                    return f.read().strip()
            except:
                pass
        return ''
    
    def save_password(self, username, password):
        """保存密码"""
        password_file = self.data_dir / f"{username}_pwd.txt"
        with open(password_file, 'w') as f:
            f.write(password)
    
    def do_login(self):
        """执行登录"""
        if not self.current_users:
            QMessageBox.warning(self, '提示', '请先注册账号')
            return
        
        username = self.current_users[self.current_user_index]
        password = self.password_input.text().strip()
        
        if not password:
            QMessageBox.warning(self, '提示', '请输入密码')
            return
        
        # 连接服务器
        try:
            client_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            client_socket.connect(('127.0.0.1', 5555))
            
            # 发送登录请求
            login_data = {
                'type': 'login',
                'username': username,
                'password': password
            }
            
            msg_json = json.dumps(login_data, ensure_ascii=False).encode('utf-8')
            msg_length = len(msg_json).to_bytes(4, byteorder='big')
            client_socket.sendall(msg_length + msg_json)
            
            # 接收响应
            length_data = client_socket.recv(4)
            msg_length = int.from_bytes(length_data, byteorder='big')
            response_data = client_socket.recv(msg_length)
            response = json.loads(response_data.decode('utf-8'))
            
            if response.get('status') == 'success':
                # 保存密码
                if self.remember_password.isChecked():
                    self.save_password(username, password)
                
                # 发送登录成功信号
                user_info = response.get('user_info', {})
                self.login_success.emit(client_socket, username, user_info)
            else:
                QMessageBox.critical(self, '错误', response.get('message', '登录失败'))
                client_socket.close()
        except Exception as e:
            QMessageBox.critical(self, '错误', f'连接服务器失败: {e}')
    
    def do_register(self):
        """执行注册"""
        username = self.register_username_input.text().strip()
        password = self.register_password_input.text().strip()
        
        if not username or not password:
            QMessageBox.warning(self, '提示', '请填写用户名和密码')
            return
        
        avatar_path = getattr(self, 'register_avatar_path', '')
        
        try:
            client_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            client_socket.connect(('127.0.0.1', 5555))
            
            # 读取头像
            avatar_data = ''
            if avatar_path and os.path.exists(avatar_path):
                with open(avatar_path, 'rb') as f:
                    avatar_data = base64.b64encode(f.read()).decode('utf-8')
            
            # 发送注册请求
            register_data = {
                'type': 'register',
                'username': username,
                'password': password,
                'avatar': avatar_data
            }
            
            msg_json = json.dumps(register_data, ensure_ascii=False).encode('utf-8')
            msg_length = len(msg_json).to_bytes(4, byteorder='big')
            client_socket.sendall(msg_length + msg_json)
            
            # 接收响应
            length_data = client_socket.recv(4)
            msg_length = int.from_bytes(length_data, byteorder='big')
            response_data = client_socket.recv(msg_length)
            response = json.loads(response_data.decode('utf-8'))
            
            client_socket.close()
            
            if response.get('status') == 'success':
                # 保存头像到本地
                if avatar_path and os.path.exists(avatar_path):
                    dest_path = self.avatar_dir / f"{username}.png"
                    shutil.copy(avatar_path, dest_path)
                
                # 添加到本地用户列表
                if username not in self.current_users:
                    self.current_users.append(username)
                    self.save_users()
                
                # 返回登录页并更新
                self.load_users()
                self.update_avatar_list()
                self.show_login_page()
            else:
                QMessageBox.critical(self, '错误', response.get('message', '注册失败'))
        except Exception as e:
            QMessageBox.critical(self, '错误', f'注册失败: {e}')


if __name__ == '__main__':
    app = QApplication(sys.argv)
    window = QQLoginWindow()
    window.show()
    sys.exit(app.exec_())
