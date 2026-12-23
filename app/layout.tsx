import { Analytics } from '@vercel/analytics/next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import { siteIdentity } from '@/lib/site-identity'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL(siteIdentity.url),
  title: { default: siteIdentity.title, template: `%s | ${siteIdentity.name}` },
  description: siteIdentity.description,
  applicationName: siteIdentity.name,
  authors: [{ name: siteIdentity.name, url: siteIdentity.url }],
  creator: siteIdentity.name,
  publisher: siteIdentity.name,
  category: 'Domain name acquisition',
  keywords: [...siteIdentity.discoveryTopics],
  openGraph: {
    type: 'website',
    url: siteIdentity.url,
    title: siteIdentity.title,
    description: siteIdentity.description,
    siteName: siteIdentity.name,
    locale: siteIdentity.locale,
    images: [
      {
        url: '/greenimpact-hero.jpg',
        width: 1536,
        height: 1024,
        alt: 'Wind turbines on a green coastal landscape at dawn',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteIdentity.title,
    description: siteIdentity.description,
    images: ['/greenimpact-hero.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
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
