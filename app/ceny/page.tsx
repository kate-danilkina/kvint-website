import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Plus } from 'lucide-react'
import PageShell from '@/components/landing/PageShell'
import Breadcrumbs from '@/components/landing/Breadcrumbs'
import CtaBlock from '@/components/landing/CtaBlock'
import { SqlVarianceChart } from '@/components/visuals/CaseCharts'
import { JsonLd, faqLd, SITE_URL, company } from '@/lib/seo'

interface PriceRow {
  name: string
  href: string
  price: string
  scope: string
  timing: string
  group: string
  schemaPrice?: number
  priceFrom?: boolean
  monthly?: boolean
}

const rows: PriceRow[] = [
  // Стратегия, аналитика и управление
  {
    group: 'Стратегия, аналитика и управление',
    name: 'Разбор рекламы и воронки с основательницей',
    href: '/razbor',
    price: '10 000 ₽',
    scope: 'Разбираем рекламу, сайт и путь клиента до сделки, считаем цену заявки и составляем пошаговый план. Если по итогам созвона не найдём ни одной конкретной потери бюджета или заявок, вернём полную сумму',
    timing: 'Созвон 60 минут',
    schemaPrice: 10000,
  },
  {
    group: 'Стратегия, аналитика и управление',
    name: 'Маркетинговый аудит',
    href: '/uslugi/marketingovyj-audit',
    price: 'от 5 000 ₽',
    scope: 'Проверяем рекламные кабинеты, сайт, цели в Метрике, обработку заявок и конкурентов, выдаём письменный отчёт с приоритетами. Бесплатно при заказе нескольких услуг сразу',
    timing: '4–7 рабочих дней',
    schemaPrice: 5000,
    priceFrom: true,
  },
  {
    group: 'Стратегия, аналитика и управление',
    name: 'Маркетинговая стратегия',
    href: '/uslugi/marketingovaya-strategiya',
    price: 'от 40 000 ₽',
    scope: 'Изучаем клиентов, спрос и конкурентов, формулируем сегменты и предложение, выбираем каналы, считаем тестовый бюджет и метрики. Ведёт основательница',
    timing: 'Срок после разбора',
    schemaPrice: 40000,
    priceFrom: true,
  },
  {
    group: 'Стратегия, аналитика и управление',
    name: 'Маркетинговые исследования',
    href: '/uslugi/marketingovye-issledovaniya',
    price: 'от 50 000 ₽',
    scope: 'Анализ рынка и спроса, глубинные интервью с клиентами и отказниками, тайный покупатель и конкурентная матрица',
    timing: 'От 10 рабочих дней',
    schemaPrice: 50000,
    priceFrom: true,
  },
  {
    group: 'Стратегия, аналитика и управление',
    name: 'Стратегические сессии',
    href: '/uslugi/strategicheskie-sessii',
    price: 'от 70 000 ₽',
    scope: 'Подготовка по цифрам, интервью с руководителями, фасилитация 1–2 дня онлайн или офлайн и дорожная карта на 6–12 месяцев',
    timing: '1–2 дня + подготовка',
    schemaPrice: 70000,
    priceFrom: true,
  },
  {
    group: 'Стратегия, аналитика и управление',
    name: 'Аутсорсинг маркетинга «Система Роста»',
    href: '/uslugi/soprovozhdenie',
    price: 'после разбора',
    scope: 'Полный цикл одной командой: стратегия, трафик, SEO и GEO, контент, SMM, PR, сайты и сквозная BI‑аналитика. Еженедельный отчёт и живой дашборд',
    timing: 'Договор от 3 месяцев',
  },
  {
    group: 'Стратегия, аналитика и управление',
    name: 'Сквозная аналитика и BI‑отчётность',
    href: '/uslugi/skvoznaya-analitika-i-bi',
    price: 'от 70 000 ₽',
    scope: 'Связываем рекламные кабинеты, сайт, коллтрекинг и CRM в единые дашборды (Yandex DataLens, Power BI), чтобы видеть ROMI и CAC в деньгах',
    timing: '2–4 недели',
    schemaPrice: 70000,
    priceFrom: true,
  },

  // Performance и платный трафик
  {
    group: 'Performance и платный трафик',
    name: 'Контекстная реклама (Яндекс Директ и Google Ads)',
    href: '/uslugi/kontekstnaya-reklama',
    price: 'от 50 000 ₽/мес',
    scope: 'Поиск и РСЯ в Яндекс Директе (РФ), Search и Performance Max в Google Ads (СНГ и зарубежные рынки). Раздельный учёт каналов, отсев спама и еженедельный контроль цены заявки',
    timing: 'Помесячно',
    schemaPrice: 50000,
    priceFrom: true,
    monthly: true,
  },
  {
    group: 'Performance и платный трафик',
    name: 'Реклама в Telegram (Telegram Ads и посевы)',
    href: '/uslugi/reklama-v-telegram',
    price: 'от 45 000 ₽/мес',
    scope: 'Официальный кабинет Telegram Ads и посевы в проверенных каналах без накруток, маркировка рекламы (ERID/ОРД), учёт цены подписчика и заявки',
    timing: 'Помесячно',
    schemaPrice: 45000,
    priceFrom: true,
    monthly: true,
  },
  {
    group: 'Performance и платный трафик',
    name: 'Таргетированная реклама (VK Реклама, myTarget)',
    href: '/uslugi/targetirovannaya-reklama-vk',
    price: 'от 35 000 ₽/мес',
    scope: 'Настройка и ведение VK Рекламы (ВКонтакте, ОК и сеть бывшего myTarget), тестирование аудиторий и креативов, пиксель и передача заявок в CRM',
    timing: 'Помесячно',
    schemaPrice: 35000,
    priceFrom: true,
    monthly: true,
  },
  {
    group: 'Performance и платный трафик',
    name: 'Таргет в Meta* и международный трафик (СНГ и мир)',
    href: '/uslugi/mezhdunarodnyj-trafik-i-meta',
    price: 'от 45 000 ₽/мес',
    scope: 'Запуск Meta Ads* (Instagram*, Facebook*) и международного трафика строго для зарубежных рынков и СНГ с локализацией офферов и серверной аналитикой',
    timing: 'Помесячно',
    schemaPrice: 45000,
    priceFrom: true,
    monthly: true,
  },
  {
    group: 'Performance и платный трафик',
    name: 'Brandformance и медийная реклама',
    href: '/uslugi/brandformance-i-medijnaya-reklama',
    price: 'от 90 000 ₽/мес',
    scope: 'Охватные медийные и видеокампании в связке с ретаргетингом и замером роста брендового спроса и post-view конверсий',
    timing: 'Помесячно',
    schemaPrice: 90000,
    priceFrom: true,
    monthly: true,
  },
  {
    group: 'Performance и платный трафик',
    name: 'Холодная лидогенерация (парсинг и аутрич)',
    href: '/uslugi/holodnaya-lidogeneraciya',
    price: 'от 45 000 ₽/мес',
    scope: 'Сбор и валидация баз ЛПР, прогрев резервных доменов, цепочки персональных касаний в email/Telegram и передача тёплых диалогов в отдел продаж',
    timing: 'Помесячно',
    schemaPrice: 45000,
    priceFrom: true,
    monthly: true,
  },

  // Поиск, контент, SMM, PR и бренд
  {
    group: 'Поиск, контент, SMM, PR и бренд',
    name: 'SEO и GEO‑продвижение (нейросети)',
    href: '/uslugi/seo-i-geo',
    price: 'от 60 000 ₽/мес',
    scope: 'Аудит сайта, структура страниц под услуги и отрасли, тексты, техническая база, внешние упоминания и ежемесячный замер позиций и ответов Алисы AI, ChatGPT и Perplexity',
    timing: 'Помесячно',
    schemaPrice: 60000,
    priceFrom: true,
    monthly: true,
  },
  {
    group: 'Поиск, контент, SMM, PR и бренд',
    name: 'Контент-стратегия и контент-маркетинг',
    href: '/uslugi/kontent-strategiya',
    price: 'от 50 000 ₽',
    scope: 'Редполитика, контент-план на 3 месяца, экспертные статьи для блога, VC/Habr, кейсы с цифрами и дистрибуция',
    timing: 'Разово или помесячно',
    schemaPrice: 50000,
    priceFrom: true,
  },
  {
    group: 'Поиск, контент, SMM, PR и бренд',
    name: 'SMM‑сопровождение',
    href: '/uslugi/smm-soprovozhdenie',
    price: 'от 50 000 ₽/мес',
    scope: 'Упаковка площадок, контент-план, тексты, дизайн, регулярный постинг в Telegram, ВКонтакте и других соцсетях и работа с аудиторией',
    timing: 'Помесячно',
    schemaPrice: 50000,
    priceFrom: true,
    monthly: true,
  },
  {
    group: 'Поиск, контент, SMM, PR и бренд',
    name: 'PR‑сопровождение',
    href: '/uslugi/pr-soprovozhdenie',
    price: 'от 80 000 ₽/мес',
    scope: 'Пресс-офис, медиакит, публикации и комментарии в деловых и отраслевых СМИ, авторские колонки, подкасты, конференции и репутация',
    timing: 'От 3 месяцев',
    schemaPrice: 80000,
    priceFrom: true,
    monthly: true,
  },
  {
    group: 'Поиск, контент, SMM, PR и бренд',
    name: 'Личный бренд основателя и экспертов',
    href: '/uslugi/lichnyj-brend',
    price: 'от 70 000 ₽/мес',
    scope: 'Распаковка смыслов, позиционирование, ведение авторских каналов по коротким интервью с сохранением вашего голоса, СМИ и выступления',
    timing: 'Помесячно',
    schemaPrice: 70000,
    priceFrom: true,
    monthly: true,
  },
  {
    group: 'Поиск, контент, SMM, PR и бренд',
    name: 'Influence-маркетинг (реклама у блогеров)',
    href: '/uslugi/influence-marketing',
    price: 'от 40 000 ₽/мес',
    scope: 'Подбор проверенных блогеров без накруток, переговоры, нативные ТЗ, маркировка ERID и таблица окупаемости по каждому автору',
    timing: 'Помесячно',
    schemaPrice: 40000,
    priceFrom: true,
    monthly: true,
  },

  // Сайты и продающая упаковка
  {
    group: 'Сайты и продающая упаковка',
    name: 'Разработка сайтов и посадочных страниц',
    href: '/uslugi/razrabotka-sajtov',
    price: 'ленд от 70 000 ₽ · сайт от 130 000 ₽',
    scope: 'Маркетинговый прототип, тексты, индивидуальный дизайн, адаптивная вёрстка (Tilda / Webflow / Next.js), SEO‑база, цели в Метрике и интеграция с CRM',
    timing: 'От 10–14 дней (лендинг)',
    schemaPrice: 70000,
    priceFrom: true,
  },
  {
    group: 'Сайты и продающая упаковка',
    name: 'Презентации и КП на разных языках',
    href: '/uslugi/prezentacii-i-kp',
    price: 'от 15 000 ₽',
    scope: 'Продающие КП, презентации компании и питч-деки на русском, английском и других языках: смыслы, структура, дизайн, PDF и редактируемый исходник',
    timing: 'От 3–5 рабочих дней',
    schemaPrice: 15000,
    priceFrom: true,
  },
]

const GROUP_ORDER = [
  'Стратегия, аналитика и управление',
  'Performance и платный трафик',
  'Поиск, контент, SMM, PR и бренд',
  'Сайты и продающая упаковка',
]

const budgetFactors = [
  {
    title: 'Работа команды агентства',
    text: 'Фиксированная оплата по договору за выбранные услуги из прайса выше. Мы не берём скрытый процент от рекламного бюджета',
  },
  {
    title: 'Рекламный бюджет на площадках',
    text: 'От 60 000 ₽ в месяц. Вы пополняете кабинеты Яндекса, VK, Telegram или зарубежных площадок напрямую со своего счёта, все доступы и статистика принадлежат вам',
  },
  {
    title: 'Сайт, цели и учёт заявок',
    text: 'Настраиваем цели в Метрике / GA4 и связываем их с CRM или BI‑дашбордом. Без этого видно только клики, а не реальную цену обращения',
  },
  {
    title: 'Цена заявки и порог окупаемости',
    text: 'Зависит от среднего чека, маржинальности и конверсии отдела продаж. Предельную цену заявки считаем до запуска рекламы',
  },
]

const faq = [
  {
    q: 'Почему у части услуг указана цена «от», а сопровождение считаете после разбора?',
    a: 'Объём работы зависит от числа направлений, регионов, рекламных кабинетов, языков и состояния сайта. Точную смету называем после разбора, до подписания договора',
  },
  {
    q: 'Входит ли рекламный бюджет в стоимость ведения контекстной или таргетированной рекламы?',
    a: 'Нет. Указанная в прайсе сумма (например, от 50 000 ₽/мес за контекст или от 45 000 ₽/мес за Telegram) — это работа команды по настройке, ведению и аналитике. Рекламный бюджет оплачивается отдельно напрямую на площадки',
  },
  {
    q: 'Как работает оплата разбора за 10 000 ₽ и гарантия возврата?',
    a: 'Стоимость разбора 10 000 ₽. Если по итогам созвона не найдём ни одной конкретной потери бюджета или заявок, вернём полную сумму',
  },
  {
    q: 'Можно ли заказать одну услугу отдельно, например только презентацию, сайт или PR?',
    a: 'Да. Вы можете взять любую услугу точечно (от КП за 15 000 ₽ до разработки сайта, стратсессии или запуска Telegram), а можете собрать команду под ключ в формате «Система Роста»',
  },
  {
    q: 'Кому принадлежат рекламные кабинеты, аналитика и контакты клиентов?',
    a: 'Только вам. Кабинеты, сайты, счётчики Метрики, BI‑дашборды, исходники и полученные заявки оформляются на вашу компанию и остаются у вас при любом сценарии работы',
  },
]

function offerCatalogLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: `Цены на услуги агентства «${company.name}»`,
    description: 'Открытый прайс маркетингового агентства полного цикла «Квинт»: стратегия, исследования, BI, контекст, Telegram, таргет, SEO/GEO, SMM, PR, сайты и презентации',
    url: `${SITE_URL}/ceny`,
    itemListElement: rows.map((r, index) => {
      const priceSpec = r.schemaPrice
        ? {
            '@type': r.monthly ? 'UnitPriceSpecification' : 'PriceSpecification',
            ...(r.priceFrom ? { minPrice: r.schemaPrice } : { price: r.schemaPrice }),
            priceCurrency: 'RUB',
            ...(r.monthly
              ? { referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON', unitText: 'месяц' } }
              : {}),
          }
        : undefined
      return {
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Service',
          name: r.name,
          description: r.scope,
          url: `${SITE_URL}${r.href}`,
          provider: { '@id': `${SITE_URL}/#organization` },
          ...(priceSpec
            ? {
                offers: {
                  '@type': 'Offer',
                  url: `${SITE_URL}${r.href}`,
                  priceCurrency: 'RUB',
                  priceSpecification: priceSpec,
                },
              }
            : {}),
        },
      }
    }),
  }
}

export const metadata: Metadata = {
  title: 'Цены маркетингового агентства полного цикла «Квинт»',
  description:
    'Прайс агентства Квинт: разбор 10 000 ₽, аудит от 5 000 ₽, стратегия от 40 000 ₽, контекст от 50 000 ₽/мес, Telegram и Meta* от 45 000 ₽/мес, SMM от 50 000 ₽, PR от 80 000 ₽, сайты от 70 000 ₽, КП от 15 000 ₽',
}

export default function PricesPage() {
  return (
    <PageShell>
      <JsonLd data={[offerCatalogLd(), faqLd(faq)]} />
      <Breadcrumbs items={[{ name: 'Цены', path: '/ceny' }]} />

      <header className="mb-fluid-l">
        <p className="eyebrow mb-4">
          Прайс агентства · Актуально на <time dateTime="2026-12">декабрь 2026</time>
        </p>
        <h1 className="section-title mb-6">Цены маркетингового агентства «Квинт»</h1>
        <p className="text-text/85 text-lg leading-relaxed max-w-3xl">
          Работаем с B2B, сложными нишами, премиумом, медициной и B2C. Стартуем с часового разбора рекламы и воронки с основательницей за 10 000 ₽.
          Точную смету фиксируем после разбора, когда понятны объём, число каналов и состояние аналитики.
          Рекламные бюджеты оплачиваете отдельно напрямую в кабинеты площадок
        </p>
      </header>

      {/* Pricing tables by category */}
      <section className="mb-fluid-xl flex flex-col gap-10" aria-labelledby="price-table">
        <h2 id="price-table" className="section-title !text-step-3">Прайс по направлениям</h2>

        {GROUP_ORDER.map((groupName) => {
          const groupRows = rows.filter((r) => r.group === groupName)
          return (
            <div key={groupName}>
              <h3 className="font-display font-bold uppercase text-text text-xl tracking-tight mb-4">
                {groupName}
              </h3>
              <div
                className="overflow-x-auto rounded-2xl bg-bg-2 p-5 sm:p-6"
                tabIndex={0}
                role="region"
                aria-label={`Прайс: ${groupName}`}
              >
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-black/10 text-xs font-mono uppercase tracking-wide text-muted">
                      <th scope="col" className="pb-3 pr-6 font-normal w-[26%]">Услуга</th>
                      <th scope="col" className="pb-3 pr-6 font-normal w-[19%]">Стоимость</th>
                      <th scope="col" className="pb-3 pr-6 font-normal w-[39%]">Что входит</th>
                      <th scope="col" className="pb-3 font-normal w-[16%]">Срок и формат</th>
                    </tr>
                  </thead>
                  <tbody>
                    {groupRows.map((r) => (
                      <tr key={r.name} className="border-b border-black/[0.07] last:border-b-0 align-top">
                        <td className="py-4 pr-6">
                          <Link href={r.href} className="text-text font-medium link-underline">
                            {r.name}
                          </Link>
                        </td>
                        <td className="py-4 pr-6 font-mono text-text">{r.price}</td>
                        <td className="py-4 pr-6 text-text/75 leading-relaxed">{r.scope}</td>
                        <td className="py-4 text-muted font-mono text-xs">{r.timing}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )
        })}

        <p className="text-xs font-mono text-muted leading-relaxed max-w-3xl">
          *Meta Platforms Inc. (Facebook и Instagram) признана экстремистской организацией и запрещена на территории РФ. Настройка рекламы в Meta Ads* оказывается исключительно для зарубежных рынков и стран СНГ.
        </p>
      </section>

      {/* Budget structure + link to informational blog post */}
      <section className="mb-fluid-xl" aria-labelledby="budget-structure">
        <h2 id="budget-structure" className="section-title !text-step-3 mb-fluid-s">Из чего складывается бюджет</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
          {budgetFactors.map((item) => (
            <div key={item.title} className="rounded-2xl bg-bg-2 p-5 sm:p-6">
              <h3 className="font-semibold text-text text-lg leading-snug mb-2">{item.title}</h3>
              <p className="text-muted leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mb-6">
          <SqlVarianceChart caseHref="/cases/kadry-online-seo" caseLabel="Кейс «Кадры Онлайн»" />
        </div>

        <div className="rounded-2xl border border-black/10 p-6 sm:p-7 flex flex-col gap-4 max-w-3xl">
          <p className="text-text/85 leading-relaxed">
            Если нужно разобраться, почему похожие на вид коммерческие предложения разных подрядчиков отличаются
            в цене в 2–3 раза, почитайте наш подробный разбор в блоге:{' '}
            <Link href="/blog/stoimost-marketinga-chto-vhodit" className="text-accent font-medium hover:underline">
              «Стоимость маркетинга для B2B: из чего складывается цена»
            </Link>
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              { href: '/kalkulyator-zayavki', label: 'Калькулятор цены заявки' },
              { href: '/kalkulyator-okupaemosti', label: 'Калькулятор окупаемости рекламы' },
              { href: '/planirovshchik-byudzheta', label: 'Планировщик бюджета' },
            ].map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="inline-flex items-center gap-1.5 rounded-full bg-bg-2 px-4 py-2 text-sm text-text/90 hover:text-text transition-colors"
              >
                {tool.label}
                <ArrowRight size={14} className="text-muted" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-fluid-xl" aria-labelledby="ceny-faq">
        <h2 id="ceny-faq" className="section-title !text-step-3 mb-fluid-s">Частые вопросы о ценах и бюджете</h2>
        <div className="rounded-2xl bg-bg-2 px-5 sm:px-7">
          {faq.map((f, i) => (
            <details key={f.q} className={`group ${i > 0 ? 'border-t border-black/[0.06]' : ''}`}>
              <summary className="flex items-center justify-between gap-6 py-5 cursor-pointer list-none text-text text-lg font-medium [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus size={18} className="text-muted flex-shrink-0 transition-transform group-open:rotate-45" aria-hidden />
              </summary>
              <p className="text-muted leading-relaxed pb-5 max-w-3xl">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mb-fluid-l">
        <CtaBlock title="Посчитаем бюджет под вашу задачу на разборе" />
      </div>

      <nav aria-label="Связанные разделы">
        <h2 className="eyebrow mb-3">Смотрите также</h2>
        <ul className="flex flex-wrap gap-2">
          {[
            { href: '/uslugi', label: 'Все 20 услуг' },
            { href: '/otrasli', label: 'Отрасли' },
            { href: '/cases', label: 'Кейсы с цифрами' },
            { href: '/blog', label: 'Блог' },
            { href: '/razbor', label: 'Разбор с основательницей' },
          ].map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-flex items-center gap-1.5 rounded-full bg-bg-2 px-4 py-2 text-sm text-text/90 hover:text-text transition-colors"
              >
                {item.label}
                <ArrowRight size={14} className="text-muted" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </PageShell>
  )
}
