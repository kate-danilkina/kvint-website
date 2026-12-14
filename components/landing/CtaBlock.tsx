'use client'

import type { MouseEvent } from 'react'
import { usePathname } from 'next/navigation'
import Button, { buttonClass } from '@/components/ui/Button'
import { openContact, TELEGRAM_URL } from '@/lib/utils'

export function DiagnosticButton({
  label = 'Записаться на разбор',
  className,
  prefill,
}: {
  label?: string
  className?: string
  /** Pre-filled task text for the lead form */
  prefill?: string
}) {
  const pathname = usePathname()

  if (pathname === '/razbor') {
    return (
      <Button variant="primary" size="lg" className={className} onClick={() => openContact('strategy', { prefill })}>
        {label}
      </Button>
    )
  }

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    openContact('strategy', { prefill })
  }

  return (
    <a href="/razbor" onClick={handleClick} className={buttonClass('primary', 'lg', className)}>
      {label}
    </a>
  )
}

export function FreeVideoButton({ label = 'Получить бесплатный видеоразбор', className }: { label?: string; className?: string }) {
  return (
    <Button variant="primary" size="lg" className={className} onClick={() => openContact('project')}>
      {label}
    </Button>
  )
}

export default function CtaBlock({ title = 'Начните с разбора' }: { title?: string }) {
  return (
    <section className="rounded-2xl border border-transparent bg-bg-2 p-6 sm:p-10">
      <h2 className="font-bold text-text text-2xl sm:text-3xl tracking-tight mb-3">{title}</h2>
      <p className="text-muted mb-6 max-w-xl">
        За 60 минут основательница покажет, куда уходит бюджет и сколько стоит одна заявка. Стоимость 10 000 ₽ полностью засчитывается в Пилот за 90 000 ₽; если не найдём потерь, вернём оплату
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <DiagnosticButton />
        <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className={buttonClass('secondary', 'lg')}>
          Написать в Telegram
        </a>
      </div>
      <p className="mt-4 text-sm">
        <a
          href="/videorazbor"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
            e.preventDefault()
            openContact('project')
          }}
          className="text-accent font-medium hover:underline"
        >
          Бесплатно: видеоразбор вашей рекламы за 48 часов
        </a>
      </p>
    </section>
  )
}
