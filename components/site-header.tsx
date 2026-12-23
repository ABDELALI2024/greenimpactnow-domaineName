'use client'

import { ArrowUpRight, Leaf, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { acquisitionHref } from '@/lib/content'
import { siteIdentity } from '@/lib/site-identity'

export function SiteHeader({ isHome = false }: { isHome?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const homeHref = isHome ? '#top' : '/'
  const sectionHref = (hash: string) => (isHome ? hash : `/${hash}`)

  return (
    <header className="site-header">
      <a className="wordmark" href={homeHref} aria-label={`${siteIdentity.name} home`} onClick={closeMenu}>
        <span className="wordmark-mark" aria-hidden="true">
          <Leaf size={17} />
        </span>
        <span>
          greenimpact<span className="wordmark-now">now</span>
          <span className="wordmark-dot">.com</span>
        </span>
      </a>
      <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
        <a href={sectionHref('#possibilities')} onClick={closeMenu}>
          Possibilities
        </a>
        <a href={sectionHref('#why-this-name')} onClick={closeMenu}>
          Why this name
        </a>
        <a href="/guides" onClick={closeMenu}>
          Guides
        </a>
        <a href="/about" onClick={closeMenu}>
          About
        </a>
        <a href={sectionHref('#faq')} onClick={closeMenu}>
          FAQ
        </a>
        <a className="nav-cta" href={acquisitionHref}>
          Make an inquiry <ArrowUpRight size={15} />
        </a>
      </nav>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
    </header>
  )
}
