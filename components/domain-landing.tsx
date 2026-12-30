import { ArrowDown, ArrowRight, ArrowUpRight, Globe2, Leaf, Recycle, ShieldCheck, Sparkles, Wind } from 'lucide-react'
import type { ReactNode } from 'react'
import { EscrowNote } from '@/components/escrow-note'
import { SectionLabel } from '@/components/section-label'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import {
  acquisitionHref,
  applications,
  buyerGroups,
  faqs,
  nameBreakdown,
  processSteps,
  reasons,
  type ApplicationIcon,
} from '@/lib/content'
import { pillarGuide, supportingGuides } from '@/lib/guides'
import { siteIdentity } from '@/lib/site-identity'

const applicationIcons: Record<ApplicationIcon, typeof Wind> = {
  wind: Wind,
  sparkles: Sparkles,
  leaf: Leaf,
  globe: Globe2,
  shield: ShieldCheck,
  recycle: Recycle,
}

const resourceGuides = [pillarGuide, ...supportingGuides]

const glance: [label: string, value: string][] = [
  ['Asset', '.com domain name'],
  ['Status', 'Available for acquisition'],
  ['Included', 'Domain name only'],
  ['Inquiry', 'Direct to the owner'],
]

function AcquisitionLink({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <a className={className} href={acquisitionHref}>
      {children}
    </a>
  )
}

export function DomainLanding() {
  return (
    <>
      <SiteHeader isHome />
      <main id="main-content">

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-image" role="img" aria-label="Wind turbines on a green coastal landscape at dawn" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="availability">
            <span className="availability-dot" /> Available for acquisition
          </div>
          <p className="hero-domain">
            GREENIMPACTNOW<span>.COM</span>
          </p>
          <h1 id="hero-title">
            A powerful domain for the <em>future of sustainability.</em>
          </h1>
          <p className="hero-copy">
            Position your next sustainability, ClimateTech, or environmental innovation venture with a memorable
            domain built around green progress and meaningful impact.
          </p>
          <div className="hero-actions">
            <AcquisitionLink className="button button-lime">
              Acquire this domain <ArrowUpRight size={17} />
            </AcquisitionLink>
            <AcquisitionLink className="button button-ghost">
              Make an acquisition inquiry <ArrowRight size={16} />
            </AcquisitionLink>
          </div>
          <EscrowNote />
          <p className="hero-note">
            <ShieldCheck size={15} /> Domain name only. No existing business or platform included.
          </p>
        </div>
        <a href="#possibilities" className="hero-scroll" aria-label="Explore domain possibilities">
          <ArrowDown size={16} />
          <span>Explore the opportunity</span>
        </a>
        <span className="hero-index">A digital identity for what comes next</span>
      </section>

      <section className="intro-section section-shell" aria-labelledby="intro-title">
        <div className="intro-kicker">
          <SectionLabel>A name with direction</SectionLabel>
        </div>
        <div className="intro-main">
          <h2 id="intro-title">
            Turn green ambition
            <br />
            <em>into impact.</em>
          </h2>
          <div className="intro-copy">
            <p>
              GreenImpactNow.com is a memorable, purpose-driven .com domain name with potential across
              sustainability, clean technology, renewable energy, climate innovation, and environmental impact
              initiatives.
            </p>
            <p>
              Four simple parts. A clear idea: move meaningful environmental progress forward.{' '}
              <a className="inline-link" href="/about">
                Read the full domain profile
              </a>
              .
            </p>
          </div>
        </div>
        <dl className="glance-grid" aria-label="GreenImpactNow.com at a glance">
          {glance.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="name-breakdown" aria-label="Meaning of GreenImpactNow.com">
          {nameBreakdown.map((part) => (
            <article key={part.number}>
              <span className="breakdown-number">{part.number}</span>
              <h3>{part.title}</h3>
              <p>{part.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="applications-section" id="possibilities" aria-labelledby="possibilities-title">
        <div className="section-shell">
          <div className="section-heading-row">
            <div>
              <SectionLabel>One name, many directions</SectionLabel>
              <h2 id="possibilities-title">
                Where could it <em>take you?</em>
              </h2>
            </div>
            <p>
              A flexible identity for founders and organizations working toward a more sustainable future. These are
              potential applications—not existing services.
            </p>
          </div>
          <div className="applications-grid">
            {applications.map((application, index) => {
              const Icon = applicationIcons[application.icon]
              return (
                <article className="application-card" key={application.name}>
                  <div className="application-top">
                    <span className="application-icon">
                      <Icon size={19} strokeWidth={1.6} />
                    </span>
                    <span className="application-index">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <h3>{application.name}</h3>
                  <p>{application.description}</p>
                </article>
              )
            })}
            <article className="application-card application-cta-card">
              <span className="cta-card-label">Your next chapter</span>
              <p>Make this name the starting point for something meaningful.</p>
              <AcquisitionLink className="text-link">
                Explore acquisition <ArrowUpRight size={16} />
              </AcquisitionLink>
            </article>
          </div>
        </div>
      </section>

      <section className="why-section section-shell" id="why-this-name" aria-labelledby="why-title">
        <div className="why-aside">
          <SectionLabel>The case for the name</SectionLabel>
          <h2 id="why-title">
            Made to mean <em>more.</em>
          </h2>
          <p>Clear enough to understand at a glance. Broad enough to grow with the idea behind it.</p>
          <AcquisitionLink className="button button-dark">
            Discuss acquisition <ArrowUpRight size={16} />
          </AcquisitionLink>
        </div>
        <div className="reason-list">
          {reasons.map(([title, description], index) => (
            <article className="reason-item" key={title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <ArrowUpRight className="reason-arrow" size={16} />
            </article>
          ))}
        </div>
      </section>

      <section className="buyers-section" aria-labelledby="buyers-title">
        <div className="buyers-inner section-shell">
          <div className="buyers-heading">
            <SectionLabel light>For the people building what’s next</SectionLabel>
            <h2 id="buyers-title">
              Could this be <em>your name?</em>
            </h2>
            <p>
              GreenImpactNow.com may be a fit for the people shaping climate solutions, sustainable business, and
              environmental innovation.
            </p>
          </div>
          <div className="buyer-list">
            {buyerGroups.map((group) => (
              <span className="buyer-pill" key={group}>
                <span aria-hidden="true" />
                {group}
              </span>
            ))}
          </div>
        </div>
        <div className="buyer-footer section-shell">
          <span>Founders · Decision-makers · Investors</span>
          <AcquisitionLink className="button button-lime">
            Contact the domain owner <ArrowUpRight size={16} />
          </AcquisitionLink>
        </div>
      </section>

      <section className="process-section section-shell" aria-labelledby="process-title">
        <div className="process-intro">
          <SectionLabel>A clear path forward</SectionLabel>
          <h2 id="process-title">
            Acquisition, <em>without the guesswork.</em>
          </h2>
          <p>Start a direct conversation with the domain owner. The domain name is the asset being offered.</p>
        </div>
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
          <AcquisitionLink className="button button-dark">
            Start a conversation <ArrowRight size={16} />
          </AcquisitionLink>
        </div>
      </section>

      <section className="resources-section" id="resources" aria-labelledby="resources-title">
        <div className="section-shell">
          <div className="section-heading-row resources-heading">
            <div>
              <SectionLabel>Guides &amp; resources</SectionLabel>
              <h2 id="resources-title">
                Naming and acquisition, <em>explained.</em>
              </h2>
            </div>
            <p>
              Practical guides for choosing a sustainability domain name, understanding acquisition, and using sector
              terminology accurately.
            </p>
          </div>
          <div className="related-grid">
            {resourceGuides.map((guide) => (
              <a className="related-card" href={guide.path} key={guide.slug}>
                <span className="related-label">{guide.label}</span>
                <h3 className="related-title">{guide.title}</h3>
                <p>{guide.description}</p>
                <span className="text-link">
                  Read guide <ArrowUpRight size={14} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-section" id="faq" aria-labelledby="faq-title">
        <div className="faq-inner section-shell">
          <div className="faq-heading">
            <SectionLabel>Good questions, clear answers</SectionLabel>
            <h2 id="faq-title">
              Frequently asked <em>questions.</em>
            </h2>
            <p>Key information about GreenImpactNow.com and the acquisition opportunity.</p>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <details className="faq-item" key={question}>
                <summary>
                  {question}
                  <span aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta" aria-labelledby="final-cta-title">
        <div className="final-cta-inner">
          <SectionLabel light>The next move is yours</SectionLabel>
          <h2 id="final-cta-title">
            Turn green ambition
            <br />
            into <em>impact.</em>
          </h2>
          <p>GreenImpactNow.com is available for acquisition. Bring your vision to the conversation.</p>
          <AcquisitionLink className="button button-lime">
            Acquire GreenImpactNow.com <ArrowUpRight size={17} />
          </AcquisitionLink>
          <EscrowNote />
          <span className="final-note">Domain name only · No price published · Direct owner inquiry</span>
        </div>
      </section>

      </main>
      <SiteFooter isHome />
    </>
  )
}
