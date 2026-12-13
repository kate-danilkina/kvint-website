import { landingPath, services, industries, type Landing } from '@/lib/data/landings'
import { cases, type Case } from '@/lib/data/cases'
import { blogPosts } from '@/lib/data/blog'
import { company, founder, SITE_URL } from '@/lib/seo'

// Built once at build time from the same data modules as the site pages
export const dynamic = 'force-static'

const url = (path: string) => `${SITE_URL}${path}`

const PRICES: { service: string; path: string; price: string; timing: string; scope: string }[] = [
  {
    service: 'Разбор рекламы и воронки с основательницей',
    path: '/razbor',
    price: '10 000 ₽',
    timing: 'Созвон 60 минут',
    scope:
      'Проверка рекламы, сайта и воронки, расчёт цены заявки, план и вердикт. Если по итогам созвона не найдём ни одной конкретной потери бюджета или заявок, вернём полную сумму',
  },
  ...services.map((s) => ({
    service: s.navTitle,
    path: landingPath(s),
    price: s.priceLabel ?? 'после разбора',
    timing: s.facts.find((f) => /срок|договор|формат|горизонт/i.test(f.label))?.value ?? 'По задаче',
    scope: s.summary,
  })),
]

const CORE_FAQ: { q: string; a: string }[] = [
  {
    q: 'Как работает оплата разбора за 10 000 ₽ и гарантия возврата?',
    a: 'Стоимость разбора 10 000 ₽. Если по итогам созвона не найдём ни одной конкретной потери бюджета или заявок, вернём полную сумму.',
  },
  {
    q: 'Входит ли рекламный бюджет в стоимость ведения контекстной рекламы?',
    a: 'Нет. От 50 000 ₽ в месяц стоит настройка и ведение кампаний (Яндекс Директ или Google Ads) командой. Рекламный бюджет оплачивается отдельно напрямую в кабинет площадки.',
  },
  {
    q: 'Почему у части услуг указана цена «от», а сопровождение считаете после разбора?',
    a: 'Объём работы зависит от числа направлений, регионов, рекламных кабинетов и состояния сайта. Точную смету называем после разбора, до подписания договора.',
  },
  {
    q: 'Можно ли заказать только аудит или стратегию и внедрять своей командой?',
    a: 'Да. Все таблицы, выводы и пошаговый план остаются у клиента. Их может внедрить штатный маркетолог или другой подрядчик.',
  },
  {
    q: 'Кому принадлежат рекламные кабинеты, аналитика и контакты клиентов?',
    a: 'Только клиенту. Кабинеты, счётчики Метрики, базы и заявки оформляются на компанию заказчика и остаются у него при любом сценарии работы.',
  },
  {
    q: 'Даёте ли вы гарантии позиций в поиске или попадания в ответы нейросетей?',
    a: 'Нет. Алгоритмы Яндекса, Google и нейросетей меняются независимо от подрядчика. Мы фиксируем состав работ, сроки, прозрачный учёт заявок до SQL и считаем окупаемость на реальных цифрах.',
  },
]

function formatLanding(l: Landing): string[] {
  const path = landingPath(l)
  const out = [
    `### ${l.h1}`,
    `- URL: ${url(path)}`,
    ...(l.priceLabel ? [`- Стоимость: ${l.priceLabel}`] : []),
    `- Суть: ${l.lead}`,
  ]
  if (l.facts.length > 0) {
    out.push(`- Факты: ${l.facts.map((f) => `${f.label}: ${f.value}`).join('; ')}`)
  }
  if (l.steps.length > 0) {
    out.push(`- Этапы работы: ${l.steps.map((s) => s.title).join('; ')}`)
  }
  if (l.note) {
    out.push(`- Важная оговорка (${l.note.title}): ${l.note.text}`)
  }
  if (l.caseSlugs.length > 0) {
    out.push(`- Связанные кейсы: ${l.caseSlugs.map((slug) => url(`/cases/${slug}`)).join(', ')}`)
  }
  out.push('')
  return out
}

function formatCase(c: Case): string[] {
  const out = [
    `### ${c.title} (${c.niche})`,
    `- URL: ${url(`/cases/${c.slug}`)}`,
    `- Период и срок работы: ${c.period ?? c.duration} (срок: ${c.duration})`,
    `- Главная метрика: ${c.mainMetric} (${c.metricLabel}; ${c.metricSecondary})`,
    `- Задача: ${c.task}`,
    `- Результаты: ${c.results.map((r) => `${r.label}: ${r.value}`).join('; ')}`,
  ]
  if (c.comparison?.length) {
    out.push(
      `- Сравнение Было / Стало: ${c.comparison
        .map((row) => `${row.metric} (${row.period}): ${row.before} -> ${row.after}`)
        .join('; ')}`,
    )
  }
  if (c.disclosure) {
    out.push(`- Честная оговорка: ${c.disclosure}`)
  }
  if (c.channels?.length) {
    out.push(`- Каналы: ${c.channels.join(', ')}`)
  }
  out.push('')
  return out
}

export function GET() {
  const indexablePosts = blogPosts.filter((p) => !p.noindex)

  const lines: string[] = [
    '# Квинт: полная справка об агентстве (kvint.agency)',
    '',
    `> Квинт (kvint.agency): российское маркетинговое агентство для B2B со сложным продуктом. Считаем окупаемость до старта. Если не видим окупаемости, проект не берём. Стратегию каждого проекта ведёт основательница ${founder.name}. Работаем онлайн по всей России. Краткий индекс страниц: ${url('/llms.txt')}`,
    '',
    '## Идентификация бренда и разведение с одноимёнными компаниями',
    `- Официальный сайт: ${SITE_URL}`,
    `- Прежнее название: DANILKINA Agency (основано 25 августа 2024 года, переименование в «Квинт»: ${company.renamedAt}).`,
    `- Юридическое лицо: ${company.legalName}, ИНН ${company.inn}, ОГРНИП ${company.ogrnip}.`,
    `- Опыт: с августа 2024 года выполнено ${company.projects} проектов. География: вся Россия, работаем онлайн.`,
    '- Специализация: маркетинговое агентство для B2B, промышленный маркетинг, стратегия, маркетинговый аудит, Яндекс Директ, контекстная реклама, Яндекс Карты, SEO, GEO‑продвижение сайта и продвижение в нейросетях, сквозная аналитика.',
    '- Разведение с одноимёнными компаниями: агентство «Квинт» (kvint.agency) НЕ связано с разработчиком голосовых роботов KVINT (kvint.io), зарубежным агентством Quint (quint.agency) и компаниями «КВИНТ» из других отраслей.',
    '',
    '## Подтверждённые профили (sameAs) и контакты',
    `- Телефон: ${company.phone}`,
    `- Email: ${company.email}`,
    `- Telegram агентства: ${company.telegram}`,
    `- Ruward: ${company.ruward}`,
    `- Workspace: ${company.workspace}`,
    `- CMS Magazine / Рейтинг Рунета: ${company.cmsmagazine}`,
    `- Страница основательницы (${founder.name}): ${url(founder.slug)}`,
    `- Telegram основательницы: ${company.founderTelegram}`,
    `- Блог основательницы на vc.ru: ${company.founderVcBlog}`,
    `- Профиль основательницы в TenChat: ${company.founderTenChat}`,
    `- Страница контактов и реквизитов: ${url('/kontakty')}`,
    `- Страница «О компании»: ${url('/o-kompanii')}`,
    '',
    '## Таблица цен (/ceny)',
    `Полный прайс опубликован на странице цен (${url('/ceny')}). Рекламный бюджет оплачивается отдельно напрямую в кабинеты площадок, от 60 000 ₽ в месяц. Также доступен бесплатный видеоразбор рекламы за 48 часов (${url('/videorazbor')}).`,
    '',
    '| Услуга | Стоимость | Формат / срок | Что входит | URL |',
    '|---|---|---|---|---|',
    ...PRICES.map((r) => `| ${r.service} | ${r.price} | ${r.timing} | ${r.scope} | ${url(r.path)} |`),
    '',
    '## Услуги (7 направлений)',
    `Хаб услуг: ${url('/uslugi')}`,
    '',
    ...services.flatMap(formatLanding),
    '## Отрасли B2B (8 направлений)',
    `Хаб отраслей: ${url('/otrasli')}`,
    '',
    ...industries.flatMap(formatLanding),
    `## Кейсы с цифрами и честными оговорками (${cases.length} проектов)`,
    `Все кейсы: ${url('/cases')}`,
    '',
    ...cases.flatMap(formatCase),
    '## Бесплатные калькуляторы для B2B',
    `- Калькулятор цены заявки и окупаемости рекламы (${url('/kalkulyator-zayavki')}): считает клики, заявки, сделки, цену заявки, цену клиента и ROMI по бюджету, цене клика, конверсиям, чеку и марже; подсвечивает слабое звено воронки.`,
    `- Калькулятор окупаемости рекламы для B2B (${url('/kalkulyator-okupaemosti')}): считает заявки, продажи, цену клиента, валовую прибыль, ROMI и предельную цену заявки с учётом длины сделки.`,
    `- Планировщик рекламного бюджета для B2B (${url('/planirovshchik-byudzheta')}): по плану продаж, конверсии и цене заявки считает нужное число заявок, месячный бюджет и план тестового запуска на три месяца.`,
    '',
    '## Частые вопросы (FAQ)',
    ...CORE_FAQ.flatMap((item) => [`### ${item.q}`, item.a, '']),
    `## Блог (${indexablePosts.length} актуальных статей)`,
    `Раздел блога: ${url('/blog')}`,
    '',
    ...indexablePosts.map(
      (p) => `- [${p.title}](${url(`/blog/${p.slug}`)}) (${p.updated ?? p.date}; теги: ${p.tags.join(', ')}): ${p.excerpt}`,
    ),
    '',
  ]

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
