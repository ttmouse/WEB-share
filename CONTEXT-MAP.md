# Context Map

## 任务类型 → 上下文路由

| 任务类型 | 热 | 温 | 冷 |
|---------|-----|-----|-----|
| bug-fix | AGENTS.md, CONTEXT-MAP.md | .harness/commands.md, working-boundaries.md | docs/agents/triage-labels.md |
| feature | AGENTS.md, CONTEXT-MAP.md | .harness/commands.md, task-workflow.md | docs/agents/domain.md |
| refactor | AGENTS.md, CONTEXT-MAP.md | .harness/working-boundaries.md | docs/agents/architecture.md |
| UI/styling | AGENTS.md, CONTEXT-MAP.md | .harness/commands.md, working-boundaries.md | docs/agents/tailwind-conventions.md |
| testing | AGENTS.md, CONTEXT-MAP.md | .harness/commands.md | — |

## 验证命令

```bash
npm run build    # 必须通过
```

## 项目结构

```
src/
├── main.tsx
├── App.tsx
├── components/
│   └── HTMLPreviewManager.tsx   ← 核心组件
├── jsx-components/             ← 产品示意图组件
└── data/
```

## 入口文件

- `src/main.tsx` — React 挂载点
- `src/App.tsx` — 根组件
- `src/components/HTMLPreviewManager.tsx` — 唯一业务组件（文件列表+预览）
- `public/fileList.json` — 构建产物（build 时生成，存放 HTML 文件列表）

## 高风险文件

- `vite.config.ts` — 构建配置
- `tailwind.config.js` — 样式配置
- `tsconfig.json` — TypeScript 配置
- `scripts/generate-file-list.js` — 构建时生成文件列表

## 来源

- generated_by_hermes
- source: /Users/douba/Projects/XM/project/WEB-share
