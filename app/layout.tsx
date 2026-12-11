import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { SITE_CONFIG } from '@/lib/site-config'
import { JsonLd, buildOrganizationSchema, buildWebSiteSchema } from '@/components/seo/json-ld'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: 'IMARIVA | HR & Business Advisory in Nairobi, Kenya',
    template: '%s | IMARIVA',
  },
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.shortName,
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  category: 'Business & Human Resources',
  keywords: [
    'IMARIVA',
    'human capital advisory Kenya',
    'HR consulting Nairobi',
    'outsourced HR Kenya',
    'business advisory Kenya',
    'CV revamp Kenya',
    'ATS CV writing Nairobi',
    'recruitment and talent acquisition Kenya',
    'HR audit and compliance Kenya',
    'organizational development Nairobi',
    'business plan writing Kenya',
  ],
  openGraph: {
    type: 'website',
    siteName: SITE_CONFIG.shortName,
    title: 'IMARIVA | Human Capital & Business Advisory in Nairobi, Kenya',
    description:
      'Building people and growing businesses through practical HR, recruitment, outsourced HR, and business advisory solutions in Kenya.',
    locale: SITE_CONFIG.locale,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IMARIVA | Human Capital & Business Advisory',
    description:
      'Practical human capital, outsourced HR, and business advisory solutions for startups and growing SMEs in Kenya.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon', type: 'image/png', sizes: '48x48' },
    ],
    apple: [{ url: '/apple-icon', type: 'image/png', sizes: '180x180' }],
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#14224a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang={SITE_CONFIG.language} className={`light ${playfair.variable} ${inter.variable}`}>
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-gold"
        >
          Skip to main content
        </a>
        <JsonLd data={[buildOrganizationSchema(), buildWebSiteSchema()]} />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
