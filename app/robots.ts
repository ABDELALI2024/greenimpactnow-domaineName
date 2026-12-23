import type { MetadataRoute } from 'next'
import { siteIdentity } from '@/lib/site-identity'

// Explicit allow rules document that legitimate search and AI-answer crawlers
// may access public content. The internal monitoring page stays excluded.
const aiCrawlers = [
  'OAI-SearchBot',
  'GPTBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Perplexity-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'Google-Extended',
  'Applebot-Extended',
  'DuckAssistBot',
  'Amazonbot',
  'cohere-ai',
]

const disallowed = ['/monitoring']

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: disallowed },
      ...aiCrawlers.map((userAgent) => ({ userAgent, allow: '/', disallow: disallowed })),
    ],
    sitemap: new URL('sitemap.xml', siteIdentity.url).toString(),
    host: new URL(siteIdentity.url).origin,
  }
}
