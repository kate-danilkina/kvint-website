import { NextResponse, type NextRequest } from 'next/server'

const CANONICAL_HOST = 'kvint.agency'
const WWW_HOST = `www.${CANONICAL_HOST}`

// Pages removed for good. 410 tells search engines to drop them faster than a redirect
const GONE = new Set(['/cases/premium-grey-zone', '/cases/yuchat-traffic'])

export function middleware(req: NextRequest) {
  const rawHost = req.headers.get('x-forwarded-host') || req.headers.get('host') || ''
  const hostname = rawHost.split(',')[0].trim().replace(/:\d+$/, '').toLowerCase()

  if (hostname === WWW_HOST) {
    const target = new URL(`${req.nextUrl.pathname}${req.nextUrl.search}`, `https://${CANONICAL_HOST}`)
    return NextResponse.redirect(target, 301)
  }

  const normalizedPath = req.nextUrl.pathname.replace(/\/+$/, '').toLowerCase()
  if (GONE.has(normalizedPath)) {
    return new NextResponse('Страница удалена', {
      status: 410,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
    })
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image).*)'],
}
