import type { Metadata } from 'next'
import HubView from '@/components/landing/HubView'
import { industries } from '@/lib/data/landings'

export const metadata: Metadata = {
  title: 'Отрасли B2B: производство, IT, аутсорсинг и ИБ',
  description:
    'Маркетинг для производства, мебели, IT и SaaS, HR, бухгалтерии, интеграторов и кибербезопасности. Реальные кейсы с цифрами и честные условия',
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
