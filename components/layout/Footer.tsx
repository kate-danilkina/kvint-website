'use client'

import Link from 'next/link'
import { Mail, Send, Phone } from 'lucide-react'
import { PHONE, PHONE_HREF, TELEGRAM_URL } from '@/lib/utils'
import { company } from '@/lib/seo'
import { openCookieSettings } from '@/components/shared/CookieConsent'
import Logo from '@/components/shared/Logo'

const legalLinkClass = 'link-underline hover:text-white transition-colors'

export default function Footer() {
  return (
    <footer className="bg-night text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-fluid-xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-10">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block group" aria-label="Квинт, на главную">
              <Logo
                tone="light"
                className="h-[18px] md:h-[22px] w-auto transition-opacity duration-200 group-hover:opacity-70"
              />
            </Link>
            <p className="mt-3 text-sm text-white/60 leading-relaxed">
              Маркетинговое агентство для B2B:
              <br />
              производство, оборудование, стройка, опт, IT и сложные услуги
            </p>
          </div>

          {/* Services & Industries */}
          <div>
            <p className="eyebrow mb-4 !text-white/45">Услуги и отрасли</p>
            <nav aria-label="Услуги и отрасли" className="flex flex-col gap-2.5">
              {[
                { href: '/uslugi', label: 'Все услуги (21)' },
                { href: '/uslugi/soprovozhdenie', label: 'Отдел B2B‑роста' },
                { href: '/uslugi/kontekstnaya-reklama', label: 'Контекст (Директ и Google)' },
                { href: '/uslugi/prodvizhenie-na-kartah', label: 'Яндекс Карты' },
                { href: '/uslugi/seo-i-geo', label: 'SEO и нейросети (GEO)' },
                { href: '/uslugi/marketingovaya-strategiya', label: 'Стратегия и исследования' },
                { href: '/uslugi/razrabotka-sajtov', label: 'Сайты, лендинги и КП' },
                { href: '/otrasli', label: 'Отрасли' },
                { href: '/otrasli/proizvodstvo', label: 'Производство' },
                { href: '/otrasli/it-b2b', label: 'IT и SaaS' },
                { href: '/otrasli/hr-autsorsing', label: 'HR‑аутсорсинг' },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="link-underline self-start text-sm text-white/60 hover:text-white transition-colors">
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Nav & Tools */}
          <div>
            <p className="eyebrow mb-4 !text-white/45">Разделы и инструменты</p>
            <nav aria-label="Разделы сайта" className="flex flex-col gap-2.5">
              {[
                { href: '/cases', label: 'Кейсы' },
                { href: '/ceny', label: 'Цены' },
                { href: '/razbor', label: 'Разбор с основательницей' },
                { href: '/videorazbor', label: 'Бесплатный видеоразбор' },
                { href: '/kalkulyator-zayavki', label: 'Калькулятор заявки' },
                { href: '/kalkulyator-okupaemosti', label: 'Калькулятор окупаемости' },
                { href: '/planirovshchik-byudzheta', label: 'Планировщик бюджета' },
                { href: '/o-kompanii', label: 'О компании' },
                { href: '/ekaterina-danilkina', label: 'Екатерина Данилкина' },
                { href: '/blog', label: 'Блог' },
                { href: '/kontakty', label: 'Контакты' },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="link-underline self-start text-sm text-white/60 hover:text-white transition-colors">
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contacts */}
          <div>
            <p className="eyebrow mb-4 !text-white/45">Контакты</p>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:hello@kvint.agency"
                className="link-underline self-start inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
              >
                <Mail size={15} />
                hello@kvint.agency
              </a>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline self-start inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
              >
                <Send size={15} />
                @kvint_agency
              </a>
              <a
                href={company.founderTelegram}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline self-start inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
              >
                <Send size={15} />
                Канал основательницы в Telegram
              </a>
              <a href={PHONE_HREF} className="link-underline self-start inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors">
                <Phone size={15} />
                {PHONE}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs text-white/60 font-mono">
          <p>
            © {new Date().getFullYear()} Квинт · ИП Данилкина Екатерина Денисовна · ИНН 631607801908 · ОГРНИП 326632700136276
          </p>
          <nav aria-label="Правовая информация" className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy" className={legalLinkClass}>
              Политика конфиденциальности
            </Link>
            <Link href="/soglasie" className={legalLinkClass}>
              Согласие на обработку данных
            </Link>
            <Link href="/cookies" className={legalLinkClass}>
              Cookie
            </Link>
            <button type="button" onClick={openCookieSettings} className={`${legalLinkClass} text-left`}>
              Настройки cookie
            </button>
          </nav>
        </div>
      </div>
    </footer>
  )
}
