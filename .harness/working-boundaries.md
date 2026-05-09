# Working Boundaries

## 能改的

- `src/components/HTMLPreviewManager.tsx` — 核心组件（文件列表 UI、搜索逻辑、预览逻辑）
- `src/jsx-components/*.tsx` — 页面组件
- `src/App.tsx` — 根组件
- `src/main.tsx` — 入口文件
- `src/index.css` — 全局样式

## 不能改的（高风险）

- `vite.config.ts` — 构建配置
- `tailwind.config.js` — 样式配置
- `tsconfig.json` — TypeScript 配置
- `package.json` — 依赖变更需要人工确认
- `scripts/generate-file-list.js` — 构建脚本，修改后需要验证 `/fileList.json` 生成正确

## 需批准

- `package.json` 的 dependencies/devDependencies 变更
- 新增 npm script
- 修改 Vite 或 TypeScript 编译选项

## 最低门禁

- `npm run build` 必须通过
- 禁止绕过 TypeScript 类型检查

## 来源

- generated_by_hermes
- source: /Users/douba/Projects/XM/project/WEB-share
