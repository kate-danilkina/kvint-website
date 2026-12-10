import { blogPosts, type BlogPost } from '@/lib/data/blog'
import { landingByPath, services, type Landing } from '@/lib/data/landings'

/**
 * Curated priority mapping per service/industry slug.
 * Listed slugs appear first (when present and indexable in `blogPosts`), so every Sprint 1–3
 * article surfaces on relevant commercial/industry pages without orphans. Upcoming Sprint 3
 * slugs activate automatically as soon as they are added to `lib/data/blog.ts`.
 */
export const LANDING_PRIORITY_SLUGS: Record<string, string[]> = {
  'seo-i-geo': [
    'geo-prodvizhenie-sajta',
    'prodvizhenie-v-nejrosetyah-b2b',
    'alisa-ai-dlya-biznesa-chto-znaet',
    'prodvizhenie-sajta-v-yandekse',
  ],
  'yandex-direct': [
    'stoimost-yandex-direct-v-mesyac',
    'skolko-stoit-zayavka-b2b-direct-2026',
    'utm-metki-chto-eto-kak-nastroit',
    'lidogeneratsiya-dlya-biznesa',
    'reklama-v-yandex-direct-kak-zapustit',
  ],
  'kontekstnaya-reklama': [
    'reklama-v-yandex-direct-kak-zapustit',
    'nastroika-yandex-direct-pervyj-mesyac',
    'yandex-direct-cost-b2b-2026',
    'utm-metki-chto-eto-kak-nastroit',
  ],
  'prodvizhenie-na-kartah': [
    'yandex-biznes-reklama-kak-rabotaet',
    'prodvizhenie-na-kartah-stoimost',
    'yandex-biznes-kartochka-sozdanie',
  ],
  'marketingovyj-audit': [
    'audit-sajta-chto-proverit',
    'why-ads-no-leads-9-reasons',
    'voronka-prodazh-b2b',
    'skvoznaya-analitika-chto-eto',
  ],
  'marketingovaya-strategiya': [
    'razrabotka-marketingovoj-strategii',
    'marketing-b2b-s-chego-nachat',
    'stoimost-marketinga-chto-vhodit',
  ],
  soprovozhdenie: [
    'skvoznaya-analitika-chto-eto',
    'stoimost-marketinga-chto-vhodit',
    'kak-vybrat-marketingovoe-agentstvo',
    'voronka-prodazh-b2b',
  ],
  proizvodstvo: [
    'promyshlennyj-marketing-b2b',
    'reklama-dlya-proizvodstva',
    'skvoznaya-analitika-chto-eto',
    'stoimost-yandex-direct-v-mesyac',
  ],
  'mebelnoe-proizvodstvo': [
    'reklama-dlya-proizvodstva',
    'prodvizhenie-na-kartah-stoimost',
    'yandex-biznes-kartochka-sozdanie',
    'yandex-biznes-reklama-kak-rabotaet',
  ],
  'it-b2b': [
    'marketing-b2b-s-chego-nachat',
    'reklama-v-telegram-b2b',
    'alisa-ai-dlya-biznesa-chto-znaet',
    'why-ads-no-leads-9-reasons',
  ],
  'hr-autsorsing': [
    'skolko-stoit-zayavka-b2b-direct-2026',
    'prodvizhenie-sajta-v-yandekse',
    'reklama-v-telegram-b2b',
    'lidogeneratsiya-dlya-biznesa',
  ],
  'buhgalterskij-autsorsing': [
    'lidogeneratsiya-dlya-biznesa',
    'nastroika-yandex-direct-pervyj-mesyac',
    'skolko-stoit-zayavka-b2b-direct-2026',
    'marketing-b2b-s-chego-nachat',
  ],
  'it-integratory': [
    'voronka-prodazh-b2b',
    'razrabotka-marketingovoj-strategii',
    'audit-sajta-chto-proverit',
    'why-ads-no-leads-9-reasons',
  ],
  'promyshlennaya-avtomatizaciya': [
    'promyshlennyj-marketing-b2b',
    'kak-vybrat-marketingovoe-agentstvo',
    'reklama-dlya-proizvodstva',
    'stoimost-yandex-direct-v-mesyac',
  ],
  kiberbezopasnost: [
    'yandex-direct-cost-b2b-2026',
    'razrabotka-marketingovoj-strategii',
    'why-ads-no-leads-9-reasons',
    'alisa-ai-dlya-biznesa-chto-znaet',
  ],
}

/**
 * Words that tie a landing page to blog posts automatically. A post is related when one of these
 * starts a word in its title, excerpt or tags (case-insensitive). Used after priority slugs and
 * for future articles added to `blogPosts`.
 */
export const LANDING_KEYWORDS: Record<string, string[]> = {
  'yandex-direct': ['Директ', 'Яндекс Директ', 'UTM', 'лидогенерац', 'SQL', 'бюджет', 'реклам'],
  'kontekstnaya-reklama': ['контекст', 'РСЯ', 'Директ', 'UTM', 'заявк'],
  'prodvizhenie-na-kartah': ['Карт', '2ГИС', 'Яндекс Бизнес'],
  'seo-i-geo': ['SEO', 'нейросет', 'GEO', 'Алиса', 'Вебмастер'],
  'marketingovyj-audit': ['аудит', 'воронк', 'заявок', 'сквозн'],
  'marketingovaya-strategiya': ['стратег', 'начать', 'стоимост'],
  soprovozhdenie: ['сквозн', 'аналитик', 'агентств', 'стоимост', 'воронк'],
  proizvodstvo: ['производ', 'промышлен', 'завод', 'мебел'],
  'mebelnoe-proizvodstvo': ['производ', 'мебел', 'Карт', 'Яндекс Бизнес'],
  'it-b2b': ['IT', 'ИТ', 'SaaS', 'Telegram', 'нейросет', 'B2B'],
  'hr-autsorsing': ['HR', 'кадр', 'SQL', 'лидогенерац', 'Telegram'],
  'buhgalterskij-autsorsing': ['бухгалт', 'юрист', 'лидогенерац', 'Директ', 'SQL'],
  'it-integratory': ['интегратор', '1С', 'CRM', 'воронк', 'стратег'],
  'promyshlennaya-avtomatizaciya': ['автоматизац', 'промышлен', 'производ', 'агентств'],
  kiberbezopasnost: ['кибербезопас', 'информацион', 'стратег', 'Директ'],
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function keywordScore(text: string, words: string[]): number {
  let score = 0
  for (const w of words) {
    // (?<!\p{L}) keeps the match at a word start, so «IT» does not hit «ОТКРЫТИЕ»
    if (new RegExp(`(?<!\\p{L})${escapeRegExp(w)}`, 'iu').test(text)) {
      score += 1
    }
  }
  return score
}

function postText(post: BlogPost): string {
  return [post.title, post.excerpt, ...post.tags].join(' \n ')
}

function indexablePosts(): BlogPost[] {
  return blogPosts.filter((p) => !p.noindex)
}

function newestFirst(a: BlogPost, b: BlogPost): number {
  return (b.updated ?? b.date).localeCompare(a.updated ?? a.date)
}

/** Posts for a landing page: curated priority slugs first, then highest keyword relevance & newest */
export function relatedPostsForLanding(slug: string, limit = 3): BlogPost[] {
  const posts = indexablePosts()
  const bySlug = new Map(posts.map((p) => [p.slug, p]))
  const picked: BlogPost[] = []
  const seen = new Set<string>()

  for (const prioritySlug of LANDING_PRIORITY_SLUGS[slug] ?? []) {
    const post = bySlug.get(prioritySlug)
    if (post && !seen.has(post.slug)) {
      picked.push(post)
      seen.add(post.slug)
    }
  }

  if (picked.length < limit) {
    const words = LANDING_KEYWORDS[slug] ?? []
    if (words.length > 0) {
      const matched = posts
        .filter((p) => !seen.has(p.slug))
        .map((p) => ({ post: p, score: keywordScore(postText(p), words) }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score || newestFirst(a.post, b.post))
        .map((x) => x.post)
      for (const post of matched) {
        if (picked.length >= limit) break
        picked.push(post)
        seen.add(post.slug)
      }
    }
  }

  return picked.slice(0, limit)
}

/** Other posts for an article: most shared tags first, then newest */
export function readAlsoPosts(post: BlogPost, limit = 3): BlogPost[] {
  const sharedTags = (p: BlogPost) => p.tags.filter((t) => post.tags.includes(t)).length
  return indexablePosts()
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => sharedTags(b) - sharedTags(a) || newestFirst(a, b))
    .slice(0, limit)
}

/** The service page the article ties to: first /uslugi/ link in content, or best keyword match */
export function serviceForPost(post: BlogPost): Landing | undefined {
  const match = /\]\((\/uslugi\/[^)\s#]+)\)/.exec(post.content)
  if (match) {
    const linked = landingByPath(match[1])
    if (linked) return linked
  }
  const text = postText(post)
  let best: { landing: Landing; score: number } | undefined
  for (const s of services) {
    const words = LANDING_KEYWORDS[s.slug]
    if (!words) continue
    const score = keywordScore(text, words)
    if (score > 0 && (!best || score > best.score)) {
      best = { landing: s, score }
    }
  }
  return best?.landing
}
