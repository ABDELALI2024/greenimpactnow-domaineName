import { siteIdentity } from '@/lib/site-identity'

const inquirySubject = `Inquiry regarding ${siteIdentity.name}`
const inquiryBody = [
  'Hello Abdelali,',
  '',
  `I am interested in acquiring ${siteIdentity.name}. Please share your pricing details and the Escrow transfer process.`,
  '',
  'Best regards,',
].join('\n')

export const acquisitionHref = `mailto:${siteIdentity.contactEmail}?subject=${encodeURIComponent(inquirySubject)}&body=${encodeURIComponent(inquiryBody)}`

export type ApplicationIcon = 'wind' | 'sparkles' | 'leaf' | 'globe' | 'shield' | 'recycle'

export const applications: { icon: ApplicationIcon; name: string; description: string }[] = [
  {
    icon: 'wind',
    name: 'ClimateTech',
    description:
      'A potential brand for climate innovation, emissions management, climate data, and environmental technology.',
  },
  {
    icon: 'sparkles',
    name: 'GreenTech',
    description: 'A possible identity for technology companies building solutions to environmental challenges.',
  },
  {
    icon: 'leaf',
    name: 'Renewable energy',
    description: 'Well suited to solar, wind, clean energy platforms, and renewable energy initiatives.',
  },
  {
    icon: 'globe',
    name: 'Sustainability platforms',
    description: 'A name for sustainability management, environmental reporting, and responsible business tools.',
  },
  {
    icon: 'shield',
    name: 'ESG & impact investing',
    description: 'A possible home for ESG technology, impact investment platforms, and responsible finance.',
  },
  {
    icon: 'recycle',
    name: 'Circular economy',
    description: 'Potential for recycling technology, resource efficiency, reuse platforms, and circular models.',
  },
  {
    icon: 'leaf',
    name: 'Environmental consulting',
    description: 'A clear identity for sustainability consulting, environmental strategy, and corporate responsibility.',
  },
]

export const reasons: [title: string, description: string][] = [
  ['Purpose-built meaning', 'Green and impact make the sustainability connection immediately clear.'],
  ['Action in the name', '“Now” adds urgency and forward motion without limiting the brand to one solution.'],
  ['Room to grow', 'A versatile three-word identity that can serve multiple sectors and audiences.'],
  ['Globally familiar', 'The internationally recognized .com extension supports a wide-reaching brand.'],
  ['For people and business', 'A clear message that can work across B2B and consumer-facing ventures.'],
  ['Built for the long view', 'A memorable foundation for a brand as its products and mission evolve.'],
]

export const buyerGroups: string[] = [
  'ClimateTech founders and CEOs',
  'GreenTech startups',
  'Renewable energy companies',
  'Solar and wind energy businesses',
  'Sustainability technology platforms',
  'ESG software companies',
  'Environmental consulting firms',
  'Impact investment organizations',
  'Sustainable finance companies',
  'Circular economy startups',
  'Corporate sustainability teams',
  'Clean technology entrepreneurs',
]

export const processSteps: [number: string, title: string, description: string][] = [
  ['01', 'Contact the owner', 'Reach out to begin a conversation about GreenImpactNow.com.'],
  ['02', 'Discuss the opportunity', 'Share your plans and discuss the acquisition directly.'],
  ['03', 'Agree on terms', 'Confirm the transaction details together before proceeding.'],
  ['04', 'Transfer securely', 'Complete the domain transfer through a secure process.'],
]

export const faqs: [question: string, answer: string][] = [
  [
    'What is GreenImpactNow.com?',
    'GreenImpactNow.com is a .com domain name available for acquisition, with potential applications in sustainability, ClimateTech, GreenTech, clean energy, and environmental innovation.',
  ],
  [
    'Is GreenImpactNow.com for sale?',
    'Yes. GreenImpactNow.com is available for acquisition. Interested buyers can contact the domain owner to discuss the transaction.',
  ],
  [
    'Who could use GreenImpactNow.com?',
    'ClimateTech startups, renewable energy companies, sustainability platforms, environmental consultants, ESG technology businesses, and impact-focused organizations could consider the domain.',
  ],
  [
    'What does GreenImpactNow mean?',
    'GreenImpactNow combines environmental positioning, meaningful impact, and a sense of immediate action. It communicates a forward-looking sustainability message.',
  ],
  [
    'Does the domain include an existing business or website?',
    'The offer concerns the domain name only. No operating business, platform, certification, customer base, technology, or other assets are included unless explicitly agreed upon.',
  ],
  [
    'How can I acquire GreenImpactNow.com?',
    `Contact the owner directly at ${siteIdentity.contactEmail} to discuss the acquisition process and transaction terms.`,
  ],
]

export const nameBreakdown: { number: string; title: string; description: string }[] = [
  { number: '01', title: 'Green', description: 'Environmental awareness, sustainability, and clean innovation.' },
  { number: '02', title: 'Impact', description: 'Measurable change, progress, and meaningful outcomes.' },
  { number: '03', title: 'Now', description: 'Urgency, action, and a forward-looking message.' },
  { number: '04', title: '.com', description: 'An internationally recognized domain extension.' },
]
