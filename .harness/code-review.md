# Code Review

## Agent 自查清单

在提交前确认：

1. **Scope 检查**：只改了必要的文件，未扩大范围
2. **构建检查**：`npm run build` 通过
3. **类型检查**：`npx tsc --noEmit` 无错误
4. **禁止范围**：未修改 `vite.config.ts`、`tailwind.config.js`、`tsconfig.json`、`package.json`
5. **状态**：组件 state 变量名未冲突，useEffect 依赖数组正确
6. **输出**：输出了修改摘要

## 来源

- generated_by_hermes
