import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, Plus } from 'lucide-react'
import PageShell from '@/components/landing/PageShell'
import Breadcrumbs from '@/components/landing/Breadcrumbs'
import CtaBlock from '@/components/landing/CtaBlock'
import Badge from '@/components/ui/Badge'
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
    name: 'Разбор рекламы и CRM с основательницей',
    href: '/razbor',
    price: '10 000 ₽',
    scope: 'За 60 минут разбираем рекламу, сайт и путь клиента в CRM, считаем цену заявки и даём план правок. 100% суммы засчитываем в Пилот за 90 000 ₽. Если не найдём ни одной конкретной потери бюджета или заявок, вернём полную сумму',
    timing: 'Созвон 60 минут · зачёт 100%',
    schemaPrice: 10000,
  },
  {
    group: 'Стратегия, аналитика и управление',
    name: 'Отдел B2B‑роста (аутсорсинг маркетинга)',
    href: '/uslugi/soprovozhdenie',
    price: 'Пилот 90 000 ₽ · от 145 000 ₽/мес',
    scope: 'Вход через 30‑дневный Пилот за 90 000 ₽ (правка посадочной + Директ/Карты + CRM‑дашборд, запуск за ≤ 10 раб. дней), далее тарифы Старт (145 000 ₽/мес), Флагман «Отдел B2B‑роста» (195 000 ₽/мес) или Масштаб (260 000 ₽/мес)',
    timing: 'Помесячно, без 3-мес. привязки',
    schemaPrice: 145000,
    priceFrom: true,
    monthly: true,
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
    price: 'от 70 000 ₽',
    scope: 'Изучаем клиентов, спрос и конкурентов, формулируем сегменты и предложение, выбираем каналы, считаем тестовый бюджет и метрики. Ведёт основательница',
    timing: 'От 10 рабочих дней',
    schemaPrice: 70000,
    priceFrom: true,
  },
  {
    group: 'Стратегия, аналитика и управление',
    name: 'Маркетинговые исследования',
    href: '/uslugi/marketingovye-issledovaniya',
    price: 'от 70 000 ₽',
    scope: 'Анализ рынка и спроса, глубинные интервью с клиентами и отказниками, тайный покупатель и конкурентная матрица',
    timing: 'От 10 рабочих дней',
    schemaPrice: 70000,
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
    price: 'от 60 000 ₽/мес',
    scope: 'Поиск и РСЯ в Яндекс Директе (РФ), Search и Performance Max в Google Ads (СНГ и зарубежные рынки). Раздельный учёт каналов, отсев спама и контроль цены SQL. Доступно также в Пилоте за 90 000 ₽',
    timing: 'Помесячно',
    schemaPrice: 60000,
    priceFrom: true,
    monthly: true,
  },
  {
    group: 'Performance и платный трафик',
    name: 'Продвижение на Яндекс Картах',
    href: '/uslugi/prodvizhenie-na-kartah',
    price: 'от 20 000 ₽/мес',
    scope: 'Для компаний с физическим адресом (производство, шоурум, офис продаж): карточка в Яндекс Бизнесе, связка с сайтом, сбор отзывов и учёт звонков. В связке с Директом входит в Пилот за 90 000 ₽',
    timing: 'Помесячно',
    schemaPrice: 20000,
    priceFrom: true,
    monthly: true,
  },
  {
    group: 'Performance и платный трафик',
    name: 'Реклама в Telegram (Telegram Ads и посевы)',
    href: '/uslugi/reklama-v-telegram',
    price: 'от 60 000 ₽/мес',
    scope: 'Официальный кабинет Telegram Ads и посевы в проверенных каналах без накруток, маркировка рекламы (ERID/ОРД), учёт цены подписчика и заявки',
    timing: 'Помесячно',
    schemaPrice: 60000,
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
    price: 'от 75 000 ₽/мес',
    scope: 'Аудит сайта, структура страниц под услуги и отрасли, тексты с фактами, разметка Schema.org, внешние упоминания и ежемесячный замер позиций и ответов Алисы AI, ChatGPT и Perplexity (на рынке только GEO стоит 130–400 тыс. ₽/мес)',
    timing: 'Помесячно',
    schemaPrice: 75000,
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
    timing: 'Помесячно',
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
    price: 'ленд от 70 000 ₽ · сайт от 140 000 ₽',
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

const retainers = [
  {
    name: 'Старт',
    price: '145 000 ₽/мес',
    badge: null as string | null,
    featured: false,
    forWho: 'Закрепить один окупаемый канал и прозрачную отчётность',
    items: [
      '1 приоритетный канал (Директ / Карты или SEO/GEO)',
      'Точечные доработки посадочной страницы и BI‑дашборд',
      'Выделенный PM и еженедельные отчёты по SQL',
      'Помесячно, уведомление о выходе за 14 дней',
    ],
  },
  {
    name: 'Отдел B2B‑роста',
    price: '195 000 ₽/мес',
    badge: 'Флагман',
    featured: true,
    forWho: 'Заменить штатного senior-маркетолога и разрозненных подрядчиков',
    items: [
      'Сайт + Яндекс Директ и Яндекс Карты в связке',
      'SEO и GEO‑продвижение в Алисе AI, ChatGPT и Perplexity',
      'CRM‑дашборд по заявкам и сделкам в реальном времени',
      'Выделенный PM + стратегический контроль Екатерины Данилкиной',
      'Помесячно, уведомление о выходе за 14 дней',
    ],
  },
  {
    name: 'Масштаб',
    price: '260 000 ₽/мес',
    badge: null as string | null,
    featured: false,
    forWho: 'Несколько продуктовых направлений и ускоренный рост доли рынка',
    items: [
      'Всё из тарифа «Отдел B2B‑роста»',
      'Усиленное SEO и GEO (больше страниц и внешних площадок)',
      'Подключение Telegram Ads или PR‑сопровождения',
      'Расширенная сквозная BI‑аналитика по направлениям',
      'Помесячно, уведомление о выходе за 14 дней',
    ],
  },
]

const budgetFactors = [
  {
    title: 'Работа команды агентства',
    text: 'Фиксированная оплата по договору за выбранный тариф или отдельную услугу из прайса. Мы не берём скрытый процент от рекламного бюджета',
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
    text: 'Зависит от среднего чека, маржинальности и конверсии отдела продаж. Предельную цену заявки считаем на разборе до запуска рекламы',
  },
]

const faq = [
  {
    q: 'Как работает вход: Разбор → Пилот → Отдел B2B‑роста?',
    a: 'Шаг 0: часовой разбор рекламы и CRM с Екатериной Данилкиной за 10 000 ₽ (100% суммы засчитывается в Пилот; если не найдём ни одной конкретной потери, вернём оплату). Шаг 1: 30‑дневный Пилот «Первые SQL за 30 дней» за 90 000 ₽ фикс с запуском за ≤ 10 рабочих дней по договору. Шаг 2: помесячные ретейнеры Старт (145 000 ₽/мес), Флагман «Отдел B2B‑роста» (195 000 ₽/мес) или Масштаб (260 000 ₽/мес)',
  },
  {
    q: 'Есть ли обязательная привязка на 3 месяца?',
    a: 'Нет. После 30‑дневного пилота мы работаем помесячно. Для выхода или паузы достаточно уведомить за 14 дней. До оплаты пилота знакомим с выделенным PM и профильным специалистом и даём reference-звонок с 1–2 клиентами',
  },
  {
    q: 'Входит ли рекламный бюджет в стоимость тарифов и ведения рекламы?',
    a: 'Нет. Суммы в прайсе (Пилот 90 000 ₽, ретейнеры 145–260 тыс. ₽/мес, ведение контекста или Telegram от 60 000 ₽/мес) покрывают работу команды. Рекламный бюджет вы оплачиваете отдельно напрямую в свои кабинеты на площадках',
  },
  {
    q: 'Почему у части точечных услуг указана цена «от»?',
    a: 'Итоговый объём зависит от числа направлений, регионов, рекламных кабинетов и состояния сайта. Тарифы Пилота (90 000 ₽) и ретейнеров (145 / 195 / 260 тыс. ₽/мес) фиксированы, а смету по точечной услуге называем до подписания договора',
  },
  {
    q: 'Можно ли заказать одну услугу отдельно, без ретейнера?',
    a: 'Да. Вы можете взять любую из 21 услуги точечно (от КП за 15 000 ₽ и Яндекс Карт от 20 000 ₽/мес до сайта, SEO/GEO или стратегии), либо собрать выделенный отдел маркетинга через Пилот за 90 000 ₽ и тарифы «Отдела B2B‑роста»',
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
    description: 'Открытый прайс B2B‑агентства «Квинт»: разбор 10 000 ₽ с зачётом в Пилот 90 000 ₽, ретейнеры 145 / 195 / 260 тыс. ₽/мес помесячно и 21 отдельная услуга',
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
  title: 'Цены B2B‑агентства: Пилот 90 000 ₽ и тарифы',
  description:
    'Цены Квинта: разбор 10 000 ₽ (зачёт в Пилот), Пилот 90 000 ₽ на 30 дней, тарифы 145/195/260 тыс. ₽/мес помесячно, Директ от 60 000 ₽, SEO/GEO от 75 000 ₽',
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
          Работаем со сложными B2B‑нишами: производство, оборудование, стройка, опт, B2B‑услуги и IT.
          Открытые тарифы на аутсорсинг без 3-месячной привязки и полный прайс на 21 отдельную услугу.
          Рекламные бюджеты вы оплачиваете отдельно напрямую в свои кабинеты на площадках
        </p>
      </header>

      {/* Product ladder: Razbor -> Pilot -> B2B Growth Department */}
      <section className="mb-fluid-xl" aria-labelledby="entry-ladder">
        <h2 id="entry-ladder" className="section-title !text-step-3 mb-3">
          Как заходим в проект: Разбор → Пилот → Отдел B2B‑роста
        </h2>
        <p className="text-muted max-w-3xl mb-6 leading-relaxed">
          Не просим предоплату за квартал до первых цифр. Сначала разбираем текущую экономику, затем запускаем 30‑дневный пилот по фиксированной цене и только после этого переходим на помесячный тариф.
        </p>

        {/* Step 0 + Step 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="rounded-2xl bg-bg-2 p-6 sm:p-7 border border-black/[0.08] flex flex-col">
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="eyebrow">Шаг 0 · Диагностика</span>
              <Badge variant="accent">100% зачёт в Пилот</Badge>
            </div>
            <h3 className="font-display font-bold uppercase text-text text-xl tracking-tight mb-2">
              <Link href="/razbor" className="link-underline">Разбор рекламы и CRM</Link>
            </h3>
            <p className="font-mono font-bold text-text text-2xl mb-3">10 000 ₽</p>
            <p className="text-sm text-text/80 leading-relaxed mb-4">
              60 минут онлайн с основательницей Екатериной Данилкиной. Проверяем кабинеты, сайт и воронку в CRM, считаем предельную цену заявки и отдаём план правок.
            </p>
            <ul className="mt-auto flex flex-col gap-2 text-sm text-muted">
              <li className="flex items-start gap-2">
                <Check size={15} className="text-up mt-0.5 flex-shrink-0" aria-hidden />
                <span>100% суммы (10 000 ₽) засчитываем в стоимость Пилота</span>
              </li>
              <li className="flex items-start gap-2">
                <Check size={15} className="text-up mt-0.5 flex-shrink-0" aria-hidden />
                <span>Возврат 100%, если не найдём ни одной конкретной потери бюджета или заявок</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl bg-bg-2 p-6 sm:p-7 border border-accent/30 flex flex-col">
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="eyebrow !text-accent">Шаг 1 · 30 дней фикс</span>
              <Badge variant="flagship">Запуск ≤ 10 раб. дней</Badge>
            </div>
            <h3 className="font-display font-bold uppercase text-text text-xl tracking-tight mb-2">
              <Link href="/uslugi/soprovozhdenie" className="link-underline">Пилот «Первые SQL за 30 дней»</Link>
            </h3>
            <p className="font-mono font-bold text-text text-2xl mb-3">90 000 ₽ фикс</p>
            <p className="text-sm text-text/80 leading-relaxed mb-4">
              Правка посадочной страницы + запуск Яндекс Директа / Яндекс Карт + дашборд CRM. Проверяем экономику на реальных заявках за месяц.
            </p>
            <ul className="mt-auto flex flex-col gap-2 text-sm text-muted">
              <li className="flex items-start gap-2">
                <Check size={15} className="text-up mt-0.5 flex-shrink-0" aria-hidden />
                <span>Запуск рекламы и дашборда за ≤ 10 рабочих дней фиксируем в договоре</span>
              </li>
              <li className="flex items-start gap-2">
                <Check size={15} className="text-up mt-0.5 flex-shrink-0" aria-hidden />
                <span>Знакомство с выделенным PM и профильным спецом + reference-звонок с 1–2 клиентами до оплаты</span>
              </li>
              <li className="flex items-start gap-2">
                <Check size={15} className="text-up mt-0.5 flex-shrink-0" aria-hidden />
                <span>2 недели доработки бесплатно при соблюдении SLA отдела продаж</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Step 2: Retainers */}
        <p className="eyebrow mb-3">Шаг 2 · Ретейнеры помесячно (уведомление о выходе за 14 дней, без обязаловки на 3 месяца)</p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          {retainers.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl bg-bg-2 p-6 flex flex-col border ${
                plan.featured ? 'border-accent ring-1 ring-accent/20' : 'border-black/[0.08]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="font-display font-bold uppercase text-text text-lg tracking-tight">{plan.name}</h3>
                {plan.badge && <Badge variant="flagship">{plan.badge}</Badge>}
              </div>
              <p className="font-mono font-bold text-text text-2xl mb-2">{plan.price}</p>
              <p className="text-sm text-muted mb-5 leading-relaxed">{plan.forWho}</p>
              <ul className="flex flex-col gap-2.5 text-sm text-text/85 mb-5">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check size={15} className="text-up mt-0.5 flex-shrink-0" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/uslugi/soprovozhdenie"
                className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
              >
                Подробнее об условиях
                <ArrowRight size={14} aria-hidden />
              </Link>
            </div>
          ))}
        </div>

        {/* Compact comparison vs in-house senior marketer */}
        <div className="rounded-2xl bg-bg-2 p-6 sm:p-7 border border-black/[0.08]">
          <p className="eyebrow mb-3">Сравнение экономики</p>
          <h3 className="font-display font-bold uppercase text-text text-lg sm:text-xl tracking-tight mb-4">
            Штатный senior B2B‑маркетолог vs Флагман «Отдел B2B‑роста»
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-black/10 text-xs font-mono uppercase tracking-wide text-muted">
                  <th scope="col" className="pb-3 pr-6 font-normal w-[24%]">Критерий</th>
                  <th scope="col" className="pb-3 pr-6 font-normal w-[38%]">Штатный senior B2B‑маркетолог</th>
                  <th scope="col" className="pb-3 font-normal w-[38%] text-text">Флагман «Отдел B2B‑роста»</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-black/[0.07] align-top">
                  <td className="py-3.5 pr-6 font-medium text-text">Расход в месяц</td>
                  <td className="py-3.5 pr-6 text-muted">200–390 тыс. ₽/мес (оклад + налоги + отдельные подрядчики на сайт, Директ и SEO)</td>
                  <td className="py-3.5 font-mono font-medium text-text">195 000 ₽/мес (вся команда в одной цене)</td>
                </tr>
                <tr className="border-b border-black/[0.07] align-top">
                  <td className="py-3.5 pr-6 font-medium text-text">Срок запуска</td>
                  <td className="py-3.5 pr-6 text-muted">1–3 месяца на поиск, онбординг и подбор подрядчиков</td>
                  <td className="py-3.5 text-text/90">Запуск в Пилоте за ≤ 10 рабочих дней по договору</td>
                </tr>
                <tr className="align-top">
                  <td className="py-3.5 pr-6 font-medium text-text">Риск ошибки</td>
                  <td className="py-3.5 pr-6 text-muted">Потеря 3–6 месяцев оклада и бюджета при промахе с наймом</td>
                  <td className="py-3.5 text-text/90">Проверка на Пилоте за 90 000 ₽, далее помесячно с выходом за 14 дней</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing tables by category (all 21 services + razbor) */}
      <section className="mb-fluid-xl flex flex-col gap-10" aria-labelledby="price-table">
        <div>
          <h2 id="price-table" className="section-title !text-step-3 mb-2">Полный прайс по всем 21 услуге</h2>
          <p className="text-muted max-w-2xl">
            Любое направление можно заказать точечно без перехода на ретейнер.
          </p>
        </div>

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
                      <th scope="col" className="pb-3 pr-6 font-normal w-[21%]">Стоимость</th>
                      <th scope="col" className="pb-3 pr-6 font-normal w-[37%]">Что входит</th>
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
        <CtaBlock title="Посчитаем экономику и план Пилота на разборе" />
      </div>

      <nav aria-label="Связанные разделы">
        <h2 className="eyebrow mb-3">Смотрите также</h2>
        <ul className="flex flex-wrap gap-2">
          {[
            { href: '/uslugi', label: 'Все услуги (21)' },
            { href: '/uslugi/soprovozhdenie', label: 'Отдел B2B‑роста' },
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
