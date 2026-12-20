import { DomainLanding } from '@/components/domain-landing'
import { siteIdentity } from '@/lib/site-identity'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteIdentity.url}#website`,
      url: siteIdentity.url,
      name: siteIdentity.name,
      description: siteIdentity.description,
      inLanguage: 'en',
    },
    {
      '@type': 'WebPage',
      '@id': `${siteIdentity.url}#webpage`,
      url: siteIdentity.url,
      name: siteIdentity.title,
      description: siteIdentity.description,
      keywords: siteIdentity.discoveryTopics.join(', '),
      isPartOf: { '@id': `${siteIdentity.url}#website` },
      about: { '@id': `${siteIdentity.url}#domain` },
      inLanguage: 'en',
    },
    {
      '@type': 'Thing',
      '@id': `${siteIdentity.url}#domain`,
      name: siteIdentity.name,
      identifier: siteIdentity.domain,
      description: `${siteIdentity.entityDescription} ${siteIdentity.domainOnlyDisclaimer}`,
    },
  ],
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <DomainLanding />
    </>
  )
}
