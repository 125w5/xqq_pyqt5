import os
import subprocess
import re

# 获取当前目录下所有.proto后缀的文件名
proto_files = [file for file in os.listdir() if file.endswith('.proto')]

# 将.proto文件列表转换为一个字符串，每个文件名之间用空格分隔
file_list_str = ' '.join(proto_files)

# 指定rootName，下面执行pbjs -r时使用
PB_ROOT_NAME = 'wallet'

# 执行pbjs命令
cmd = f'npx pbjs -t static-module -w default -r {PB_ROOT_NAME} -o wallet_pb_all.js {file_list_str}'
subprocess.run(cmd, shell=True)

# 执行pbts命令
cmd = f'npx pbts wallet_pb_all.js -o wallet_pb_all.d.ts'
subprocess.run(cmd, shell=True)

# 替换all.js中的字符串
with open('wallet_pb_all.js', 'r') as file:
    content = file.read()
content = re.sub(r'protobufjs/minimal', '@ohos/protobufjs', content)
with open('wallet_pb_all.js', 'w') as file:
    file.write(content)

# 替换all.d.ts中的字符串
with open('wallet_pb_all.d.ts', 'r') as file:
    content = file.read()
content = re.sub(r'protobufjs', '@ohos/protobufjs', content)
with open('wallet_pb_all.d.ts', 'w') as file:
    file.write(content)

print('Generated wallet_pb_all.js and wallet_pb_all.d.ts with replacements.')