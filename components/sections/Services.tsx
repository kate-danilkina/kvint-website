import Link from 'next/link'
import Badge from '@/components/ui/Badge'
import { services } from '@/lib/data/services'
import SectionHeading from '@/components/shared/SectionHeading'

export default function Services() {
  return (
    <section className="py-fluid-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading className="section-title mb-3">Что делаем</SectionHeading>
        <p className="text-muted max-w-2xl mb-fluid-l">
          Маркетинговое агентство полного цикла для B2B, сложных ниш, премиума, медицины и B2C. Сначала находим, где теряются деньги, потом подбираем инструменты под задачу
        </p>

        <div className="border-t border-black/10">
          {/* Flagship */}
          <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-1 md:gap-10 py-5 border-b border-black/10">
            <div className="flex items-center gap-3">
              <Link href="/uslugi/soprovozhdenie" className="font-semibold text-text text-lg link-underline">Система Роста</Link>
              <Badge variant="flagship">Флагман</Badge>
            </div>
            <p className="text-muted md:text-text/80">Аутсорсинг маркетинга полного цикла одной командой: стратегия, трафик, SEO/GEO, контент, PR, сайты и BI‑аналитика. Отчёт каждую неделю</p>
          </div>

          {/* Column heads */}
          <div className="hidden md:grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-10 pt-6 pb-2 eyebrow">
            <span>Направление</span>
            <span>Когда нужно</span>
          </div>

          {services.map((s) => (
            <div
              key={s.id}
              className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-1 md:gap-10 py-4 border-b border-black/[0.07]"
            >
              <Link href={s.href} className="text-text font-medium link-underline self-start">{s.label}</Link>
              <span className="text-muted">{s.when}</span>
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs font-mono text-muted">
          *Meta Platforms Inc. (Facebook, Instagram) признана экстремистской организацией и запрещена в РФ. Реклама в Meta Ads* запускается только для зарубежных рынков и СНГ.
        </p>

        <div className="mt-6 flex flex-wrap gap-6 text-sm">
          <Link href="/uslugi" className="link-underline text-text font-medium">Все 20 услуг по категориям</Link>
          <Link href="/ceny" className="link-underline text-text font-medium">Прайс и стоимость</Link>
        </div>
      </div>
    </section>
  )
}
