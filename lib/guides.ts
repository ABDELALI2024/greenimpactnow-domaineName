import { acquisitionHref } from '@/lib/content'
import { siteIdentity } from '@/lib/site-identity'

export type ContentBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'callout'; title: string; text: string }
  | { type: 'quote'; text: string }

export type Guide = {
  slug: string
  path: string
  isPillar?: boolean
  label: string
  title: string
  seoTitle: string
  navTitle: string
  description: string
  intro: string
  published: string
  modified: string
  blocks: ContentBlock[]
  related: string[]
}

const published = '2026-12-23'

export const guides: Guide[] = [
  {
    slug: 'guides',
    path: '/guides',
    isPillar: true,
    label: 'Domain naming guide',
    title: 'How to choose a domain name for a ClimateTech or sustainability venture',
    seoTitle: 'ClimateTech & Sustainability Domain Naming Guide',
    navTitle: 'Domain naming guide',
    description:
      'A practical framework for evaluating brandable domain names for ClimateTech, GreenTech, renewable energy, ESG, and circular economy ventures.',
    intro:
      'A strong domain name does two jobs at once: it tells people what a venture stands for, and it makes that venture easy to remember, spell, and search for. For sustainability and ClimateTech companies, the challenge is finding a name that signals purpose without boxing the business into a single technology or market. This guide sets out a practical evaluation framework, from meaning and memorability to due diligence and acquisition.',
    published,
    modified: published,
    related: [],
    blocks: [
      { type: 'h2', text: 'Why names carry extra weight in sustainability' },
      {
        type: 'p',
        text: 'Sustainability is a broad space. A venture might work on emissions measurement, grid software, heat pumps, recycled materials, or climate-risk analytics, yet all of these can share similar vocabulary: green, clean, eco, carbon, climate, impact. In a crowded vocabulary, a distinctive name helps a company stand out rather than blend in.',
      },
      {
        type: 'p',
        text: 'The name is also a search and discovery asset. Customers, investors, journalists, and AI assistants use a name to find, describe, and recommend a business. A clear name with an obvious spelling is easier to type, share by voice, and cite accurately.',
      },
      { type: 'h2', text: 'Six criteria to judge a domain name' },
      { type: 'h3', text: '1. Clear meaning without being too narrow' },
      {
        type: 'p',
        text: 'Aim for a name that hints at the category while leaving room to grow. Words such as green, impact, or climate are broad enough to cover many products. A technology-specific word such as solar or battery can feel descriptive but may become limiting if the roadmap expands.',
      },
      { type: 'h3', text: '2. Easy to say, spell, and recall' },
      {
        type: 'p',
        text: 'Say the domain aloud. Can someone type it after hearing it once? Avoid ambiguous letter combinations, awkward double letters, and words that sound like common terms. Short, rhythmic names tend to travel further.',
      },
      { type: 'h3', text: '3. A signal of action or direction' },
      {
        type: 'p',
        text: 'Words such as now, next, forward, or act can give a name momentum. They suggest progress, which fits a sector built around change and measurable outcomes.',
      },
      { type: 'h3', text: '4. The right extension' },
      {
        type: 'p',
        text: 'A .com extension remains the most trusted and internationally recognized choice for a company that expects a broad audience. Alternatives such as .earth, .eco, or .green can be memorable and mission-aligned, but they are less familiar to some users and can create confusion with similar domains.',
      },
      { type: 'h3', text: '5. Room for the brand to evolve' },
      {
        type: 'p',
        text: 'The name should still fit if the company adds services, expands geographically, or pivots its product focus. Test it against a five-year version of the business, not just the first product.',
      },
      { type: 'h3', text: '6. Legal and practical availability' },
      {
        type: 'p',
        text: 'A perfect name on paper is only useful if it can be used safely. Before committing, check trademarks, social handles, and the domain history, and confirm how the domain can be acquired.',
      },
      { type: 'h2', text: 'Naming patterns worth comparing' },
      { type: 'p', text: 'Most sustainability names fall into a few recognizable patterns. Each has trade-offs:' },
      {
        type: 'ul',
        items: [
          '**Descriptive compounds** — two meaningful words joined together, such as GreenImpactNow. Clear and self-explanatory, though the best combinations are often already registered.',
          '**Benefit-led names** — words that describe the outcome, such as impact, future, or progress. They are flexible and customer-focused but can feel generic if used alone.',
          '**Invented or evocative names** — coined words that suggest nature or energy without spelling it out. They are distinctive and easier to trademark, but they require marketing to build meaning.',
          '**Action-led names** — verbs or urgent words that suggest momentum, such as now, act, or move. They create energy and make a clear promise.',
          '**Geographic or founder names** — good for local consulting firms, but less flexible for products with global ambitions.',
        ],
      },
      { type: 'h2', text: 'Match the name to the audiences you need' },
      {
        type: 'p',
        text: 'A B2B software company, a consumer app, an infrastructure developer, and an environmental consultancy need different signals. B2B buyers and investors tend to value clarity and credibility; consumers respond to warmth and simplicity; public-sector buyers may prefer a name that sounds stable and neutral.',
      },
      {
        type: 'p',
        text: 'Write down the three or four audiences that matter most in the next two years. Then judge each candidate name by how it would read in an email signature, a conference slide, an investor memo, and a search result. If it works in all four contexts, it is doing its job.',
      },
      {
        type: 'callout',
        title: 'A useful test',
        text: 'Describe the business in one sentence without saying the domain name. If the name clearly echoes that sentence, it is doing real work.',
      },
      { type: 'h2', text: 'Due diligence before you commit' },
      {
        type: 'ol',
        items: [
          'Run a trademark search in the classes and countries where you plan to operate. A domain can be available while a similar business name is already protected.',
          'Check the domain history. Look for signs of past spam, harmful content, or a heavy link profile that could affect reputation.',
          'Inspect social media handles and common misspellings. You do not need every handle, but consistency on the main platforms is valuable.',
          'Confirm ownership and transfer terms in writing before paying anything.',
          'Test pronunciation with a few people outside your team. Fresh ears catch problems that familiarity hides.',
        ],
      },
      {
        type: 'p',
        text: 'For a deeper walkthrough of negotiation, escrow, and transfer, see [How domain acquisition works](/guides/domain-acquisition-process).',
      },
      { type: 'h2', text: 'Buying an existing domain vs. registering a new one' },
      {
        type: 'p',
        text: 'If your ideal name is unregistered, registration is simple and inexpensive. If it is already owned — especially a short or descriptive .com — acquisition may be the only route. Buying from an owner is a normal transaction, but it pays to understand the process: inquire politely, confirm exactly what is included, agree on price and method in writing, and use a trusted escrow service so that payment and transfer happen safely.',
      },
      {
        type: 'p',
        text: 'Some owners list a price; others prefer direct inquiries. Either way, treat the conversation as a business negotiation and be prepared to explain your plans briefly. Sellers respond better to a serious, specific buyer than to a mass inquiry.',
      },
      { type: 'h2', text: 'Apply the framework: GreenImpactNow.com as an example' },
      {
        type: 'p',
        text: 'GreenImpactNow.com is a .com domain name available for acquisition from its owner. Measured against the criteria above:',
      },
      {
        type: 'ul',
        items: [
          '**Meaning:** green signals environmental focus and impact signals outcomes; together they describe a sustainability-oriented venture.',
          '**Action:** now adds urgency and forward motion without naming one technology.',
          '**Flexibility:** the name could suit ClimateTech software, renewable energy projects, ESG reporting, impact investing, recycling, or consulting.',
          '**Extension:** .com is familiar to audiences in most markets.',
          '**Availability:** the domain name is offered directly by its owner; no operating business is included.',
        ],
      },
      {
        type: 'p',
        text: 'No name is right for every venture. Use the same six criteria to compare GreenImpactNow.com with any other candidate on your shortlist. The [domain profile](/about) records the factual details of the offer.',
      },
      { type: 'h2', text: 'Continue reading' },
      {
        type: 'ul',
        items: [
          '[ClimateTech brand naming: key terms and patterns](/guides/climatetech-brand-naming)',
          '[How domain acquisition works: from inquiry to transfer](/guides/domain-acquisition-process)',
          '[Sustainability and ClimateTech naming glossary](/guides/sustainability-naming-glossary)',
          '[About GreenImpactNow.com: the domain profile](/about)',
        ],
      },
    ],
  },
  {
    slug: 'climatetech-brand-naming',
    path: '/guides/climatetech-brand-naming',
    label: 'Sector naming guide',
    title: 'ClimateTech brand naming: key terms and patterns',
    seoTitle: 'ClimateTech Brand Naming: Terms & Patterns',
    navTitle: 'ClimateTech brand naming',
    description:
      'What ClimateTech, GreenTech, CleanTech, ESG, and impact investing terms signal, and how to choose naming words and patterns that stay accurate and memorable.',
    intro:
      'Climate and sustainability are full of overlapping labels. Choosing a name starts with knowing which term describes your work accurately, then finding language that is distinctive rather than generic.',
    published,
    modified: published,
    related: ['guides', 'sustainability-naming-glossary', 'domain-acquisition-process'],
    blocks: [
      { type: 'h2', text: 'Start with the right sector term' },
      {
        type: 'p',
        text: 'The words a company uses to describe itself set expectations for customers, investors, and partners. These terms are related but not interchangeable:',
      },
      {
        type: 'ul',
        items: [
          '**ClimateTech** — technology whose primary purpose is to reduce greenhouse gas emissions or help societies adapt to climate change. Typical areas include energy, transport, buildings, food, and carbon removal.',
          '**GreenTech** — a broader category for technology with environmental benefits, including pollution reduction, water, waste, and resource efficiency.',
          '**CleanTech** — an older but still common label focused on clean energy, clean water, efficiency, and low-carbon industrial processes.',
          '**Sustainability** — operating in a way that balances environmental, social, and economic needs over the long term. It describes a goal or approach rather than one technology.',
          '**ESG** — environmental, social, and governance factors used to evaluate a company’s risks and performance. It is most often used in investing and corporate reporting.',
          '**Impact investing** — investing with the intention of generating measurable social or environmental benefits alongside a financial return.',
          '**Circular economy** — designs and business models that keep materials in use through reuse, repair, remanufacturing, and recycling.',
        ],
      },
      {
        type: 'p',
        text: 'A name does not have to repeat these terms. In fact, using an internal category word as the public brand often makes a company sound like its competitors. Use the sector term to explain what you do; use the name to be remembered.',
      },
      { type: 'h2', text: 'Word roots that signal sustainability' },
      { type: 'p', text: 'Certain roots appear again and again because they communicate quickly:' },
      {
        type: 'ul',
        items: [
          'green, verdant, leaf — nature and environmental responsibility',
          'eco, earth, terra, bio — living systems and the planet',
          'climate, carbon, zero — the core challenge being addressed',
          'solar, wind, volt, watt, current — energy and power',
          'cycle, loop, renew — circularity and restoration',
          'impact, future, next, now — outcomes and momentum',
        ],
      },
      {
        type: 'p',
        text: 'Common roots are not a problem by themselves; the problem is sameness. Pairing a familiar root with an unexpected second word or a distinct rhythm can keep meaning clear while improving recall.',
      },
      { type: 'h2', text: 'Choosing a pattern that fits your model' },
      { type: 'h3', text: 'Product companies' },
      {
        type: 'p',
        text: 'A short, benefit-led or invented name can make a product feel modern and scalable. Keep pronunciation simple so customers can recommend it by word of mouth.',
      },
      { type: 'h3', text: 'Consultancies and service firms' },
      {
        type: 'p',
        text: 'Service buyers often look for credibility and clarity. A descriptive name that signals the service area or outcome can reduce explanation time, as long as it does not sound like every other firm.',
      },
      { type: 'h3', text: 'Platforms and marketplaces' },
      {
        type: 'p',
        text: 'Two-sided platforms benefit from names that suggest connection, exchange, or progress. Avoid names that over-promise measurable outcomes before those outcomes are proven.',
      },
      { type: 'h3', text: 'Project developers and infrastructure' },
      {
        type: 'p',
        text: 'Long-lived assets favor stable, straightforward names. Geographic or partner-based names can work when the project is genuinely tied to a place or consortium.',
      },
      { type: 'h2', text: 'Check accuracy before creativity' },
      {
        type: 'p',
        text: 'A name should not imply a certification, a scientific result, or a claim the business cannot support. Avoid terms like certified, net zero, or carbon neutral in a brand name unless the organization can substantiate the claim under the rules of its markets. Regulators and advertising standards bodies increasingly scrutinize environmental claims, and a name is the most visible claim of all.',
      },
      {
        type: 'p',
        text: 'This is also practical brand protection: names that overstate impact invite criticism and make it harder to build trust.',
      },
      { type: 'h2', text: 'Test the name with real people' },
      {
        type: 'ol',
        items: [
          'Read it aloud on a phone call and ask the listener to spell it.',
          'Show it for five seconds and ask what the person remembers about the business.',
          'Search the exact phrase. Check whether the results page is crowded by unrelated companies.',
          'Ask whether the name sounds appropriate in an investor meeting and in a customer support email.',
          'Check trademark and handle availability before falling in love with it.',
        ],
      },
      { type: 'h2', text: 'How GreenImpactNow.com fits this sector' },
      {
        type: 'p',
        text: 'GreenImpactNow.com uses a descriptive compound pattern with an action word: green for environmental focus, impact for outcomes, and now for momentum. It does not lock the name to one technology, which makes it relevant across ClimateTech, renewable energy, ESG platforms, circular economy ventures, and sustainability consulting. It is a .com domain offered for acquisition as a name only; read the [full domain profile](/about) for the factual details.',
      },
      {
        type: 'p',
        text: 'For the full evaluation method, see the [domain naming guide](/guides). For definitions of the terms above, see the [sustainability and ClimateTech naming glossary](/guides/sustainability-naming-glossary).',
      },
    ],
  },
  {
    slug: 'domain-acquisition-process',
    path: '/guides/domain-acquisition-process',
    label: 'Acquisition guide',
    title: 'How domain acquisition works: from inquiry to transfer',
    seoTitle: 'How Domain Acquisition Works: Buyer Guide',
    navTitle: 'Domain acquisition process',
    description:
      'A step-by-step walkthrough of buying a premium domain name directly from its owner — due diligence, negotiation, escrow, transfer, and what to confirm in writing.',
    intro:
      'Buying an existing domain name is a straightforward business transaction when both sides follow a clear process. This guide explains the typical stages, the questions worth asking, and the safeguards that protect both buyer and seller.',
    published,
    modified: published,
    related: ['guides', 'climatetech-brand-naming'],
    blocks: [
      { type: 'h2', text: '1. Confirm what is actually for sale' },
      {
        type: 'p',
        text: 'Start by confirming that the person you are talking to controls the domain. Ask for the registrar name and confirm ownership through the public registration record or a registrar-verified message. Be explicit about what is included: for most listings, the offer is the domain name only, with no website, customer data, trademark, or operating business.',
      },
      {
        type: 'p',
        text: 'Some owners operate a website on the domain; in that case, ask whether any content or accounts are included or excluded. Getting this in writing early prevents misunderstanding later.',
      },
      { type: 'h2', text: '2. Do your due diligence' },
      {
        type: 'ul',
        items: [
          'Review the domain history using archive tools and search results to make sure it has not been used for spam or misleading content.',
          'Check for trademarks that might conflict with your planned use, in the product classes and jurisdictions that matter to you.',
          'Look at similar domains to understand the market range. Marketplace listings can give a rough sense of asking prices, though each negotiation is unique.',
          'Confirm the domain is not locked or subject to an unresolved dispute.',
          'Ask when the domain was registered and when it renews; the renewal date can affect timing.',
        ],
      },
      { type: 'h2', text: '3. Understand how domain prices are set' },
      {
        type: 'p',
        text: 'There is no single formula. Sellers consider the extension, length, how easy the name is to say and spell, how relevant the words are to a commercial category, and what comparable names have sold for. Short, common, and descriptive .com names usually command the highest prices, while longer or niche names are often more accessible.',
      },
      {
        type: 'p',
        text: 'Prices on marketplaces can be starting points rather than fixed retail prices. Direct owner sales are usually negotiated privately. If no price is published, the seller may ask you to make an offer or to share your intended use first.',
      },
      { type: 'h2', text: '4. Negotiate and put terms in writing' },
      { type: 'p', text: 'Whether you negotiate directly or through a broker, confirm the core terms before any payment:' },
      {
        type: 'ul',
        items: [
          'Total price and currency',
          'What is included (domain name only, or any additional assets)',
          'Payment method and who pays escrow or transaction fees',
          'Transfer method and expected timeline',
          'What happens if the transfer cannot be completed',
        ],
      },
      {
        type: 'p',
        text: 'Keep communication clear and professional. A short explanation of who you are and why the name fits your plans can help, but never share information that weakens your negotiating position, such as an urgent deadline.',
      },
      { type: 'h2', text: '5. Use escrow for a secure transaction' },
      {
        type: 'p',
        text: 'Escrow is the standard safeguard for domain transactions. The buyer pays a neutral escrow provider, the seller transfers the domain, and the provider releases funds after the buyer confirms receipt. Reputable escrow services are widely available for domain purchases; their fees and processes vary, so agree on the details before starting.',
      },
      {
        type: 'p',
        text: 'Be cautious with anyone who insists on an unprotected wire transfer, pressures you to act immediately, or asks to move the conversation to an unofficial channel. Verify identity and transaction details independently rather than relying only on messages.',
      },
      { type: 'h2', text: '6. Complete the transfer' },
      {
        type: 'p',
        text: 'Most transfers follow a common sequence: the seller unlocks the domain and provides an authorization code; the buyer initiates the transfer at their registrar; both parties approve the request; and the domain moves after the registry processes it. A push within the same registrar can be faster because it avoids a cross-registrar transfer.',
      },
      {
        type: 'p',
        text: 'Transfer timelines vary by registrar and registry. After a domain changes ownership or registrar, registrars commonly apply transfer locks and waiting periods; plan for the possibility that it may take several days before the domain can be moved again.',
      },
      { type: 'h2', text: '7. Secure the domain after transfer' },
      {
        type: 'ul',
        items: [
          'Enable two-factor authentication and registrar lock.',
          'Confirm the contact email and account details.',
          'Set auto-renew and calendar reminders.',
          'Update DNS records and redirect any previous web traffic if needed.',
          'Update your brand records, social profiles, and business documents to use the new domain.',
        ],
      },
      { type: 'h2', text: 'Acquiring GreenImpactNow.com' },
      {
        type: 'p',
        text: `GreenImpactNow.com is offered for acquisition directly by its owner. The offer concerns the domain name only; no operating business or additional assets are included. No asking price is published. To begin, email [${siteIdentity.contactEmail}](${acquisitionHref}) with a short introduction and your intended use.`,
      },
      {
        type: 'p',
        text: 'You can also read the [domain profile](/about) for the factual summary, or the [naming guide](/guides) to evaluate the name against your plans.',
      },
    ],
  },
  {
    slug: 'sustainability-naming-glossary',
    path: '/guides/sustainability-naming-glossary',
    label: 'Naming glossary',
    title: 'Sustainability and ClimateTech naming glossary',
    seoTitle: 'Sustainability & ClimateTech Naming Glossary',
    navTitle: 'Sustainability naming glossary',
    description:
      'Plain-language definitions of the terms that shape sustainability branding — ClimateTech, GreenTech, ESG, circular economy, net zero, greenwashing, and more.',
    intro:
      'When you name a company or evaluate a domain, precise language matters. These short definitions cover the terms most often used in sustainability and climate technology, with notes on where they appear in branding.',
    published,
    modified: published,
    related: ['guides', 'climatetech-brand-naming'],
    blocks: [
      { type: 'h2', text: 'Core sector terms' },
      { type: 'h3', text: 'ClimateTech' },
      {
        type: 'p',
        text: 'Technology focused primarily on reducing greenhouse gas emissions or adapting to the effects of climate change. Common areas include clean energy, transport, buildings, industry, food systems, and carbon removal.',
      },
      { type: 'h3', text: 'GreenTech' },
      {
        type: 'p',
        text: 'A broad umbrella for technology that delivers environmental benefits, from pollution and waste reduction to water management and resource efficiency. It often overlaps with ClimateTech and CleanTech.',
      },
      { type: 'h3', text: 'CleanTech' },
      {
        type: 'p',
        text: 'An established term for technologies and services that improve energy efficiency, produce cleaner power, manage water and waste, or reduce industrial emissions.',
      },
      { type: 'h3', text: 'Sustainability' },
      {
        type: 'p',
        text: 'An approach to operating that balances environmental, social, and economic needs so that resources are not depleted over time. It is a goal, not a single industry or technology.',
      },
      { type: 'h3', text: 'ESG' },
      {
        type: 'p',
        text: 'Environmental, social, and governance factors used by investors and companies to assess risks, practices, and performance. ESG is a framework for evaluation and reporting rather than a product category.',
      },
      { type: 'h3', text: 'Impact investing' },
      {
        type: 'p',
        text: 'Investing made with the explicit intention of producing measurable environmental or social benefits alongside a financial return.',
      },
      { type: 'h3', text: 'Circular economy' },
      {
        type: 'p',
        text: 'A model that keeps materials and products in use for as long as possible through reuse, repair, remanufacturing, and recycling, reducing waste and virgin resource extraction.',
      },
      { type: 'h2', text: 'Climate targets and claims' },
      { type: 'h3', text: 'Net zero' },
      {
        type: 'p',
        text: 'A state in which greenhouse gas emissions released into the atmosphere are balanced by removals. Organizations usually describe net zero as a target pathway rather than an achieved status.',
      },
      { type: 'h3', text: 'Carbon neutral' },
      {
        type: 'p',
        text: 'A claim that an organization’s activities have no net contribution to atmospheric carbon, often achieved by reducing emissions and using carbon offsets. Because definitions and quality vary, such claims are subject to increasing scrutiny.',
      },
      { type: 'h3', text: 'Carbon credits and offsets' },
      {
        type: 'p',
        text: 'Tradable units representing the reduction, avoidance, or removal of emissions somewhere, used to compensate for emissions elsewhere. Their use and quality standards are debated and regulated differently across markets.',
      },
      { type: 'h3', text: 'Emissions scopes' },
      {
        type: 'p',
        text: 'A reporting convention for greenhouse gases: Scope 1 covers direct emissions a company controls; Scope 2 covers purchased electricity, heat, or steam; Scope 3 covers indirect emissions across the value chain, including suppliers and product use.',
      },
      { type: 'h2', text: 'Assurance and accountability' },
      { type: 'h3', text: 'Life cycle assessment (LCA)' },
      {
        type: 'p',
        text: 'A structured method for estimating the environmental impacts of a product or service across its life cycle, from raw materials to end of life.',
      },
      { type: 'h3', text: 'Greenwashing' },
      {
        type: 'p',
        text: 'Environmental marketing or claims that overstate benefits, lack evidence, or obscure negative impacts. Regulators and advertising standards bodies increasingly review sustainability claims, which is a reason to keep brand names factual.',
      },
      { type: 'h3', text: 'Third-party certification' },
      {
        type: 'p',
        text: 'A verification of a product or organization against a published standard by an independent body. A brand name should not imply certification unless it has actually been obtained.',
      },
      { type: 'h3', text: 'Disclosure and reporting' },
      {
        type: 'p',
        text: 'The publication of sustainability and financial information required by regulation or volunteered by an organization. Reporting expectations are evolving and vary by jurisdiction.',
      },
      { type: 'h2', text: 'How to use this glossary when naming' },
      {
        type: 'p',
        text: 'Choose the term that matches what you actually do; do not pick the term that sounds most impressive. Using ClimateTech for a company that makes water meters, or net zero in a name without a credible plan, can create credibility problems later. For naming patterns and evaluation criteria, see the [domain naming guide](/guides) and [ClimateTech brand naming](/guides/climatetech-brand-naming).',
      },
      {
        type: 'callout',
        title: 'Note',
        text: 'Definitions here are general and for naming guidance only. They are not legal, financial, or regulatory advice.',
      },
    ],
  },
]

export const pillarGuide = guides.find((guide) => guide.isPillar) as Guide

export const supportingGuides = guides.filter((guide) => !guide.isPillar)

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug)
}

export function getGuideByPath(path: string): Guide | undefined {
  return guides.find((guide) => guide.path === path)
}

export function getGuideWordCount(guide: Guide): number {
  const parts: string[] = [guide.title, guide.description, guide.intro]
  for (const block of guide.blocks) {
    if ('text' in block) parts.push(block.text)
    else if ('items' in block) parts.push(block.items.join(' '))
  }
  return parts.join(' ').split(/\s+/).filter(Boolean).length
}

export function getGuideReadingMinutes(guide: Guide): number {
  return Math.max(1, Math.round(getGuideWordCount(guide) / 200))
}

export function formatGuideDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

export function guideToMarkdown(guide: Guide, url: string): string {
  const lines: string[] = [`## ${guide.title}`, '', `URL: ${url}`, '', guide.intro, '']
  for (const block of guide.blocks) {
    if (block.type === 'h2') lines.push(`### ${block.text}`, '')
    else if (block.type === 'h3') lines.push(`#### ${block.text}`, '')
    else if (block.type === 'p') lines.push(block.text, '')
    else if (block.type === 'ul') lines.push(...block.items.map((item) => `- ${item}`), '')
    else if (block.type === 'ol') lines.push(...block.items.map((item, index) => `${index + 1}. ${item}`), '')
    else if (block.type === 'callout') lines.push(`> **${block.title}:** ${block.text}`, '')
    else if (block.type === 'quote') lines.push(`> ${block.text}`, '')
  }
  return lines.join('\n')
}
