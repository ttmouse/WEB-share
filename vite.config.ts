import { defineConfig, Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

/**
 * Dev 模式下拦截 /fileList.json，实时读取 public/html-files/ 目录返回。
 * 生产构建仍使用 scripts/generate-file-list.js 生成的静态文件。
 */
function dynamicFileList(): Plugin {
  return {
    name: 'dynamic-file-list',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url !== '/fileList.json') return next()

        const dir = path.resolve('public/html-files')
        try {
          const files = fs.readdirSync(dir)
            .filter(f => f.endsWith('.html'))
            .map(f => {
              const stats = fs.statSync(path.join(dir, f))
              return { name: f, ctime: stats.birthtime }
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
    port: 8888,
    open: true
  }
})
