# Context

## 项目级上下文

此文件包含所有其他上下文文件未覆盖的项目级信息。

## 项目结构

- **项目类型**：单页应用（SPA）
- **构建产物**：`dist/` 目录，包含 `index.html` + static assets
- **开发服务器**：Vite Dev Server（端口 8888）

## 状态管理

- React useState/useMemo/useEffect
- 无 Redux/Zustand 等状态库
- 组件内部管理状态

## 页面结构

```
/ (根路径)
├── 左侧面板（w-80）：文件列表
│   ├── 标题栏（蓝色背景）
│   ├── 搜索框（text input）
│   └── 文件列表（可滚动）
└── 右侧面板：iframe 预览
```

## 数据流

```
fileList.json（build 时生成）
  ↓ fetch('/fileList.json')
HTMLPreviewManager.tsx (useState: allFiles, selectedFile, searchTerm)
  ↓ filteredFiles (useMemo)
文件列表渲染
  ↓ 选择文件
iframe src → 预览
```

## 关键实现细节

- 文件列表由 `scripts/generate-file-list.js` 在 build 时生成到 `public/fileList.json`
- iframe 通过 `src={selectedFile}` 渲染 HTML
- 搜索是客户端过滤（`filter` + `includes`），无需请求

## 来源

- generated_by_hermes
- source: src/components/HTMLPreviewManager.tsx
