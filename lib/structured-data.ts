import { faqs } from '@/lib/content'
import { getGuideWordCount, pillarGuide, supportingGuides, type Guide } from '@/lib/guides'
import { siteIdentity } from '@/lib/site-identity'

type JsonObject = Record<string, unknown>

const siteUrl = siteIdentity.url
const websiteId = `${siteUrl}#website`
const organizationId = `${siteUrl}#organization`
const domainId = `${siteUrl}#domain`
const heroImageId = `${siteUrl}#hero-image`

export function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).toString()
}

const heroImageNode: JsonObject = {
  '@type': 'ImageObject',
  '@id': heroImageId,
  url: absoluteUrl('/greenimpact-hero.jpg'),
  contentUrl: absoluteUrl('/greenimpact-hero.jpg'),
  caption: 'Wind turbines on a green coastal landscape at dawn',
  width: 1536,
  height: 1024,
}

// The Organization node represents the website's publishing identity only.
// The site offers a domain name for acquisition and does not represent an operating company.
const organizationNode: JsonObject = {
  '@type': 'Organization',
  '@id': organizationId,
  name: siteIdentity.name,
  alternateName: siteIdentity.shortName,
  url: siteUrl,
  description: `Publishing identity for the ${siteIdentity.name} website, which presents a domain name for acquisition by its owner. ${siteIdentity.domainOnlyDisclaimer}`,
  email: siteIdentity.contactEmail,
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'acquisition inquiries',
      email: siteIdentity.contactEmail,
      availableLanguage: ['English'],
    },
  ],
}

const websiteNode: JsonObject = {
  '@type': 'WebSite',
  '@id': websiteId,
  url: siteUrl,
  name: siteIdentity.name,
  alternateName: siteIdentity.shortName,
  description: siteIdentity.description,
  inLanguage: siteIdentity.language,
  publisher: { '@id': organizationId },
  about: { '@id': domainId },
}

const domainNode: JsonObject = {
  '@type': 'Thing',
  '@id': domainId,
  name: siteIdentity.name,
  alternateName: siteIdentity.shortName,
  identifier: siteIdentity.domain,
  url: siteUrl,
  description: `${siteIdentity.entityDescription} ${siteIdentity.domainOnlyDisclaimer}`,
  additionalProperty: [
    { '@type': 'PropertyValue', name: 'Asset type', value: 'Domain name (.com)' },
    { '@type': 'PropertyValue', name: 'Availability', value: siteIdentity.availability },
    { '@type': 'PropertyValue', name: 'Price', value: siteIdentity.priceNote },
    { '@type': 'PropertyValue', name: 'Included assets', value: siteIdentity.domainOnlyDisclaimer },
    { '@type': 'PropertyValue', name: 'Thematic focus', value: siteIdentity.industry },
    { '@type': 'PropertyValue', name: 'Contact', value: siteIdentity.contactEmail },
  ],
}

export type Crumb = { name: string; path: string }

export function breadcrumbNode(crumbs: Crumb[]): JsonObject {
  const pageUrl = absoluteUrl(crumbs[crumbs.length - 1].path)
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  }
}

function articleNode(guide: Guide): JsonObject {
  const pageUrl = absoluteUrl(guide.path)
  return {
    '@type': 'Article',
    '@id': `${pageUrl}#article`,
    headline: guide.title,
    description: guide.description,
    articleSection: guide.isPillar ? 'Domain naming guide' : 'Domain naming resource',
    inLanguage: siteIdentity.language,
    datePublished: guide.published,
    dateModified: guide.modified,
    wordCount: getGuideWordCount(guide),
    author: { '@id': organizationId },
    publisher: { '@id': organizationId },
    mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
    image: { '@id': heroImageId },
    isPartOf: { '@id': websiteId },
  }
}

function baseGraph(): JsonObject[] {
  return [heroImageNode, organizationNode, websiteNode, domainNode]
}

export function homeGraph(): JsonObject {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...baseGraph(),
      {
        '@type': 'WebPage',
        '@id': `${siteUrl}#webpage`,
        url: siteUrl,
        name: siteIdentity.title,
        description: siteIdentity.description,
        isPartOf: { '@id': websiteId },
        about: { '@id': domainId },
        primaryImageOfPage: { '@id': heroImageId },
        image: { '@id': heroImageId },
        inLanguage: siteIdentity.language,
        datePublished: siteIdentity.lastUpdated,
        dateModified: siteIdentity.lastUpdated,
        publisher: { '@id': organizationId },
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}#faq`,
        url: `${siteUrl}#faq`,
        name: `Frequently asked questions about ${siteIdentity.name}`,
        isPartOf: { '@id': `${siteUrl}#webpage` },
        about: { '@id': domainId },
        inLanguage: siteIdentity.language,
        mainEntity: faqs.map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  }
}

export function aboutGraph(): JsonObject {
  const pagePath = '/about'
  const pageUrl = absoluteUrl(pagePath)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...baseGraph(),
      {
        '@type': 'AboutPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: `About ${siteIdentity.name} | Domain Profile`,
        description: `Factual domain profile for ${siteIdentity.name}: what the domain name is, what it is not, its potential applications, and how to inquire about acquisition.`,
        isPartOf: { '@id': websiteId },
        about: { '@id': domainId },
        mainEntity: { '@id': domainId },
        primaryImageOfPage: { '@id': heroImageId },
        inLanguage: siteIdentity.language,
        dateModified: siteIdentity.lastUpdated,
        publisher: { '@id': organizationId },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      breadcrumbNode([
        { name: 'Home', path: '/' },
        { name: 'About', path: pagePath },
      ]),
    ],
  }
}

export function guidesIndexGraph(): JsonObject {
  const pagePath = pillarGuide.path
  const pageUrl = absoluteUrl(pagePath)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...baseGraph(),
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: pillarGuide.title,
        description: pillarGuide.description,
        isPartOf: { '@id': websiteId },
        primaryImageOfPage: { '@id': heroImageId },
        inLanguage: siteIdentity.language,
        datePublished: pillarGuide.published,
        dateModified: pillarGuide.modified,
        publisher: { '@id': organizationId },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        mainEntity: { '@id': `${pageUrl}#article` },
        hasPart: supportingGuides.map((guide) => ({
          '@type': 'Article',
          '@id': `${absoluteUrl(guide.path)}#article`,
          url: absoluteUrl(guide.path),
          headline: guide.title,
          description: guide.description,
        })),
      },
      articleNode(pillarGuide),
      breadcrumbNode([
        { name: 'Home', path: '/' },
        { name: 'Guides', path: pagePath },
      ]),
    ],
  }
}

export function guideGraph(guide: Guide): JsonObject {
  const pageUrl = absoluteUrl(guide.path)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...baseGraph(),
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: guide.title,
        description: guide.description,
        isPartOf: { '@id': websiteId },
        primaryImageOfPage: { '@id': heroImageId },
        inLanguage: siteIdentity.language,
        datePublished: guide.published,
        dateModified: guide.modified,
        publisher: { '@id': organizationId },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        mainEntity: { '@id': `${pageUrl}#article` },
      },
      articleNode(guide),
      breadcrumbNode([
        { name: 'Home', path: '/' },
        { name: 'Guides', path: pillarGuide.path },
        { name: guide.navTitle, path: guide.path },
      ]),
    ],
  }
}
