/* eslint-disable no-console */
// Prerender every page listed in public/sitemap.xml to static HTML, so search
// engines and link previews get the full page text without running JavaScript.
//
// Runs after `vue-cli-service build`: it serves dist/, opens each page in a
// headless Chrome or Edge, and saves the rendered HTML:
//   /        -> dist/index.html
//   /ouders  -> dist/ouders.html   (Firebase serves it at /ouders via cleanUrls)
// The unrendered app shell is kept as dist/404.html, which Firebase serves with
// a real 404 status for unknown URLs; the app then shows "Pagina niet gevonden".
//
// To add a page: add its route in src/router/index.js AND its URL in
// public/sitemap.xml. A page missing from the sitemap is not prerendered and
// will return 404.

const fs = require('fs')
const http = require('http')
const path = require('path')
const puppeteer = require('puppeteer-core')

const DIST = path.resolve(__dirname, '..', 'dist')
const PORT = 5055

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain',
  '.xml': 'application/xml'
}

// Browsers to try, in order, when PUPPETEER_EXECUTABLE_PATH is not set.
const BROWSERS = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/usr/bin/microsoft-edge',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
]

function findBrowser () {
  const fromEnv = process.env.PUPPETEER_EXECUTABLE_PATH
  if (fromEnv) return fromEnv
  const found = BROWSERS.find(p => fs.existsSync(p))
  if (!found) {
    throw new Error(
      'No Chrome or Edge found to prerender with. Install one, or set ' +
      'PUPPETEER_EXECUTABLE_PATH to a Chromium-based browser.'
    )
  }
  return found
}

function routesFromSitemap () {
  const xml = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8')
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
  return locs.map(loc => new URL(loc).pathname.replace(/\/$/, '') || '/')
}

// Serve dist/ like Firebase does before prerendering: files as-is, every
// other path gets the app shell.
function startServer (shell) {
  const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent(req.url.split('?')[0])
    const file = path.join(DIST, urlPath)
    if (file.startsWith(DIST) && fs.existsSync(file) && fs.statSync(file).isFile()) {
      res.setHeader('Content-Type', TYPES[path.extname(file)] || 'application/octet-stream')
      res.end(fs.readFileSync(file))
    } else {
      res.setHeader('Content-Type', TYPES['.html'])
      res.end(shell)
    }
  })
  return new Promise(resolve => server.listen(PORT, () => resolve(server)))
}

function outputFile (route) {
  return route === '/' ? path.join(DIST, 'index.html') : path.join(DIST, route.slice(1) + '.html')
}

async function main () {
  const shell = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')
  const routes = routesFromSitemap()
  const server = await startServer(shell)
  const browser = await puppeteer.launch({
    executablePath: findBrowser(),
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage']
  })

  const pages = {}
  try {
    for (const route of routes) {
      const page = await browser.newPage()
      await page.setBypassServiceWorker(true)
      await page.setViewport({ width: 1280, height: 800 })
      // Only load our own files: skip Google Maps and other embeds.
      await page.setRequestInterception(true)
      page.on('request', r => (r.url().startsWith(`http://localhost:${PORT}/`) ? r.continue() : r.abort()))

      await page.goto(`http://localhost:${PORT}${route}`, { waitUntil: 'networkidle0', timeout: 30000 })
      await page.waitForSelector('#app main', { timeout: 15000 })

      const html = await page.evaluate(() => {
        // Don't keep the preload the inline script in <head> adds at runtime;
        // the script adds it again when the page loads.
        document.querySelectorAll('link[rel="preload"][as="image"]').forEach(l => l.remove())
        // The text is now visible before the app runs, so preload the fonts
        // this page uses; otherwise the text jumps when they arrive.
        const fonts = performance.getEntriesByType('resource')
          .map(e => new URL(e.name).pathname)
          .filter(p => p.endsWith('.woff2'))
        for (const href of [...new Set(fonts)]) {
          const link = document.createElement('link')
          link.rel = 'preload'
          link.as = 'font'
          link.type = 'font/woff2'
          link.href = href
          link.crossOrigin = 'anonymous'
          document.head.insertBefore(link, document.head.querySelector('link[rel="stylesheet"]'))
        }
        return '<!DOCTYPE html>\n' + document.documentElement.outerHTML
      })
      if (html.includes('Pagina niet gevonden')) {
        throw new Error(`${route} rendered the 404 page: is it in src/router/index.js?`)
      }
      pages[route] = html
      await page.close()
    }
  } finally {
    await browser.close()
    server.close()
  }

  // Write only after every page rendered, so a failure leaves dist/ untouched.
  fs.writeFileSync(path.join(DIST, '404.html'), shell)
  for (const [route, html] of Object.entries(pages)) {
    fs.writeFileSync(outputFile(route), html)
    console.log(`  prerendered ${route} -> ${path.relative(DIST, outputFile(route))}`)
  }
}

main().catch(err => {
  console.error('Prerendering failed:', err.message)
  process.exit(1)
})
