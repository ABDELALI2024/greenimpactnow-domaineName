import type { MetadataRoute } from 'next'
import { siteIdentity } from '@/lib/site-identity'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteIdentity.url, priority: 1 }]
}
