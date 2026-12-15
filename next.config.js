/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  allowedDevOrigins: ['127.0.0.1', 'localhost'],
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'managemyweb.co',
          },
        ],
        destination: 'https://www.managemyweb.co/:path*',
        permanent: true,
      },
      // Retired blog URLs still receiving Google Search Console impressions
      {
        source: '/blog/best-3d-ecommerce-website-examples',
        destination: '/3d-store-examples',
        permanent: true,
      },
      {
        source: '/blog/how-to-stop-cart-abandonment',
        destination: '/services/ecommerce-growth',
        permanent: true,
      },
      // Defensive redirect for malformed double-URL share paths seen in visitor logs
      {
        source: '/https\\:/www.managemyweb.co',
        destination: '/',
        permanent: true,
      },
      {
        source: '/https\\:/www.managemyweb.co/:path*',
        destination: '/:path*',
        permanent: true,
      },
      {
        source: '/https\\:/managemyweb.co',
        destination: '/',
        permanent: true,
      },
      {
        source: '/https\\:/managemyweb.co/:path*',
        destination: '/:path*',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
      {
        source: '/admin(.*)',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      {
        source: '/images/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=604800, s-maxage=2592000, stale-while-revalidate=86400' },
        ],
      },
      {
        source: '/videos/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
