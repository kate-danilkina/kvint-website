// Manual IndexNow notifier for Yandex and Bing (run via `npm run indexnow`).
// Usage:
//   npm run indexnow                              # submits all URLs from public/sitemap.xml
//   npm run indexnow -- /ceny /blog/my-post       # submits specific paths or full https://kvint.agency/... URLs
//   npm run indexnow -- --dry-run                 # prints payload without sending HTTP requests
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const SITE_URL = (process.env.SITE_URL || 'https://kvint.agency').replace(/\/+$/, '')
const SITE_ORIGIN = new URL(SITE_URL).origin
const HOST = new URL(SITE_URL).host

const DEFAULT_KEY_FILE = '89a8d4c86c2b45c9dc0129689f141204.txt'
const ENDPOINTS = [
  'https://yandex.com/indexnow',
  'https://api.indexnow.org/indexnow',
]
const MAX_URLS_PER_BATCH = 10000

function loadKey() {
  if (process.env.INDEXNOW_KEY) {
    return process.env.INDEXNOW_KEY.trim()
  }
  const keyPath = resolve(process.cwd(), 'public', DEFAULT_KEY_FILE)
  if (!existsSync(keyPath)) {
    throw new Error(`IndexNow key file not found: ${keyPath}`)
  }
  return readFileSync(keyPath, 'utf8').trim()
}

function normalizeOwnUrl(input) {
  let parsed
  try {
    parsed = input.startsWith('/')
      ? new URL(input, SITE_ORIGIN)
      : new URL(input)
  } catch {
    throw new Error(`Invalid URL: ${input}`)
  }
  if (parsed.origin !== SITE_ORIGIN) {
    throw new Error(`Refusing external URL (expected ${SITE_ORIGIN}): ${input}`)
  }
  return parsed.toString()
}

function readUrlsFromSitemap() {
  const sitemapPath = resolve(process.cwd(), 'public', 'sitemap.xml')
  if (!existsSync(sitemapPath)) {
    throw new Error(`Sitemap not found at ${sitemapPath}. Run "npm run build" first or pass URLs as arguments.`)
  }
  const xml = readFileSync(sitemapPath, 'utf8')
  const urls = []
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    urls.push(normalizeOwnUrl(m[1].trim()))
  }
  return urls
}

async function submitBatch(endpoint, payload) {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  })
  const body = (await res.text()).trim()
  return { endpoint, status: res.status, ok: res.ok, body }
}

async function main() {
  const args = process.argv.slice(2)
  const dryRun = args.includes('--dry-run')
  const rawTargets = args.filter((a) => !a.startsWith('--'))

  const key = loadKey()
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
    throw new Error('IndexNow key does not match the required format (8-128 alphanumeric/hyphen chars).')
  }
  const keyLocation = `${SITE_ORIGIN}/${key}.txt`

  const rawUrls = rawTargets.length > 0
    ? rawTargets.map(normalizeOwnUrl)
    : readUrlsFromSitemap()

  const urlList = [...new Set(rawUrls)]
  if (urlList.length === 0) {
    console.log('IndexNow: no URLs to submit.')
    return
  }

  for (let i = 0; i < urlList.length; i += MAX_URLS_PER_BATCH) {
    const batch = urlList.slice(i, i + MAX_URLS_PER_BATCH)
    const payload = { host: HOST, key, keyLocation, urlList: batch }

    if (dryRun) {
      console.log(`IndexNow [dry-run]: ${batch.length} URL(s) -> ${ENDPOINTS.join(', ')}`)
      console.log(JSON.stringify(payload, null, 2))
      continue
    }

    let anyFailed = false
    for (const endpoint of ENDPOINTS) {
      try {
        const result = await submitBatch(endpoint, payload)
        console.log(
          `IndexNow -> ${result.endpoint}: HTTP ${result.status} (${batch.length} URLs)${result.body ? ` — ${result.body}` : ''}`,
        )
        if (!result.ok) anyFailed = true
      } catch (err) {
        anyFailed = true
        console.error(`IndexNow -> ${endpoint}: request failed — ${err.message}`)
      }
    }

    if (anyFailed) process.exitCode = 1
  }
}

main().catch((err) => {
  console.error(`IndexNow error: ${err.message}`)
  process.exit(1)
})
