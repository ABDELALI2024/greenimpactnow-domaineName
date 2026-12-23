import type { Metadata } from 'next'
import { preload } from 'react-dom'
import { DomainLanding } from '@/components/domain-landing'
import { JsonLd } from '@/components/json-ld'
import { createPageMetadata } from '@/lib/seo'
import { siteIdentity } from '@/lib/site-identity'
import { homeGraph } from '@/lib/structured-data'

export const metadata: Metadata = createPageMetadata({
  title: siteIdentity.title,
  description: siteIdentity.description,
  path: '/',
  keywords: siteIdentity.discoveryTopics,
})

export default function Home() {
  preload('/greenimpact-hero.webp', { as: 'image', fetchPriority: 'high' })

  return (
    <>
      <JsonLd data={homeGraph()} />
      <DomainLanding />
    </>
  )
}
