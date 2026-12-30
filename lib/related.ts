import { blogPosts, type BlogPost } from '@/lib/data/blog'
import { landingByPath, services, type Landing } from '@/lib/data/landings'

/**
 * Curated priority mapping per service/industry slug.
 * Listed slugs appear first (when present and indexable in `blogPosts`), so every Sprint 1–4
 * article surfaces on relevant commercial/industry pages without orphans. Upcoming Sprint 4
 * slugs activate automatically as soon as they are added to `lib/data/blog.ts`.
 */
export const LANDING_PRIORITY_SLUGS: Record<string, string[]> = {
  'seo-i-geo': [
    'geo-prodvizhenie-sajta',
    'prodvizhenie-v-nejrosetyah-b2b',
    'alisa-ai-dlya-biznesa-chto-znaet',
    'prodvizhenie-sajta-v-yandekse',
  ],
  'kontekstnaya-reklama': [
    'kontekstnaya-reklama-kak-ustroena',
    'stoimost-yandex-direct-v-mesyac',
    'skolko-stoit-zayavka-b2b-direct-2026',
    'utm-metki-chto-eto-kak-nastroit',
    'reklama-v-yandex-direct-kak-zapustit',
    'nastroika-yandex-direct-pervyj-mesyac',
  ],
  'prodvizhenie-na-kartah': [
    'prodvizhenie-na-kartah-stoimost',
    'yandex-biznes-kartochka-sozdanie',
    'yandex-biznes-reklama-kak-rabotaet',
    'otzyvy-na-yandeks-kartah-moderatsiya-otvet',
  ],
  'razrabotka-sajtov': [
    'razrabotka-sajta-i-lendinga',
    'audit-sajta-chto-proverit',
    'schetchik-yandex-metrika-ustanovka',
  ],
  'marketingovye-issledovaniya': [
    'marketingovoe-issledovanie-rynka',
    'razrabotka-marketingovoj-strategii',
    'marketing-b2b-s-chego-nachat',
  ],
  'prezentacii-i-kp': [
    'razrabotka-prezentacii-i-kp',
    'voronka-prodazh-b2b',
    'marketing-b2b-s-chego-nachat',
  ],
  'strategicheskie-sessii': [
    'strategicheskaya-sessiya-dlya-biznesa',
    'razrabotka-marketingovoj-strategii',
    'kak-vybrat-marketingovoe-agentstvo',
  ],
  'kontent-strategiya': [
    'kontent-marketing-i-strategiya',
    'geo-prodvizhenie-sajta',
    'prodvizhenie-v-nejrosetyah-b2b',
  ],
  'smm-soprovozhdenie': [
    'smm-prodvizhenie-biznesa',
    'reklama-v-telegram-b2b',
    'kontent-marketing-i-strategiya',
  ],
  'skvoznaya-analitika-i-bi': [
    'skvoznaya-analitika-chto-eto',
    'crm-dlya-biznesa-svyaz-s-reklamoj',
    'utm-metki-chto-eto-kak-nastroit',
  ],
  'reklama-v-telegram': [
    'reklama-v-telegram-b2b',
    'smm-prodvizhenie-biznesa',
    'lidogeneratsiya-dlya-biznesa',
  ],
  'targetirovannaya-reklama-vk': [
    'smm-prodvizhenie-biznesa',
    'lidogeneratsiya-dlya-biznesa',
    'why-ads-no-leads-9-reasons',
  ],
  'mezhdunarodnyj-trafik-i-google-ads': [
    'razrabotka-prezentacii-i-kp',
    'kontekstnaya-reklama-kak-ustroena',
    'lidogeneratsiya-dlya-biznesa',
  ],
  'brandformance-i-medijnaya-reklama': [
    'kontent-marketing-i-strategiya',
    'skvoznaya-analitika-chto-eto',
    'stoimost-marketinga-chto-vhodit',
  ],
  'holodnaya-lidogeneraciya': [
    'lidogeneratsiya-dlya-biznesa',
    'voronka-prodazh-b2b',
    'razrabotka-prezentacii-i-kp',
  ],
  'pr-soprovozhdenie': [
    'kontent-marketing-i-strategiya',
    'prodvizhenie-v-nejrosetyah-b2b',
    'alisa-ai-dlya-biznesa-chto-znaet',
  ],
  'lichnyj-brend': [
    'kontent-marketing-i-strategiya',
    'smm-prodvizhenie-biznesa',
    'prodvizhenie-v-nejrosetyah-b2b',
  ],
  'influence-marketing': [
    'smm-prodvizhenie-biznesa',
    'reklama-v-telegram-b2b',
    'skvoznaya-analitika-chto-eto',
  ],
  'marketingovyj-audit': [
    'crm-dlya-biznesa-svyaz-s-reklamoj',
    'schetchik-yandex-metrika-ustanovka',
    'audit-sajta-chto-proverit',
    'why-ads-no-leads-9-reasons',
    'voronka-prodazh-b2b',
  ],
  'marketingovaya-strategiya': [
    'prodvizhenie-b2b-slozhnyj-produkt',
    'razrabotka-marketingovoj-strategii',
    'marketing-b2b-s-chego-nachat',
    'stoimost-marketinga-chto-vhodit',
  ],
  soprovozhdenie: [
    'prodvizhenie-b2b-slozhnyj-produkt',
    'crm-dlya-biznesa-svyaz-s-reklamoj',
    'skvoznaya-analitika-chto-eto',
    'kak-vybrat-marketingovoe-agentstvo',
    'stoimost-marketinga-chto-vhodit',
  ],
  proizvodstvo: [
    'promyshlennyj-marketing-b2b',
    'reklama-dlya-proizvodstva',
    'otzyvy-na-yandeks-kartah-moderatsiya-otvet',
    'skvoznaya-analitika-chto-eto',
  ],
  'mebelnoe-proizvodstvo': [
    'otzyvy-na-yandeks-kartah-moderatsiya-otvet',
    'yandex-biznes-kartochka-sozdanie',
    'prodvizhenie-na-kartah-stoimost',
    'reklama-dlya-proizvodstva',
  ],
  'it-b2b': [
    'prodvizhenie-b2b-slozhnyj-produkt',
    'schetchik-yandex-metrika-ustanovka',
    'reklama-v-telegram-b2b',
    'why-ads-no-leads-9-reasons',
    'marketing-b2b-s-chego-nachat',
  ],
  'hr-autsorsing': [
    'skolko-stoit-zayavka-b2b-direct-2026',
    'prodvizhenie-sajta-v-yandekse',
    'reklama-v-telegram-b2b',
    'lidogeneratsiya-dlya-biznesa',
  ],
  'buhgalterskij-autsorsing': [
    'lidogeneratsiya-dlya-biznesa',
    'kontekstnaya-reklama-kak-ustroena',
    'nastroika-yandex-direct-pervyj-mesyac',
    'skolko-stoit-zayavka-b2b-direct-2026',
  ],
  'it-integratory': [
    'crm-dlya-biznesa-svyaz-s-reklamoj',
    'voronka-prodazh-b2b',
    'audit-sajta-chto-proverit',
    'razrabotka-marketingovoj-strategii',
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
  'kontekstnaya-reklama': ['контекст', 'Директ', 'Яндекс Директ', 'Google Ads', 'РСЯ', 'UTM', 'SQL', 'бюджет'],
  'prodvizhenie-na-kartah': ['Карт', 'Яндекс Карт', 'Яндекс Бизнес', 'отзыв', 'карточк'],
  'seo-i-geo': ['SEO', 'нейросет', 'GEO', 'Алиса', 'Вебмастер'],
  'marketingovyj-audit': ['аудит', 'CRM', 'Метрик', 'счётчик', 'счетчик', 'воронк', 'заявок'],
  'marketingovaya-strategiya': ['стратег', 'начать', 'стоимост'],
  'marketingovye-issledovaniya': ['исследован', 'конкурент', 'рынок', 'интервью'],
  'strategicheskie-sessii': ['стратегическ', 'сесси', 'управлен'],
  'skvoznaya-analitika-i-bi': ['сквозн', 'аналитик', 'BI', 'CRM', 'Метрик', 'UTM'],
  'reklama-v-telegram': ['Telegram', 'Телеграм', 'посев'],
  'targetirovannaya-reklama-vk': ['VK', 'ВКонтакте', 'таргет'],
  'mezhdunarodnyj-trafik-i-google-ads': ['зарубеж', 'СНГ', 'Google Ads', 'международ'],
  'brandformance-i-medijnaya-reklama': ['медийн', 'Brandformance', 'охват'],
  'holodnaya-lidogeneraciya': ['лидогенерац', 'аутрич', 'парсинг', 'воронк'],
  'kontent-strategiya': ['контент', 'стать', 'блог', 'кейс'],
  'smm-soprovozhdenie': ['SMM', 'соцсет', 'Telegram'],
  'pr-soprovozhdenie': ['PR', 'СМИ', 'репутац'],
  'lichnyj-brend': ['личный бренд', 'эксперт', 'основател'],
  'influence-marketing': ['блогер', 'инфлюенс', 'influence'],
  'razrabotka-sajtov': ['сайт', 'лендинг', 'посадочн', 'конверси'],
  'prezentacii-i-kp': ['презентац', 'коммерческ', 'КП', 'питч'],
  soprovozhdenie: ['сквозн', 'аналитик', 'CRM', 'Метрик', 'агентств', 'стоимост', 'воронк'],
  proizvodstvo: ['производ', 'промышлен', 'завод', 'мебел'],
  'mebelnoe-proizvodstvo': ['производ', 'мебел', 'Карт', 'Яндекс Бизнес', 'отзыв'],
  'it-b2b': ['IT', 'ИТ', 'SaaS', 'Telegram', 'Метрик', 'нейросет', 'B2B'],
  'hr-autsorsing': ['HR', 'кадр', 'SQL', 'лидогенерац', 'Telegram'],
  'buhgalterskij-autsorsing': ['бухгалт', 'юрист', 'лидогенерац', 'контекст', 'Директ', 'SQL'],
  'it-integratory': ['интегратор', '1С', 'CRM', 'amoCRM', 'Битрикс24', 'воронк', 'стратег'],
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
