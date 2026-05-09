# Testing and Verification

## 测试方式

**当前无自动测试框架**（无 vitest/jest/playwright）。

## 最低门禁

```bash
npm run build
```
- 必须通过 `tsc` 类型检查
- 必须通过 `vite build`

## 手动验证

- 开发环境：`npm run dev` → 浏览器操作验证
- 构建产物：`npm run preview` → 验证生产环境正常

## 来源

- generated_by_hermes
- note: 无测试框架，每次改动需手动验证
