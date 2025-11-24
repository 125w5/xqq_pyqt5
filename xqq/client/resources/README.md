
# 资源文件夹说明

## 目录结构

```
client/resources/
├── emoji/          # 表情包资源（可选，当前使用 Unicode emoji）
│   └── ...
└── images/         # 应用图标和其他图片资源
    └── ...

server/data/
├── users.json      # 用户数据库（自动生成）
└── uploads/        # 用户上传的文件和图片（自动生成）
```

## 使用说明

### emoji/ 文件夹
- 用于存放自定义表情包图片
- 支持格式：PNG, GIF, JPG
- 建议尺寸：32x32 或 64x64 像素
- 当前版本使用 Unicode emoji，此文件夹为扩展预留

### images/ 文件夹
- 用于存放应用图标、背景等资源
- 可以添加自定义头像图片
- 支持格式：PNG, JPG, ICO

### server/data/ 文件夹
- **users.json**：存储所有用户的账号信息、昵称、签名等
- **uploads/**：自动保存用户上传的图片和文件
- ⚠️ 不要手动删除 users.json，否则会丢失所有用户数据

## 扩展功能

如果需要添加自定义表情包：

1. 将表情图片放入 `client/resources/emoji/` 文件夹
2. 修改 `client_gui.py` 中的表情加载代码
3. 参考以下代码示例：

```python
# 加载自定义表情
emoji_dir = 'client/resources/emoji'
custom_emojis = []
for file in os.listdir(emoji_dir):
    if file.endswith(('.png', '.gif', '.jpg')):
        emoji_path = os.path.join(emoji_dir, file)
        custom_emojis.append(emoji_path)
```

## 数据备份

建议定期备份以下文件：
- `server/data/users.json` - 用户数据
- `server/data/uploads/` - 上传的文件

备份命令（PowerShell）：
```powershell
# 备份用户数据
Copy-Item server\data\users.json server\data\users.json.backup

# 备份上传文件
xcopy server\data\uploads server\data\uploads_backup /E /I
```
