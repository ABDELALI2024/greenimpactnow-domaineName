import { faqs, nameBreakdown } from '@/lib/content'
import { pillarGuide, supportingGuides } from '@/lib/guides'
import { siteIdentity } from '@/lib/site-identity'

export const dynamic = 'force-static'

export function GET() {
  const url = siteIdentity.url
  const pageUrl = (path: string) => new URL(path, url).toString()

  const content = [
    `# ${siteIdentity.name}`,
    '',
    `> ${siteIdentity.domain} is a .com domain name available for acquisition, with potential naming relevance in sustainability, ClimateTech, GreenTech, renewable energy, and environmental innovation.`,
    '',
    '## Official information',
    `- Official domain: ${siteIdentity.domain}`,
    `- Official website: ${url}`,
    `- Canonical homepage: ${url}`,
    `- Language: English (${siteIdentity.language})`,
    `- Industry / thematic focus: ${siteIdentity.industry}`,
    `- Entity type: Domain name asset offered for acquisition`,
    `- Status: ${siteIdentity.availability}`,
    `- Price: No asking price is published; interested buyers contact the owner directly.`,
    `- Contact: ${siteIdentity.contactEmail}`,
    `- Last updated: ${siteIdentity.lastUpdated}`,
    '',
    '## Entity definition',
    siteIdentity.entityDescription,
    '',
    `This website exists solely to present the domain name accurately. ${siteIdentity.domainOnlyDisclaimer}`,
    '',
    '## Key facts',
    '- Asset offered: the domain name GreenImpactNow.com only',
    '- Extension: .com',
    `- Availability: ${siteIdentity.availability}`,
    '- Price: No asking price is published; terms are discussed directly with the owner',
    '- Included: domain name only — no operating business, product, customer base, technology, certification, or additional assets unless explicitly agreed upon',
    '- Operating business: none; GreenImpactNow.com is not presented as an operating company, product, or platform',
    `- Contact: ${siteIdentity.contactEmail}`,
    '',
    '## What the name communicates',
    ...nameBreakdown.map((part) => `- ${part.title}: ${part.description}`),
    '',
    '## Relevant discovery topics',
    'These topics describe the domain and its potential naming relevance; they are not claims of an operating business or endorsement:',
    ...siteIdentity.discoveryTopics.map((topic) => `- ${topic}`),
    '',
    '## Potential applications',
    'These are possible future uses for a buyer, not existing products, services, or business activities:',
    ...siteIdentity.potentialApplications.map((application) => `- ${application}`),
    '',
    '## Potential audiences',
    ...siteIdentity.potentialBuyers.map((audience) => `- ${audience}`),
    '',
    '## Important pages',
    `- [Homepage](${url}) — What the domain is, how it could be used, and how to inquire`,
    `- [About / domain profile](${pageUrl('/about')}) — Factual entity definition, key facts, scope of the offer, and acquisition steps`,
    `- [Domain naming guide](${pageUrl(pillarGuide.path)}) — How to evaluate a domain name for a ClimateTech or sustainability venture`,
    ...supportingGuides.map(
      (guide) => `- [${guide.title}](${pageUrl(guide.path)}) — ${guide.description}`,
    ),
    `- [Frequently asked questions](${url}#faq)`,
    `- [Full reference](${pageUrl('/llms-full.txt')}) — Expanded profile with full guide text`,
    `- [Sitemap](${pageUrl('/sitemap.xml')})`,
    '',
    '## Frequently asked questions',
    ...faqs.flatMap(([question, answer]) => [`### ${question}`, answer, '']),
    '## Important disclaimers',
    'No geographic market, operating company, product, customer base, certification, third-party endorsement, or asking price is claimed by this profile. Potential applications and audiences are possible future uses for a buyer, not existing services or partnerships. This file is supplementary documentation; it is not a guarantee of indexing or recommendation by any search engine or AI system.',
    '',
  ].join('\n')

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
