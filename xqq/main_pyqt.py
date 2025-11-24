"""
QQ 聊天应用 - PyQt5 版本
主启动文件
"""
import sys
import socket
from typing import Dict, Any
from PyQt5.QtWidgets import QApplication
from client.ui_pyqt.qq_login_window import QQLoginWindow
from client.ui_pyqt.qq_chat_window import QQChatWindow


class QQApplication:
    """QQ 应用主类"""
    
    def __init__(self):
        self.app = QApplication(sys.argv)
        self.login_window = None
        self.chat_window = None
        self.client_socket = None
        
        # 设置全局样式
        self.app.setStyle('Fusion')
        
    def start(self) -> int:
        """
        启动应用
        
        Returns:
            int: 应用退出代码
        """
        self.show_login()
        return self.app.exec_()
    
    def show_login(self) -> None:
        """显示登录窗口"""
        self.login_window = QQLoginWindow()
        self.login_window.login_success.connect(self.on_login_success)
        self.login_window.show()
    
    def on_login_success(self, client_socket: socket.socket, username: str, user_info: Dict[str, Any]) -> None:
        """
        登录成功回调
        
        Args:
            client_socket: 客户端 socket连接
            username: 用户名
            user_info: 用户信息字典
        """
        self.client_socket = client_socket
        
        # 关闭登录窗口
        if self.login_window:
            self.login_window.close()
        
        # 打开聊天窗口
        self.chat_window = QQChatWindow(client_socket, username, user_info)
        self.chat_window.show()


if __name__ == '__main__':
    app = QQApplication()
    sys.exit(app.start())
