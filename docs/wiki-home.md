# WEB-share (HTML 预览管理工具)

## 项目简介

WEB-share 是一个内部 HTML 预览管理工具，用于方便地预览和浏览项目中的 HTML 文件。

### 主要功能

- **Build 时自动生成文件列表**：通过 `scripts/generate-file-list.js` 脚本在构建时生成 `/fileList.json`
- **左侧文件列表**：展示所有 HTML 文件，支持搜索过滤
- **右侧预览面板**：使用 iframe 预览选中的 HTML 文件

## 技术栈

| 技术 | 版本 |
|------|------|
| 语言 | TypeScript |
| 框架 | React 18 |
| 构建工具 | Vite 5 |
| 样式 | Tailwind CSS 3 |
| 包管理 | npm |

## 项目结构

```
src/
├── main.tsx              # 入口文件
├── App.tsx               # 根组件
├── components/
│   └── HTMLPreviewManager.tsx   # 核心组件（文件列表 + 预览）
├── jsx-components/       # 外部预览用 JSX 文件
└── data/
    └── cognitionItems.ts
```

## 快速开始

### 开发模式

```bash
npm run dev
# 启动开发服务器：http://localhost:8888
```

### 构建

```bash
npm run build
# 生成 fileList.json → tsc → vite build
# 输出目录：dist/
```

### 预览

```bash
npm run preview
# 预览生产构建（需先运行 build）
```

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

## 关键文件

| 文件 | 说明 |
|------|------|
| `vite.config.ts` | 构建配置 |
| `tailwind.config.js` | 样式配置 |
| `tsconfig.json` | TypeScript 配置 |
| `scripts/generate-file-list.js` | 构建时生成文件列表 |
| `public/fileList.json` | 构建产物（HTML 文件列表） |

## 入口文件

- `src/main.tsx` — React 挂载点
- `src/App.tsx` — 根组件
- `src/components/HTMLPreviewManager.tsx` — 唯一业务组件（文件列表+预览）
- `public/fileList.json` — 构建时生成，存放 HTML 文件列表
