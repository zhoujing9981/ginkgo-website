import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { cloudflare } from '@cloudflare/vite-plugin'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { resolvePage } from './src/content/routing.ts'

export default defineConfig({
  plugins: [
    {
      name: 'ginkgo-dev-pages',
      apply: 'serve',
      configureServer(server) {
        server.middlewares.use(async (request, response, next) => {
          const url = new URL(request.url ?? '/', 'http://localhost')
          if (request.method !== 'GET' || !request.headers.accept?.includes('text/html') ||
            url.pathname === '/api' || url.pathname.startsWith('/api/') || url.pathname.includes('.')) {
            return next()
          }
          try {
            const template = await readFile(resolve(server.config.root, 'index.html'), 'utf8')
            const html = await server.transformIndexHtml(url.pathname, template)
            response.statusCode = resolvePage(url.pathname).path === '/404' ? 404 : 200
            response.setHeader('Content-Type', 'text/html; charset=utf-8')
            response.end(html)
          } catch (error) {
            next(error)
          }
        })
      },
    },
    react(),
    cloudflare(),
  ],
})
