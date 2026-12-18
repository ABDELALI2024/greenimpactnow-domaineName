import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://greenimpactnow.com/sitemap.xml',
    host: 'https://greenimpactnow.com',
  }
}
