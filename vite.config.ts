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
 * Dev 模式下动态服务 public/html-files/ 目录的文件。
 *
 * 同时处理两类请求：
 *   1. /fileList.json         —— 实时读取目录，动态生成文件列表
 *   2. /html-files/*          —— 实时读取文件内容，绕过 Vite 启动缓存
 *
 * 这样设计确保「列表能看到」和「点击能预览」使用同一套实时读取策略，
 * 新增/修改文件后无需重启 dev server。
 */
function dynamicFileList(): Plugin {
  return {
    name: 'dynamic-file-list',
    configureServer(server) {
      const htmlDir = path.resolve('public/html-files')

      // —— (1) 文件列表 API ——
      server.middlewares.use('/fileList.json', (_req, res) => {
        try {
          const files = fs.readdirSync(htmlDir)
            .filter(f => f.endsWith('.html'))
            .map(f => {
              const stats = fs.statSync(path.join(htmlDir, f))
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

      // —— (2) 预览文件服务 ——
      // 绕过 Vite 启动时对 public/ 的静态缓存，每次请求实时读盘
      server.middlewares.use((req, res, next) => {
        if (!req.url || !req.url.startsWith('/html-files/')) {
          return next()
        }

        const fileName = req.url.replace('/html-files/', '')
        // 防止目录遍历攻击
        const safePath = path.resolve(htmlDir, fileName)
        if (!safePath.startsWith(htmlDir)) {
          res.statusCode = 403
          res.end('Forbidden')
          return
        }

        try {
          if (fs.existsSync(safePath) && fs.statSync(safePath).isFile()) {
            const ext = path.extname(fileName).toLowerCase()
            const mime: Record<string, string> = {
              '.html': 'text/html;charset=utf-8',
              '.jsx':  'text/plain;charset=utf-8',
            }
            res.setHeader('Content-Type', mime[ext] || 'application/octet-stream')
            res.end(fs.readFileSync(safePath))
          } else {
            next()
          }
        } catch {
          next()
        }
      })
    }
  }
}

export default defineConfig({
  // GitHub Pages 部署时使用相对路径
  base: './',
  plugins: [react(), dynamicFileList()],
  server: {
    port: 42069,
    open: true
  },
  preview: {
    port: 4173
  }
})
