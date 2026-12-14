import Link from 'next/link'
import Badge from '@/components/ui/Badge'
import { priorityServices, additionalServices } from '@/lib/data/services'
import SectionHeading from '@/components/shared/SectionHeading'

export default function Services() {
  return (
    <section className="py-fluid-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading className="section-title mb-3">Что делаем</SectionHeading>
        <p className="text-muted max-w-2xl mb-fluid-l">
          Фокус на сложных B2B‑нишах: производство, оборудование, стройка, опт, B2B‑услуги и IT. Сначала находим, где теряются деньги, потом запускаем каналы в связке. Также закрываем точечные задачи по полному списку направлений
        </p>

        {/* Flagship B2B Growth Department + Pilot */}
        <div className="rounded-2xl bg-bg-2 p-6 sm:p-8 mb-10 border border-black/[0.08]">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <Link href="/uslugi/soprovozhdenie" className="font-display font-bold uppercase text-text text-xl sm:text-2xl tracking-tight link-underline">
              Отдел B2B‑роста
            </Link>
            <Badge variant="flagship">Флагман · 195 000 ₽/мес</Badge>
            <Badge variant="accent">Пилот · 90 000 ₽ на 30 дней</Badge>
          </div>
          <p className="text-text/80 leading-relaxed max-w-3xl mb-5">
            Выделенный отдел маркетинга помесячно, без привязки на 3 месяца: начинаем с 30‑дневного пилота (правка посадочной, запуск Директа и Карт, CRM‑дашборд за ≤ 10 раб. дней), дальше подключаем SEO и GEO в нейросетях, выделенного PM и стратегический контроль Екатерины. Выход с уведомлением за 14 дней.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-mono">
            <Link href="/uslugi/soprovozhdenie" className="text-accent font-medium hover:underline">
              Подробнее про Пилот и тарифы →
            </Link>
            <span className="text-muted">Старт 145 000 ₽ · Флагман 195 000 ₽ · Масштаб 260 000 ₽/мес</span>
          </div>
        </div>

        {/* 10 priority B2B directions */}
        <div className="mb-10">
          <p className="eyebrow mb-4">10 приоритетных B2B‑направлений</p>
          <div className="border-t border-black/10">
            <div className="hidden md:grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-10 pt-5 pb-2 eyebrow">
              <span>Направление</span>
              <span>Когда нужно</span>
            </div>

            {priorityServices.map((s) => (
              <div
                key={s.id}
                className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-1 md:gap-10 py-4 border-b border-black/[0.07]"
              >
                <Link href={s.href} className="text-text font-medium link-underline self-start">{s.label}</Link>
                <span className="text-muted">{s.when}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 10 additional directions (compact) */}
        <div className="rounded-2xl bg-bg-2/70 border border-black/[0.06] p-5 sm:p-6">
          <p className="eyebrow mb-3">Дополнительные направления</p>
          <p className="text-sm text-muted mb-4 max-w-2xl">
            Подключаем точечно под задачу клиента или внутри помесячного сопровождения:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5 text-sm">
            {additionalServices.map((s) => (
              <li key={s.id}>
                <Link href={s.href} className="text-text/85 hover:text-text font-medium link-underline">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-4 text-xs font-mono text-muted">
          *Meta Platforms Inc. (Facebook, Instagram) признана экстремистской организацией и запрещена в РФ. Реклама в Meta Ads* запускается только для зарубежных рынков и СНГ.
        </p>

        <div className="mt-6 flex flex-wrap gap-6 text-sm">
          <Link href="/uslugi" className="link-underline text-text font-medium">Все направления по категориям (21 услуга)</Link>
          <Link href="/ceny" className="link-underline text-text font-medium">Прайс и тарифы</Link>
        </div>
      </div>
    </section>
  )
}
