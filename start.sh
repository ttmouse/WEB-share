#!/bin/bash

# 获取脚本所在目录
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

echo "正在更新文件列表..."
node scripts/generate-file-list.js

echo "正在启动开发服务器..."
npm run dev
