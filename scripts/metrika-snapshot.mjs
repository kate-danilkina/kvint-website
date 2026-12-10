// Yandex Metrika 30-day snapshot script (run via `npm run metrika`).
// Reads YANDEX_METRIKA_TOKEN and NEXT_PUBLIC_YM_ID (default 109826277) from process.env or .env.local.
// Usage:
//   npm run metrika                   # 30-day markdown-friendly summary
//   npm run metrika -- --days=14      # custom window (1..365 days)
//   npm run metrika -- --json         # raw JSON output
//   npm run metrika -- --dry-run      # prints request plan without network calls
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const DEFAULT_COUNTER_ID = '109826277'
const STAT_API = 'https://api-metrika.yandex.net/stat/v1/data'
const MGMT_API = 'https://api-metrika.yandex.net/management/v1'
const MAX_GOALS_PER_QUERY = 8 // 2 metrics per goal => 16 metrics (within Metrika's 20-metric limit)

function loadDotEnvLocal() {
  const envPath = resolve(process.cwd(), '.env.local')
  if (!existsSync(envPath)) return {}
  const parsed = {}
  const lines = readFileSync(envPath, 'utf8').split(/\r?\n/)
  for (const raw of lines) {
    const line = raw.trim()
    if (!line || line.startsWith('#')) continue
    const eq = line.indexOf('=')
    if (eq <= 0) continue
    const key = line.slice(0, eq).trim()
    let val = line.slice(eq + 1).trim()
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1)
    }
    parsed[key] = val
  }
  return parsed
}

function parseDays(args) {
  const arg = args.find((a) => a.startsWith('--days='))
  if (!arg) return 30
  const n = Number.parseInt(arg.slice('--days='.length), 10)
  if (!Number.isFinite(n) || n < 1 || n > 365) {
    throw new Error(`Invalid --days value: ${arg} (expected integer 1..365)`)
  }
  return n
}

async function metrikaGet(url, token) {
  const res = await fetch(url, {
    headers: {
      Authorization: `OAuth ${token}`,
      Accept: 'application/json',
    },
  })
  const text = await res.text()
  let data
  try {
    data = JSON.parse(text)
  } catch {
    data = { raw: text }
  }
  if (!res.ok) {
    const msg = data?.message || data?.errors?.[0]?.message || text.slice(0, 200)
    throw new Error(`Metrika API HTTP ${res.status}: ${msg}`)
  }
  return data
}

function buildStatUrl(counterId, date1, params) {
  const qs = new URLSearchParams({
    ids: counterId,
    date1,
    date2: 'yesterday',
    accuracy: 'full',
    ...params,
  })
  return `${STAT_API}?${qs.toString()}`
}

function fmtNum(v) {
  return Math.round(Number(v) || 0).toLocaleString('ru-RU')
}

function fmtPct(v) {
  return `${(Number(v) || 0).toFixed(1)}%`
}

function fmtSec(v) {
  const total = Math.round(Number(v) || 0)
  const m = Math.floor(total / 60)
  const s = total % 60
  return m > 0 ? `${m}м ${String(s).padStart(2, '0')}с` : `${s}с`
}

async function fetchGoalReaches(counterId, date1, token) {
  const goalsRes = await metrikaGet(`${MGMT_API}/counter/${counterId}/goals`, token)
  const goals = Array.isArray(goalsRes.goals) ? goalsRes.goals : []
  if (goals.length === 0) return []

  const results = []
  for (let i = 0; i < goals.length; i += MAX_GOALS_PER_QUERY) {
    const chunk = goals.slice(i, i + MAX_GOALS_PER_QUERY)
    const metrics = chunk
      .flatMap((g) => [`ym:s:goal${g.id}reaches`, `ym:s:goal${g.id}conversionRate`])
      .join(',')
    const stat = await metrikaGet(buildStatUrl(counterId, date1, { metrics }), token)
    const totals = Array.isArray(stat.totals) ? stat.totals : []
    chunk.forEach((g, idx) => {
      results.push({
        id: g.id,
        name: g.name,
        type: g.type,
        reaches: Math.round(Number(totals[idx * 2]) || 0),
        conversionRate: Number(totals[idx * 2 + 1]) || 0,
      })
    })
  }
  return results.sort((a, b) => b.reaches - a.reaches)
}

function printMarkdown(snapshot) {
  const { counterId, period, summary, sources, searchEngines, organicLandingPages, goals } = snapshot
  console.log(`# Яндекс Метрика: счётчик ${counterId} (${period.date1} .. ${period.date2})`)
  console.log('')
  console.log('## Сводка')
  console.log(`- Визиты: ${fmtNum(summary.visits)}`)
  console.log(`- Посетители: ${fmtNum(summary.users)}`)
  console.log(`- Отказы: ${fmtPct(summary.bounceRate)}`)
  console.log(`- Глубина просмотра: ${(Number(summary.pageDepth) || 0).toFixed(2)}`)
  console.log(`- Среднее время на сайте: ${fmtSec(summary.avgVisitDurationSeconds)}`)
  console.log('')

  console.log('## Источники трафика')
  if (sources.length === 0) {
    console.log('- Нет данных за период')
  } else {
    for (const row of sources) {
      console.log(`- ${row.name}: ${fmtNum(row.visits)} визитов, ${fmtNum(row.users)} посетителей, отказы ${fmtPct(row.bounceRate)}`)
    }
  }
  console.log('')

  console.log('## Поисковые системы (органика)')
  if (searchEngines.length === 0) {
    console.log('- Органических переходов за период нет')
  } else {
    for (const row of searchEngines) {
      console.log(`- ${row.name}: ${fmtNum(row.visits)} визитов, ${fmtNum(row.users)} посетителей, отказы ${fmtPct(row.bounceRate)}`)
    }
  }
  console.log('')

  console.log('## Топ органических страниц входа')
  if (organicLandingPages.length === 0) {
    console.log('- Органических входов за период нет')
  } else {
    for (const row of organicLandingPages) {
      console.log(`- ${row.url}: ${fmtNum(row.visits)} визитов (${fmtNum(row.users)} посетителей, отказы ${fmtPct(row.bounceRate)})`)
    }
  }
  console.log('')

  console.log('## Достижения целей')
  if (goals.length === 0) {
    console.log('- Цели на счётчике не найдены')
  } else {
    for (const g of goals) {
      console.log(`- ${g.name} (#${g.id}): ${fmtNum(g.reaches)} достижений (CR ${fmtPct(g.conversionRate)})`)
    }
  }
}

async function main() {
  const args = process.argv.slice(2)
  const dryRun = args.includes('--dry-run')
  const asJson = args.includes('--json')
  const days = parseDays(args)
  const date1 = `${days}daysAgo`

  const fileEnv = loadDotEnvLocal()
  const counterId = (process.env.NEXT_PUBLIC_YM_ID || fileEnv.NEXT_PUBLIC_YM_ID || DEFAULT_COUNTER_ID).trim()
  const token = (process.env.YANDEX_METRIKA_TOKEN || fileEnv.YANDEX_METRIKA_TOKEN || '').trim()

  const queries = {
    summary: buildStatUrl(counterId, date1, {
      metrics: 'ym:s:visits,ym:s:users,ym:s:bounceRate,ym:s:pageDepth,ym:s:avgVisitDurationSeconds',
    }),
    sources: buildStatUrl(counterId, date1, {
      dimensions: 'ym:s:lastsignTrafficSource',
      metrics: 'ym:s:visits,ym:s:users,ym:s:bounceRate',
      sort: '-ym:s:visits',
      limit: '20',
    }),
    searchEngines: buildStatUrl(counterId, date1, {
      dimensions: 'ym:s:lastsignSearchEngineRoot',
      metrics: 'ym:s:visits,ym:s:users,ym:s:bounceRate',
      filters: "ym:s:lastsignTrafficSource=='organic'",
      sort: '-ym:s:visits',
      limit: '20',
    }),
    organicLandingPages: buildStatUrl(counterId, date1, {
      dimensions: 'ym:s:startURL',
      metrics: 'ym:s:visits,ym:s:users,ym:s:bounceRate',
      filters: "ym:s:lastsignTrafficSource=='organic'",
      sort: '-ym:s:visits',
      limit: '15',
    }),
    goalsList: `${MGMT_API}/counter/${counterId}/goals`,
  }

  if (dryRun) {
    console.log(
      JSON.stringify(
        {
          dryRun: true,
          counterId,
          days,
          tokenConfigured: Boolean(token),
          queries,
        },
        null,
        2,
      ),
    )
    return
  }

  if (!token) {
    throw new Error(
      'YANDEX_METRIKA_TOKEN is not set. Add YANDEX_METRIKA_TOKEN=<oauth-token> to .env.local or pass it in the environment.',
    )
  }

  const [summaryRes, sourcesRes, enginesRes, organicRes, goals] = await Promise.all([
    metrikaGet(queries.summary, token),
    metrikaGet(queries.sources, token),
    metrikaGet(queries.searchEngines, token),
    metrikaGet(queries.organicLandingPages, token),
    fetchGoalReaches(counterId, date1, token),
  ])

  const totals = Array.isArray(summaryRes.totals) ? summaryRes.totals : []
  const snapshot = {
    counterId,
    period: {
      date1: summaryRes.query?.date1 || date1,
      date2: summaryRes.query?.date2 || 'yesterday',
      days,
    },
    summary: {
      visits: Math.round(Number(totals[0]) || 0),
      users: Math.round(Number(totals[1]) || 0),
      bounceRate: Number(totals[2]) || 0,
      pageDepth: Number(totals[3]) || 0,
      avgVisitDurationSeconds: Number(totals[4]) || 0,
    },
    sources: (sourcesRes.data || []).map((r) => ({
      name: r.dimensions?.[0]?.name || 'unknown',
      visits: Math.round(Number(r.metrics?.[0]) || 0),
      users: Math.round(Number(r.metrics?.[1]) || 0),
      bounceRate: Number(r.metrics?.[2]) || 0,
    })),
    searchEngines: (enginesRes.data || []).map((r) => ({
      name: r.dimensions?.[0]?.name || 'unknown',
      visits: Math.round(Number(r.metrics?.[0]) || 0),
      users: Math.round(Number(r.metrics?.[1]) || 0),
      bounceRate: Number(r.metrics?.[2]) || 0,
    })),
    organicLandingPages: (organicRes.data || []).map((r) => ({
      url: r.dimensions?.[0]?.name || '',
      visits: Math.round(Number(r.metrics?.[0]) || 0),
      users: Math.round(Number(r.metrics?.[1]) || 0),
      bounceRate: Number(r.metrics?.[2]) || 0,
    })),
    goals,
  }

  if (asJson) {
    console.log(JSON.stringify(snapshot, null, 2))
  } else {
    printMarkdown(snapshot)
  }
}

main().catch((err) => {
  console.error(`Metrika snapshot error: ${err.message}`)
  process.exit(1)
})
