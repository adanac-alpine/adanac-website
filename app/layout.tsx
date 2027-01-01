import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import GoogleAnalytics from '@/components/GoogleAnalytics'
import MotionProvider from '@/components/animation/MotionProvider'
import { SITE_URL } from '@/lib/site'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
})

const title = 'Adanac Alpine Advisory — Digital Banking Business Analysis & Consulting'
const description =
  'I help credit unions, banks and FinTechs launch digital banking platforms on VeriPark, Backbase and Salesforce, hands-on from Discovery to production.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title,
    description,
    url: '/',
    siteName: 'Adanac Alpine Advisory',
    locale: 'en_CA',
    type: 'website',
    images: [
      {
        url: '/og-image-v4.png',
        width: 1200,
        height: 630,
        alt: 'Adanac Alpine Advisory — Digital Banking Business Analysis & Consulting',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image-v4.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-glacier-600 text-white font-semibold px-4 py-2 rounded-lg shadow-lg z-[100] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-glacier focus:ring-offset-navy"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
        <GoogleAnalytics />
      </body>
      <Analytics />
    </html>
  )
}
