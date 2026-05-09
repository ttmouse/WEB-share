# Context Map

## 任务类型 → 上下文路由

|| 任务类型 | 热 | 温 | 冷 ||
|---------|-----|-----|-----|
| bug-fix | AGENTS.md, CONTEXT-MAP.md | .harness/commands.md, .harness/working-boundaries.md | docs/agents/triage-labels.md |
| feature | AGENTS.md, CONTEXT-MAP.md | .harness/commands.md, .harness/task-workflow.md | docs/agents/ |
| refactor | AGENTS.md, CONTEXT-MAP.md | .harness/working-boundaries.md | docs/agents/ |
| testing | AGENTS.md, CONTEXT-MAP.md | .harness/commands.md | docs/agents/ |
| docs | AGENTS.md, CONTEXT-MAP.md | (minimal) | — |

## 验证命令

```bash
npm run build
```
```bash
npm test
```

## Vite 配置

```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 8888,
    open: true
  }
})

```

## 来源

- generated_by_hermes
