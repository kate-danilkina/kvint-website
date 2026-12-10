import type { Metadata, Viewport } from 'next'
import dynamic from 'next/dynamic'
import { Onest, JetBrains_Mono, Unbounded } from 'next/font/google'
import ClickGoals from '@/components/shared/ClickGoals'
import FitHeadings from '@/components/shared/FitHeadings'
import { JsonLd, organizationLd, founderLd, websiteLd } from '@/lib/seo'
import './globals.css'

// Non-critical client overlays (framer-motion, modal forms, cookie banner): deferred off the initial SSR bundle
const MessengerWidget = dynamic(() => import('@/components/shared/MessengerWidget'), { ssr: false })
const StickyCTA = dynamic(() => import('@/components/shared/StickyCTA'), { ssr: false })
const LeadPanel = dynamic(() => import('@/components/shared/LeadPanel'), { ssr: false })
const CookieConsent = dynamic(() => import('@/components/shared/CookieConsent'), { ssr: false })

// Only Unbounded 700 (LCP hero/section H1) stays preloaded; Onest and JetBrains Mono load with swap without competing for first-paint bandwidth
const unbounded = Unbounded({
  subsets: ['latin', 'cyrillic'],
  weight: ['700'],
  variable: '--font-display',
  display: 'swap',
  preload: true,
})

const onest = Onest({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
  preload: false,
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '700'],
  variable: '--font-mono',
  display: 'swap',
  preload: false,
})

export const metadata: Metadata = {
  metadataBase: new URL('https://kvint.agency'),
  title: {
    default: 'Квинт: маркетинговое агентство для B2B',
    template: '%s | Квинт',
  },
  description:
    'Маркетинговое агентство для B2B. Считаем окупаемость до старта и показываем, сколько приносит реклама. Стратегию ведёт основательница Екатерина Данилкина',
  // Each page gets a self-canonical resolved against metadataBase
  alternates: { canonical: './' },
  verification: {
    other: {
      'msvalidate.01': '269C5DB1E3644ECDE492CE7B447803BD',
      'p:domain_verify': '7292f612d1d433f08c0943cb78382c08',
    },
  },
  authors: [{ name: 'Квинт' }],
  creator: 'Квинт',
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: 'https://kvint.agency',
    siteName: 'Квинт, маркетинговое агентство',
    title: 'Квинт: маркетинговое агентство для B2B',
    description:
      'Реклама, сайт, SEO и аналитика для B2B с расчётом окупаемости до старта',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Квинт: маркетинговое агентство для B2B',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Квинт: маркетинговое агентство',
    description: 'Маркетинг для B2B, который считают в деньгах',
    images: ['/opengraph-image'],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/icon.svg',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Квинт',
  },
}

export const viewport: Viewport = {
  themeColor: '#ECEBE6',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Yandex Metrika is not in the HTML: CookieConsent loads it only after the visitor accepts analytics
    <html lang="ru" className={`${onest.variable} ${jetbrainsMono.variable} ${unbounded.variable}`}>
      <body className="bg-bg text-text antialiased">
        <JsonLd data={[organizationLd(), founderLd(), websiteLd()]} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold focus:shadow-lg focus:outline-none"
        >
          Перейти к содержанию
        </a>
        {children}
        <MessengerWidget />
        <ClickGoals />
        <FitHeadings />
        <StickyCTA />
        <LeadPanel />
        <CookieConsent />
      </body>
    </html>
  )
}
