import Link from 'next/link'

interface ChartProps {
  /** Link to the full case study when embedded on a service, industry or pricing page */
  caseHref?: string
  caseLabel?: string
}

function ChartCard({
  eyebrow,
  title,
  source,
  caseHref,
  caseLabel,
  children,
}: {
  eyebrow: string
  title: string
  source: string
  caseHref?: string
  caseLabel?: string
  children: React.ReactNode
}) {
  return (
    <figure className="rounded-2xl bg-bg-2 border border-black/[0.08] p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted mb-1">{eyebrow}</p>
          <h3 className="font-semibold text-text text-lg sm:text-xl leading-snug">{title}</h3>
        </div>
        {caseHref && (
          <Link
            href={caseHref}
            className="text-xs font-mono text-accent hover:underline whitespace-nowrap"
          >
            {caseLabel ?? 'Открыть кейс'} →
          </Link>
        )}
      </div>

      {children}

      <figcaption className="text-xs text-muted leading-relaxed mt-4 pt-3 border-t border-black/[0.06]">
        {source}
      </figcaption>
    </figure>
  )
}

const SQL_WEEKS = [
  { label: '14–22 мар', cost: 3685, sql: 6 },
  { label: '23–29 мар', cost: 2941, sql: 6 },
  { label: '30 мар–5 апр', cost: 10547, sql: 3 },
  { label: '6–12 апр', cost: 3599, sql: 7 },
  { label: '13–19 апр', cost: 23326, sql: 2 },
  { label: '20–26 апр', cost: 4530, sql: 8 },
  { label: '27 апр–3 май', cost: 12321, sql: 4 },
  { label: '4–10 май', cost: 15400, sql: 1 },
  { label: '11–17 май', cost: 4671, sql: 3 },
  { label: '18–24 май', cost: 4168, sql: 8 },
]

function formatRub(n: number) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')
}

export function SqlVarianceChart({ caseHref, caseLabel }: ChartProps = {}) {
  const maxCost = 25000
  const avgCost = 6073
  const chartTop = 28
  const chartBottom = 205
  const chartHeight = chartBottom - chartTop
  const barW = 42
  const gap = 20
  const startX = 48
  const avgY = chartBottom - (avgCost / maxCost) * chartHeight

  return (
    <ChartCard
      eyebrow="Яндекс Директ · 10 недель · 48 SQL · 291 518 ₽"
      title="Разброс цены подтверждённой заявки (SQL) по неделям"
      source="Источник: отчёт по лидам кейса «Кадры Онлайн» (Яндекс Директ, 14 марта – 24 мая 2026). Средняя цена 6 073 ₽ за SQL (48 SQL при расходе 291 518 ₽), минимум 2 941 ₽, пик 23 326 ₽"
      caseHref={caseHref}
      caseLabel={caseLabel}
    >
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-mono text-muted mb-3">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#059669]" aria-hidden />
          минимум 2 941 ₽
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#1561E0]" aria-hidden />
          ниже средней
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#111114]/75" aria-hidden />
          выше средней
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#DC2626]" aria-hidden />
          пик 23 326 ₽
        </span>
      </div>

      <div className="overflow-x-auto -mx-2 px-2">
        <svg
          viewBox="0 0 680 264"
          className="w-full min-w-[540px] h-auto"
          role="img"
          aria-label="Столбчатый график цены SQL по 10 неделям в Яндекс Директе: от 2 941 ₽ до 23 326 ₽, средняя 6 073 ₽, всего 48 SQL при расходе 291 518 ₽"
        >
          {/* Horizontal grid */}
          {[0, 5000, 10000, 15000, 20000, 25000].map((tick) => {
            const y = chartBottom - (tick / maxCost) * chartHeight
            return (
              <g key={tick}>
                <line x1={40} x2={668} y1={y} y2={y} stroke="rgba(17,17,20,0.08)" strokeWidth="1" />
                <text
                  x={34}
                  y={y + 4}
                  textAnchor="end"
                  fill="#5C5C66"
                  fontSize="10"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {tick === 0 ? '0' : `${tick / 1000}к`}
                </text>
              </g>
            )
          })}

          {/* Bars */}
          {SQL_WEEKS.map((w, i) => {
            const x = startX + i * (barW + gap)
            const h = Math.max((w.cost / maxCost) * chartHeight, 4)
            const y = chartBottom - h
            const fill =
              w.cost === 2941
                ? '#059669'
                : w.cost === 23326
                  ? '#DC2626'
                  : w.cost <= avgCost
                    ? '#1561E0'
                    : 'rgba(17,17,20,0.72)'
            return (
              <g key={w.label}>
                <rect x={x} y={y} width={barW} height={h} rx={5} fill={fill} />
                <text
                  x={x + barW / 2}
                  y={y - 6}
                  textAnchor="middle"
                  fill="#111114"
                  fontSize="10"
                  fontWeight={w.cost === 23326 || w.cost === 2941 ? '700' : '600'}
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {formatRub(w.cost)}
                </text>
                <text
                  x={x + barW / 2}
                  y={chartBottom + 16}
                  textAnchor="middle"
                  fill="#5C5C66"
                  fontSize="9.5"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {w.label}
                </text>
                <text
                  x={x + barW / 2}
                  y={chartBottom + 31}
                  textAnchor="middle"
                  fill="#111114"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {w.sql} SQL
                </text>
              </g>
            )
          })}

          {/* Average line */}
          <line
            x1={40}
            x2={668}
            y1={avgY}
            y2={avgY}
            stroke="#1561E0"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
          <rect x={548} y={avgY - 19} width={118} height={16} rx={4} fill="#FFFFFF" stroke="rgba(21,97,224,0.35)" />
          <text
            x={607}
            y={avgY - 8}
            textAnchor="middle"
            fill="#1561E0"
            fontSize="10"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            средняя 6 073 ₽
          </text>
        </svg>
      </div>
    </ChartCard>
  )
}

const YUCHAT_MONTHS = [
  { label: 'Июль (31 дн.)', perDay: 153, total: '4 749' },
  { label: 'Август (31 дн.)', perDay: 17, total: '538' },
  { label: 'Сентябрь (30 дн.)', perDay: 141, total: '4 222' },
  { label: 'Октябрь (1–27)', perDay: 749, total: '20 227' },
]

export function TrafficGrowthChart({ caseHref, caseLabel }: ChartProps = {}) {
  const maxDay = 800
  const chartTop = 26
  const chartBottom = 172
  const chartHeight = chartBottom - chartTop

  return (
    <ChartCard
      eyebrow="IT / SaaS · yuchat.ai · июль – 27 октября 2026"
      title="Среднедневные визиты (×4,9) и разрыв конверсии по устройствам"
      source="Источник: Яндекс Метрика, счётчик yuchat.ai (июль – 27 октября 2026). Октябрь посчитан за 27 дней (20 227 визитов, 749 в день). Конверсия в отправку формы за октябрь: 1,18% на компьютерах против 0,15% на смартфонах"
      caseHref={caseHref}
      caseLabel={caseLabel}
    >
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-6 items-stretch">
        <div>
          <p className="font-mono text-xs text-muted mb-2">Визиты на сайт в день</p>
          <svg
            viewBox="0 0 400 218"
            className="w-full h-auto"
            role="img"
            aria-label="График среднедневных визитов на yuchat.ai: июль 153, август 17, сентябрь 141, октябрь 749 визитов в день, рост в 4,9 раза"
          >
            {[0, 200, 400, 600, 800].map((tick) => {
              const y = chartBottom - (tick / maxDay) * chartHeight
              return (
                <g key={tick}>
                  <line x1={38} x2={392} y1={y} y2={y} stroke="rgba(17,17,20,0.08)" strokeWidth="1" />
                  <text
                    x={32}
                    y={y + 4}
                    textAnchor="end"
                    fill="#5C5C66"
                    fontSize="10"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                  >
                    {tick}
                  </text>
                </g>
              )
            })}

            {YUCHAT_MONTHS.map((m, i) => {
              const x = 56 + i * 86
              const barW = 52
              const h = Math.max((m.perDay / maxDay) * chartHeight, 4)
              const y = chartBottom - h
              const isPeak = i === 3
              return (
                <g key={m.label}>
                  <rect
                    x={x}
                    y={y}
                    width={barW}
                    height={h}
                    rx={6}
                    fill={isPeak ? '#1561E0' : 'rgba(17,17,20,0.22)'}
                  />
                  <text
                    x={x + barW / 2}
                    y={y - 7}
                    textAnchor="middle"
                    fill={isPeak ? '#1561E0' : '#111114'}
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                  >
                    {m.perDay}
                  </text>
                  <text
                    x={x + barW / 2}
                    y={chartBottom + 16}
                    textAnchor="middle"
                    fill="#111114"
                    fontSize="10"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                  >
                    {m.label.split(' ')[0]}
                  </text>
                  <text
                    x={x + barW / 2}
                    y={chartBottom + 31}
                    textAnchor="middle"
                    fill="#5C5C66"
                    fontSize="9.5"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                  >
                    {m.total}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        <div className="rounded-xl bg-[#ECEBE6]/60 p-4 sm:p-5 flex flex-col justify-between">
          <div>
            <p className="font-mono text-xs text-muted mb-1">Конверсия визита в форму (октябрь)</p>
            <p className="text-sm text-text/80 mb-4">Со смартфонов форму отправляют в 8 раз реже</p>
          </div>
          <svg
            viewBox="0 0 280 128"
            className="w-full h-auto"
            role="img"
            aria-label="Сравнение конверсии формы yuchat.ai по устройствам в октябре: компьютеры 1,18%, смартфоны 0,15%, разница в 8 раз"
          >
            {/* Desktop */}
            <text x={0} y={16} fill="#111114" fontSize="12" fontWeight="600">
              Компьютеры
            </text>
            <text
              x={280}
              y={16}
              textAnchor="end"
              fill="#1561E0"
              fontSize="13"
              fontWeight="700"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              1,18%
            </text>
            <rect x={0} y={24} width={280} height={18} rx={6} fill="rgba(17,17,20,0.08)" />
            <rect x={0} y={24} width={280} height={18} rx={6} fill="#1561E0" />

            {/* Mobile */}
            <text x={0} y={76} fill="#111114" fontSize="12" fontWeight="600">
              Смартфоны
            </text>
            <text
              x={280}
              y={76}
              textAnchor="end"
              fill="#DC2626"
              fontSize="13"
              fontWeight="700"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              0,15%
            </text>
            <rect x={0} y={84} width={280} height={18} rx={6} fill="rgba(17,17,20,0.08)" />
            <rect x={0} y={84} width={Math.round((0.15 / 1.18) * 280)} height={18} rx={6} fill="#DC2626" />

            <text
              x={0}
              y={122}
              fill="#5C5C66"
              fontSize="10.5"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              Разрыв ×7,9 · точка проверки мобильных форм
            </text>
          </svg>
        </div>
      </div>
    </ChartCard>
  )
}

const MAPS_PERIODS = [
  { label: 'Август', sub: '31 дн.', callsDay: 0, callsTotal: '0', viewsDay: 1.5, viewsTotal: '45' },
  { label: 'Сентябрь', sub: '30 дн.', callsDay: 0.6, callsTotal: '19', viewsDay: 20, viewsTotal: '601' },
  { label: 'Октябрь', sub: '1–27 окт.', callsDay: 6.9, callsTotal: '185', viewsDay: 88, viewsTotal: '2 378' },
]

export function MapsCallsChart({ caseHref, caseLabel }: ChartProps = {}) {
  const maxCalls = 7.5
  const maxViews = 95
  const chartTop = 26
  const chartBottom = 162
  const chartHeight = chartBottom - chartTop

  return (
    <ChartCard
      eyebrow="Яндекс Карты + поисковый Директ · август – 27 октября 2026"
      title="Звонки и открытия карточки на Яндекс Картах в день"
      source="Источник: Яндекс Метрика, счётчик профиля организации (август – 27 октября 2026). 180 из 204 нажатий «Позвонить» за сентябрь и октябрь пришли из поисковой рекламы в Директе"
      caseHref={caseHref}
      caseLabel={caseLabel}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <p className="font-mono text-xs text-muted mb-2">Нажатий «Позвонить» в день</p>
          <svg
            viewBox="0 0 320 206"
            className="w-full h-auto"
            role="img"
            aria-label="Динамика нажатий Позвонить на Яндекс Картах в день: август 0, сентябрь 0,6 (19 всего), 1–27 октября 6,9 в день (185 всего)"
          >
            {[0, 2, 4, 6].map((tick) => {
              const y = chartBottom - (tick / maxCalls) * chartHeight
              return (
                <g key={tick}>
                  <line x1={28} x2={312} y1={y} y2={y} stroke="rgba(17,17,20,0.08)" strokeWidth="1" />
                  <text
                    x={22}
                    y={y + 4}
                    textAnchor="end"
                    fill="#5C5C66"
                    fontSize="10"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                  >
                    {tick}
                  </text>
                </g>
              )
            })}

            {MAPS_PERIODS.map((p, i) => {
              const x = 52 + i * 90
              const barW = 54
              const h = p.callsDay > 0 ? Math.max((p.callsDay / maxCalls) * chartHeight, 8) : 3
              const y = chartBottom - h
              const isPeak = i === 2
              return (
                <g key={p.label}>
                  <rect
                    x={x}
                    y={y}
                    width={barW}
                    height={h}
                    rx={6}
                    fill={isPeak ? '#1561E0' : 'rgba(17,17,20,0.22)'}
                  />
                  <text
                    x={x + barW / 2}
                    y={y - 7}
                    textAnchor="middle"
                    fill={isPeak ? '#1561E0' : '#111114'}
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                  >
                    {p.callsDay.toString().replace('.', ',')}
                  </text>
                  <text
                    x={x + barW / 2}
                    y={chartBottom + 16}
                    textAnchor="middle"
                    fill="#111114"
                    fontSize="10.5"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                  >
                    {p.label}
                  </text>
                  <text
                    x={x + barW / 2}
                    y={chartBottom + 31}
                    textAnchor="middle"
                    fill="#5C5C66"
                    fontSize="9.5"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                  >
                    всего {p.callsTotal}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        <div>
          <p className="font-mono text-xs text-muted mb-2">Открытия карточки в день</p>
          <svg
            viewBox="0 0 320 206"
            className="w-full h-auto"
            role="img"
            aria-label="Динамика открытий карточки на Яндекс Картах в день: август 1,5 (45 всего), сентябрь 20 (601 всего), 1–27 октября 88 в день (2 378 всего)"
          >
            {[0, 25, 50, 75].map((tick) => {
              const y = chartBottom - (tick / maxViews) * chartHeight
              return (
                <g key={tick}>
                  <line x1={28} x2={312} y1={y} y2={y} stroke="rgba(17,17,20,0.08)" strokeWidth="1" />
                  <text
                    x={22}
                    y={y + 4}
                    textAnchor="end"
                    fill="#5C5C66"
                    fontSize="10"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                  >
                    {tick}
                  </text>
                </g>
              )
            })}

            {MAPS_PERIODS.map((p, i) => {
              const x = 52 + i * 90
              const barW = 54
              const h = Math.max((p.viewsDay / maxViews) * chartHeight, 4)
              const y = chartBottom - h
              const isPeak = i === 2
              return (
                <g key={p.label}>
                  <rect
                    x={x}
                    y={y}
                    width={barW}
                    height={h}
                    rx={6}
                    fill={isPeak ? '#059669' : 'rgba(17,17,20,0.22)'}
                  />
                  <text
                    x={x + barW / 2}
                    y={y - 7}
                    textAnchor="middle"
                    fill={isPeak ? '#059669' : '#111114'}
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                  >
                    {p.viewsDay.toString().replace('.', ',')}
                  </text>
                  <text
                    x={x + barW / 2}
                    y={chartBottom + 16}
                    textAnchor="middle"
                    fill="#111114"
                    fontSize="10.5"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                  >
                    {p.label}
                  </text>
                  <text
                    x={x + barW / 2}
                    y={chartBottom + 31}
                    textAnchor="middle"
                    fill="#5C5C66"
                    fontSize="9.5"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                  >
                    всего {p.viewsTotal}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>
      </div>
    </ChartCard>
  )
}

export function ConversionSpamChart({ caseHref, caseLabel }: ChartProps = {}) {
  return (
    <ChartCard
      eyebrow="Аудиошкола DJ Грува · Яндекс Директ + amoCRM"
      title="Рост конверсии формы и доля спама в CRM"
      source="Источник: отчёт Яндекс Директа за сентябрь 2026 (734 клика, 29 отправок формы) и выгрузка amoCRM по каналу yandex/cpc за 1–19 октября 2026 (25 заявок: 9 спам, 16 целевых, из них 3 дошли до встречи или оформления)"
      caseHref={caseHref}
      caseLabel={caseLabel}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <div>
          <p className="font-mono text-xs text-muted mb-3">Конверсия отправки формы в Директе</p>
          <svg
            viewBox="0 0 320 132"
            className="w-full h-auto"
            role="img"
            aria-label="Конверсия отправки формы в Яндекс Директе: 3,09% с 1 по 14 сентября и 4,42% с 14 по 30 сентября"
          >
            {/* Before */}
            <text x={0} y={16} fill="#5C5C66" fontSize="12">
              1–14 сентября (до правок)
            </text>
            <text
              x={320}
              y={16}
              textAnchor="end"
              fill="#5C5C66"
              fontSize="13"
              fontWeight="600"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              3,09%
            </text>
            <rect x={0} y={24} width={320} height={18} rx={6} fill="rgba(17,17,20,0.08)" />
            <rect x={0} y={24} width={Math.round((3.09 / 4.42) * 320)} height={18} rx={6} fill="rgba(17,17,20,0.35)" />

            {/* After */}
            <text x={0} y={76} fill="#111114" fontSize="12" fontWeight="600">
              14–30 сентября (после пересборки)
            </text>
            <text
              x={320}
              y={76}
              textAnchor="end"
              fill="#1561E0"
              fontSize="13"
              fontWeight="700"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              4,42%
            </text>
            <rect x={0} y={84} width={320} height={18} rx={6} fill="rgba(17,17,20,0.08)" />
            <rect x={0} y={84} width={320} height={18} rx={6} fill="#1561E0" />

            <text
              x={0}
              y={124}
              fill="#059669"
              fontSize="11"
              fontWeight="600"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              +1,33 п.п. после обновления кампаний и объявлений
            </text>
          </svg>
        </div>

        <div className="rounded-xl bg-[#ECEBE6]/60 p-4 sm:p-5 flex flex-col justify-between">
          <p className="font-mono text-xs text-muted mb-3">Структура 25 заявок Директа в amoCRM (1–19 окт.)</p>
          <svg
            viewBox="0 0 320 120"
            className="w-full h-auto"
            role="img"
            aria-label="Структура 25 заявок из Директа в amoCRM за 1–19 октября: 9 спам (36%), 13 целевые в работе (52%), 3 встреча или оформление (12%)"
          >
            {/* Stacked bar: total width 320; 9/25=115.2, 13/25=166.4, 3/25=38.4 */}
            <rect x={0} y={8} width={115} height={26} rx={5} fill="#DC2626" />
            <rect x={118} y={8} width={161} height={26} rx={5} fill="rgba(17,17,20,0.55)" />
            <rect x={282} y={8} width={38} height={26} rx={5} fill="#1561E0" />

            <text
              x={57}
              y={25}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="11"
              fontWeight="700"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              36%
            </text>
            <text
              x={198}
              y={25}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="11"
              fontWeight="700"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              52%
            </text>
            <text
              x={301}
              y={25}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10"
              fontWeight="700"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              12%
            </text>

            {/* Legend rows */}
            <g fontFamily="ui-monospace, SFMono-Regular, monospace" fontSize="10.5">
              <rect x={0} y={50} width={10} height={10} rx={2} fill="#DC2626" />
              <text x={16} y={59} fill="#111114">9 заявок (36%): спам в CRM</text>

              <rect x={0} y={72} width={10} height={10} rx={2} fill="rgba(17,17,20,0.55)" />
              <text x={16} y={81} fill="#111114">13 заявок (52%): целевые в работе</text>

              <rect x={0} y={94} width={10} height={10} rx={2} fill="#1561E0" />
              <text x={16} y={103} fill="#111114">3 заявки (12%): встреча или оформление</text>
            </g>
          </svg>
        </div>
      </div>
    </ChartCard>
  )
}

export function TeplyHlebEcosystemChart() {
  const cjmSteps = [
    { num: '01', title: 'Заселение и вход', lines: ['Коробка новосёла от УК', 'или QR в зале 40–50 м²', 'и на «Хлебной доске»'] },
    { num: '02', title: 'Чат адреса (ТГ)', lines: ['Ветки: «Мамы», «Хвостики»,', '«Фрилансеры», «Важное»', '+ рекламный день района'] },
    { num: '03', title: 'Офлайн и залы', lines: ['«Тихие часы» (10–16ч),', '«Мамские среды», лекции', '«Сосед-Эксперт», двор'] },
    { num: '04', title: 'Привычка и LTV', lines: ['«Тёплые булки» (1=1 ₽),', 'доставка 15–20 мин,', 'грейды 3–5–7–10%'] },
  ]

  const scenarios = [
    { code: 'Сценарий А', seg: 'Мамы и семьи', action: '«Мамские среды» без детей, комбо «Прогулка» −10%, доставка завтраков' },
    { code: 'Сценарий Б', seg: 'Владельцы собак', action: 'Ветка «Хвостики», лекции с кинологом, купоны груминга в коробке новосёла' },
    { code: 'Сценарий В', seg: 'Фрилансеры', action: '«Тихие часы» в будни 10:00–16:00, подписка на фильтр-кофе, фокус-зона' },
  ]

  return (
    <ChartCard
      eyebrow="Спецпроект · 30 точек · 40–50 м² · 30–50 тыс. жителей ЖК"
      title="Путь жителя ЖК (CJM) и матрица запуска на 30 адресов"
      source="Архитектура стратегического спецпроекта «Тёплого хлеба» (декабрь 2026). Модель удержания и гиперлокального B2B‑хаба без выдуманных цифр выручки"
    >
      <div className="space-y-4">
        <div className="overflow-x-auto -mx-2 px-2">
          <svg
            viewBox="0 0 680 154"
            className="w-full min-w-[540px] h-auto"
            role="img"
            aria-label="Схема пути жителя ЖК из 4 этапов: заселение и коробка новосёла, чат адреса в Telegram с ветками по интересам, офлайн-события и тайм-шеринг зала 40–50 м², повторные заказы с валютой Тёплые булки 1 к 1"
          >
            {cjmSteps.map((st, i) => {
              const x = i * 172
              return (
                <g key={st.num}>
                  <rect
                    x={x}
                    y={6}
                    width={156}
                    height={140}
                    rx={12}
                    fill={i === 3 ? '#111114' : '#ECEBE6'}
                  />
                  <text
                    x={x + 14}
                    y={28}
                    fill={i === 3 ? '#60A5FA' : '#1561E0'}
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                  >
                    {st.num}
                  </text>
                  <text
                    x={x + 14}
                    y={50}
                    fill={i === 3 ? '#FFFFFF' : '#111114'}
                    fontSize="12.5"
                    fontWeight="700"
                    fontFamily="system-ui, -apple-system, sans-serif"
                  >
                    {st.title}
                  </text>
                  {st.lines.map((ln, li) => (
                    <text
                      key={li}
                      x={x + 14}
                      y={74 + li * 20}
                      fill={i === 3 ? 'rgba(255,255,255,0.78)' : 'rgba(17,17,20,0.75)'}
                      fontSize="10.5"
                      fontFamily="system-ui, -apple-system, sans-serif"
                    >
                      {ln}
                    </text>
                  ))}
                  {i < cjmSteps.length - 1 && (
                    <path
                      d={`M ${x + 158} 76 L ${x + 170} 76 M ${x + 165} 71 L ${x + 170} 76 L ${x + 165} 81`}
                      stroke="#1561E0"
                      strokeWidth="1.8"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                </g>
              )
            })}
          </svg>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {scenarios.map((sc) => (
            <div key={sc.code} className="rounded-xl bg-[#ECEBE6]/65 p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold">{sc.code}</p>
              <p className="font-semibold text-text text-sm mt-1">{sc.seg}</p>
              <p className="text-xs text-text/75 leading-relaxed mt-1.5">{sc.action}</p>
            </div>
          ))}
        </div>
      </div>
    </ChartCard>
  )
}

export function CaseChartBySlug({ slug }: { slug: string }) {
  switch (slug) {
    case 'kadry-online-seo':
      return <SqlVarianceChart />
    case 'yuchat-traffic':
      return <TrafficGrowthChart />
    case 'antalex-yandex-maps':
      return <MapsCallsChart />
    case 'audioshkola-dj-gruva':
      return <ConversionSpamChart />
    case 'teply-hleb':
      return <TeplyHlebEcosystemChart />
    default:
      return null
  }
}

export function LandingChartBySlug({ slug }: { slug: string }) {
  switch (slug) {
    case 'yandex-direct':
      return <SqlVarianceChart caseHref="/cases/kadry-online-seo" caseLabel="Кейс «Кадры Онлайн»" />
    case 'it-b2b':
    case 'marketingovyj-audit':
      return <TrafficGrowthChart caseHref="/cases/yuchat-traffic" caseLabel="Кейс yuchat.ai" />
    case 'prodvizhenie-na-kartah':
    case 'proizvodstvo':
      return <MapsCallsChart caseHref="/cases/antalex-yandex-maps" caseLabel="Открыть кейс" />
    case 'kontekstnaya-reklama':
    case 'marketingovaya-strategiya':
      return <ConversionSpamChart caseHref="/cases/audioshkola-dj-gruva" caseLabel="Кейс Аудиошколы" />
    default:
      return null
  }
}
