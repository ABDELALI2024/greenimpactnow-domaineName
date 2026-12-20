import { Analytics } from '@vercel/analytics/next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import { siteIdentity } from '@/lib/site-identity'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL(siteIdentity.url),
  title: siteIdentity.title,
  description: siteIdentity.description,
  keywords: siteIdentity.discoveryTopics,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: siteIdentity.url,
    title: siteIdentity.title,
    description: siteIdentity.description,
    siteName: siteIdentity.name,
    locale: 'en_US',
    images: [{ url: '/greenimpact-hero.png', width: 1536, height: 1024, alt: 'Wind turbines on a green coastal landscape at dawn' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteIdentity.title,
    description: siteIdentity.description,
    images: ['/greenimpact-hero.png'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f8faf8',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geist.variable} ${geistMono.variable} antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
