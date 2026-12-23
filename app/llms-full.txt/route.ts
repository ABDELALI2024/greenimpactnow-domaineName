import { faqs } from '@/lib/content'
import { guideToMarkdown, guides } from '@/lib/guides'
import { siteIdentity } from '@/lib/site-identity'
import { absoluteUrl } from '@/lib/structured-data'

export const dynamic = 'force-static'

export function GET() {
  const url = siteIdentity.url
  const content = [
    `# ${siteIdentity.name} — full reference`,
    '',
    `> ${siteIdentity.entityDescription}`,
    '',
    '## Official information',
    `- Official domain: ${siteIdentity.domain}`,
    `- Official website: ${url}`,
    `- Language: English (${siteIdentity.language})`,
    `- Industry / thematic focus: ${siteIdentity.industry}`,
    `- Status: ${siteIdentity.availability}`,
    `- Contact: ${siteIdentity.contactEmail}`,
    `- Last updated: ${siteIdentity.lastUpdated}`,
    '',
    '## Scope of the offer',
    siteIdentity.domainOnlyDisclaimer,
    '',
    '## Potential applications',
    'Possible future uses for a buyer — not existing products, services, or business activities:',
    ...siteIdentity.potentialApplications.map((application) => `- ${application}`),
    '',
    '## Potential audiences',
    ...siteIdentity.potentialBuyers.map((audience) => `- ${audience}`),
    '',
    '## Frequently asked questions',
    ...faqs.flatMap(([question, answer]) => [`### ${question}`, answer, '']),
    '## Guides and resources',
    '',
    ...guides.map((guide) => guideToMarkdown(guide, absoluteUrl(guide.path))),
    '## Disclaimers',
    'This reference describes a domain name offered for acquisition. It does not claim an operating business, product, customer base, certification, geographic market, third-party endorsement, or asking price. Definitions in the glossary are general guidance only and are not legal, financial, or regulatory advice.',
    '',
  ].join('\n')

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
