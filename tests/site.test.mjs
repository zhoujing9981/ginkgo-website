import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { preview } from 'vite'

const pages = [
  ['/', 'Data Science with an Engineering Mindset.'],
  ['/industries', 'Infrastructure Industries and Planning Challenges'],
  ['/capabilities', 'Consulting Capabilities'],
  ['/infrastructure-machine-learning', 'Why Infrastructure Machine Learning Is Different'],
  ['/philosophy', 'Engineering Philosophy'],
  ['/insights', 'Technical Insights'],
  ['/lab', 'Ginkgo AI Lab'],
  ['/about', 'Ginkgo Lab LLC'],
  ['/contact', 'Let’s discuss your infrastructure and analytical challenges.'],
]

let server
let origin
before(async () => {
  if (process.env.TEST_SITE_ORIGIN) {
    origin = process.env.TEST_SITE_ORIGIN
    return
  }
  server = await preview({ preview: { host: '127.0.0.1', port: 0 }, logLevel: 'warn' })
  origin = `http://127.0.0.1:${server.httpServer.address().port}`
})
after(async () => { await server?.close() })

const get = (path, options) => fetch(new URL(path, origin), options)

test('public routes serve distinct, prerendered, indexable documents', async () => {
  const titles = new Set()
  for (const [path, heading] of pages) {
    const response = await get(path)
    assert.equal(response.status, 200, path)
    assert.match(response.headers.get('content-type'), /text\/html/)
    assert.match(response.headers.get('content-security-policy'), /frame-ancestors 'none'/)
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff')
    const html = await response.text()
    assert.ok(html.includes(`<h1>${heading}</h1>`), path)
    assert.ok(html.includes('class="tile-image"'), path)
    assert.doesNotMatch(html, /<table[ >]/)
    assert.ok(html.includes('<meta name="description"'))
    assert.ok(html.includes('<meta property="og:title"'))
    titles.add(html.match(/<title>(.*?)<\/title>/)?.[1])
  }
  assert.equal(titles.size, pages.length)
})

test('home content and navigation identify the cross-sector experience and core feature', async () => {
  const html = await (await get('/')).text()
  const main = html.split("<main")[1].split("</main>")[0]
  assert.equal(main.match(/<section\b/g)?.length, 3)
  assert.doesNotMatch(main, /Different Networks|Shared Engineering Challenges/)
  assert.match(main, /decision an engineer has to make/)
  assert.match(main, /other infrastructure systems/)
  assert.match(main, /freight terminal/)
  for (const content of ['Railway Networks', 'Electric Power Grids', 'Water Systems', 'GIS &amp; Spatial Analytics', 'SCADA &amp; Operational Data Analytics', 'Geocoding &amp; Spatial Data Integration', 'Graph-Based Machine Learning']) assert.ok(html.includes(content), content)
  assert.ok(html.includes('href="/infrastructure-machine-learning"'))
  assert.ok(html.includes('Synthetic data'))
})

test('homepage pairs each audience with a question and a working industry anchor', async () => {
  const home = await (await get('/')).text()
  const industries = await (await get('/industries')).text()
  const list = home.split('id="who-we-serve"')[1].split('</section>')[0]
  const methods = home.split('class="method-links"')[1].split('</nav>')[0]
  assert.doesNotMatch(methods, /<img/)
  assert.equal(methods.match(/href="\/infrastructure-machine-learning#/g)?.length, 4)
  assert.equal(list.match(/<img /g)?.length, 5)
  const links = [...list.matchAll(/href="\/industries#([a-z-]+)">(?:<div class="tile-image"><img [^>]+><\/div>)?<span class="tile-label">[^<]+<\/span><h3>[^<]+\?/g)]
  assert.equal(new Set(links.map((match) => match[1])).size, 7)
  for (const [, id] of links) assert.ok(industries.includes(`id="${id}"`), id)
})

test('industry anchors, synthetic feature chart, and planned application status are present', async () => {
  const industries = await (await get('/industries')).text()
  for (const id of ['water-districts', 'municipalities', 'transportation', 'natural-gas', 'engineering']) assert.ok(industries.includes(`id="${id}"`))
  const feature = await (await get('/infrastructure-machine-learning')).text()
  for (const label of ['Comparing Machine Learning Contexts', 'Extreme event', 'Synthetic data', 'Forecast bias', 'Prediction interval coverage']) assert.ok(feature.includes(label))
  const lab = await (await get('/lab')).text()
  assert.match(lab, /Forecast Evaluation Tool/)
  assert.doesNotMatch(lab, /Try Now|Launch Tool/)
})

test('unknown pages return a branded HTTP 404 and trailing slashes normalize', async () => {
  const response = await get('/not-a-page')
  assert.equal(response.status, 404)
  assert.match(await response.text(), /<h1>Page Not Found<\/h1>/)
  const redirect = await get('/industries/', { redirect: 'manual' })
  assert.equal(redirect.status, 307)
  assert.equal(new URL(redirect.headers.get('location'), origin).pathname, '/industries')
})

test('health API returns JSON, and rejects unsupported methods', async () => {
  const health = await get('/api/health', { headers: { Accept: 'text/html' } })
  assert.equal(health.status, 200)
  assert.equal(health.headers.get('cache-control'), 'no-store')
  assert.deepEqual(await health.json(), { status: 'ok', service: 'ginkgo-website' })
  const invalid = await get('/api/health', { method: 'POST' })
  assert.equal(invalid.status, 405)
  assert.equal(invalid.headers.get('allow'), 'GET')
  assert.deepEqual(await invalid.json(), { error: 'Method not allowed' })
})

test('unknown API paths never fall through to HTML', async () => {
  for (const path of ['/api', '/api/', '/api/unknown', '/api/health/']) {
    const response = await get(path, { headers: { Accept: 'text/html', 'Sec-Fetch-Mode': 'navigate' } })
    assert.equal(response.status, 404, path)
    assert.match(response.headers.get('content-type'), /application\/json/)
    assert.deepEqual(await response.json(), { error: 'Not found' })
  }
})

test('discovery files use only the configured public origin', async () => {
  const robots = await get('/robots.txt')
  assert.equal(robots.status, 200)
  const robotsText = await robots.text()
  const originLine = robotsText.match(/^Sitemap: (https:\/\/[^\s]+)$/m)?.[1]
  const home = await (await get('/')).text()
  const sitemap = await get('/sitemap.xml')
  if (originLine) {
    assert.equal(sitemap.status, 200)
    const publicOrigin = new URL(originLine).origin
    const xml = await sitemap.text()
    for (const [path] of pages) assert.ok(xml.includes(`<loc>${new URL(path, publicOrigin).href}</loc>`))
    assert.ok(home.includes(`rel="canonical" href="${publicOrigin}/"`))
  } else {
    assert.equal(sitemap.status, 404)
    assert.doesNotMatch(home, /rel="canonical"/)
  }
})
