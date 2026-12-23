import type { MetadataRoute } from 'next'
import { pillarGuide, supportingGuides } from '@/lib/guides'
import { siteIdentity } from '@/lib/site-identity'

function pageUrl(path: string) {
  return path === '/' ? siteIdentity.url.replace(/\/$/, '') : new URL(path, siteIdentity.url).toString()
}

function asDate(isoDate: string) {
  return new Date(`${isoDate}T00:00:00Z`)
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: pageUrl('/'),
      lastModified: asDate(siteIdentity.lastUpdated),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: pageUrl('/about'),
      lastModified: asDate(siteIdentity.lastUpdated),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: pageUrl(pillarGuide.path),
      lastModified: asDate(pillarGuide.modified),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...supportingGuides.map((guide) => ({
      url: pageUrl(guide.path),
      lastModified: asDate(guide.modified),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
