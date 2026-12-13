import type { Metadata } from 'next'
import HubView from '@/components/landing/HubView'
import { services, SERVICE_CATEGORIES } from '@/lib/data/landings'

export const metadata: Metadata = {
  title: 'Услуги маркетингового агентства полного цикла «Квинт»',
  description:
    '20 услуг маркетингового агентства «Квинт» для B2B, сложных ниш, премиума, медицины и B2C: стратегия, аудит, BI‑аналитика, контекст, Telegram, таргет, SEO/GEO, SMM, PR, сайты и презентации',
}

const guide = [
  { situation: 'Реклама идёт, а окупается ли она — непонятно', href: '/uslugi/marketingovyj-audit', label: 'Маркетинговый аудит' },
  { situation: 'Нужно понять рынок, клиентов и куда вкладывать бюджет', href: '/uslugi/marketingovaya-strategiya', label: 'Маркетинговая стратегия' },
  { situation: 'Подрядчиков несколько, а за результат не отвечает никто', href: '/uslugi/soprovozhdenie', label: 'Аутсорсинг «Система Роста»' },
  { situation: 'Отчёты в разных таблицах, не видно реального ROMI и цены клиента', href: '/uslugi/skvoznaya-analitika-i-bi', label: 'Сквозная аналитика и BI' },
  { situation: 'Нужны заявки из поиска Яндекса или Google Ads', href: '/uslugi/kontekstnaya-reklama', label: 'Контекстная реклама' },
  { situation: 'Ваша аудитория читает Telegram и нужна системная реклама там', href: '/uslugi/reklama-v-telegram', label: 'Реклама в Telegram' },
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
      title="Услуги маркетингового агентства полного цикла"
      crumb="Услуги"
      path="/uslugi"
      lead="Работаем с B2B, сложными нишами, премиумом, медициной и B2C. Разбираем бизнес как систему и подбираем инструменты под задачу: от исследований, стратегии и BI‑аналитики до всех каналов трафика, PR, SMM, сайтов и продающих презентаций"
      items={services}
      groups={groups}
      guide={guide}
      outro="Не уверены, с какого направления начать? Расскажите о задаче на часовом разборе с основательницей: покажем, где теряются деньги, какие каналы окупятся первыми, а куда пока рано идти"
      footnote="*Meta Platforms Inc. (Facebook и Instagram) признана экстремистской организацией и запрещена на территории РФ. Настройка рекламы в Meta Ads* оказывается только для продвижения на зарубежные рынки и страны СНГ."
    />
  )
}
