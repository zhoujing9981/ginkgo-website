import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { build, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const client = resolve('dist/client')
const server = resolve('dist-ssr')
const template = await readFile(resolve(client, 'index.html'), 'utf8')
const env = loadEnv('production', process.cwd(), 'SITE_ORIGIN')
const origin = env.SITE_ORIGIN ? new URL(env.SITE_ORIGIN) : undefined
if (origin && (origin.protocol !== 'https:' || origin.pathname !== '/' || origin.username || origin.password || origin.search || origin.hash)) {
  throw new Error('SITE_ORIGIN must be the verified HTTPS site origin without a path or credentials.')
}

await build({
  configFile: false,
  plugins: [react()],
  publicDir: false,
  logLevel: 'warn',
  build: { ssr: 'src/prerender.tsx', outDir: server, emptyOutDir: true },
})
const { documents, renderPage } = await import(pathToFileURL(resolve(server, 'prerender.js')).href)
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const published = []
for (const { path, title, description } of documents) {
  const is404 = path === '/404'
  if (!/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(path)) throw new Error(`Invalid public route: ${path}`)
  if (!is404 && published.includes(path)) throw new Error(`Duplicate public route: ${path}`)
  if (!is404) published.push(path)
  const canonical = origin && !is404 ? new URL(path, origin).href : ''
  const meta = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}">`,
    `<meta property="og:title" content="${escape(title)}">`,
    `<meta property="og:description" content="${escape(description)}">`,
    `<meta property="og:type" content="${path.startsWith('/insights/') ? 'article' : 'website'}">`,
    '<meta property="og:site_name" content="Ginkgo Lab LLC">',
    is404 ? '<meta name="robots" content="noindex">' : '',
    canonical ? `<link rel="canonical" href="${escape(canonical)}"><meta property="og:url" content="${escape(canonical)}"><meta property="og:image" content="${escape(new URL('/images/brand/Ginkgo-lab-logo.png', origin).href)}">` : '',
    path === '/' ? `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Organization', name: 'Ginkgo Lab LLC',
      ...(origin ? { url: origin.href, logo: new URL('/images/brand/Ginkgo-lab-logo.png', origin).href } : {}),
    }).replaceAll('<', '\\u003c')}</script>` : '',
  ].filter(Boolean).join('\n')
  const file = path === '/' ? 'index.html' : `${path.slice(1)}.html`
  const target = resolve(client, file)
  if (path.lastIndexOf('/') > 0) {
    await mkdir(resolve(target, '..'), { recursive: true })
  }
  await writeFile(target, template
    .replace('<title>Ginkgo Lab LLC</title>', () => meta)
    .replace('<div id="root"></div>', () => `<div id="root">${renderPage(path)}</div>`))
}

await mkdir(resolve(client, 'licenses'), { recursive: true })
await Promise.all([
  copyFile('node_modules/@fontsource-variable/inter/LICENSE', resolve(client, 'licenses/inter.txt')),
  copyFile('node_modules/@fontsource/ibm-plex-mono/LICENSE', resolve(client, 'licenses/ibm-plex-mono.txt')),
])

await writeFile(resolve(client, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n${origin ? `Sitemap: ${new URL('/sitemap.xml', origin).href}\n` : ''}`)
if (origin) {
  const urls = published.map((path) => `  <url><loc>${escape(new URL(path, origin).href)}</loc></url>`).join('\n')
  await writeFile(resolve(client, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
}
console.log(`Prerendered ${published.length} public pages and the 404 page.`)
