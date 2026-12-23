import type { Metadata } from 'next'
import { siteIdentity } from '@/lib/site-identity'

export const socialImage = {
  url: '/greenimpact-hero.jpg',
  width: 1536,
  height: 1024,
  alt: 'Wind turbines on a green coastal landscape at dawn',
}

type PageMetadataInput = {
  title: string
  description: string
  path: string
  keywords?: readonly string[]
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  type = 'website',
  publishedTime,
  modifiedTime,
}: PageMetadataInput): Metadata {
  const canonical =
    path === '/' ? siteIdentity.url.replace(/\/$/, '') : new URL(path, siteIdentity.url).toString()
  const languages = { en: canonical, 'x-default': canonical }

  const openGraph: NonNullable<Metadata['openGraph']> = {
    type,
    url: canonical,
    title,
    description,
    siteName: siteIdentity.name,
    locale: siteIdentity.locale,
    images: [socialImage],
    ...(type === 'article'
      ? { publishedTime: `${publishedTime ?? siteIdentity.lastUpdated}T00:00:00Z`, modifiedTime: `${modifiedTime ?? siteIdentity.lastUpdated}T00:00:00Z` }
      : {}),
  }

  return {
    title: { absolute: title },
    description,
    keywords: keywords ? [...keywords] : undefined,
    alternates: { canonical, languages },
    openGraph,
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [socialImage.url],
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
  }
}
