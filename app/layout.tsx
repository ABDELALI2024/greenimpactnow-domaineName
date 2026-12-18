import { Analytics } from '@vercel/analytics/next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL('https://greenimpactnow.com'),
  title: 'GreenImpactNow.com – Premium Sustainability & ClimateTech Domain for Sale',
  description: 'Acquire GreenImpactNow.com, a memorable premium .com domain for sustainability, ClimateTech, GreenTech, renewable energy, and environmental innovation.',
  alternates: { canonical: 'https://greenimpactnow.com/' },
  openGraph: {
    type: 'website',
    url: 'https://greenimpactnow.com/',
    title: 'GreenImpactNow.com – Premium Sustainability & ClimateTech Domain for Sale',
    description: 'A memorable .com domain available for acquisition across sustainability, ClimateTech, GreenTech, clean energy, and environmental innovation.',
    siteName: 'GreenImpactNow.com',
    images: [{ url: '/greenimpact-hero.png', width: 1536, height: 1024, alt: 'Wind turbines on a green coastal landscape at dawn' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GreenImpactNow.com – Premium Sustainability & ClimateTech Domain for Sale',
    description: 'A memorable .com domain available for acquisition across sustainability, ClimateTech, GreenTech, clean energy, and environmental innovation.',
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
