# WEB-share 项目百科

## 项目简介

WEB-share 是一个内部 HTML 预览管理工具，用于方便地预览和浏览各类 HTML 文档和页面。

### 主要功能

- **文件列表展示**：左侧面板展示所有可用的 HTML 文件，支持搜索过滤
- **即时预览**：右侧 iframe 实时预览选中的 HTML 文件
- **便捷管理**：Build 时自动生成文件列表，无需手动维护

### 技术栈

- React 18 + TypeScript
- Vite 5 构建工具
- Tailwind CSS 3 样式

## 快速开始

### 开发环境

```bash
# 安装依赖
npm install

# 启动开发服务器 (端口 8888)
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 项目结构

```
src/
├── main.tsx              # React 入口
├── App.tsx               # 根组件
├── components/
│   └── HTMLPreviewManager.tsx   # 核心组件
├── jsx-components/       # 外部预览用 JSX 文件
└── data/
    └── cognitionItems.ts
```

## 添加新页面

将 HTML 文件放入 `public/html-files/` 目录，构建时自动会生成文件列表。

## 相关链接

- [Gitea 百科](./Gitea百科.md) - Gitea 自托管 Git 服务完整指南
