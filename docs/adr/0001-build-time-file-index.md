# ADR-0001: 构建时生成文件索引

## 状态

已接受

## 背景

项目需要展示 `public/` 目录下的所有 HTML 文件列表，供用户浏览和预览。

## 决策

在 `npm run build` 中，通过 `scripts/generate-file-list.js` 在构建时扫描 `public/html-files/` 目录，生成 `public/fileList.json`。

## 后果

- **正面**：开发时无需手动维护文件列表
- **负面**：每次 build 必须运行此脚本，build 速度略慢
- **负面**：`fileList.json` 的 fetch 路径硬编码为 `/fileList.json`，不可配置

## 来源

- generated_by_hermes
