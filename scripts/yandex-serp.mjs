#!/usr/bin/env node
// Yandex Cloud Search API v2 — Live Yandex SERP & site: index checker.
// Uses WORDSTAT_API_KEY and YC_FOLDER_ID from .env.local (or process.env).
//
// Usage:
//   node scripts/yandex-serp.mjs index [--domain kvint.agency] [--pages 3] [--out file.json]
//   node scripts/yandex-serp.mjs check "geo продвижение" [--domain kvint.agency] [--region 225] [--top 50]
//   node scripts/yandex-serp.mjs audit [--out reports/seo-weekly/serp-latest.json]

import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadEnvLocal } from './wordstat.mjs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = resolve(__dirname, '..')
const SEARCH_URL = 'https://searchapi.api.cloud.yandex.net/v2/web/search'

const DEFAULT_QUERIES = [
  // Brand
  'агентство квинт',
  'маркетинговое агентство квинт',
  'kvint agency',
  // GEO / AI
  'geo продвижение',
  'geo продвижение сайта',
  'продвижение в нейросетях',
  'geo продвижение заказать',
  'geo агентство',
  // Commercial core
  'промышленный маркетинг',
  'маркетинговое агентство для b2b',
  'b2b маркетинговое агентство',
  'услуги маркетингового агентства',
  'аутсорсинг маркетинга',
  'маркетинговая стратегия для b2b',
  'стоимость маркетинга для b2b',
  'настройка яндекс директ цена',
  'стоимость яндекс директ в месяц',
  'продвижение на яндекс картах цена',
  // Verticals
  'реклама бухгалтерских услуг',
  'маркетинг для it',
  'продвижение it компании',
  'маркетинг для hr',
  'маркетинг для производства',
  // Sprint 4 target blog clusters (top competitors + baseline)
  'контекстная реклама',
  'отзывы на яндекс картах',
  'счетчик яндекс метрика',
  'crm для бизнеса',
]

function getCredentials() {
  loadEnvLocal()
  const apiKey = process.env.WORDSTAT_API_KEY?.trim()
  const folderId = process.env.YC_FOLDER_ID?.trim()
  if (!apiKey) throw new Error('WORDSTAT_API_KEY is not set in .env.local or environment')
  if (!folderId) throw new Error('YC_FOLDER_ID is not set in .env.local or environment')
  return { apiKey, folderId }
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms))
}

function stripXmlTags(str) {
  return String(str || '')
    .replace(/<hlword>/g, '')
    .replace(/<\/hlword>/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

function parseSearchXml(xml) {
  const foundMatch = xml.match(/<found priority="all">(\d+)<\/found>/)
  const totalFound = foundMatch ? Number(foundMatch[1]) : 0
  const docs = []
  const groupRegex = /<group>([\s\S]*?)<\/group>/g
  let gm
  while ((gm = groupRegex.exec(xml)) !== null) {
    const g = gm[1]
    const urlM = g.match(/<url>([\s\S]*?)<\/url>/)
    const domainM = g.match(/<domain>([\s\S]*?)<\/domain>/)
    const titleM = g.match(/<title>([\s\S]*?)<\/title>/)
    const headlineM = g.match(/<headline>([\s\S]*?)<\/headline>/)
    const passages = []
    const pRegex = /<passage>([\s\S]*?)<\/passage>/g
    let pm
    while ((pm = pRegex.exec(g)) !== null) {
      passages.push(stripXmlTags(pm[1]))
    }
    if (urlM) {
      docs.push({
        pos: docs.length + 1,
        url: stripXmlTags(urlM[1]),
        domain: domainM ? stripXmlTags(domainM[1]) : '',
        title: titleM ? stripXmlTags(titleM[1]) : '',
        snippet: headlineM ? stripXmlTags(headlineM[1]) : passages.join(' ... '),
      })
    }
  }
  return { totalFound, docs }
}

export async function yandexWebSearch(
  queryText,
  { page = 0, groupsOnPage = 50, region = '225', retries = 2 } = {},
) {
  const { apiKey, folderId } = getCredentials()
  const body = {
    query: {
      searchType: 'SEARCH_TYPE_RU',
      queryText,
      page: String(page),
    },
    folderId,
    region: String(region),
    responseFormat: 'FORMAT_XML',
    groupSpec: {
      groupMode: 'GROUP_MODE_DEEP',
      groupsOnPage: Number(groupsOnPage),
      docsInGroup: 1,
    },
  }
  // For site: queries use FLAT mode so every URL on the domain is returned
  if (/^site:/i.test(queryText.trim())) {
    body.groupSpec.groupMode = 'GROUP_MODE_FLAT'
  }

  for (let attempt = 0; attempt <= retries; attempt++) {
    const res = await fetch(SEARCH_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Api-Key ${apiKey}`,
      },
      body: JSON.stringify(body),
    })

    const text = await res.text()
    let data
    try {
      data = text ? JSON.parse(text) : {}
    } catch {
      data = { raw: text }
    }

    if (res.ok && data.rawData) {
      const xml = Buffer.from(data.rawData, 'base64').toString('utf8')
      return parseSearchXml(xml)
    }

    if ((res.status === 429 || res.status >= 500) && attempt < retries) {
      await sleep(1500 * (attempt + 1))
      continue
    }

    const msg = data?.message || data?.error || text || res.statusText
    throw new Error(`Yandex Search API failed (${res.status}): ${msg}`)
  }
}

export async function checkIndexedUrls(domain = 'kvint.agency', { maxPages = 3, delayMs = 350 } = {}) {
  const seen = new Map()
  let totalFound = 0
  for (let p = 0; p < maxPages; p++) {
    const res = await yandexWebSearch(`site:${domain}`, { page: p, groupsOnPage: 50 })
    if (p === 0) totalFound = res.totalFound
    if (!res.docs.length) break
    for (const d of res.docs) {
      if (!seen.has(d.url)) seen.set(d.url, d)
    }
    if (res.docs.length < 50) break
    await sleep(delayMs)
  }
  return { domain, totalFound, indexedCount: seen.size, urls: Array.from(seen.values()) }
}

function parseArgs(argv) {
  const positional = []
  const flags = {}
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a.startsWith('--')) {
      const key = a.slice(2)
      const next = argv[i + 1]
      if (!next || next.startsWith('--')) {
        flags[key] = true
      } else {
        flags[key] = next
        i++
      }
    } else {
      positional.push(a)
    }
  }
  return { positional, flags }
}

async function main() {
  const { positional, flags } = parseArgs(process.argv.slice(2))
  const [cmd, arg] = positional
  const domain = flags.domain || 'kvint.agency'
  const region = flags.region || '225'
  const delayMs = flags.delay ? Number(flags.delay) : 350

  if (!cmd || cmd === 'help' || flags.help) {
    console.log(`Usage:
  node scripts/yandex-serp.mjs index [--domain kvint.agency] [--pages 3] [--out file.json]
  node scripts/yandex-serp.mjs check "<query>" [--domain kvint.agency] [--region 225] [--top 50]
  node scripts/yandex-serp.mjs audit [--region 225] [--out file.json]`)
    return
  }

  let output
  if (cmd === 'index') {
    const idx = await checkIndexedUrls(domain, { maxPages: Number(flags.pages || 3), delayMs })
    // Compare against local public/sitemap.xml if present
    let sitemapUrls = []
    const smPath = resolve(ROOT_DIR, 'public/sitemap.xml')
    if (existsSync(smPath)) {
      const sm = readFileSync(smPath, 'utf8')
      sitemapUrls = [...sm.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim())
    }
    const indexedSet = new Set(idx.urls.map((u) => u.url.replace(/\/$/, '')))
    const missingFromIndex = sitemapUrls.filter((u) => !indexedSet.has(u.replace(/\/$/, '')))
    output = { ...idx, sitemapCount: sitemapUrls.length, missingFromIndex }
    console.log(`Yandex site:${domain} -> found=${idx.totalFound}, returned=${idx.indexedCount}, sitemap=${sitemapUrls.length}, missing=${missingFromIndex.length}`)
    if (missingFromIndex.length) {
      console.log('Missing from Yandex index:')
      for (const u of missingFromIndex) console.log(`  - ${u}`)
    }
  } else if (cmd === 'check') {
    if (!arg) throw new Error('Missing <query> for check')
    const res = await yandexWebSearch(arg, { groupsOnPage: Number(flags.top || 50), region })
    const match = res.docs.find((d) => d.domain.includes(domain) || d.url.includes(domain))
    output = {
      query: arg,
      region,
      totalFound: res.totalFound,
      rank: match ? match.pos : null,
      matchedUrl: match ? match.url : null,
      top10: res.docs.slice(0, 10),
    }
    console.log(`Query: "${arg}" | rank: ${output.rank ?? 'not in top-' + res.docs.length} | matched: ${output.matchedUrl ?? '—'}`)
    for (const d of res.docs.slice(0, 5)) {
      console.log(`  #${d.pos} [${d.domain}] ${d.title} -> ${d.url}`)
    }
  } else if (cmd === 'audit') {
    const idx = await checkIndexedUrls(domain, { maxPages: 3, delayMs })
    let sitemapUrls = []
    const smPath = resolve(ROOT_DIR, 'public/sitemap.xml')
    if (existsSync(smPath)) {
      const sm = readFileSync(smPath, 'utf8')
      sitemapUrls = [...sm.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim())
    }
    const indexedSet = new Set(idx.urls.map((u) => u.url.replace(/\/$/, '')))
    const missingFromIndex = sitemapUrls.filter((u) => !indexedSet.has(u.replace(/\/$/, '')))

    const queries = flags.file
      ? readFileSync(resolve(flags.file), 'utf8').split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))
      : DEFAULT_QUERIES

    const results = []
    for (let i = 0; i < queries.length; i++) {
      const q = queries[i]
      await sleep(delayMs)
      const res = await yandexWebSearch(q, { groupsOnPage: 50, region })
      const match = res.docs.find((d) => d.domain.includes(domain) || d.url.includes(domain))
      const row = {
        query: q,
        rank: match ? match.pos : null,
        matchedUrl: match ? match.url : null,
        totalFound: res.totalFound,
        top5: res.docs.slice(0, 5).map((d) => ({ pos: d.pos, domain: d.domain, title: d.title, url: d.url })),
      }
      results.push(row)
      console.log(`[${String(i + 1).padStart(2)}/${queries.length}] rank=${String(row.rank ?? '—').padStart(3)} | ${q}${row.matchedUrl ? ' -> ' + row.matchedUrl : ''}`)
    }

    output = {
      generatedAt: new Date().toISOString(),
      domain,
      region,
      index: {
        totalFound: idx.totalFound,
        indexedCount: idx.indexedCount,
        sitemapCount: sitemapUrls.length,
        indexedUrls: idx.urls.map((u) => u.url),
        missingFromIndex,
      },
      queries: results,
    }
  } else {
    throw new Error(`Unknown command: ${cmd}`)
  }

  if (flags.out) {
    writeFileSync(resolve(flags.out), JSON.stringify(output, null, 2) + '\n', 'utf8')
    console.log(`Saved to ${flags.out}`)
  }
}

const isCli =
  process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)

if (isCli) {
  main().catch((err) => {
    console.error(err.message)
    process.exit(1)
  })
}
