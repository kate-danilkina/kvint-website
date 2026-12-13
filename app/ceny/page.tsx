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
  schemaPrice?: number
  priceFrom?: boolean
  monthly?: boolean
}

const rows: PriceRow[] = [
  {
    name: 'Разбор рекламы и воронки с основательницей',
    href: '/razbor',
    price: '10 000 ₽',
    scope: 'Разбираем рекламу, сайт и путь клиента до сделки, считаем цену заявки и составляем пошаговый план. Если по итогам созвона не найдём ни одной конкретной потери бюджета или заявок, вернём полную сумму',
    timing: 'Созвон 60 минут',
    schemaPrice: 10000,
  },
  {
    name: 'Маркетинговый аудит',
    href: '/uslugi/marketingovyj-audit',
    price: 'от 5 000 ₽',
    scope: 'Проверяем рекламные кабинеты, сайт, цели в Метрике, обработку заявок и конкурентов, выдаём письменный отчёт с приоритетами. Бесплатно при заказе нескольких услуг сразу',
    timing: '4–7 рабочих дней',
    schemaPrice: 5000,
    priceFrom: true,
  },
  {
    name: 'Маркетинговая стратегия',
    href: '/uslugi/marketingovaya-strategiya',
    price: 'от 40 000 ₽',
    scope: 'Изучаем клиентов, спрос и конкурентов, формулируем сегменты и предложение, выбираем каналы, считаем тестовый бюджет и метрики. Ведёт основательница',
    timing: 'Точный срок после разбора',
    schemaPrice: 40000,
    priceFrom: true,
  },
  {
    name: 'Сопровождение «Система Роста»',
    href: '/uslugi/soprovozhdenie',
    price: 'считаем после разбора',
    scope: 'Ведём рекламу, Яндекс Карты, сайт, SEO и сквозную аналитику одной командой. Присылаем отчёт каждую неделю и открываем доступ к дашборду',
    timing: 'Договор от 3 месяцев',
  },
  {
    name: 'Яндекс Директ для B2B',
    href: '/uslugi/yandex-direct',
    price: 'от 45 000 ₽/мес',
    scope: 'Собираем узкие запросы, настраиваем и ведём поиск и РСЯ, подключаем цели в Метрике и отчитываемся раз в неделю. Рекламный бюджет оплачиваете отдельно, от 60 000 ₽/мес',
    timing: 'Помесячно',
    schemaPrice: 45000,
    priceFrom: true,
    monthly: true,
  },
  {
    name: 'Контекстная реклама (поиск и РСЯ)',
    href: '/uslugi/kontekstnaya-reklama',
    price: 'от 45 000 ₽/мес',
    scope: 'Запускаем и считаем поиск и РСЯ раздельно, отсекаем нецелевые показы и спам в CRM, контролируем цену заявки каждую неделю',
    timing: 'Помесячно',
    schemaPrice: 45000,
    priceFrom: true,
    monthly: true,
  },
  {
    name: 'Продвижение на Яндекс Картах',
    href: '/uslugi/prodvizhenie-na-kartah',
    price: '20 000 ₽/мес',
    scope: 'Оформляем карточку компании, связываем её с сайтом, налаживаем сбор отзывов, считаем звонки и маршруты в Метрике, готовим скрипты звонков',
    timing: 'Помесячно',
    schemaPrice: 20000,
    monthly: true,
  },
  {
    name: 'SEO и видимость в нейросетях',
    href: '/uslugi/seo-i-geo',
    price: 'от 60 000 ₽/мес',
    scope: 'Проверяем сайт, собираем структуру страниц под услуги и отрасли, пишем тексты, чиним техническую базу, развиваем внешние площадки и раз в месяц замеряем позиции и ответы нейросетей',
    timing: 'Помесячно',
    schemaPrice: 60000,
    priceFrom: true,
    monthly: true,
  },
]

const budgetFactors = [
  {
    title: 'Работа команды агентства',
    text: 'Фиксированная оплата по договору за выбранные услуги из прайса выше. Мы не берём скрытый процент от рекламного бюджета',
  },
  {
    title: 'Рекламный бюджет на площадках',
    text: 'От 60 000 ₽ в месяц. Вы пополняете кабинеты Яндекса, VK или Telegram напрямую со своего счёта, все доступы и статистика принадлежат вам',
  },
  {
    title: 'Сайт, цели и учёт заявок',
    text: 'Настраиваем цели в Яндекс Метрике и связываем их с CRM или таблицей лидов. Без этого видно только клики, а не цену обращения',
  },
  {
    title: 'Цена заявки и порог окупаемости',
    text: 'Зависит от среднего чека, маржинальности и конверсии отдела продаж. Предельную цену заявки считаем до запуска рекламы',
  },
]

const faq = [
  {
    q: 'Почему у части услуг указана цена «от», а сопровождение считаете после разбора?',
    a: 'Объём работы зависит от числа направлений, регионов, рекламных кабинетов и состояния сайта. Один регион и две услуги требуют меньше часов, чем пять сегментов по всей России. Точную сумму называем после разбора, до подписания договора',
  },
  {
    q: 'Входит ли рекламный бюджет в стоимость ведения Яндекс Директа?',
    a: 'Нет. От 45 000 ₽ в месяц стоит настройка и ведение кампаний командой. Рекламный бюджет оплачивается отдельно напрямую в кабинет Яндекса, минимальный порог для теста в B2B составляет 60 000 ₽ в месяц',
  },
  {
    q: 'Как работает оплата разбора за 10 000 ₽ и гарантия возврата?',
    a: 'Стоимость разбора 10 000 ₽. Если по итогам созвона не найдём ни одной конкретной потери бюджета или заявок, вернём полную сумму',
  },
  {
    q: 'Можно ли заказать только аудит или стратегию и внедрять своей командой?',
    a: 'Да. После аудита или стратегии все таблицы, выводы и пошаговый план остаются у вас. Их может внедрить ваш штатный маркетолог или другой подрядчик',
  },
  {
    q: 'Кому принадлежат рекламные кабинеты, аналитика и контакты клиентов?',
    a: 'Только вам. Кабинеты, счётчики Метрики, базы и полученные заявки оформляются на вашу компанию и остаются у вас при любом сценарии работы',
  },
]

function offerCatalogLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: `Цены на услуги агентства «${company.name}»`,
    description: 'Коммерческий прайс маркетингового агентства для B2B: разбор, аудит, стратегия, контекстная реклама, Карты, SEO и сопровождение',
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
  title: 'Цены маркетингового агентства для B2B',
  description:
    'Прайс агентства Квинт: разбор 10 000 ₽, аудит от 5 000 ₽, стратегия от 40 000 ₽, Директ от 45 000 ₽/мес, Карты 20 000 ₽/мес, SEO от 60 000 ₽/мес',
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
        <h1 className="section-title mb-6">Цены маркетингового агентства для B2B</h1>
        <p className="text-text/85 text-lg leading-relaxed max-w-3xl">
          Работу начинаем с часового разбора рекламы и воронки с основательницей за 10 000 ₽.
          Точную смету по услугам называем после разбора, когда понятны объём, число каналов и состояние аналитики.
          Рекламный бюджет оплачиваете отдельно напрямую в кабинеты площадок, от 60 000 ₽ в месяц.
          Отчёт присылаем каждую неделю, а показатели по каналам открыты в дашборде круглосуточно
        </p>
      </header>

      {/* Pricing table */}
      <section className="mb-fluid-xl" aria-labelledby="price-table">
        <h2 id="price-table" className="section-title !text-step-3 mb-fluid-s">Сводная таблица услуг</h2>
        <div
          className="overflow-x-auto rounded-2xl bg-bg-2 p-5 sm:p-6"
          tabIndex={0}
          role="region"
          aria-label="Сводная таблица услуг и цен"
        >
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-black/10 text-xs font-mono uppercase tracking-wide text-muted">
                <th scope="col" className="pb-3 pr-6 font-normal w-[24%]">Услуга</th>
                <th scope="col" className="pb-3 pr-6 font-normal w-[18%]">Стоимость</th>
                <th scope="col" className="pb-3 pr-6 font-normal w-[42%]">Что входит</th>
                <th scope="col" className="pb-3 font-normal w-[16%]">Срок и формат</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.name} className="border-b border-black/[0.07] last:border-b-0 align-top">
                  <td className="py-4 pr-6">
                    <Link href={r.href} className="text-text font-medium link-underline">
                      {r.name}
                    </Link>
                  </td>
                  <td className="py-4 pr-6 font-mono text-text whitespace-nowrap">{r.price}</td>
                  <td className="py-4 pr-6 text-text/75 leading-relaxed">{r.scope}</td>
                  <td className="py-4 text-muted font-mono text-xs">{r.timing}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
            { href: '/uslugi', label: 'Все услуги' },
            { href: '/otrasli', label: 'Отрасли B2B' },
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
