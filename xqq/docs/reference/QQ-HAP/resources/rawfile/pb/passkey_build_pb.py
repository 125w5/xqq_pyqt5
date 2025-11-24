# -*- coding: utf-8 -*-
import os
import subprocess
import re

# 获取当前目录下所有 .proto 后缀的文件名
proto_files = [file for file in os.listdir() if file.endswith('.proto')]

# 将 .proto 文件列表转换为一个字符串，每个文件名之间用空格分隔
file_list_str = ' '.join(proto_files)

# 使用 npx 执行 pbjs 命令
cmd = f'npx pbjs -t static-module -w default -o pskey_pb_all.js {file_list_str}'
subprocess.run(cmd, shell=True, check=True)

# 使用 npx 执行 pbts 命令
cmd = f'npx pbts pskey_pb_all.js -o pskey_pb_all.d.ts'
subprocess.run(cmd, shell=True, check=True)

# 替换 pskey_pb_all.js 中的字符串
with open('pskey_pb_all.js', 'r') as file:
    content = file.read()
content = re.sub(r'protobufjs/minimal', '@ohos/protobufjs', content)
with open('pskey_pb_all.js', 'w') as file:
    file.write(content)

# 替换 pskey_pb_all.d.ts 中的字符串
with open('pskey_pb_all.d.ts', 'r') as file:
    content = file.read()
content = re.sub(r'protobufjs', '@ohos/protobufjs', content)
with open('pskey_pb_all.d.ts', 'w') as file:
    file.write(content)

print('Generated wallet_pb_all.js and wallet_pb_all.d.ts with replacements.')