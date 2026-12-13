import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import PageShell from '@/components/landing/PageShell'
import Breadcrumbs from '@/components/landing/Breadcrumbs'
import { DiagnosticButton } from '@/components/landing/CtaBlock'
import { FinalCta, TrustStrip } from '@/components/landing/LandingView'
import { type Landing, landingPath } from '@/lib/data/landings'

export interface HubGroup {
  id: string
  title: string
  lead?: string
  items: Landing[]
}

function HubCard({ l }: { l: Landing }) {
  const highlight = l.proof.items?.[0]
  return (
    <li>
      <Link
        href={landingPath(l)}
        className="group flex h-full flex-col rounded-2xl border border-transparent bg-bg-2 p-6 sm:p-7 hover:border-black/15 transition-colors"
      >
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="font-display font-bold uppercase text-text text-xl leading-tight tracking-tight">{l.navTitle}</h3>
          <ArrowUpRight size={20} className="text-muted group-hover:text-text flex-shrink-0 transition-colors" aria-hidden />
        </div>
        <p className="text-muted leading-relaxed mb-5">{l.summary}</p>
        <div className="mt-auto flex flex-wrap items-baseline gap-x-4 gap-y-1">
          {l.priceLabel && (
            <span className="font-mono text-sm text-text">
              {l.priceLabel.startsWith('после') ? `Стоимость ${l.priceLabel}` : l.priceLabel}
            </span>
          )}
          {!l.priceLabel && highlight && (
            <span className="text-sm text-muted">
              <span className="font-mono font-bold text-up">{highlight.value}</span> {highlight.label}
            </span>
          )}
        </div>
      </Link>
    </li>
  )
}

export default function HubView({
  title,
  crumb,
  path,
  lead,
  items,
  groups,
  guide,
  outro,
  footnote,
}: {
  /** h1 with the search phrase */
  title: string
  /** Short name for breadcrumbs */
  crumb: string
  path: string
  lead: string
  items: Landing[]
  /** Optional grouped sections for large hubs */
  groups?: HubGroup[]
  /** «С чего начать»: situation → page */
  guide?: { situation: string; href: string; label: string }[]
  outro?: string
  footnote?: string
}) {
  return (
    <PageShell>
      <Breadcrumbs items={[{ name: crumb, path }]} />

      <header className="mb-fluid-xl">
        <h1 className="section-title mb-6 max-w-4xl">{title}</h1>
        <p className="text-text/85 text-lg sm:text-xl leading-relaxed max-w-3xl mb-8">{lead}</p>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
          <DiagnosticButton />
          <p className="text-sm text-muted max-w-xs">60 минут с основательницей, онлайн</p>
        </div>
        <TrustStrip />
      </header>

      {groups && groups.length > 0 ? (
        <div className="mb-fluid-xl">
          <nav aria-label="Направления услуг" className="mb-10 flex flex-wrap gap-2">
            {groups.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-bg-2 px-4 py-2 text-sm font-medium text-text hover:bg-black/[0.06] transition-colors"
              >
                <span>{group.title}</span>
                <span className="font-mono text-xs text-muted">{group.items.length}</span>
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-12 sm:gap-16">
            {groups.map((group) => (
              <section key={group.id} id={group.id} aria-labelledby={`heading-${group.id}`} className="scroll-mt-24">
                <div className="mb-5">
                  <h2 id={`heading-${group.id}`} className="section-title !text-step-3 mb-2">
                    {group.title}
                  </h2>
                  {group.lead && <p className="text-muted max-w-3xl leading-relaxed">{group.lead}</p>}
                </div>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {group.items.map((l) => (
                    <HubCard key={l.slug} l={l} />
                  ))}
                </ul>
              </section>
            ))}
          </div>

          {footnote && <p className="mt-8 text-xs font-mono text-muted leading-relaxed max-w-3xl">{footnote}</p>}
        </div>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-fluid-xl">
          {items.map((l) => (
            <HubCard key={l.slug} l={l} />
          ))}
        </ul>
      )}

      {guide && guide.length > 0 && (
        <section className="mb-fluid-xl" aria-labelledby="guide">
          <h2 id="guide" className="section-title !text-step-3 mb-fluid-s">С чего начать</h2>
          <ul className="rounded-2xl bg-bg-2 px-5 sm:px-7">
            {guide.map((g, i) => (
              <li key={g.href} className={i > 0 ? 'border-t border-black/[0.06]' : ''}>
                <Link href={g.href} className="group grid grid-cols-1 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto] gap-1 sm:gap-6 py-4 items-center">
                  <span className="text-text text-lg leading-snug">{g.situation}</span>
                  <span className="font-mono text-sm text-accent">{g.label}</span>
                  <ArrowRight size={16} className="hidden sm:block text-muted group-hover:text-text" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {outro && <p className="text-text/80 text-lg leading-relaxed max-w-3xl mb-fluid-xl">{outro}</p>}

      <FinalCta />
    </PageShell>
  )
}
