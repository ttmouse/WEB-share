# WEB-share (html-preview-manager)

## 项目概述

内部 HTML 预览管理工具。用于：
- Build 时生成文件列表（`scripts/generate-file-list.js` → `/fileList.json`）
- 左侧列表展示所有 HTML 文件，支持搜索
- 右侧 iframe 预览选中文件

**入口**：`src/main.tsx` → `src/App.tsx` → `HTMLPreviewManager`

## 技术栈

- **语言**: TypeScript
- **框架**: React 18
- **构建工具**: Vite 5 + tsc
- **样式**: Tailwind CSS 3
- **包管理**: npm

## 主要模块

```
src/
├── main.tsx              # 入口
├── App.tsx               # 根组件
├── components/
│   └── HTMLPreviewManager.tsx   # 核心组件（文件列表 + 预览）
├── jsx-components/       # 页面级组件（产品架构示意图等）
│   ├── ai_product_paradigm_shift_principles.tsx
│   ├── 应急管理产品架构交互示意图.tsx
│   └── 应急管理业务层级关系与运营角色页面.tsx
└── data/
    └── cognitionItems.ts
```

## 构建命令

```bash
npm run dev      # 开发服务器（端口 8888）
npm run build    # 生成 fileList.json → tsc → vite build
npm run preview  # 预览生产构建
```

## 上下文

- 热：AGENTS.md（此文件）、CONTEXT-MAP.md
- 温：.harness/commands.md、.harness/task-workflow.md、.harness/working-boundaries.md
- 冷：docs/agents/、docs/adr/

## 来源

- generated_by_hermes
- generated_at: 2026-05-10T01:50:00Z
- source: /Users/douba/Projects/XM/project/WEB-share
- confidence: high
