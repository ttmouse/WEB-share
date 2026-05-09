# Failure Analysis

## 错误复盘机制

1. 读取 build 错误输出
2. 定位具体文件和行号
3. 检查是否在禁止修改范围内
4. 如果是：回退 + 在 Issue 评论说明

## 常见错误

| 错误 | 原因 | 解决方案 |
|------|------|---------|
| `fetch('/fileList.json')` 404 | build 时 generate-file-list.js 未运行 | 检查 package.json scripts 顺序 |
| TypeScript 类型错误 | useState 泛型缺失 | 添加 `useState<string\|null>(null)` |

## 来源

- generated_by_hermes
