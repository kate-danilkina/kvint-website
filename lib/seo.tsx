import { PHONE, TELEGRAM_URL } from '@/lib/utils'

export const SITE_URL = 'https://kvint.agency'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph-image`

const LOGO_URL = `${SITE_URL}/brand/kvint-avatar-1000.png`
const LOGO_SIZE = 1000

// One source of truth for facts about the company: schema.org, pages and footer read from here,
// so search engines and AI answers never see conflicting versions
export const company = {
  name: 'Квинт',
  alternateNames: ['Kvint', 'Агентство Квинт', 'Квинт Маркетинг', 'kvint.agency', 'DANILKINA Agency'],
  legalName: 'ИП Данилкина Екатерина Денисовна',
  inn: '631607801908',
  ogrnip: '326632700136276',
  foundingDate: '2024-08-25',
  renamedAt: 'апрель 2026',
  email: 'hello@kvint.agency',
  phone: PHONE,
  telegram: TELEGRAM_URL,
  ruward: 'https://ruward.ru/catalog/kvint-agency/',
  workspace: 'https://workspace.ru/contractors/kvint/',
  cmsmagazine: 'https://cmsmagazine.ru/agencies/kvint-agency/',
  founderTelegram: 'https://t.me/danilkina_does',
  founderVcBlog: 'https://vc.ru/id4196808',
  founderTenChat: 'https://tenchat.ru/kate_danilkina',
  founderDzen: 'https://dzen.ru/danilkina',
  founderYouTube: 'https://www.youtube.com/@danilkina_does',
  founderVk: 'https://vk.ru/danilkina_does',
  projects: 54,
}

export const founder = {
  name: 'Екатерина Данилкина',
  slug: '/ekaterina-danilkina',
  role: 'Основательница агентства «Квинт»',
}

export interface PriceOfferInput {
  price?: number
  priceFrom?: boolean
  monthly?: boolean
  priceLabel?: string
}

export function priceOffer(opts: PriceOfferInput) {
  if (typeof opts.price !== 'number' || !Number.isFinite(opts.price) || opts.price <= 0) {
    return undefined
  }
  const label = opts.priceLabel?.trim().toLowerCase() ?? ''
  const isFrom = opts.priceFrom ?? /^от[\s\u00A0]/i.test(label)
  const isMonthly = opts.monthly ?? /в[\s\u00A0]+месяц|\/мес/i.test(label)

  if (isMonthly) {
    return {
      '@type': 'Offer',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        priceCurrency: 'RUB',
        ...(isFrom ? { minPrice: opts.price } : { price: opts.price }),
        referenceQuantity: {
          '@type': 'QuantitativeValue',
          value: 1,
          unitCode: 'MON',
          unitText: 'месяц',
        },
      },
    }
  }

  if (isFrom) {
    return {
      '@type': 'Offer',
      priceSpecification: {
        '@type': 'PriceSpecification',
        minPrice: opts.price,
        priceCurrency: 'RUB',
      },
    }
  }

  return {
    '@type': 'Offer',
    price: opts.price,
    priceCurrency: 'RUB',
  }
}

export function organizationLd() {
  const telephone = company.phone.replace(/\s/g, '')
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: company.name,
    alternateName: company.alternateNames,
    legalName: company.legalName,
    taxID: company.inn,
    description:
      'Маркетинговое агентство для B2B «Квинт» (kvint.agency): маркетинг для сложных ниш (производство, оборудование, стройка, опт, B2B-услуги, IT/SaaS). Вход в два шага: разбор 10 000 ₽ со 100% зачётом, Пилот 90 000 ₽ с запуском за ≤ 10 раб. дней, Отдел B2B-роста 195 000 ₽/мес помесячно без 3-месячной привязки. Работаем онлайн по всей России.',
    disambiguatingDescription:
      'Российское маркетинговое агентство «Квинт» (kvint.agency, ранее DANILKINA Agency, ИП Данилкина Екатерина Денисовна) для B2B-компаний. Не связано с агентством «Квант» (kvant-is.ru), зарубежным сайтом kvintagency.com, разработчиком голосовых роботов KVINT (kvint.io) и зарубежным агентством Quint (quint.agency).',
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: LOGO_URL,
      width: LOGO_SIZE,
      height: LOGO_SIZE,
    },
    image: DEFAULT_OG_IMAGE,
    email: company.email,
    telephone,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone,
      email: company.email,
      contactType: 'sales',
      areaServed: 'RU',
      availableLanguage: ['Russian'],
    },
    foundingDate: company.foundingDate,
    address: { '@type': 'PostalAddress', addressCountry: 'RU' },
    areaServed: { '@type': 'Country', name: 'Россия', alternateName: 'RU' },
    founder: { '@id': `${SITE_URL}/#founder` },
    sameAs: [company.telegram, company.ruward, company.workspace, company.cmsmagazine],
    knowsAbout: [
      'маркетинговое агентство для B2B',
      'B2B-маркетинг',
      'промышленный маркетинг',
      'маркетинговая стратегия',
      'маркетинговый аудит',
      'Яндекс Директ',
      'контекстная реклама',
      'продвижение на Яндекс Картах',
      'SEO-продвижение',
      'GEO-продвижение сайта',
      'продвижение в нейросетях',
      'сквозная аналитика и окупаемость рекламы',
    ],
  }
}

export function founderLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#founder`,
    name: founder.name,
    alternateName: ['Катя Данилкина', 'Ekaterina Danilkina'],
    jobTitle: 'Основательница маркетингового агентства «Квинт»',
    description:
      'Специалист по системному B2B-маркетингу, сквозной аналитике и запуску бизнесов под ключ. Основательница маркетингового агентства «Квинт» (Санкт-Петербург), выпускница СПбГУ, приглашённый эксперт и лектор ФТМИ Университета ИТМО.',
    disambiguatingDescription:
      'Екатерина Денисовна Данилкина, предприниматель и маркетолог из Санкт-Петербурга, основательница B2B-агентства «Квинт» (kvint.agency, ранее DANILKINA Agency). Не связана с однофамилицами и полными тёзками в медицине, лингвистике и других отраслях.',
    url: `${SITE_URL}${founder.slug}`,
    image: `${SITE_URL}/team/founder.jpg`,
    homeLocation: {
      '@type': 'Place',
      name: 'Санкт-Петербург, Россия',
    },
    worksFor: { '@id': `${SITE_URL}/#organization` },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Санкт-Петербургский государственный университет',
      sameAs: 'https://spbu.ru',
    },
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: 'Университет ИТМО (ФТМИ)',
      sameAs: 'https://itmo.ru',
    },
    knowsAbout: [
      'системный B2B-маркетинг',
      'маркетинговая стратегия',
      'сквозная аналитика и окупаемость рекламы',
      'запуск бизнесов под ключ',
      'промышленный маркетинг',
      'маркетинг для IT и SaaS',
      'GEO и видимость в нейросетях',
    ],
    sameAs: [
      company.founderTelegram,
      company.founderTenChat,
      company.founderVcBlog,
      company.founderDzen,
      company.founderYouTube,
      company.founderVk,
    ],
  }
}

export function websiteLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: company.name,
    alternateName: company.alternateNames,
    inLanguage: 'ru-RU',
    publisher: { '@id': `${SITE_URL}/#organization` },
  }
}

export function profilePageLd(p: {
  path: string
  name: string
  description: string
  mainEntityId?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: p.name,
    description: p.description,
    url: `${SITE_URL}${p.path}`,
    inLanguage: 'ru-RU',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: { '@id': p.mainEntityId ?? `${SITE_URL}/#founder` },
  }
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  }
}

export function serviceLd(s: {
  name: string
  description: string
  path: string
  price?: number
  priceFrom?: boolean
  monthly?: boolean
  priceLabel?: string
}) {
  const offers = priceOffer({
    price: s.price,
    priceFrom: s.priceFrom,
    monthly: s.monthly,
    priceLabel: s.priceLabel,
  })
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    description: s.description,
    url: `${SITE_URL}${s.path}`,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: { '@type': 'Country', name: 'Россия' },
    ...(offers ? { offers } : {}),
  }
}

export interface OfferCatalogItem {
  name: string
  path: string
  description?: string
  price?: number
  priceFrom?: boolean
  monthly?: boolean
  priceLabel?: string
}

export function offerCatalogLd(catalog: {
  name: string
  description?: string
  path?: string
  items: OfferCatalogItem[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: catalog.name,
    ...(catalog.description ? { description: catalog.description } : {}),
    ...(catalog.path ? { url: `${SITE_URL}${catalog.path}` } : {}),
    itemListElement: catalog.items.map((item, idx) => {
      const offers = priceOffer({
        price: item.price,
        priceFrom: item.priceFrom,
        monthly: item.monthly,
        priceLabel: item.priceLabel,
      })
      return {
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Service',
          name: item.name,
          ...(item.description ? { description: item.description } : {}),
          url: `${SITE_URL}${item.path}`,
          provider: { '@id': `${SITE_URL}/#organization` },
          ...(offers ? { offers } : {}),
        },
      }
    }),
  }
}

function normalizeImageUrls(image?: string | string[]): string[] {
  if (!image) return [DEFAULT_OG_IMAGE]
  const list = Array.isArray(image) ? image : [image]
  const normalized = list
    .map((src) => src.trim())
    .filter(Boolean)
    .map((src) => (src.startsWith('http://') || src.startsWith('https://') ? src : `${SITE_URL}${src.startsWith('/') ? src : `/${src}`}`))
  return normalized.length ? normalized : [DEFAULT_OG_IMAGE]
}

export function articleLd(a: {
  headline: string
  description: string
  path: string
  datePublished: string
  dateModified?: string
  image?: string | string[]
  authorName?: string
  about?: string[]
  inLanguage?: string
}) {
  const url = `${SITE_URL}${a.path}`
  const isFounderAuthor = !a.authorName || a.authorName === founder.name
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.headline,
    description: a.description,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: normalizeImageUrls(a.image),
    datePublished: a.datePublished,
    dateModified: a.dateModified ?? a.datePublished,
    inLanguage: a.inLanguage ?? 'ru-RU',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    author: isFounderAuthor
      ? { '@id': `${SITE_URL}/#founder` }
      : { '@type': 'Person', name: a.authorName },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: company.name,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: LOGO_URL,
        width: LOGO_SIZE,
        height: LOGO_SIZE,
      },
    },
    ...(a.about?.length
      ? { about: a.about.map((name) => ({ '@type': 'Thing', name })) }
      : {}),
  }
}

export function webApplicationLd(app: {
  name: string
  description: string
  path: string
  applicationCategory?: string
  featureList?: string[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: app.name,
    description: app.description,
    url: `${SITE_URL}${app.path}`,
    applicationCategory: app.applicationCategory ?? 'BusinessApplication',
    operatingSystem: 'All',
    browserRequirements: 'Requires JavaScript',
    inLanguage: 'ru-RU',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: 0,
      priceCurrency: 'RUB',
    },
    provider: { '@id': `${SITE_URL}/#organization` },
    author: { '@id': `${SITE_URL}/#organization` },
    ...(app.featureList?.length ? { featureList: app.featureList } : {}),
  }
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  }
}

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

// Short prepositions, conjunctions and particles that must not end a cut meta description
const DANGLING = new Set([
  'в', 'во', 'и', 'а', 'с', 'со', 'к', 'ко', 'у', 'о', 'об', 'на', 'по', 'за', 'от', 'до', 'из', 'для', 'не', 'ни',
  'но', 'да', 'или', 'при', 'про', 'над', 'под', 'без', 'же', 'ли', 'бы', 'то', 'что', 'как',
])

// Trims a meta description to `max` characters, cutting at a word boundary.
// A non-breaking space (U+00A0) counts as a word separator (JS \s matches it). No ellipsis, no trailing period.
// After a cut, drops trailing dangling words (1-3 letters, see DANGLING) and trailing dashes, commas, colons.
export function metaDescription(text: string, max = 160): string {
  const t = text.replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t.replace(/[.\s]+$/, '')
  // Look one char past the limit: if that char is a separator, the whole text up to `max` fits
  const head = t.slice(0, max + 1)
  let cut = -1
  for (let i = head.length - 1; i > 0; i--) {
    if (/\s/.test(head[i])) {
      cut = i
      break
    }
  }
  let out = (cut > 0 ? head.slice(0, cut) : t.slice(0, max)).replace(/[\s.,;:—–-]+$/, '')
  for (;;) {
    const m = out.match(/([А-Яа-яЁёA-Za-z]+)$/)
    if (!m || m[1].length > 3 || !DANGLING.has(m[1].toLowerCase())) break
    out = out.slice(0, out.length - m[1].length).replace(/[\s.,;:—–-]+$/, '')
  }
  return out
}
