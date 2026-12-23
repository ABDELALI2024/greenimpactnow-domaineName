import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { GuideArticle } from '@/components/guide-article'
import { getGuideBySlug, supportingGuides } from '@/lib/guides'
import { createPageMetadata } from '@/lib/seo'
import { siteIdentity } from '@/lib/site-identity'

type GuidePageParams = { slug: string }

export const dynamicParams = false

export function generateStaticParams() {
  return supportingGuides.map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata({ params }: { params: Promise<GuidePageParams> }): Promise<Metadata> {
  const { slug } = await params
  const guide = getGuideBySlug(slug)
  if (!guide || guide.isPillar) return {}

  return createPageMetadata({
    title: `${guide.seoTitle} | ${siteIdentity.name}`,
    description: guide.description,
    path: guide.path,
    type: 'article',
    publishedTime: guide.published,
    modifiedTime: guide.modified,
  })
}

export default async function GuidePage({ params }: { params: Promise<GuidePageParams> }) {
  const { slug } = await params
  const guide = getGuideBySlug(slug)
  if (!guide || guide.isPillar) notFound()

  return <GuideArticle guide={guide} />
}
