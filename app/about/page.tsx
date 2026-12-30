import type { Metadata } from 'next'
import { ArrowRight, ArrowUpRight, Check, ShieldCheck } from 'lucide-react'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { EscrowNote } from '@/components/escrow-note'
import { JsonLd } from '@/components/json-ld'
import { SectionLabel } from '@/components/section-label'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { acquisitionHref, applications, buyerGroups, nameBreakdown, processSteps } from '@/lib/content'
import { formatGuideDate, supportingGuides } from '@/lib/guides'
import { createPageMetadata } from '@/lib/seo'
import { siteIdentity } from '@/lib/site-identity'
import { aboutGraph } from '@/lib/structured-data'

export const metadata: Metadata = createPageMetadata({
  title: `About ${siteIdentity.name} | Domain Profile & Acquisition Facts`,
  description: `A factual profile of ${siteIdentity.name}: a .com domain name available for acquisition, its meaning, potential applications, what is not included, and how to inquire.`,
  path: '/about',
  keywords: [
    'GreenImpactNow.com domain profile',
    'GreenImpactNow.com domain for sale',
    'sustainability domain name acquisition',
    'domain name only offer',
  ],
})

const facts: [label: string, value: string][] = [
  ['Official name', siteIdentity.name],
  ['Official domain', siteIdentity.domain],
  ['Asset type', '.com domain name'],
  ['Status', siteIdentity.availability],
  ['Price', 'Not published — direct owner inquiry'],
  ['Included', 'Domain name only; no operating business or additional assets'],
  ['Thematic focus', siteIdentity.industry],
  ['Contact', siteIdentity.contactEmail],
]

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutGraph()} />
      <SiteHeader />
      <main id="main-content">
        <section className="page-hero" aria-labelledby="about-title">
          <div className="section-shell">
            <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'About' }]} />
            <SectionLabel>Domain profile</SectionLabel>
            <h1 id="about-title">
              About <em>GreenImpactNow.com.</em>
            </h1>
            <p className="page-hero-deck">
              A factual profile of the domain name: what it is, what it is not, where it could be relevant, and how
              acquisition works.
            </p>
          </div>
        </section>

        <div className="about-body section-shell">
          <section className="about-lead" aria-labelledby="definition-title">
            <SectionLabel>Entity definition</SectionLabel>
            <div>
              <h2 id="definition-title">
                A domain name, <em>clearly defined.</em>
              </h2>
              <p>
                <strong>GreenImpactNow.com is a .com domain name offered for acquisition by its owner.</strong> It is
                not an operating company, product, or platform, and the offer concerns the domain name only.
              </p>
              <p>{siteIdentity.entityDescription}</p>
              <p>
                This website exists to present that domain name accurately and make it easy for interested buyers to
                contact the owner directly. Potential applications describe possible future uses for a buyer — they are
                not existing services, customers, or business activities.
              </p>
            </div>
          </section>

          <section className="about-section" aria-labelledby="facts-title">
            <SectionLabel>At a glance</SectionLabel>
            <h2 id="facts-title">Key facts</h2>
            <dl className="facts-grid">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
              <div>
                <dt>Last reviewed</dt>
                <dd>
                  <time dateTime={siteIdentity.lastUpdated}>{formatGuideDate(siteIdentity.lastUpdated)}</time>
                </dd>
              </div>
            </dl>
          </section>

          <section className="about-section" aria-labelledby="meaning-title">
            <SectionLabel>What the name communicates</SectionLabel>
            <h2 id="meaning-title">
              Green. Impact. <em>Now.</em>
            </h2>
            <div className="name-breakdown about-breakdown">
              {nameBreakdown.map((part) => (
                <article key={part.number}>
                  <span className="breakdown-number">{part.number}</span>
                  <h3>{part.title}</h3>
                  <p>{part.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="about-section" aria-labelledby="applications-title">
            <SectionLabel>Potential applications</SectionLabel>
            <h2 id="applications-title">
              Possible directions — <em>not existing services.</em>
            </h2>
            <p className="about-section-note">
              The name does not lock a buyer into one sector. These are potential areas of relevance for future use:
            </p>
            <ul className="about-list-grid">
              {applications.map((application) => (
                <li key={application.name}>
                  <Check size={15} aria-hidden="true" />
                  <span>
                    <strong>{application.name}</strong> — {application.description}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="about-section" aria-labelledby="audiences-title">
            <SectionLabel>Potential audiences</SectionLabel>
            <h2 id="audiences-title">
              Who might find it <em>relevant?</em>
            </h2>
            <ul className="about-list-grid">
              {buyerGroups.map((group) => (
                <li key={group}>
                  <Check size={15} aria-hidden="true" />
                  <span>{group}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="about-section" aria-labelledby="included-title">
            <SectionLabel>Scope of the offer</SectionLabel>
            <h2 id="included-title">
              What is — and <em>isn’t — included.</em>
            </h2>
            <div className="notice-box">
              <ShieldCheck size={22} aria-hidden="true" />
              <div>
                <h3>Domain name only</h3>
                <p>{siteIdentity.domainOnlyDisclaimer}</p>
                <p>
                  No traffic, revenue, trademarks, social accounts, or third-party endorsements are represented on
                  this website. Any future arrangement is discussed directly between the buyer and the owner.
                </p>
              </div>
            </div>
          </section>

          <section className="about-section" aria-labelledby="acquisition-title">
            <SectionLabel>How acquisition works</SectionLabel>
            <h2 id="acquisition-title">
              From inquiry to <em>transfer.</em>
            </h2>
            <p className="about-section-note">
              Start with a direct conversation. The owner handles inquiries personally, and terms are agreed before any
              transfer begins. For a detailed walkthrough, read{' '}
              <a className="inline-link" href="/guides/domain-acquisition-process">
                How domain acquisition works
              </a>
              .
            </p>
            <div className="process-steps">
              {processSteps.map(([number, title, description]) => (
                <article className="process-step" key={number}>
                  <span className="step-number">{number}</span>
                  <div className="step-line" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
            <div className="contact-strip">
              <span className="contact-caption">Direct acquisition contact</span>
              <a href={acquisitionHref}>
                {siteIdentity.contactEmail} <ArrowUpRight size={15} />
              </a>
              <a className="button button-dark" href={acquisitionHref}>
                Start a conversation <ArrowRight size={16} />
              </a>
            </div>
          </section>

          <section className="about-section" aria-labelledby="resources-title">
            <SectionLabel>Related guides</SectionLabel>
            <h2 id="resources-title">
              Evaluate the name <em>with a clear framework.</em>
            </h2>
            <ul className="about-guide-links">
              {supportingGuides.map((guide) => (
                <li key={guide.slug}>
                  <a href={guide.path}>
                    <span>{guide.label}</span>
                    <strong>{guide.title}</strong>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="final-cta" aria-labelledby="about-cta-title">
          <div className="final-cta-inner">
            <SectionLabel light>Ready to talk?</SectionLabel>
            <h2 id="about-cta-title">
              Bring your plans to <em>the conversation.</em>
            </h2>
            <p>
              GreenImpactNow.com is available for acquisition. Inquiries go directly to the domain owner.
            </p>
            <a className="button button-lime" href={acquisitionHref}>
              Contact the domain owner <ArrowUpRight size={17} />
            </a>
            <EscrowNote />
            <span className="final-note">Domain name only · No price published · Direct owner inquiry</span>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
