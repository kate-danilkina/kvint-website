import type { Metadata } from 'next'
import HubView from '@/components/landing/HubView'
import { industries } from '@/lib/data/landings'

export const metadata: Metadata = {
  title: 'Отрасли B2B: промышленный маркетинг, IT, HR, ИБ',
  description:
    'Промышленный маркетинг для заводов и мебели, маркетинг для IT и SaaS, HR, реклама бухгалтерских услуг, интеграторов и ИБ. Реальные кейсы и цифры',
}

export default function IndustriesHub() {
  return (
    <HubView
      title="Отрасли B2B: производство, IT и аутсорсинг"
      crumb="Отрасли"
      path="/otrasli"
      lead="Работаем там, где ошибка в рекламе стоит дорого: сложный продукт, мало заявок, долгая сделка. Если по отрасли уже есть кейс, показываем его с цифрами и периодами. Если кейса в нише пока нет, честно пишем об этом на странице"
      items={industries}
      outro="Вашей отрасли нет в списке? Приходите на разбор: за 60 минут проверим спрос, оценим предельную цену заявки и скажем прямо, сможем ли окупить вложения"
    />
  )
}
