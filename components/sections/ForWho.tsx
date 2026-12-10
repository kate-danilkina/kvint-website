import Link from 'next/link'
import { audiences } from '@/lib/data/services'
import SectionHeading from '@/components/shared/SectionHeading'

export default function ForWho() {
  return (
    <section className="py-fluid-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading className="section-title mb-3">С кем работаем</SectionHeading>
        <p className="text-muted mb-fluid-l">Если у вас дорогой продукт, долгая сделка и решение принимают несколько человек, это наш формат. Ниша может быть любой</p>

        <p className="eyebrow mb-3">Например</p>

        <ul className="grid grid-cols-1 md:grid-cols-2 border-t border-black/10 mb-6">
          {audiences.map((a, i) => (
            <li
              key={a.id}
              className={`py-6 border-b border-black/10 ${i % 2 === 1 ? 'md:pl-10 md:border-l' : 'md:pr-10'}`}
            >
              <h3 className="font-semibold text-text text-2xl tracking-tight mb-1">
                {'href' in a && a.href ? <Link href={a.href} className="link-underline">{a.title}</Link> : a.title}
              </h3>
              <p className="text-muted">{a.description}</p>
            </li>
          ))}
        </ul>

        <nav aria-label="Другие отрасли" className="flex flex-wrap items-center gap-2">
          {[
            { href: '/otrasli/mebelnoe-proizvodstvo', label: 'Мебельное производство' },
            { href: '/otrasli/hr-autsorsing', label: 'HR‑аутсорсинг' },
            { href: '/otrasli/it-integratory', label: 'IT‑интеграторы' },
            { href: '/otrasli/buhgalterskij-autsorsing', label: 'Бухгалтерия и юристы' },
            { href: '/otrasli/promyshlennaya-avtomatizaciya', label: 'Промышленная автоматизация' },
            { href: '/otrasli/kiberbezopasnost', label: 'Кибербезопасность' },
            { href: '/otrasli', label: 'Все отрасли' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full bg-bg-2 px-4 py-2 text-sm text-text/85 hover:text-text transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  )
}
