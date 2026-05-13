import { defineConfig, Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// 标签映射规则：关键词 -> 标签（与 scripts/generate-file-list.js 同步）
const tagRules: { keywords: string[]; tag: string }[] = [
  { keywords: ['skill', 'opencode', 'gitea', 'wiki', 'server', 'guide', 'tutorial', 'doc'], tag: '开发' },
  { keywords: ['ai', 'openagent', 'agent', 'llm', 'gpt', 'grok'], tag: 'AI' },
  { keywords: ['product', '产品', '设计', 'architecture', '架构', 'diagram', '示意图'], tag: '产品' },
  { keywords: ['emergency', '应急', '管理', '治理', '运营', '角色', '层级'], tag: '应急管理' },
  { keywords: ['enterprise', '企业', 'business', '商业化', 'b端', 'g端'], tag: '企业' },
  { keywords: ['dashboard', '报表', '报告', 'report', '数据', '可视化', '图表', 'insights'], tag: '数据展示' },
  { keywords: ['demo', '示例', 'showcase', 'preview'], tag: '示例' },
  { keywords: ['tax', '财税', 'invoice', '会计', 'financial'], tag: '财税' },
  { keywords: ['recruit', '招聘', 'linkedin', 'talent'], tag: '招聘' },
  { keywords: ['interactive', '交互', 'article', '文章', '内容'], tag: '内容' },
]

function generateTags(fileName: string): string[] {
  const tags = new Set<string>()
  const lowerName = fileName.toLowerCase()
  for (const rule of tagRules) {
    for (const keyword of rule.keywords) {
      if (lowerName.includes(keyword.toLowerCase())) {
        tags.add(rule.tag)
        break
      }
    }
  }
  if (tags.size === 0) tags.add('其他')
  return Array.from(tags)
}

/**
 * Dev 模式下拦截 /fileList.json，实时读取 public/html-files/ 目录返回。
 * 生产构建仍使用 scripts/generate-file-list.js 生成的静态文件。
 */
function dynamicFileList(): Plugin {
  return {
    name: 'dynamic-file-list',
    configureServer(server) {
      server.middlewares.use('/fileList.json', (_req, res) => {
        const dir = path.resolve('public/html-files')
        try {
          const files = fs.readdirSync(dir)
            .filter(f => f.endsWith('.html'))
            .map(f => {
              const stats = fs.statSync(path.join(dir, f))
              return { name: f, ctime: stats.birthtime, tags: generateTags(f) }
            })
            .sort((a, b) => new Date(b.ctime).getTime() - new Date(a.ctime).getTime())

          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(files))
        } catch {
          res.statusCode = 500
          res.end(JSON.stringify([]))
        }
      })
    }
  }
}

export default defineConfig({
  plugins: [react(), dynamicFileList()],
  server: {
    port: 42069,
    open: true
  }
})
