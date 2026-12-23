import type { Metadata } from 'next'
import { GuideArticle } from '@/components/guide-article'
import { pillarGuide } from '@/lib/guides'
import { createPageMetadata } from '@/lib/seo'
import { siteIdentity } from '@/lib/site-identity'

export const metadata: Metadata = createPageMetadata({
  title: `${pillarGuide.seoTitle} | ${siteIdentity.name}`,
  description: pillarGuide.description,
  path: pillarGuide.path,
  keywords: [
    'how to choose a sustainability domain name',
    'ClimateTech domain name guide',
    'GreenTech brand naming',
    'sustainability brand name ideas',
    'premium domain acquisition',
  ],
  type: 'article',
  publishedTime: pillarGuide.published,
  modifiedTime: pillarGuide.modified,
})

export default function GuidesPage() {
  return <GuideArticle guide={pillarGuide} />
}
