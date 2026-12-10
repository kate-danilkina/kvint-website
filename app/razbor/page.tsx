import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import PageShell from '@/components/landing/PageShell'
import Breadcrumbs from '@/components/landing/Breadcrumbs'
import { DiagnosticButton } from '@/components/landing/CtaBlock'
import { JsonLd, serviceLd, faqLd } from '@/lib/seo'

const faq = [
  { q: 'Сколько стоит разбор?', a: '10 000 ₽ за 60 минут созвона с основательницей' },
  {
    q: 'Как устроена оплата и гарантия возврата?',
    a: 'Стоимость разбора 10 000 ₽. Если по итогам созвона не найдём ни одной конкретной потери бюджета или заявок, вернём полную сумму',
  },
  { q: 'Кто проводит разбор?', a: 'Основательница агентства Екатерина Данилкина' },
  {
    q: 'Чем разбор отличается от маркетингового аудита?',
    a: 'Разбор проходит вживую за 60 минут на созвоне: быстро находим главные потери бюджета и даём план первых шагов. Маркетинговый аудит от 5 000 ₽ занимает 4–7 рабочих дней и даёт подробный письменный разбор всех кабинетов, сайта, аналитики и обработки заявок',
  },
  {
    q: 'Что подготовить к созвону?',
    a: 'Доступы к рекламным кабинетам и Яндекс Метрике или показ экрана на созвоне. Ещё пригодятся цифры по заявкам и продажам за 2–3 последних месяца',
  },
  {
    q: 'Что будет после разбора?',
    a: 'План действий и честный вердикт. Если видим окупаемость, предложим формат работы. Если нет, скажем прямо. План остаётся у вас, и его можно внедрить своей командой',
  },
]

export const metadata: Metadata = {
  title: 'Разбор рекламы и воронки с основательницей',
  description:
    'Созвон 60 минут с Екатериной Данилкиной: разбор рекламы, сайта и воронки, расчёт цены заявки и план действий. 10 000 ₽ с гарантией возврата',
}

export default function RazborPage() {
  return (
    <PageShell>
      <JsonLd
        data={[
          serviceLd({
            name: 'Разбор рекламы и воронки с основательницей',
            description: 'Диагностический созвон на 60 минут: разбор рекламы, сайта и воронки продаж, расчёт цены заявки, план и вердикт',
            path: '/razbor',
            price: 10000,
          }),
          faqLd(faq),
        ]}
      />
      <Breadcrumbs items={[{ name: 'Разбор', path: '/razbor' }]} />
      <p className="eyebrow mb-4">
        Диагностический созвон · Актуально на <time dateTime="2026-12">декабрь 2026</time>
      </p>
      <h1 className="section-title mb-6">Разбор рекламы и воронки с основательницей</h1>
      <p className="text-text/85 text-lg sm:text-xl leading-relaxed max-w-3xl mb-8">
        За 60 минут по видеосвязи Екатерина Данилкина разберёт ваши рекламные кампании, сайт и путь клиента
        до сделки. Посчитает реальную цену заявки и покажет, где сейчас теряются деньги. Стоимость разбора 10 000 ₽.
        После встречи у вас остаётся пошаговый план, который можно внедрить сразу
      </p>
      <DiagnosticButton className="mb-3" />
      <p className="text-xs text-muted font-mono max-w-2xl mb-fluid-l">
        Гарантия возврата: если по итогам созвона не найдём ни одной конкретной потери бюджета или заявок, вернём полную сумму
      </p>

      <dl className="grid grid-cols-2 sm:grid-cols-4 border-y border-black/10 mb-fluid-l font-mono">
        {[
          ['Формат', 'онлайн-созвон'],
          ['Длительность', '60 минут'],
          ['Ведёт', 'Екатерина Данилкина'],
          ['Стоимость', '10 000 ₽'],
        ].map(([l, v]) => (
          <div key={l} className="py-5 pr-4">
            <dt className="text-xs text-muted uppercase tracking-wide">{l}</dt>
            <dd className="text-text mt-1">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-fluid-l mb-fluid-l">
        <section>
          <h2 className="font-bold text-text text-2xl tracking-tight mb-4">Что вы получите за час</h2>
          <ul className="flex flex-col gap-3">
            {[
              'Конкретные потери в рекламе, на сайте и в обработке заявок',
              'Расчёт реальной цены заявки и порога окупаемости',
              'Пошаговый план: что отключить, что поправить на сайте и куда перенести бюджет',
              '3–5 приоритетных исправлений, с которых можно начать на этой неделе',
              'Честный вердикт: берёмся за проект, только если видим путь окупить вложения. Если нет, скажем прямо',
            ].map((t) => (
              <li key={t} className="flex gap-3 text-text/90">
                <Check size={16} className="text-up mt-1 flex-shrink-0" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="font-bold text-text text-2xl tracking-tight mb-4">Как проходит созвон</h2>
          <ol className="flex flex-col gap-3">
            {[
              'Вы оставляете заявку, мы связываемся и согласуем время',
              'Договариваемся о времени и оплате, вы присылаете доступы или готовите показ экрана',
              'За 60 минут разбираем рекламу, сайт, аналитику и работу отдела продаж с заявками',
              'Вы получаете план и вердикт. Если по итогам созвона не найдём ни одной конкретной потери бюджета или заявок, вернём полную сумму',
            ].map((t, i) => (
              <li key={t} className="flex gap-3 text-text/90">
                <span className="font-mono text-muted w-5 flex-shrink-0">{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="rounded-2xl bg-bg-2 p-6 sm:p-8 mb-fluid-l max-w-3xl">
        <h2 className="font-bold text-text text-xl tracking-tight mb-2">Нужен письменный аудит маркетинга?</h2>
        <p className="text-text/80 leading-relaxed mb-4">
          Если нужен не часовой созвон, а подробная проверка всех рекламных кабинетов, сайта, аналитики,
          обработки заявок и конкурентов с письменным документом, посмотрите отдельный формат.
          Срок 4–7 рабочих дней, стоимость от 5 000 ₽
        </p>
        <Link
          href="/uslugi/marketingovyj-audit"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
        >
          Маркетинговый аудит от 5 000 ₽
          <ArrowRight size={14} aria-hidden />
        </Link>
      </section>

      <section className="mb-fluid-l max-w-3xl">
        <h2 className="font-bold text-text text-2xl tracking-tight mb-4">Кому подходит формат</h2>
        <p className="text-muted leading-relaxed">
          Собственникам и руководителям B2B‑компаний со сложным продуктом. Тем, кто уже тратит бюджет
          на рекламу и хочет понять, какие каналы окупаются, а где деньги уходят впустую. Если рекламу ещё не запускали,
          выберем первый канал и оценим бюджет на тест
        </p>
      </section>

      <section className="mb-fluid-l max-w-3xl">
        <h2 className="font-bold text-text text-2xl tracking-tight mb-4">Частые вопросы</h2>
        <dl className="border-t border-black/10">
          {faq.map((f) => (
            <div key={f.q} className="py-4 border-b border-black/10">
              <dt className="text-text font-medium mb-1">{f.q}</dt>
              <dd className="text-muted">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mb-fluid-l">
        <DiagnosticButton />
      </div>

      <nav aria-label="Полезные разделы">
        <h2 className="eyebrow mb-3">Полезно перед созвоном</h2>
        <ul className="flex flex-wrap gap-2">
          {[
            { href: '/uslugi/marketingovyj-audit', label: 'Маркетинговый аудит' },
            { href: '/ceny', label: 'Цены на услуги' },
            { href: '/kalkulyator-okupaemosti', label: 'Калькулятор окупаемости' },
            { href: '/cases', label: 'Кейсы в цифрах' },
            { href: '/blog', label: 'Блог о B2B‑маркетинге' },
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
