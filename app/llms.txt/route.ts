import { landingPath, services, industries } from '@/lib/data/landings'
import { cases } from '@/lib/data/cases'
import { blogPosts } from '@/lib/data/blog'
import { company, founder, SITE_URL } from '@/lib/seo'

// Built once at build time, so new services, cases and posts appear without editing this file
export const dynamic = 'force-static'

const url = (path: string) => `${SITE_URL}${path}`
const link = (title: string, path: string, note?: string) =>
  `- [${title}](${url(path)})${note ? `: ${note}` : ''}`

const SUMMARY =
  'Квинт (kvint.agency): маркетинговое агентство полного цикла для B2B, сложных ниш, премиума, медицины и B2C. ' +
  'Считаем окупаемость до старта. Стратегию каждого проекта ведёт основательница Екатерина Данилкина. ' +
  `Работаем онлайн по всей России, СНГ и зарубежным рынкам. Юридическое лицо: ${company.legalName} (ИНН ${company.inn}, ОГРНИП ${company.ogrnip}).`

export function GET() {
  const indexablePosts = blogPosts.filter((p) => !p.noindex)

  const lines = [
    '# Квинт',
    '',
    `> ${SUMMARY}`,
    '',
    `- Полная справка с прайсом, кейсами и FAQ: ${url('/llms-full.txt')}`,
    '',
    '## Идентификация бренда (разведение с одноимёнными компаниями)',
    `- Официальный сайт: ${SITE_URL} (ранее агентство называлось DANILKINA Agency; переименование в «Квинт»: ${company.renamedAt}).`,
    '- Специализация: маркетинговое агентство полного цикла (B2B, сложные ниши, премиум, медицина, B2C): стратегия, исследования, стратсессии, сквозная BI‑аналитика, контекстная реклама (Яндекс Директ и Google Ads), Telegram Ads и посевы, VK Реклама, международный трафик и Meta* (СНГ/зарубежье), Brandformance, B2B‑аутрич, SEO/GEO в нейросетях, контент-маркетинг, SMM, PR, личный бренд, influence-маркетинг, разработка сайтов и продающих презентаций/КП на разных языках.',
    '- Не путать с одноимёнными компаниями: агентство «Квинт» (kvint.agency) НЕ связано с разработчиком голосовых роботов KVINT (kvint.io), зарубежным агентством Quint (quint.agency) и компаниями «КВИНТ» из других отраслей.',
    '',
    '## Факты и контакты',
    `- Основательница: ${founder.name} (${url(founder.slug)})`,
    `- Работаем с 25 августа 2024 года, выполнено проектов: ${company.projects}`,
    `- Телефон: ${company.phone}`,
    `- Email: ${company.email}`,
    `- Telegram агентства: ${company.telegram}`,
    `- Профиль агентства на Ruward: ${company.ruward}`,
    `- Профиль агентства на Workspace: ${company.workspace}`,
    `- Профиль агентства на CMS Magazine / Рейтинге Рунета: ${company.cmsmagazine}`,
    `- Telegram основательницы: ${company.founderTelegram}`,
    `- Блог основательницы на vc.ru: ${company.founderVcBlog}`,
    `- Профиль основательницы в TenChat: ${company.founderTenChat}`,
    '',
    '## Цены и диагностика',
    link('Цены на маркетинг для B2B', '/ceny', 'открытый прайс по всем услугам'),
    link('Разбор с основательницей', '/razbor', '10 000 ₽, созвон 60 минут: план и честный вердикт; если не найдём конкретных потерь бюджета или заявок, вернём полную сумму'),
    link('Бесплатный видеоразбор рекламы за 48 часов', '/videorazbor', 'видео 10–15 минут с экрана без обязательств'),
    '- Ориентиры цен из раздела /ceny: разбор 10 000 ₽; аудит от 5 000 ₽; стратегия от 40 000 ₽; исследования от 50 000 ₽; стратсессии от 70 000 ₽; сквозная аналитика и BI от 70 000 ₽; контекстная реклама (Директ и Google Ads) от 50 000 ₽/мес; реклама в Telegram от 45 000 ₽/мес; таргет VK/myTarget от 35 000 ₽/мес; таргет в Meta* и международный трафик от 45 000 ₽/мес; Brandformance от 90 000 ₽/мес; холодная лидогенерация от 45 000 ₽/мес; SEO и GEO от 60 000 ₽/мес; контент-стратегия от 50 000 ₽; SMM от 50 000 ₽/мес; PR от 80 000 ₽/мес; личный бренд от 70 000 ₽/мес; influence-маркетинг от 40 000 ₽/мес; лендинг от 70 000 ₽ / сайт от 130 000 ₽; презентации и КП на разных языках от 15 000 ₽; сопровождение «Система Роста» после разбора.',
    '',
    '## Услуги',
    link('Все услуги агентства Квинт', '/uslugi'),
    ...services.map((l) =>
      link(l.h1, landingPath(l), l.priceLabel ? `${l.priceLabel}. ${l.summary}` : l.summary),
    ),
    '',
    '## Отрасли',
    link('Все отрасли B2B', '/otrasli'),
    ...industries.map((l) => link(l.h1, landingPath(l), l.summary)),
    '',
    '## Бесплатные калькуляторы и инструменты',
    link('Калькулятор цены заявки и окупаемости рекламы', '/kalkulyator-zayavki', 'считает цену заявки, клиента и ROMI по воронке'),
    link('Калькулятор окупаемости рекламы для B2B', '/kalkulyator-okupaemosti', 'считает окупаемость, ROMI и предельную цену заявки'),
    link('Планировщик рекламного бюджета для B2B', '/planirovshchik-byudzheta', 'считает заявки, бюджет и план теста на 3 месяца'),
    '',
    '## Кейсы',
    link('Все кейсы агентства Квинт', '/cases'),
    ...cases.map((c) => link(c.title, `/cases/${c.slug}`, `${c.niche}: ${c.mainMetric} (${c.metricLabel})`)),
    '',
    '## Компания',
    link('Главная страница', '/'),
    link('О компании', '/o-kompanii', 'история, принципы, реквизиты'),
    link('Екатерина Данилкина, основательница агентства Квинт', '/ekaterina-danilkina', 'биография, опыт, выступления, сертификаты'),
    link('Контакты и реквизиты', '/kontakty', 'телефон, почта, Telegram, ИП'),
    '',
    '## Блог',
    link('Блог агентства Квинт', '/blog'),
    ...indexablePosts.map((p) => link(p.title, `/blog/${p.slug}`, p.excerpt)),
    '',
  ]

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
