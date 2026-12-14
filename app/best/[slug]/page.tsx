import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { PageContentSections } from '@/components/PageContentSections';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Check, Minus } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { ArticleShareBar } from '@/components/ArticleShareBar';
import { AuthorBioCard } from '@/components/AuthorBioCard';
import { AuthorByline } from '@/components/AuthorByline';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { HowWeTestBox } from '@/components/HowWeTestBox';
import { JsonLd } from '@/components/JsonLd';
import { ReadingProgressBar } from '@/components/ReadingProgressBar';
import { RelatedClusterLinks } from '@/components/RelatedClusterLinks';
import { SourceCitations } from '@/components/SourceCitations';
import { ToolLogoBadge } from '@/components/ToolLogoBadge';
import {
  getClusterLinksForRoute,
  getRouteLastModified,
  GUIDE_SHORT_TITLES,
} from '@/data/clusters';
import { getGuideBySlug, guides } from '@/data/guides';
import { getPrimarySourcesBySlugs } from '@/data/sources';
import { getSiteUrl, SITE_AUTHOR, SITE_NAME } from '@/lib/site';

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return { title: 'Guide Not Found' };
  }

  return pageMetadata(`/best/${guide.slug}`, {
    title: guide.metaTitle,
    description: guide.metaDescription,
  });
}

export default async function BestGuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const sourcePage = `/best/${guide.slug}`;
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}${sourcePage}`;
  const lastModifiedIso = getRouteLastModified(sourcePage);
  const clusterLinks = getClusterLinksForRoute(sourcePage);
  const shortTitle = GUIDE_SHORT_TITLES[guide.slug] || guide.title;
  const sources = getPrimarySourcesBySlugs(guide.picks.map((p) => p.toolSlug));
  const heroImage = guide.slug.includes('vps')
    ? '/images/guide-vps-hosting.jpg'
    : guide.slug.includes('voice')
      ? '/images/voice-ai-stack.jpg'
      : guide.slug.includes('outreach')
        ? '/images/cold-email-stack.jpg'
        : '/images/hero-automation-stack.jpg';

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title,
      description: guide.metaDescription,
      url: pageUrl,
      image: `${siteUrl}/opengraph-image`,
      datePublished: lastModifiedIso,
      dateModified: lastModifiedIso,
      citation: sources.map((s) => s.url),
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.aeo-direct-answer'],
      },
      author: {
        '@type': 'Person',
        name: SITE_AUTHOR.name,
        url: `${siteUrl}/about`,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: siteUrl,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: guide.title,
      url: pageUrl,
      itemListElement: guide.picks.map((pick) => ({
        '@type': 'ListItem',
        position: pick.rank,
        name: pick.name,
        description: pick.bestFor,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: guide.setupStepsTitle,
      step: guide.setupSteps.map((step, idx) => ({
        '@type': 'HowToStep',
        position: idx + 1,
        text: step,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: guide.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <article className="container-xl py-12 lg:py-16">
      <ReadingProgressBar />
      <JsonLd data={jsonLd} />
      <Breadcrumbs
        items={[
          { label: 'Stack Guides', href: '/best' },
          { label: shortTitle, href: sourcePage },
        ]}
      />
      <AffiliateDisclosureBanner />

      <header className="max-w-4xl">
        <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#6F6663]">
          {guide.eyebrow}
        </p>
        <h1 className="mt-3 text-[36px] font-medium leading-[1.06] tracking-[-0.035em] text-[#201515] sm:text-[52px]">
          {guide.title}
        </h1>
        <p className="mt-4 max-w-[660px] text-[18px] leading-[28px] text-[#36302E]">
          {guide.intro}
        </p>
        <AuthorByline
          updatedAt={guide.updatedAt}
          category="Ranked Stack Guide"
          readTimeMinutes={7}
        />
        <ArticleShareBar title={guide.title} url={pageUrl} />
      </header>

      <hr className="mt-8 border-t border-[#201515]" />

      {/* Editorial Hero Artwork */}
      <div className="mt-8 overflow-hidden rounded-[8px] border border-[#E4DFD9] bg-white">
        <div className="relative aspect-[16/9] max-h-[420px] w-full">
          <Image
            src={heroImage}
            alt={guide.title}
            fill
            priority
            sizes="(max-width: 1264px) 100vw, 1224px"
            className="object-cover"
          />
        </div>
      </div>

      <section className="mt-8 rounded-[4px] border border-[#E4DFD9] border-l-4 border-l-[#FF4F00] bg-white p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#B83900]">
          Quick Verdict
        </p>
        <p className="aeo-direct-answer mt-1.5 text-[15px] leading-relaxed text-[#36302E]">
          {guide.quickVerdict}
        </p>
      </section>

      {/* Inline Use-Case Jump List (Zapier Blog Pattern) */}
      <section className="mt-8 rounded-[4px] border border-[#E4DFD9] bg-white p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6663]">
          Quick Jump
        </p>
        <h2 className="mt-1 text-[18px] font-semibold text-[#201515]">
          Top picks by use case
        </h2>
        <ul className="mt-3.5 space-y-2 text-[14px]">
          {guide.picks.map((pick) => (
            <li key={pick.name} className="flex flex-wrap items-baseline gap-2">
              <span className="font-mono text-[11px] text-[#6F6663]">0{pick.rank}</span>
              <a
                href={`#pick-${pick.rank}`}
                className="font-semibold text-[#B83900] underline decoration-[#FFD2BD] underline-offset-4 hover:text-[#E04500]"
              >
                {pick.name}
              </a>
              <span className="text-[#36302E]">— {pick.bestFor}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 4-Column At-a-Glance Summary Matrix (Zapier Blog Pattern) */}
      <section className="mt-10">
        <h2 className="mb-3 text-[22px] font-medium tracking-[-0.02em] text-[#201515]">
          At a glance: comparison matrix
        </h2>
        <div className="overflow-hidden rounded-[4px] border border-[#E4DFD9] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-[13px]">
              <caption className="sr-only">At a glance summary of top picks</caption>
              <thead>
                <tr className="border-b border-[#E4DFD9] bg-[#F7F5F2] font-mono text-[11px] uppercase tracking-[0.05em] text-[#6F6663]">
                  <th scope="col" className="px-4 py-3.5">Tool</th>
                  <th scope="col" className="px-4 py-3.5">Best For</th>
                  <th scope="col" className="px-4 py-3.5">Standout Specs</th>
                  <th scope="col" className="px-4 py-3.5">Pricing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4DFD9]">
                {guide.picks.map((pick) => (
                  <tr key={pick.name} className="hover:bg-[#FFFDF9]">
                    <th scope="row" className="px-4 py-3.5 align-top font-semibold text-[#201515]">
                      <a href={`#pick-${pick.rank}`} className="hover:text-[#B83900]">
                        {pick.name}
                      </a>
                    </th>
                    <td className="px-4 py-3.5 align-top text-[#36302E]">{pick.bestFor}</td>
                    <td className="px-4 py-3.5 align-top text-[#6F6663]">{pick.specs}</td>
                    <td className="px-4 py-3.5 align-top font-mono text-[12px] font-medium text-[#201515] tabular-nums">
                      {pick.priceLabel}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <HowWeTestBox focusArea="infrastructure & AI stacks" />

      {/* Ranked Picks */}
      <section className="mt-12 space-y-5">
        <h2 className="text-[26px] font-medium tracking-[-0.025em] text-[#201515]">
          Ranked Recommendations
        </h2>

        {guide.picks.map((pick) => (
          <div
            key={pick.name}
            id={`pick-${pick.rank}`}
            className={`scroll-mt-24 rounded-[4px] border p-6 ${
              pick.rank === 1
                ? 'border-[#201515] bg-white'
                : 'border-[#E4DFD9] bg-white'
            }`}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <ToolLogoBadge slug={pick.toolSlug} size="md" />
                  <span className="font-mono text-[12px] font-semibold text-[#6F6663]">
                    0{pick.rank}
                  </span>
                  <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-[#201515]">
                    {pick.name}
                  </h3>
                  <span className="rounded-[4px] bg-[#FFF3ED] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#B83900]">
                    {pick.badge}
                  </span>
                </div>
                <p className="mt-2 font-mono text-[13px] font-semibold text-[#201515] tabular-nums">
                  {pick.priceLabel}
                </p>
                <p className="mt-1 text-[13px] text-[#6F6663]">{pick.specs}</p>
                <p className="mt-2 text-[14px] text-[#36302E]">
                  <strong className="font-semibold text-[#201515]">Best for:</strong>{' '}
                  {pick.bestFor}
                </p>
              </div>
              <div className="shrink-0">
                <AffiliateButton
                  toolSlug={pick.toolSlug}
                  label={pick.ctaLabel}
                  sourcePage={sourcePage}
                  placement={`guide_rank_${pick.rank}_${pick.toolSlug}`}
                  variant={pick.rank === 1 ? 'primary' : 'secondary'}
                />
              </div>
            </div>

            <div className="mt-5 grid gap-5 border-t border-[#E4DFD9] pt-5 md:grid-cols-2">
              <div>
                <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#B83900]">
                  Strengths
                </h4>
                <ul className="mt-2.5 space-y-2 text-[14px] text-[#36302E]">
                  {pick.pros.map((pro) => (
                    <li key={pro} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#B83900]"
                        aria-hidden="true"
                      />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#6F6663]">
                  Tradeoffs
                </h4>
                <ul className="mt-2.5 space-y-2 text-[14px] text-[#36302E]">
                  {pick.cons.map((con) => (
                    <li key={con} className="flex items-start gap-2">
                      <Minus
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#6F6663]"
                        aria-hidden="true"
                      />
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Setup Steps + Code Snippet */}
      <section className="mt-12 rounded-[4px] border border-[#E4DFD9] bg-[#F7F5F2] p-6 sm:p-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6663]">
          Deployment Playbook
        </p>
        <h2 className="mt-1.5 text-[24px] font-medium tracking-[-0.025em] text-[#201515]">
          {guide.setupStepsTitle}
        </h2>

        <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-[15px] leading-relaxed text-[#36302E]">
          {guide.setupSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>

        {guide.codeSnippet ? (
          <div className="mt-6">
            {guide.codeSnippetTitle ? (
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6F6663]">
                {guide.codeSnippetTitle}
              </p>
            ) : null}
            <pre className="overflow-x-auto rounded-[4px] bg-[#201515] p-5 font-mono text-[12px] leading-relaxed text-[#F7F5F2]">
              <code>{guide.codeSnippet}</code>
            </pre>
          </div>
        ) : null}
      </section>

      <SourceCitations sources={sources} verifiedDate={guide.updatedAt} />

      {/* FAQs */}
      <section className="mt-14 border-t border-[#E4DFD9] pt-12">
        <h2 className="text-[26px] font-medium tracking-[-0.025em] text-[#201515]">
          Frequently Asked Questions
        </h2>
        <div className="mt-4 divide-y divide-[#E4DFD9]">
          {guide.faqs.map((faq) => (
            <div key={faq.question} className="py-5">
              <h3 className="text-[16px] font-semibold text-[#201515]">{faq.question}</h3>
              <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-[#36302E]">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      <AuthorBioCard
        mentionedTools={guide.picks.map((p) => ({ name: p.name, slug: p.toolSlug }))}
      />

      <PageContentSections route={sourcePage} />
      <RelatedClusterLinks links={clusterLinks} />
    </article>
  );
}
