/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.kvint.agency' }],
        destination: 'https://kvint.agency/:path*',
        statusCode: 301,
      },
      {
        source: '/uslugi/yandex-direct',
        destination: '/uslugi/kontekstnaya-reklama',
        statusCode: 301,
      },
      {
        source: '/uslugi/mezhdunarodnyj-trafik-i-meta',
        destination: '/uslugi/mezhdunarodnyj-trafik-i-google-ads',
        statusCode: 301,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        source: '/:dir(logos|team|brand|certificates)/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=2592000' },
        ],
      },
    ]
  },
}

module.exports = nextConfig
