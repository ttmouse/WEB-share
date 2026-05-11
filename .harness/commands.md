# Commands

## Dev

```bash
npm run dev
# = node scripts/generate-file-list.js && vite
# 开发服务器：http://localhost:8888
```

## Build

```bash
npm run build
# = node scripts/generate-file-list.js && tsc && vite build
# 输出目录：dist/
```

## Preview

```bash
npm run preview
# 预览生产构建（先运行 build）
```

## 来源

- generated_by_hermes
- source: package.json scripts
- note: TypeCheck 已整合进 build（`tsc` 在 build 时执行）
