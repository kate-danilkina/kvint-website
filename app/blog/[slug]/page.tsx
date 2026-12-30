import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Clock } from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Badge from '@/components/ui/Badge'
import CtaBlock from '@/components/landing/CtaBlock'
import AnimatedSection from '@/components/shared/AnimatedSection'
import { blogPosts, getPostBySlug, readMinutes } from '@/lib/data/blog'
import { formatDate } from '@/lib/utils'
import { breadcrumbLd, company, faqLd, founder, JsonLd, metaDescription, SITE_URL } from '@/lib/seo'
import { readAlsoPosts, serviceForPost } from '@/lib/related'
import { landingPath } from '@/lib/data/landings'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug)
  if (!post) return {}
  const description = metaDescription(post.excerpt)
  return {
    title: post.title,
    description,
    ...(post.noindex ? { robots: { index: false, follow: true } } : {}),
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      ...(post.image ? { images: [{ url: post.image, width: 1200, height: 630, alt: post.title }] } : {}),
    },
  }
}

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug)
  if (!post) notFound()

  const readAlso = readAlsoPosts(post)
  const service = serviceForPost(post)
  const imageUrl = post.image ? `${SITE_URL}${post.image}` : `${SITE_URL}/blog/${post.slug}/opengraph-image`

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: metaDescription(post.excerpt),
    image: [imageUrl],
    url: `${SITE_URL}/blog/${post.slug}`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${post.slug}` },
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: 'ru-RU',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    author:
      post.author === founder.name
        ? { '@id': `${SITE_URL}/#founder` }
        : { '@type': 'Person', name: post.author },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: company.name,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/brand/kvint-avatar-1000.png`,
        width: 1000,
        height: 1000,
      },
    },
    ...(post.tags.length ? { about: post.tags.map((name) => ({ '@type': 'Thing', name })) } : {}),
  }

  const breadcrumbs = breadcrumbLd([
    { name: 'Главная', path: '/' },
    { name: 'Блог', path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` },
  ])

  return (
    <>
      <JsonLd data={post.faq?.length ? [articleLd, breadcrumbs, faqLd(post.faq)] : [articleLd, breadcrumbs]} />
      <Header />
      <main id="main-content" className="pt-24 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back */}
          <AnimatedSection className="mb-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
            >
              <ArrowLeft size={15} />
              Все статьи
            </Link>
          </AnimatedSection>

          {/* Meta */}
          <AnimatedSection className="mb-8">
            <div className="flex flex-wrap items-center gap-3 mb-5">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="accent">{tag}</Badge>
              ))}
            </div>

            <h1 className="section-title mb-4">{post.title}</h1>
            <p className="text-muted text-lg mb-6">{post.excerpt}</p>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted font-mono pb-6 border-b border-black/5">
              {post.author === founder.name ? (
                <Link href={founder.slug} className="hover:text-accent transition-colors">
                  {post.author}
                </Link>
              ) : (
                <span>{post.author}</span>
              )}
              <span>·</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.updated && post.updated !== post.date && (
                <>
                  <span>·</span>
                  <span>
                    {'Обновлено '}
                    <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                  </span>
                </>
              )}
              <span>·</span>
              <span className="flex items-center gap-1">
                <Clock size={13} />
                {readMinutes(post)} мин чтения
              </span>
            </div>
          </AnimatedSection>

          {/* Content */}
          <AnimatedSection delay={0.1}>
            <div
              className="prose prose-invert prose-lg max-w-none
                prose-headings:font-bold prose-headings:text-text
                prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
                prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
                prose-p:text-muted prose-p:leading-relaxed
                prose-li:text-muted prose-li:leading-relaxed
                prose-strong:text-text
                prose-a:text-accent prose-a:no-underline hover:prose-a:underline"
              dangerouslySetInnerHTML={{ __html: markdownToHtml(post.content) }}
            />
          </AnimatedSection>

          {/* FAQ */}
          {post.faq?.length ? (
            <AnimatedSection delay={0.15} className="mt-12">
              <h2 className="text-2xl font-bold text-text mb-6">Частые вопросы</h2>
              <div className="flex flex-col gap-6">
                {post.faq.map((item) => (
                  <div key={item.q}>
                    <h3 className="font-semibold text-text text-lg mb-2">{item.q}</h3>
                    <p className="text-muted leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          ) : null}

          {/* Author */}
          <AnimatedSection delay={0.2} className="mt-12 pt-8 border-t border-black/5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center" aria-hidden>
                <span className="font-bold text-accent">ЕД</span>
              </div>
              <div>
                {post.author === founder.name ? (
                  <Link href={founder.slug} className="font-semibold text-text hover:text-accent transition-colors">
                    {post.author}
                  </Link>
                ) : (
                  <p className="font-semibold text-text">{post.author}</p>
                )}
                <p className="text-sm text-muted">Основательница агентства «Квинт»</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                  {post.author === founder.name && (
                    <Link href={founder.slug} className="text-accent hover:underline">
                      Об авторе
                    </Link>
                  )}
                  <a
                    href={company.founderTelegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    Telegram-канал Екатерины
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>
          {/* Call to action: one block between the author and the related posts */}
          <AnimatedSection delay={0.2} className="mt-12">
            <CtaBlock />
          </AnimatedSection>
          {/* Read also */}
          {readAlso.length > 0 && (
            <AnimatedSection delay={0.25} className="mt-12 pt-8 border-t border-black/5">
              <h2 className="text-2xl font-bold text-text mb-6">Читайте также</h2>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {readAlso.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/blog/${item.slug}`}
                      className="group flex h-full flex-col gap-2 rounded-2xl bg-bg-2 p-5 border border-transparent hover:border-black/15 transition-colors"
                    >
                      <h3 className="font-semibold text-text leading-snug">{item.title}</h3>
                      <p className="text-sm text-muted leading-relaxed">{item.excerpt}</p>
                    </Link>
                  </li>
                ))}
              </ul>
              {service && (
                <p className="mt-6 text-muted">
                  Подробнее об услуге:{' '}
                  <Link href={landingPath(service)} className="text-accent hover:underline">
                    {service.navTitle}
                  </Link>
                </p>
              )}
            </AnimatedSection>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}

type MdBlock = { tag: 'h2' | 'h3' | 'p' | 'ul' | 'ol' | 'table'; lines: string[] }

// Line-based parser for our own trusted content. Supported syntax:
// - ## and ### headings (h2/h3)
// - paragraphs (consecutive lines are joined with a space; blank line ends a paragraph)
// - ordered lists ("1. item") and unordered lists ("- item")
// - tables: consecutive lines that start and end with "|"; first row is the header (th),
//   a separator row like |---|:---:| is skipped, the rest are body rows (td); wrapped in .table-wrap
// - inline: **bold**, [text](/internal/path) internal links,
//   [text](https://… or http://…) external links (target="_blank", rel="noopener noreferrer")
function markdownToHtml(md: string): string {
  const blocks: MdBlock[] = []
  let afterBlank = true

  for (const raw of md.trim().split('\n')) {
    const line = raw.trim()
    if (!line) {
      afterBlank = true
      continue
    }

    let tag: MdBlock['tag'] = 'p'
    let text = line
    const heading = /^(##|###) (.+)$/.exec(line)
    if (heading) {
      tag = heading[1] === '##' ? 'h2' : 'h3'
      text = heading[2]
    } else if (/^\|.*\|$/.test(line)) {
      tag = 'table'
    } else if (/^\d+\. /.test(line)) {
      tag = 'ol'
      text = line.replace(/^\d+\. /, '')
    } else if (/^- /.test(line)) {
      tag = 'ul'
      text = line.slice(2)
    }

    const last = blocks[blocks.length - 1]
    const mergeable = !afterBlank && last && last.tag === tag && (tag === 'p' || tag === 'ul' || tag === 'ol' || tag === 'table')
    if (mergeable) last.lines.push(text)
    else blocks.push({ tag, lines: [text] })
    afterBlank = false
  }

  return blocks
    .map(({ tag, lines }) => {
      if (tag === 'table') return renderTable(lines)
      if (tag === 'h2' || tag === 'h3') return `<${tag}>${inline(lines[0])}</${tag}>`
      if (tag === 'p') return `<p>${inline(lines.join(' '))}</p>`
      return `<${tag}>${lines.map((l) => `<li>${inline(l)}</li>`).join('')}</${tag}>`
    })
    .join('\n')
}

// lines: raw trimmed table rows, e.g. "| a | b |"; the separator row is dropped
function renderTable(lines: string[]): string {
  const isSeparator = (cells: string[]) => cells.every((c) => /^:?-+:?$/.test(c))
  const rows = lines
    .map((l) => l.slice(1, -1).split('|').map((c) => c.trim()))
    .filter((cells) => !isSeparator(cells))
  const [head, ...body] = rows
  const th = head.map((c) => `<th>${inline(c)}</th>`).join('')
  const trs = body
    .map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`)
    .join('')
  return `<div class="table-wrap"><table><thead><tr>${th}</tr></thead><tbody>${trs}</tbody></table></div>`
}

function inline(s: string): string {
  return s
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a href="$2">$1</a>')
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
    )
}
