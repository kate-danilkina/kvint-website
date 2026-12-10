import type { Metadata } from 'next'
import Link from 'next/link'
import PageShell from '@/components/landing/PageShell'
import Breadcrumbs from '@/components/landing/Breadcrumbs'
import CtaBlock from '@/components/landing/CtaBlock'
import { company, founder } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'О компании: маркетинговое агентство',
  description:
    'Маркетинговое агентство «Квинт» для B2B со сложным продуктом. Считаем окупаемость до старта. Работали как DANILKINA Agency, с апреля 2026 «Квинт». 54 проекта',
}

export default function AboutPage() {
  return (
    <PageShell narrow>
      <Breadcrumbs items={[{ name: 'О компании', path: '/o-kompanii' }]} />
      <h1 className="section-title mb-6">О компании</h1>
      <p className="text-text/85 text-lg leading-relaxed mb-fluid-l">
        «Квинт» работает с B2B‑компаниями со сложным продуктом. Маркетинг здесь связан со всем бизнесом:
        продуктом, сервисом, командой, продажами и деньгами. Если в одном из звеньев дыра, реклама её не закроет.
        Агентство основала Екатерина Данилкина 25 августа 2024 года. С того момента мы сделали{' '}
        {company.projects} проекта
      </p>

      <dl className="grid grid-cols-2 border-y border-black/10 mb-fluid-l font-mono">
        {[
          ['Основано', '25 августа 2024'],
          ['Проектов', String(company.projects)],
          ['Ниши', 'B2B со сложным продуктом'],
          ['География', 'вся Россия, онлайн'],
        ].map(([l, v]) => (
          <div key={l} className="py-5 pr-4">
            <dt className="text-xs text-muted uppercase tracking-wide">{l}</dt>
            <dd className="text-text mt-1">{v}</dd>
          </div>
        ))}
      </dl>

      <section className="mb-fluid-m">
        <h2 className="font-bold text-text text-2xl tracking-tight mb-4">История</h2>
        <p className="text-muted leading-relaxed mb-3">
          25 августа 2024 года Екатерина Данилкина открыла агентство DANILKINA Agency. Строила его без денег и связей:
          сама, на своих ошибках. В апреле 2026 года агентство сменило название на «Квинт»
        </p>
        <p className="text-muted leading-relaxed">
          Юридически агентство работает как <span className="whitespace-nowrap">{company.legalName}</span> (ИНН {company.inn}, ОГРНИП {company.ogrnip})
        </p>
      </section>

      <section className="mb-fluid-m">
        <h2 className="font-bold text-text text-2xl tracking-tight mb-4">Принципы</h2>
        <ul className="flex flex-col gap-3 text-text/90">
          <li>Считаем окупаемость до старта. Если её не видим, проект не берём</li>
          <li>Говорим, что видим в цифрах, даже если это неприятно. Если просят сделать то, что не сработает, объясняем почему</li>
          <li>Бюджет идёт только туда, где реклама уже окупилась на тесте</li>
          <li>Панель с цифрами открыта круглосуточно, отчёт приходит каждую неделю. Вы видите сами цифры, без пересказа</li>
          <li>Доступы к кабинетам, данные и контакты клиентов остаются у вас</li>
          <li>Услуги не навязываем. Хотим, чтобы бизнес клиента приносил деньги и ему, и нам</li>
        </ul>
      </section>

      <section className="mb-fluid-l">
        <h2 className="font-bold text-text text-2xl tracking-tight mb-4">Команда</h2>
        <p className="text-muted leading-relaxed">
          Проекты ведут специалисты среднего и старшего уровня по рекламе, аналитике, SEO и контенту.
          Проектов берём ограниченное число, чтобы на каждый хватало внимания. Стратегию каждого проекта
          ведёт и результат контролирует <Link href={founder.slug} className="text-text link-underline">{founder.name}</Link>
        </p>
      </section>

      <CtaBlock />
    </PageShell>
  )
}
