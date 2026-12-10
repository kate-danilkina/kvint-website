'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Check, AlertCircle, Send, ArrowRight, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import ConsentCheckbox from '@/components/shared/ConsentCheckbox'
import { trackGoal, LEAD_SOURCES, PHONE, PHONE_HREF, TELEGRAM_URL } from '@/lib/utils'

interface FormData {
  name: string
  contact: string
  message: string
  source: string
  /** Honeypot: hidden from people, bots fill it */
  website?: string
  consent: boolean
}

const STEPS = 3

const stepVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 40 : -40, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -40 : 40, opacity: 0 }),
}

interface Props {
  /** Prefix for element ids, so the form can be rendered twice on a page (contact section + lead panel) */
  idPrefix?: string
}

export default function ContactForm({ idPrefix = '' }: Props = {}) {
  const [step, setStep] = useState(1)
  const [dir, setDir] = useState(1)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    formState: { errors },
    reset,
  } = useForm<FormData>()

  const watchName = watch('name', '')
  const watchContact = watch('contact', '')

  const goNext = async () => {
    const fields: (keyof FormData)[] = step === 1 ? ['name', 'contact'] : ['message', 'source']
    const valid = await trigger(fields)
    if (!valid) return
    setDir(1)
    setStep((s) => s + 1)
  }

  const goBack = () => {
    setDir(-1)
    setStep((s) => s - 1)
  }

  const onSubmit = async ({ consent: _consent, ...fields }: FormData) => {
    setStatus('loading')
    try {
      const res = await fetch('/api/send-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, formType: 'project' }),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok || !data?.success) throw new Error()
      setStatus('success')
      trackGoal('form_project')
      reset()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="text-center py-10">
        <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
          <Check size={32} className="text-accent" />
        </div>
        <h3 className="text-xl font-bold text-text mb-2">Заявка отправлена!</h3>
        <p className="text-muted text-sm">
          Спасибо, скоро свяжемся с вами.{' '}
          Пока можно посмотреть наши{' '}
          <Link href="/cases" className="text-accent hover:underline inline-flex items-center gap-0.5">
            кейсы <ArrowRight size={12} />
          </Link>
        </p>
        <p className="text-muted text-sm mt-3">
          Ответим в течение 15 минут в рабочее время (пн–сб, 9:00–20:00). Если срочно, напишите в{' '}
          <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Telegram</a>{' '}
          или позвоните:{' '}
          <a href={PHONE_HREF} className="text-accent hover:underline font-mono whitespace-nowrap">{PHONE}</a>
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="ym-hide-content flex flex-col gap-5">
      {/* Honeypot: hidden from people and screen readers, bots tend to fill it */}
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden className="sr-only" {...register('website')} />
      <p className="text-sm font-medium text-text">
        Бесплатно: видеоразбор вашей рекламы за 48 часов. Пришлите ссылку на сайт или кабинет
      </p>
      {/* Progress bar */}
      <div className="flex gap-1.5 mb-1" aria-hidden>
        {Array.from({ length: STEPS }).map((_, i) => (
          <div
            key={i}
            className="h-1 flex-1 rounded-full transition-all duration-300"
            style={{ background: i < step ? '#1561E0' : 'rgba(0,0,0,0.1)' }}
          />
        ))}
      </div>
      <p className="text-xs text-muted font-mono">Шаг {step} из {STEPS}</p>

      {/* Step content */}
      <div className="overflow-hidden relative min-h-[160px]" aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="wait" custom={dir}>
          {step === 1 && (
            <motion.div
              key="step1"
              custom={dir}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.22, ease: 'easeInOut' }}
              className="flex flex-col gap-4"
            >
              <Input
                id={`${idPrefix}name`}
                label="Как вас зовут?"
                placeholder="Имя или название компании"
                autoComplete="name"
                error={errors.name?.message}
                {...register('name', {
                  required: 'Введите имя',
                  minLength: { value: 2, message: 'Минимум 2 символа' },
                  pattern: { value: /^[а-яёА-ЯЁa-zA-Z\s-]+$/, message: 'Только буквы' },
                })}
              />
              <Input
                id={`${idPrefix}contact`}
                label="Как с вами связаться?"
                placeholder="+7 (999) 000-00-00 или @username"
                autoComplete="tel"
                error={errors.contact?.message}
                {...register('contact', {
                  required: 'Введите контакт',
                  pattern: {
                    value: /^(\+?[0-9\s\-()]{10,15}|@[\w]{3,})$/,
                    message: 'Введите телефон или @username',
                  },
                })}
              />
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              custom={dir}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.22, ease: 'easeInOut' }}
              className="flex flex-col gap-4"
            >
              <div className="flex flex-col gap-1.5">
                <label htmlFor={`${idPrefix}message`} className="text-sm font-medium text-muted font-mono">
                  Расскажите о задаче
                </label>
                <textarea
                  id={`${idPrefix}message`}
                  rows={3}
                  placeholder="Ссылка на сайт или кабинет и пара слов о задаче"
                  className="ym-disable-keys w-full px-4 py-3 rounded-xl bg-black/5 border border-black/10 text-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent focus:bg-black/[0.07] transition-all duration-200 text-base resize-none"
                  {...register('message')}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor={`${idPrefix}p-source`} className="text-sm font-medium text-muted font-mono flex items-center gap-2">
                  Откуда узнали о нас
                  <span className="text-xs text-muted font-normal">(необязательно)</span>
                </label>
                <div className="relative">
                  <select
                    id={`${idPrefix}p-source`}
                    className="w-full px-4 py-3 pr-10 rounded-xl bg-black/5 border border-black/10 text-text focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all duration-200 text-base appearance-none cursor-pointer"
                    {...register('source')}
                  >
                    <option value="">Выберите вариант</option>
                    {LEAD_SOURCES.map((o) => (
                      <option key={o} value={o} className="bg-bg-2">{o}</option>
                    ))}
                  </select>
                  <svg className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              custom={dir}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.22, ease: 'easeInOut' }}
              className="flex flex-col gap-3"
            >
              <div className="p-4 rounded-xl bg-black/[0.03] border border-black/8 space-y-2">
                <p className="text-xs text-muted font-mono uppercase tracking-wider mb-3">Ваша заявка</p>
                {watchName && (
                  <div className="flex gap-2 text-sm">
                    <span className="text-muted w-20 flex-shrink-0">Имя:</span>
                    <span className="text-text font-medium">{watchName}</span>
                  </div>
                )}
                {watchContact && (
                  <div className="flex gap-2 text-sm">
                    <span className="text-muted w-20 flex-shrink-0">Контакт:</span>
                    <span className="text-text font-medium">{watchContact}</span>
                  </div>
                )}
              </div>
              <ConsentCheckbox
                id={`${idPrefix}consent-project`}
                error={errors.consent?.message}
                {...register('consent', { required: 'Нужно согласие, чтобы мы могли связаться с вами' })}
              />
                {status === 'error' && (
                <div role="alert" className="flex items-start gap-2 text-red-700 text-sm">
                  <AlertCircle size={16} className="mt-0.5 flex-shrink-0" aria-hidden />
                  <p>
                    Не получилось отправить заявку. Напишите нам в{' '}
                    <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="underline">Telegram</a>{' '}
                    или позвоните:{' '}
                    <a href={PHONE_HREF} className="underline font-mono whitespace-nowrap">{PHONE}</a>
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation buttons */}
      <div className="flex gap-3">
        {step > 1 && (
          <button
            type="button"
            onClick={goBack}
            className="flex items-center gap-1.5 px-4 py-3 min-h-[44px] rounded-xl border border-black/15 text-muted hover:text-text hover:border-black/30 transition-all duration-200 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ArrowLeft size={15} />
            Назад
          </button>
        )}

        {step < STEPS ? (
          <button
            type="button"
            onClick={goNext}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-accent text-white font-semibold text-base hover:shadow-[0_0_24px_rgba(26,110,255,0.4)] transition-all duration-200"
          >
            Далее
            <ArrowRight size={16} />
          </button>
        ) : (
          <Button type="submit" variant="primary" size="lg" fullWidth disabled={status === 'loading'}>
            {status === 'loading' ? (
              <>
                <span className="animate-spin rounded-full h-4 w-4 border-2 border-black/30 border-t-white" aria-hidden />
                Отправляем...
              </>
            ) : (
              <>
                <Send size={16} />
                Отправить заявку
              </>
            )}
          </Button>
        )}
      </div>
    </form>
  )
}
