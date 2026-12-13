import type { Metadata } from 'next'
import HubView from '@/components/landing/HubView'
import { services } from '@/lib/data/landings'

export const metadata: Metadata = {
  title: 'Услуги маркетингового агентства для B2B',
  description:
    'Услуги маркетингового агентства Квинт для B2B: аудит от 5 000 ₽, стратегия от 40 000 ₽, Директ, Карты, GEO и SEO в нейросетях, аутсорсинг маркетинга',
}

const guide = [
  { situation: 'Реклама идёт, а окупается ли она, непонятно', href: '/uslugi/marketingovyj-audit', label: 'Маркетинговый аудит' },
  { situation: 'Не знаете, кто ваш покупатель и где его искать', href: '/uslugi/marketingovaya-strategiya', label: 'Маркетинговая стратегия' },
  { situation: 'Подрядчиков несколько, а за заявки не отвечает никто', href: '/uslugi/soprovozhdenie', label: 'Аутсорсинг маркетинга «Система Роста»' },
  { situation: 'Нужны заявки из поиска Яндекса', href: '/uslugi/yandex-direct', label: 'Яндекс Директ' },
  { situation: 'Ищете подрядчика для поиска и РСЯ, который считает цену заявки', href: '/uslugi/kontekstnaya-reklama', label: 'Контекстная реклама' },
  { situation: 'Клиенты ищут вас по городу и приезжают на адрес', href: '/uslugi/prodvizhenie-na-kartah', label: 'Продвижение на Яндекс Картах' },
  { situation: 'Нужны заявки из поиска и видимость в ответах Алисы AI и ChatGPT', href: '/uslugi/seo-i-geo', label: 'SEO и GEO‑продвижение' },
]

export default function ServicesHub() {
  return (
    <HubView
      title="Услуги маркетингового агентства для B2B"
      crumb="Услуги"
      path="/uslugi"
      lead="Разбираем B2B‑бизнес как систему: реклама, сайт, продажи, деньги. Услугу выбираем по цифрам. Начинаем с разбора с основательницей: за 60 минут видно, где теряются деньги и с чего начать"
      items={services}
      guide={guide}
      outro="Не нашли свою ситуацию? Расскажите о ней на разборе. Если не видим окупаемости, не берём проект и говорим об этом прямо"
    />
  )
}
