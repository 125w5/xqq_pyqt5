"""
QQ 表情面板 - PyQt5 版本（分页设计）
"""
from PyQt5.QtWidgets import QDialog, QGridLayout, QPushButton, QWidget, QHBoxLayout, QVBoxLayout, QLabel
from PyQt5.QtCore import Qt, pyqtSignal
from PyQt5.QtGui import QFont


class EmojiPanel(QDialog):
    """表情选择面板（分页）"""
    emoji_selected = pyqtSignal(str)
    
    # 表情分为两页，每页48个
    EMOJIS_PAGE1 = [
        '😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂',
        '🙂', '🙃', '😉', '😊', '😇', '🥰', '😍', '🤩',
        '😘', '😗', '😚', '😙', '😋', '😛', '😜', '🤪',
        '😝', '🤑', '🤗', '🤭', '🤫', '🤔', '🤐', '🤨',
        '😐', '😑', '😶', '😏', '😒', '🙄', '😬', '🤥',
        '😌', '😔', '😪', '🤤', '😴', '😷', '🤒', '🤕',
    ]
    
    EMOJIS_PAGE2 = [
        '🤢', '🤮', '🤧', '🥵', '🥶', '😵', '🤯', '🤠',
        '🥳', '😎', '🤓', '🧐', '😕', '😟', '🙁', '☹️',
        '😮', '😯', '😲', '😳', '🥺', '😦', '😧', '😨',
        '😰', '😥', '😢', '😭', '😱', '😖', '😣', '😞',
        '👍', '👎', '👌', '✌️', '🤞', '🤝', '👏', '🙌',
        '💪', '🙏', '👋', '🤚', '✋', '🖐️', '👊', '✊',
    ]
    
    def __init__(self, parent=None):
        super().__init__(parent)
        self.setWindowTitle('选择表情')
        self.setWindowFlags(Qt.FramelessWindowHint | Qt.Popup)
        self.setFixedSize(500, 380)
        self.current_page = 0
        self.setup_ui()
    
    def setup_ui(self):
        """设置UI"""
        main_layout = QVBoxLayout(self)
        main_layout.setContentsMargins(15, 15, 15, 15)
        main_layout.setSpacing(10)
        
        # 表情网格容器
        self.emoji_container = QWidget()
        self.emoji_layout = QGridLayout(self.emoji_container)
        self.emoji_layout.setContentsMargins(0, 0, 0, 0)
        self.emoji_layout.setSpacing(18)  # 增大间距
        
        main_layout.addWidget(self.emoji_container)
        
        # 分页按钮
        page_widget = QWidget()
        page_layout = QHBoxLayout(page_widget)
        page_layout.setContentsMargins(0, 10, 0, 0)
        
        self.page1_btn = QPushButton("第1页")
        self.page1_btn.setObjectName("pageBtn")
        self.page1_btn.setCursor(Qt.PointingHandCursor)
        self.page1_btn.clicked.connect(lambda: self.switch_page(0))
        page_layout.addWidget(self.page1_btn)
        
        self.page2_btn = QPushButton("第2页")
        self.page2_btn.setObjectName("pageBtn")
        self.page2_btn.setCursor(Qt.PointingHandCursor)
        self.page2_btn.clicked.connect(lambda: self.switch_page(1))
        page_layout.addWidget(self.page2_btn)
        
        main_layout.addWidget(page_widget)
        
        # 加载第一页
        self.load_page(0)
        
        self.setStyleSheet("""
            QDialog {
                background-color: white;
                border: 1px solid #CCCCCC;
                border-radius: 8px;
            }
            QPushButton {
                background-color: transparent;
                border: none;
                font-size: 24pt;
            }
            QPushButton:hover {
                background-color: #F0F0F0;
                border-radius: 8px;
            }
            QPushButton#pageBtn {
                background-color: #E5E5E5;
                border: none;
                border-radius: 5px;
                padding: 8px 20px;
                font-size: 10pt;
                color: #1A1C1E;
                font-family: 'Microsoft YaHei';
            }
            QPushButton#pageBtn:hover {
                background-color: #D0D0D0;
            }
            QPushButton#pageBtn[selected="true"] {
                background-color: #0099FF;
                color: white;
            }
        """)
    
    def load_page(self, page):
        """加载指定页的表情"""
        # 清空当前布局
        for i in reversed(range(self.emoji_layout.count())):
            self.emoji_layout.itemAt(i).widget().setParent(None)
        
        # 选择表情列表
        emojis = self.EMOJIS_PAGE1 if page == 0 else self.EMOJIS_PAGE2
        
        # 添加表情按钮
        row = 0
        col = 0
        for emoji in emojis:
            btn = QPushButton(emoji)
            btn.setFixedSize(50, 50)  # 增大按钮尺寸
            btn.setCursor(Qt.PointingHandCursor)
            btn.clicked.connect(lambda checked, e=emoji: self.on_emoji_click(e))
            
            self.emoji_layout.addWidget(btn, row, col)
            
            col += 1
            if col >= 8:
                col = 0
                row += 1
        
        # 更新按钮状态
        self.current_page = page
        self.page1_btn.setProperty("selected", "true" if page == 0 else "false")
        self.page2_btn.setProperty("selected", "true" if page == 1 else "false")
        self.page1_btn.style().unpolish(self.page1_btn)
        self.page1_btn.style().polish(self.page1_btn)
        self.page2_btn.style().unpolish(self.page2_btn)
        self.page2_btn.style().polish(self.page2_btn)
    
    def switch_page(self, page):
        """切换页面"""
        if page != self.current_page:
            self.load_page(page)
    
    def on_emoji_click(self, emoji):
        """表情点击"""
        self.emoji_selected.emit(emoji)
        self.accept()
    
    def show_at(self, pos):
        """在指定位置显示"""
        self.move(pos)
        self.exec_()


if __name__ == '__main__':
    from PyQt5.QtWidgets import QApplication
    import sys
    
    app = QApplication(sys.argv)
    panel = EmojiPanel()
    panel.show()
    sys.exit(app.exec_())
