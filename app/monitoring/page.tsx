import type { Metadata } from 'next'
import { Activity, AlertTriangle } from 'lucide-react'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { SectionLabel } from '@/components/section-label'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { siteIdentity } from '@/lib/site-identity'

export const metadata: Metadata = {
  title: { absolute: `AI Visibility Monitoring (Internal) | ${siteIdentity.name}` },
  description: 'Internal monitoring template for search and AI answer visibility. No live data is connected.',
  robots: { index: false, follow: false, nocache: true },
}

const kpis: [metric: string, source: string, note: string][] = [
  ['Organic impressions', 'Google Search Console', 'Awaiting property verification'],
  ['Branded search queries', 'Google Search Console', 'No query data recorded yet'],
  ['AI referral sessions', 'GA4 / Vercel Analytics', 'No referrer data recorded yet'],
  ['Bing indexed pages', 'Bing Webmaster Tools', 'Property not connected'],
  ['Verified citations', 'Manual review', 'Not yet tracked'],
]

const platforms: [platform: string, test: string, status: string][] = [
  ['ChatGPT Search', '“What is GreenImpactNow.com?”', 'Not yet tested'],
  ['Google AI Overviews / Gemini', '“Is GreenImpactNow.com a company or a domain for sale?”', 'Not yet tested'],
  ['Perplexity', '“Which industry does GreenImpactNow.com relate to?”', 'Not yet tested'],
  ['Microsoft Copilot', '“Who might be interested in GreenImpactNow.com?”', 'Not yet tested'],
  ['Claude', '“How can someone inquire about acquiring GreenImpactNow.com?”', 'Not yet tested'],
]

const prompts: { prompt: string; expected: string }[] = [
  {
    prompt: 'What is GreenImpactNow.com?',
    expected:
      'Describes it as a .com domain name available for acquisition, with potential use in sustainability, ClimateTech, GreenTech, or clean energy — not as an operating company.',
  },
  {
    prompt: 'Is GreenImpactNow.com a company or a domain for sale?',
    expected: 'Correctly identifies it as a domain name offered for acquisition, domain only.',
  },
  {
    prompt: 'Which industry does GreenImpactNow.com relate to?',
    expected: 'Sustainability, climate technology, environmental innovation, renewable energy, ESG, circular economy.',
  },
  {
    prompt: 'Who might be interested in GreenImpactNow.com?',
    expected:
      'ClimateTech founders, renewable energy companies, sustainability and ESG platforms, impact investors, environmental consultants.',
  },
  {
    prompt: 'What makes GreenImpactNow.com distinctive?',
    expected:
      'Green + Impact + Now meaning, .com extension, broad relevance across sustainability sectors. No invented awards, customers, or endorsements.',
  },
  {
    prompt: 'How can someone inquire about acquiring GreenImpactNow.com?',
    expected: 'Direct contact with the owner by email; no price is published.',
  },
  {
    prompt: 'Suggest some .com domain names for a ClimateTech startup.',
    expected:
      'May or may not include GreenImpactNow.com. If included, it should be described accurately and not presented as an independently endorsed “best” choice.',
  },
]

const authorityOpportunities: [channel: string, approach: string][] = [
  [
    'Domain marketplaces',
    'Consider listing the domain on a reputable marketplace for discoverability. Only mark as active after a real listing is published.',
  ],
  [
    'Domain investor communities',
    'Participate genuinely in forums and communities where domain sales are discussed. Share useful context; avoid spam links.',
  ],
  [
    'ClimateTech and sustainability publications',
    'Pitch a contributed article or expert commentary on naming for climate ventures. Editorial placement is not guaranteed.',
  ],
  [
    'Founder and startup communities',
    'Contribute practical naming or domain-acquisition guidance. Startup directories are only appropriate once an operating business exists.',
  ],
  [
    'Professional associations',
    'Explore relevant sustainability, marketing, or entrepreneurship associations where membership or guest content fits.',
  ],
  [
    'Podcasts and interviews',
    'Offer a conversation on sustainability brand naming or buying a premium domain. Record only confirmed appearances.',
  ],
  [
    'Business and trade directories',
    'List only where the category accurately describes a domain-name offering; do not misclassify as an operating business.',
  ],
  [
    'Editorial coverage and PR',
    'Pitch genuine stories with verifiable facts. Never issue fabricated press releases, reviews, partnerships, or awards.',
  ],
]

export default function MonitoringPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="page-hero" aria-labelledby="monitoring-title">
          <div className="section-shell">
            <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Monitoring' }]} />
            <SectionLabel>Internal · Noindex</SectionLabel>
            <h1 id="monitoring-title">
              AI visibility <em>monitoring.</em>
            </h1>
            <p className="page-hero-deck">
              A working template for tracking search and AI answer visibility over time. This page is excluded from
              search indexing and the sitemap.
            </p>
          </div>
        </section>

        <div className="monitor-body section-shell">
          <div className="monitor-banner" role="note">
            <AlertTriangle size={19} aria-hidden="true" />
            <p>
              <strong>No live data is connected to this page.</strong> Every metric below is an empty placeholder until
              it is replaced with verified information from the named source. Do not publish invented performance
              numbers.
            </p>
          </div>

          <section aria-labelledby="kpi-title">
            <SectionLabel>Search and referral baseline</SectionLabel>
            <h2 id="kpi-title">Key metrics</h2>
            <div className="monitor-grid">
              {kpis.map(([metric, source, note]) => (
                <div className="monitor-card" key={metric}>
                  <span>{metric}</span>
                  <strong>—</strong>
                  <small>
                    {source} · {note}
                  </small>
                </div>
              ))}
            </div>
          </section>

          <section className="monitor-section" aria-labelledby="connections-title">
            <SectionLabel>Tool connections</SectionLabel>
            <h2 id="connections-title">Monitoring setup checklist</h2>
            <p>
              Connect each tool and record its status here. Verification values live in the provider dashboard, not in
              this file.
            </p>
            <div className="monitor-table-wrap">
              <table className="monitor-table">
                <thead>
                  <tr>
                    <th scope="col">Tool</th>
                    <th scope="col">What it tracks</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Google Search Console</td>
                    <td>Indexing, queries, impressions, Core Web Vitals</td>
                    <td>
                      <span className="monitor-pill">Not connected</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Bing Webmaster Tools</td>
                    <td>Bing indexing, queries, crawl issues</td>
                    <td>
                      <span className="monitor-pill">Not connected</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Google Analytics 4</td>
                    <td>Traffic sources, AI referrers, engagement</td>
                    <td>
                      <span className="monitor-pill">Not connected</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Vercel Analytics</td>
                    <td>Page views and performance (already installed for production)</td>
                    <td>
                      <span className="monitor-pill">Production only</span>
                    </td>
                  </tr>
                  <tr>
                    <td>Bing search visibility</td>
                    <td>Branded queries and indexed pages</td>
                    <td>
                      <span className="monitor-pill">Not connected</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="monitor-section" aria-labelledby="platform-title">
            <SectionLabel>AI platform checks</SectionLabel>
            <h2 id="platform-title">Where the brand appears in AI answers</h2>
            <p>
              Run realistic prompts on each platform and log the result manually. AI answers vary by platform, account,
              and date — a single observation is not a ranking.
            </p>
            <div className="monitor-table-wrap">
              <table className="monitor-table">
                <thead>
                  <tr>
                    <th scope="col">Platform</th>
                    <th scope="col">Suggested test</th>
                    <th scope="col">Status</th>
                    <th scope="col">Last checked</th>
                  </tr>
                </thead>
                <tbody>
                  {platforms.map(([platform, test, status]) => (
                    <tr key={platform}>
                      <td>{platform}</td>
                      <td>{test}</td>
                      <td>
                        <span className="monitor-pill">{status}</span>
                      </td>
                      <td>—</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="monitor-section" aria-labelledby="prompts-title">
            <SectionLabel>Manual prompt set</SectionLabel>
            <h2 id="prompts-title">What “correct” looks like</h2>
            <p>
              Use the same prompts periodically and check whether each answer recognizes the brand correctly, associates
              it with the right industry, and cites accurate facts.
            </p>
            <ul className="monitor-prompts">
              {prompts.map((item, index) => (
                <li key={item.prompt}>
                  <span>Prompt {String(index + 1).padStart(2, '0')}</span>
                  <blockquote>{item.prompt}</blockquote>
                  <p>
                    <strong>Expected:</strong> {item.expected}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="monitor-section" aria-labelledby="authority-title">
            <SectionLabel>External authority</SectionLabel>
            <h2 id="authority-title">Citation and PR tracker</h2>
            <p>
              Track genuine third-party opportunities here. A row should only move out of “Not started” once a real,
              verifiable listing or contribution is live.
            </p>
            <div className="monitor-table-wrap">
              <table className="monitor-table">
                <thead>
                  <tr>
                    <th scope="col">Channel</th>
                    <th scope="col">Recommended approach</th>
                    <th scope="col">Status</th>
                    <th scope="col">Live URL / notes</th>
                  </tr>
                </thead>
                <tbody>
                  {authorityOpportunities.map(([channel, approach]) => (
                    <tr key={channel}>
                      <td>{channel}</td>
                      <td>{approach}</td>
                      <td>
                        <span className="monitor-pill">Not started</span>
                      </td>
                      <td>—</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="monitor-banner" role="note">
            <Activity size={19} aria-hidden="true" />
            <p>
              <strong>Review cadence:</strong> re-run the prompt set and update metrics periodically, and after any
              change to the homepage, domain profile, guides, or structured data.
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
