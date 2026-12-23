import { ArrowUpRight, Leaf } from 'lucide-react'
import { acquisitionHref } from '@/lib/content'
import { siteIdentity } from '@/lib/site-identity'

export function SiteFooter({ isHome = false }: { isHome?: boolean }) {
  const homeHref = isHome ? '#top' : '/'
  const sectionHref = (hash: string) => (isHome ? hash : `/${hash}`)

  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <a className="wordmark footer-wordmark" href={homeHref} aria-label={`${siteIdentity.name} home`}>
          <span className="wordmark-mark" aria-hidden="true">
            <Leaf size={16} />
          </span>
          <span>
            greenimpact<span className="wordmark-now">now</span>
            <span className="wordmark-dot">.com</span>
          </span>
        </a>
        <p>
          GreenImpactNow.com is a domain name available for acquisition. No existing business, platform, or
          additional assets are included unless explicitly agreed upon.
        </p>
      </div>
      <nav className="footer-nav" aria-label="Footer navigation">
        <a href={sectionHref('#possibilities')}>Possibilities</a>
        <a href={sectionHref('#why-this-name')}>Why this name</a>
        <a href="/guides">Guides</a>
        <a href="/about">About</a>
        <a href={sectionHref('#faq')}>FAQ</a>
      </nav>
      <div className="footer-meta">
        <a className="footer-email" href={acquisitionHref}>
          Contact the owner <ArrowUpRight size={14} />
        </a>
        <span className="footer-copy">© {new Date().getFullYear()} GreenImpactNow.com</span>
      </div>
      <a className="mobile-acquire" href={acquisitionHref}>
        Acquire this domain <ArrowUpRight size={16} />
      </a>
    </footer>
  )
}
