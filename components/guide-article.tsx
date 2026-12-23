import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react'
import type { ReactNode } from 'react'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { JsonLd } from '@/components/json-ld'
import { SectionLabel } from '@/components/section-label'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { acquisitionHref } from '@/lib/content'
import {
  formatGuideDate,
  getGuideBySlug,
  getGuideReadingMinutes,
  pillarGuide,
  supportingGuides,
  type ContentBlock,
  type Guide,
} from '@/lib/guides'
import { siteIdentity } from '@/lib/site-identity'
import { guideGraph, guidesIndexGraph } from '@/lib/structured-data'

function renderInline(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      return (
        <a className="inline-link" href={link[2]} key={index}>
          {link[1]}
        </a>
      )
    }
    const bold = part.match(/^\*\*([^*]+)\*\*$/)
    if (bold) return <strong key={index}>{bold[1]}</strong>
    return part
  })
}

function ContentBlockView({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case 'h2':
      return <h2>{renderInline(block.text)}</h2>
    case 'h3':
      return <h3>{renderInline(block.text)}</h3>
    case 'p':
      return <p>{renderInline(block.text)}</p>
    case 'ul':
      return (
        <ul>
          {block.items.map((item, index) => (
            <li key={index}>{renderInline(item)}</li>
          ))}
        </ul>
      )
    case 'ol':
      return (
        <ol>
          {block.items.map((item, index) => (
            <li key={index}>{renderInline(item)}</li>
          ))}
        </ol>
      )
    case 'callout':
      return (
        <aside className="article-callout">
          <strong>{block.title}</strong>
          <p>{renderInline(block.text)}</p>
        </aside>
      )
    case 'quote':
      return <blockquote>{renderInline(block.text)}</blockquote>
  }
}

export function GuideArticle({ guide }: { guide: Guide }) {
  const isPillar = Boolean(guide.isPillar)
  const related = guide.related
    .map((slug) => getGuideBySlug(slug))
    .filter((item): item is Guide => Boolean(item))
  const asideGuides = isPillar ? supportingGuides : related

  const breadcrumbs = isPillar
    ? [
        { name: 'Home', href: '/' },
        { name: 'Guides' },
      ]
    : [
        { name: 'Home', href: '/' },
        { name: 'Guides', href: pillarGuide.path },
        { name: guide.navTitle },
      ]

  return (
    <>
      <JsonLd data={isPillar ? guidesIndexGraph() : guideGraph(guide)} />
      <SiteHeader />
      <main id="main-content">
        <article className="article">
          <header className="article-hero">
            <div className="section-shell">
              <Breadcrumbs items={breadcrumbs} />
              <p className="article-label">{guide.label}</p>
              <h1>{guide.title}</h1>
              <p className="article-deck">{guide.description}</p>
              <div className="article-meta">
                <span>By {siteIdentity.name}</span>
                <span>
                  <Clock size={13} aria-hidden="true" /> {getGuideReadingMinutes(guide)} min read
                </span>
                <span>
                  Updated{' '}
                  <time dateTime={guide.modified}>{formatGuideDate(guide.modified)}</time>
                </span>
              </div>
            </div>
          </header>

          <div className="article-layout section-shell">
            <div className="article-body">
              <p className="article-intro">{renderInline(guide.intro)}</p>
              {guide.blocks.map((block, index) => (
                <ContentBlockView block={block} key={index} />
              ))}
            </div>

            <aside className="article-aside" aria-label="Related guides and domain offer">
              {asideGuides.length > 0 && (
                <div className="aside-card">
                  <p className="aside-title">{isPillar ? 'Guides in this series' : 'Related guides'}</p>
                  <ul className="aside-list">
                    {asideGuides.map((item) => (
                      <li key={item.slug}>
                        <a href={item.path}>{item.title}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="aside-card aside-card-dark">
                <p className="aside-kicker">Domain available for acquisition</p>
                <p className="aside-domain">
                  GreenImpactNow<span>.com</span>
                </p>
                <p className="aside-text">
                  A .com name for sustainability, ClimateTech, and environmental impact ventures. Domain name only.
                </p>
                <a className="button button-lime" href={acquisitionHref}>
                  Acquire this domain <ArrowUpRight size={16} />
                </a>
                <a className="aside-link" href="/about">
                  Read the domain profile <ArrowRight size={14} />
                </a>
              </div>
            </aside>
          </div>

          {!isPillar && related.length > 0 && (
            <section className="related-section" aria-label="Continue reading">
              <div className="section-shell">
                <SectionLabel>Continue reading</SectionLabel>
                <div className="related-grid">
                  {related.map((item) => (
                    <a className="related-card" href={item.path} key={item.slug}>
                      <span className="related-label">{item.label}</span>
                      <h2 className="related-title">{item.title}</h2>
                      <p>{item.description}</p>
                      <span className="text-link">
                        Read guide <ArrowUpRight size={14} />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </section>
          )}
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
