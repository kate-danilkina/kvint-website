import type { Metadata } from 'next'
import HubView from '@/components/landing/HubView'
import { services, SERVICE_CATEGORIES } from '@/lib/data/landings'

export const metadata: Metadata = {
  title: 'Услуги B2B маркетингового агентства «Квинт» (21 направление)',
  description:
    '21 услуга маркетингового агентства «Квинт» для B2B и сложных ниш: Отдел B2B‑роста, Пилот за 90 000 ₽, Директ, Яндекс Карты, SEO/GEO, сайты, BI‑аналитика, стратегия и PR',
}

const guide = [
  { situation: 'Реклама идёт, но непонятно, где теряются бюджет и заявки', href: '/uslugi/marketingovyj-audit', label: 'Маркетинговый аудит' },
  { situation: 'Нужно понять рынок, клиентов и куда вкладывать бюджет', href: '/uslugi/marketingovaya-strategiya', label: 'Маркетинговая стратегия' },
  { situation: 'Подрядчиков несколько, а за результат в CRM не отвечает никто', href: '/uslugi/soprovozhdenie', label: 'Отдел B2B‑роста (Пилот 90 000 ₽)' },
  { situation: 'Отчёты в разных таблицах, не видно реального ROMI и цены клиента', href: '/uslugi/skvoznaya-analitika-i-bi', label: 'Сквозная аналитика и BI' },
  { situation: 'Нужны заявки из поиска Яндекса или Google Ads', href: '/uslugi/kontekstnaya-reklama', label: 'Контекстная реклама' },
  { situation: 'Есть производство, шоурум или офис продаж, нужны звонки с Карт', href: '/uslugi/prodvizhenie-na-kartah', label: 'Продвижение на Яндекс Картах' },
  { situation: 'Ваша аудитория читает Telegram и нужна управляемая реклама там', href: '/uslugi/reklama-v-telegram', label: 'Реклама в Telegram' },
  { situation: 'Выходите на рынки СНГ, ОАЭ, Европы или США', href: '/uslugi/mezhdunarodnyj-trafik-i-meta', label: 'Международный трафик и Meta*' },
  { situation: 'Нужны заявки без оплаты за клик и видимость в ответах Алисы AI и ChatGPT', href: '/uslugi/seo-i-geo', label: 'SEO и GEO‑продвижение' },
  { situation: 'Нужны публикации в СМИ, сильные соцсети и узнаваемый бренд', href: '/uslugi/pr-soprovozhdenie', label: 'PR и SMM‑сопровождение' },
  { situation: 'Сайт не продаёт, а КП и презентации не закрывают сделки', href: '/uslugi/razrabotka-sajtov', label: 'Сайты, лендинги и КП' },
]

export default function ServicesHub() {
  const groups = SERVICE_CATEGORIES.map((cat) => ({
    id: cat.id,
    title: cat.title,
    lead: cat.lead,
    items: services.filter((s) => s.category === cat.id),
  }))

  return (
    <HubView
      title="Услуги маркетингового агентства «Квинт»"
      crumb="Услуги"
      path="/uslugi"
      lead="Фокус на сложных B2B‑нишах: производство, оборудование, стройка, опт, B2B‑услуги и IT. Собираем каналы в единый «Отдел B2B‑роста» через 30‑дневный Пилот за 90 000 ₽ или закрываем точечные задачи по 21 направлению: от аудита, стратегии и BI‑аналитики до Директа, Яндекс Карт, SEO/GEO, сайтов и PR"
      items={services}
      groups={groups}
      guide={guide}
      outro="Не уверены, с какого направления начать? Приходите на часовой разбор рекламы и CRM с основательницей за 10 000 ₽ (100% суммы засчитываем в Пилот): покажем, где теряются деньги и какие каналы окупятся первыми"
      footnote="*Meta Platforms Inc. (Facebook и Instagram) признана экстремистской организацией и запрещена на территории РФ. Настройка рекламы в Meta Ads* оказывается только для продвижения на зарубежные рынки и страны СНГ."
    />
  )
}
