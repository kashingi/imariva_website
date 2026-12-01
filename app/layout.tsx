import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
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
  metadataBase: new URL('https://imariva.vercel.app'),
  title: {
    default: 'IMARIVA | Human Capital & Business Advisory',
    template: '%s | IMARIVA',
  },
  description:
    'IMARIVA provides human capital, HR and business advisory services in Nairobi, Kenya, including recruitment, training, CV revamp, business plans and organizational development.',
  keywords: [
    'IMARIVA',
    'human capital advisory Kenya',
    'HR consulting Nairobi',
    'business advisory Kenya',
    'CV revamp Kenya',
    'recruitment and talent acquisition',
    'organizational development',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://imariva.vercel.app',
    siteName: 'IMARIVA',
    title: 'IMARIVA | Human Capital & Business Advisory',
    description:
      'Building people and growing businesses through practical HR and business advisory solutions in Kenya.',
    locale: 'en_KE',
  },
  twitter: {
    card: 'summary',
    title: 'IMARIVA | Human Capital & Business Advisory',
    description:
      'Practical human capital, HR and business advisory solutions for growing businesses.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#14224a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`light ${playfair.variable} ${inter.variable}`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
