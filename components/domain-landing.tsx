'use client'

import { ArrowDown, ArrowRight, ArrowUpRight, Globe2, Leaf, Menu, ShieldCheck, Sparkles, Wind, X } from 'lucide-react'
import { useState } from 'react'
import type { ReactNode } from 'react'

const acquisitionHref = 'mailto:abdelali.domains@gmail.com?subject=GreenImpactNow.com%20Acquisition%20Inquiry'

const applications = [
  { icon: Wind, name: 'ClimateTech', description: 'A potential brand for climate innovation, emissions management, climate data, and environmental technology.' },
  { icon: Sparkles, name: 'GreenTech', description: 'A possible identity for technology companies building solutions to environmental challenges.' },
  { icon: Leaf, name: 'Renewable energy', description: 'Well suited to solar, wind, clean energy platforms, and renewable energy initiatives.' },
  { icon: Globe2, name: 'Sustainability platforms', description: 'A name for sustainability management, environmental reporting, and responsible business tools.' },
  { icon: ShieldCheck, name: 'ESG & impact investing', description: 'A possible home for ESG technology, impact investment platforms, and responsible finance.' },
  { icon: ArrowRight, name: 'Circular economy', description: 'Potential for recycling technology, resource efficiency, reuse platforms, and circular models.' },
  { icon: Leaf, name: 'Environmental consulting', description: 'A clear identity for sustainability consulting, environmental strategy, and corporate responsibility.' },
]

const reasons = [
  ['Purpose-built meaning', 'Green and impact make the sustainability connection immediately clear.'],
  ['Action in the name', '“Now” adds urgency and forward motion without limiting the brand to one solution.'],
  ['Room to grow', 'A versatile three-word identity that can serve multiple sectors and audiences.'],
  ['Globally familiar', 'The internationally recognized .com extension supports a wide-reaching brand.'],
  ['For people and business', 'A clear message that can work across B2B and consumer-facing ventures.'],
  ['Built for the long view', 'A memorable foundation for a brand as its products and mission evolve.'],
]

const buyerGroups = [
  'ClimateTech founders and CEOs', 'GreenTech startups', 'Renewable energy companies', 'Solar and wind energy businesses',
  'Sustainability technology platforms', 'ESG software companies', 'Environmental consulting firms', 'Impact investment organizations',
  'Sustainable finance companies', 'Circular economy startups', 'Corporate sustainability teams', 'Clean technology entrepreneurs',
]

const faqs = [
  ['What is GreenImpactNow.com?', 'GreenImpactNow.com is a .com domain name available for acquisition, with potential applications in sustainability, ClimateTech, GreenTech, clean energy, and environmental innovation.'],
  ['Is GreenImpactNow.com for sale?', 'Yes. GreenImpactNow.com is available for acquisition. Interested buyers can contact the domain owner to discuss the transaction.'],
  ['Who could use GreenImpactNow.com?', 'ClimateTech startups, renewable energy companies, sustainability platforms, environmental consultants, ESG technology businesses, and impact-focused organizations could consider the domain.'],
  ['What does GreenImpactNow mean?', 'GreenImpactNow combines environmental positioning, meaningful impact, and a sense of immediate action. It communicates a forward-looking sustainability message.'],
  ['Does the domain include an existing business or website?', 'The offer concerns the domain name only. No operating business, platform, certification, customer base, technology, or other assets are included unless explicitly agreed upon.'],
  ['How can I acquire GreenImpactNow.com?', 'Contact the owner directly at abdelali.domains@gmail.com to discuss the acquisition process and transaction terms.'],
]

function AcquisitionLink({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <a className={className} href={acquisitionHref}>{children}</a>
}

function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`section-label${light ? ' section-label-light' : ''}`}><span aria-hidden="true" />{children}</p>
}

export function DomainLanding() {
  const [menuOpen, setMenuOpen] = useState(false)
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([question, answer]) => ({
      '@type': 'Question', name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="GreenImpactNow.com home">
          <span className="wordmark-mark" aria-hidden="true"><Leaf size={17} /></span>
          <span>greenimpact<span className="wordmark-now">now</span><span className="wordmark-dot">.com</span></span>
        </a>
        <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#possibilities" onClick={() => setMenuOpen(false)}>Possibilities</a>
          <a href="#why-this-name" onClick={() => setMenuOpen(false)}>Why this name</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
          <AcquisitionLink className="nav-cta">Make an inquiry <ArrowUpRight size={15} /></AcquisitionLink>
        </nav>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-image" role="img" aria-label="Wind turbines on a green coastal landscape at dawn" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="availability"><span className="availability-dot" /> Available for acquisition</div>
          <p className="hero-domain">GREENIMPACTNOW<span>.COM</span></p>
          <h1 id="hero-title">A powerful domain for the <em>future of sustainability.</em></h1>
          <p className="hero-copy">Position your next sustainability, ClimateTech, or environmental innovation venture with a memorable domain built around green progress and meaningful impact.</p>
          <div className="hero-actions">
            <AcquisitionLink className="button button-lime">Acquire this domain <ArrowUpRight size={17} /></AcquisitionLink>
            <AcquisitionLink className="button button-ghost">Make an acquisition inquiry <ArrowRight size={16} /></AcquisitionLink>
          </div>
          <p className="hero-note"><ShieldCheck size={15} /> Domain name only. No existing business or platform included.</p>
        </div>
        <a href="#possibilities" className="hero-scroll" aria-label="Explore domain possibilities"><ArrowDown size={16} /><span>Explore the opportunity</span></a>
        <span className="hero-index">A digital identity for what comes next</span>
      </section>

      <section className="intro-section section-shell">
        <div className="intro-kicker"><SectionLabel>A name with direction</SectionLabel></div>
        <div className="intro-main">
          <h2>Turn green ambition<br /><em>into impact.</em></h2>
          <div className="intro-copy">
            <p>GreenImpactNow.com is a memorable, purpose-driven .com domain name with potential across sustainability, clean technology, renewable energy, climate innovation, and environmental impact initiatives.</p>
            <p>Four simple parts. A clear idea: move meaningful environmental progress forward.</p>
          </div>
        </div>
        <div className="name-breakdown" aria-label="Meaning of GreenImpactNow.com">
          <article><span className="breakdown-number">01</span><h3>Green</h3><p>Environmental awareness, sustainability, and clean innovation.</p></article>
          <article><span className="breakdown-number">02</span><h3>Impact</h3><p>Measurable change, progress, and meaningful outcomes.</p></article>
          <article><span className="breakdown-number">03</span><h3>Now</h3><p>Urgency, action, and a forward-looking message.</p></article>
          <article><span className="breakdown-number">04</span><h3>.com</h3><p>An internationally recognized domain extension.</p></article>
        </div>
      </section>

      <section className="applications-section" id="possibilities">
        <div className="section-shell">
          <div className="section-heading-row">
            <div><SectionLabel>One name, many directions</SectionLabel><h2>Where could it <em>take you?</em></h2></div>
            <p>A flexible identity for founders and organizations working toward a more sustainable future. These are potential applications—not existing services.</p>
          </div>
          <div className="applications-grid">
            {applications.map(({ icon: Icon, name, description }, index) => (
              <article className="application-card" key={name}>
                <div className="application-top"><span className="application-icon"><Icon size={19} strokeWidth={1.6} /></span><span className="application-index">{String(index + 1).padStart(2, '0')}</span></div>
                <h3>{name}</h3><p>{description}</p>
              </article>
            ))}
            <article className="application-card application-cta-card">
              <span className="cta-card-label">Your next chapter</span><p>Make this name the starting point for something meaningful.</p>
              <AcquisitionLink className="text-link">Explore acquisition <ArrowUpRight size={16} /></AcquisitionLink>
            </article>
          </div>
        </div>
      </section>

      <section className="why-section section-shell" id="why-this-name">
        <div className="why-aside"><SectionLabel>The case for the name</SectionLabel><h2>Made to mean <em>more.</em></h2><p>Clear enough to understand at a glance. Broad enough to grow with the idea behind it.</p><AcquisitionLink className="button button-dark">Discuss acquisition <ArrowUpRight size={16} /></AcquisitionLink></div>
        <div className="reason-list">
          {reasons.map(([title, description], index) => <article className="reason-item" key={title}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{description}</p></div><ArrowUpRight className="reason-arrow" size={16} /></article>)}
        </div>
      </section>

      <section className="buyers-section">
        <div className="buyers-inner section-shell">
          <div className="buyers-heading"><SectionLabel light>For the people building what’s next</SectionLabel><h2>Could this be <em>your name?</em></h2><p>GreenImpactNow.com may be a fit for the people shaping climate solutions, sustainable business, and environmental innovation.</p></div>
          <div className="buyer-list">{buyerGroups.map((group) => <span className="buyer-pill" key={group}><span aria-hidden="true" />{group}</span>)}</div>
        </div>
        <div className="buyer-footer section-shell"><span>Founders · Decision-makers · Investors</span><AcquisitionLink className="button button-lime">Contact the domain owner <ArrowUpRight size={16} /></AcquisitionLink></div>
      </section>

      <section className="process-section section-shell">
        <div className="process-intro"><SectionLabel>A clear path forward</SectionLabel><h2>Acquisition, <em>without the guesswork.</em></h2><p>Start a direct conversation with the domain owner. The domain name is the asset being offered.</p></div>
        <div className="process-steps">
          {[
            ['01', 'Contact the owner', 'Reach out to begin a conversation about GreenImpactNow.com.'],
            ['02', 'Discuss the opportunity', 'Share your plans and discuss the acquisition directly.'],
            ['03', 'Agree on terms', 'Confirm the transaction details together before proceeding.'],
            ['04', 'Transfer securely', 'Complete the domain transfer through a secure process.'],
          ].map(([number, title, description]) => <article className="process-step" key={number}><span className="step-number">{number}</span><div className="step-line" /><h3>{title}</h3><p>{description}</p></article>)}
        </div>
        <div className="contact-strip"><span className="contact-caption">Direct acquisition contact</span><a href="mailto:abdelali.domains@gmail.com">abdelali.domains@gmail.com <ArrowUpRight size={15} /></a><AcquisitionLink className="button button-dark">Start a conversation <ArrowRight size={16} /></AcquisitionLink></div>
      </section>

      <section className="faq-section" id="faq">
        <div className="faq-inner section-shell"><div className="faq-heading"><SectionLabel>Good questions, clear answers</SectionLabel><h2>Frequently asked <em>questions.</em></h2><p>Key information about GreenImpactNow.com and the acquisition opportunity.</p></div>
          <div className="faq-list">{faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<span aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }} />
      </section>

      <section className="final-cta">
        <div className="final-cta-inner"><SectionLabel light>The next move is yours</SectionLabel><h2>Turn green ambition<br />into <em>impact.</em></h2><p>GreenImpactNow.com is available for acquisition. Bring your vision to the conversation.</p><AcquisitionLink className="button button-lime">Acquire GreenImpactNow.com <ArrowUpRight size={17} /></AcquisitionLink><span className="final-note">Domain name only · No price published · Direct owner inquiry</span></div>
      </section>

      <footer className="site-footer"><a className="wordmark footer-wordmark" href="#top"><span className="wordmark-mark" aria-hidden="true"><Leaf size={16} /></span><span>greenimpact<span className="wordmark-now">now</span><span className="wordmark-dot">.com</span></span></a><p>GreenImpactNow.com is a domain name available for acquisition. No existing business, platform, or additional assets are included unless explicitly agreed upon.</p><a className="footer-email" href="mailto:abdelali.domains@gmail.com">Contact the owner <ArrowUpRight size={14} /></a><span className="footer-copy">© {new Date().getFullYear()} GreenImpactNow.com</span></footer>
      <AcquisitionLink className="mobile-acquire">Acquire this domain <ArrowUpRight size={16} /></AcquisitionLink>
    </main>
  )
}
