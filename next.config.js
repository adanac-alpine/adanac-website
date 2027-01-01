const { withSentryConfig } = require('@sentry/nextjs/config')

const isDev = process.env.NODE_ENV === 'development'
// Vercel's comment toolbar loads on preview deployments only.
const isPreview = process.env.VERCEL_ENV === 'preview'
const toolbar = isPreview ? ' https://vercel.live' : ''

// Google Analytics (through Tag Manager) runs on the live site only: see components/GoogleAnalytics.tsx.
const isLive = process.env.VERCEL_ENV === 'production'
const googleTag = isLive ? ' https://www.googletagmanager.com' : ''
const googleAnalytics = isLive ? ' https://*.google-analytics.com https://*.analytics.google.com' : ''

// Everything the site is allowed to load. A new outside service must be added here or browsers will block it.
// 'unsafe-inline' is required for scripts because the pages are prerendered (no per-request nonce).
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}${toolbar}${googleTag}`,
  `style-src 'self' 'unsafe-inline'${toolbar}`,
  `img-src 'self' data: blob:${isPreview ? ' https://vercel.live https://vercel.com' : ''}${googleTag}${googleAnalytics}`,
  `font-src 'self'${isPreview ? ' https://vercel.live https://assets.vercel.com' : ''}`,
  // Formspree: contact form. Sentry: error monitoring.
  `connect-src 'self' https://formspree.io https://*.ingest.us.sentry.io${isDev ? ' ws:' : ''}${isPreview ? ' https://vercel.live wss://ws-us3.pusher.com' : ''}${googleTag}${googleAnalytics}`,
  `frame-src ${isPreview ? 'https://vercel.live' : "'none'"}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ')

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

// AI tools that ask for Markdown get a plain-text version. Browsers never ask for it, so they are unaffected.
const wantsMarkdown = [{ type: 'header', key: 'accept', value: '(.*)text/markdown(.*)' }]

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  serverExternalPackages: ['@sentry/server-utils', '@apm-js-collab/tracing-hooks'],
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }]
  },
  async rewrites() {
    return {
      beforeFiles: [{ source: '/', has: wantsMarkdown, destination: '/index.md' }],
      // Checked last, so only addresses that don't exist reach it.
      fallback: [{ source: '/:path*', has: wantsMarkdown, destination: '/not-found.md' }],
    }
  },
}

module.exports = withSentryConfig(nextConfig, {
  silent: true,
  org: 'adanac-alpine',
  project: 'adanac-website',
  widenClientFileUpload: true,
  // Bundler-agnostic replacement for webpack.treeshake.removeDebugLogging (Turbopack is the default).
  bundleSizeOptimizations: {
    excludeDebugStatements: true,
  },
})
