import os
import subprocess
import re

# 获取当前目录下所有.proto后缀的文件名
proto_files = [file for file in os.listdir() if file.endswith('.proto')]

# 将.proto文件列表转换为一个字符串，每个文件名之间用空格分隔
file_list_str = ' '.join(proto_files)

# 执行pbjs命令
cmd = f'pbjs -t static-module -w default -o group_notice_blacklist.js {file_list_str}'
subprocess.run(cmd, shell=True)

# 执行pbts命令
cmd = f'pbts group_notice_blacklist.js -o group_notice_blacklist.d.ts'
subprocess.run(cmd, shell=True)

# 替换all.js中的字符串
with open('group_notice_blacklist.js', 'r') as file:
    content = file.read()
content = re.sub(r'protobufjs/minimal', '@ohos/protobufjs', content)
with open('group_notice_blacklist.js', 'w') as file:
    file.write(content)

# 替换all.d.ts中的字符串
with open('group_notice_blacklist.d.ts', 'r') as file:
    content = file.read()
content = re.sub(r'protobufjs', '@ohos/protobufjs', content)
with open('group_notice_blacklist.d.ts', 'w') as file:
    file.write(content)