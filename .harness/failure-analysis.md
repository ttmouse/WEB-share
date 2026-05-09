# Failure Analysis

## 错误复盘机制

当 build 失败或功能异常时：

1. 读取 `npm run build` 的错误输出
2. 定位到具体文件和行号
3. 检查是否在禁止修改范围内
4. 如果是：
   - 回退改动
   - 在 Issue 评论说明原因
5. 如果不是：
   - 修复后重新 build

## 常见错误

| 错误 | 原因 | 解决方案 |
|------|------|---------|
| `fetch('/fileList.json')` 404 | build 时未生成 fileList.json | 检查 `scripts/generate-file-list.js` 是否运行 |
| TypeScript 类型错误 | useState 泛型缺失 | 添加 `useState<string\|null>(null)` |
| iframe 不显示 | 相对路径问题 | 确保 `public/` 下文件存在 |

## 来源

- generated_by_hermes
