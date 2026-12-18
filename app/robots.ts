import type { MetadataRoute } from 'next'
import { siteIdentity } from '@/lib/site-identity'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('sitemap.xml', siteIdentity.url).toString(),
    host: new URL(siteIdentity.url).origin,
  }
}
