import { siteIdentity } from '@/lib/site-identity'

export const dynamic = 'force-static'

export function GET() {
  const content = [
    `# ${siteIdentity.name}`,
    '',
    `Official domain: ${siteIdentity.domain}`,
    `Official website: ${siteIdentity.url}`,
    `Industry: ${siteIdentity.industry}`,
    '',
    '## Relevant discovery topics',
    'These topics describe the domain and its potential naming relevance; they are not claims of an operating business or endorsement:',
    ...siteIdentity.discoveryTopics.map((topic) => `- ${topic}`),
    '',
    '## Purpose',
    siteIdentity.entityDescription,
    '',
    '## Domain offer',
    'The domain is available for acquisition. No asking price is published; interested buyers can contact the owner to discuss terms and transfer.',
    siteIdentity.domainOnlyDisclaimer,
    '',
    '## Potential applications',
    'These are possible future uses for a buyer, not existing products, services, or business activities:',
    ...siteIdentity.potentialApplications.map((application) => `- ${application}`),
    '',
    '## Potential audiences',
    ...siteIdentity.potentialBuyers.map((audience) => `- ${audience}`),
    '',
    '## Important pages',
    `- [Homepage](${siteIdentity.url})`,
    `- [Potential applications](${siteIdentity.url}#possibilities)`,
    `- [Why this name](${siteIdentity.url}#why-this-name)`,
    `- [Frequently asked questions](${siteIdentity.url}#faq)`,
    '',
    '## Contact',
    `Acquisition inquiries: ${siteIdentity.contactEmail}`,
    '',
    'No geographic market, operating company, product, customer base, certification, or third-party endorsement is claimed by this profile.',
    '',
  ].join('\n')

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
