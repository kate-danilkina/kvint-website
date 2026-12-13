const fs = require('node:fs')
const path = require('node:path')
const { execFileSync } = require('node:child_process')

const ROOT = __dirname

/**
 * Extracts per-slug dates (and noindex flags) from a TS data module without compiling TS.
 * Relies on each entry starting with `slug: '...'` followed by its fields (`date`, `updated`, `noindex`).
 */
function parseEntries(relPath) {
  const src = fs.readFileSync(path.join(ROOT, relPath), 'utf8')
  const entries = []
  const slugRe = /\bslug:\s*['"]([^'"]+)['"]/g
  const matches = [...src.matchAll(slugRe)]

  for (let i = 0; i < matches.length; i++) {
    const slug = matches[i][1]
    const start = matches[i].index
    const end = i + 1 < matches.length ? matches[i + 1].index : src.length
    const block = src.slice(start, end)
    const dateMatch = block.match(/\bdate:\s*['"](\d{4}-\d{2}-\d{2})['"]/)
    const updatedMatch = block.match(/\bupdated:\s*['"](\d{4}-\d{2}-\d{2})['"]/)
    const noindex = /\bnoindex:\s*true\b/.test(block)
    entries.push({
      slug,
      lastmod: updatedMatch ? updatedMatch[1] : dateMatch ? dateMatch[1] : undefined,
      noindex,
    })
  }
  return entries
}

function gitLastmod(relPath) {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', relPath], {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : undefined
  } catch {
    return undefined
  }
}

const blogEntries = [
  ...parseEntries('lib/data/blog.ts'),
  ...(fs.existsSync(path.join(ROOT, 'lib/data/blog-wave1.ts')) ? parseEntries('lib/data/blog-wave1.ts') : []),
]
const caseEntries = parseEntries('lib/data/cases.ts')

const noindexBlogPaths = blogEntries
  .filter((e) => e.noindex)
  .map((e) => `/blog/${e.slug}`)

const latestDate = (dates) => {
  const valid = dates.filter(Boolean).sort()
  return valid.length ? valid[valid.length - 1] : undefined
}

const LASTMOD = {}

for (const e of blogEntries) {
  if (!e.noindex && e.lastmod) LASTMOD[`/blog/${e.slug}`] = e.lastmod
}
for (const e of caseEntries) {
  if (e.lastmod) LASTMOD[`/cases/${e.slug}`] = e.lastmod
}

LASTMOD['/blog'] = latestDate(blogEntries.filter((e) => !e.noindex).map((e) => e.lastmod))
LASTMOD['/cases'] = latestDate(caseEntries.map((e) => e.lastmod))

const STATIC_SOURCE_FILES = {
  '/': 'app/page.tsx',
  '/ceny': 'app/ceny/page.tsx',
  '/razbor': 'app/razbor/page.tsx',
  '/videorazbor': 'app/videorazbor/page.tsx',
  '/o-kompanii': 'app/o-kompanii/page.tsx',
  '/kontakty': 'app/kontakty/page.tsx',
  '/ekaterina-danilkina': 'app/ekaterina-danilkina/page.tsx',
  '/kalkulyator-zayavki': 'app/kalkulyator-zayavki/page.tsx',
  '/kalkulyator-okupaemosti': 'app/kalkulyator-okupaemosti/page.tsx',
  '/planirovshchik-byudzheta': 'app/planirovshchik-byudzheta/page.tsx',
  '/uslugi': 'app/uslugi/page.tsx',
  '/otrasli': 'app/otrasli/page.tsx',
}

for (const [route, file] of Object.entries(STATIC_SOURCE_FILES)) {
  const d = gitLastmod(file)
  if (d) LASTMOD[route] = d
}

const landingsLastmod = latestDate([
  gitLastmod('lib/data/landings.ts'),
  gitLastmod('lib/data/landings-services-new.ts'),
]) || '2026-12-13'

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://kvint.agency',
  generateRobotsTxt: false,
  generateIndexSitemap: false,
  autoLastmod: false,
  sitemapSize: 7000,
  exclude: [
    '/llms.txt',
    '/llms-full.txt',
    '/privacy',
    '/soglasie',
    '/cookies',
    '/icon.svg',
    '/opengraph-image',
    '/opengraph-image*',
    '/_next/*',
    '/cases/premium-grey-zone',
    ...noindexBlogPaths,
  ],
  transform: async (_config, loc) => {
    let lastmod = LASTMOD[loc]
    if (!lastmod && (loc.startsWith('/uslugi/') || loc.startsWith('/otrasli/'))) {
      lastmod = landingsLastmod
    }
    const entry = { loc }
    if (lastmod) entry.lastmod = lastmod
    return entry
  },
}
