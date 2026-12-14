import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { PageContentSections } from '@/components/PageContentSections';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check } from 'lucide-react';
import { ToolLogoBadge } from '@/components/ToolLogoBadge';
import { Band, FaqList, PageHero, SplitCard } from '@/components/PageParts';
import { SectionHeading } from '@/components/SectionHeading';
import { AffiliateButton } from '@/components/AffiliateButton';
import { ArticleShareBar } from '@/components/ArticleShareBar';
import { AuthorBioCard } from '@/components/AuthorBioCard';
import { AuthorByline } from '@/components/AuthorByline';
import { ComparisonTable } from '@/components/ComparisonTable';
import { HowWeTestBox } from '@/components/HowWeTestBox';
import { JsonLd } from '@/components/JsonLd';
import { ReadingProgressBar } from '@/components/ReadingProgressBar';
import { RelatedClusterLinks } from '@/components/RelatedClusterLinks';
import { SourceCitations } from '@/components/SourceCitations';
import { getClusterLinksForRoute, getRouteLastModified } from '@/data/clusters';
import { comparisons, getComparisonBySlug } from '@/data/comparisons';
import { getPrimarySourcesBySlugs } from '@/data/sources';
import { getSiteUrl, SITE_AUTHOR, SITE_NAME } from '@/lib/site';

interface ComparePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return comparisons.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: ComparePageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getComparisonBySlug(slug);
  if (!entry) {
    return { title: 'Comparison Not Found' };
  }

  return pageMetadata(`/compare/${entry.slug}`, {
    title: entry.metaTitle,
    description: entry.metaDescription,
  });
}

export default async function ComparePage({ params }: ComparePageProps) {
  const { slug } = await params;
  const entry = getComparisonBySlug(slug);

  if (!entry) {
    notFound();
  }

  const sourcePage = `/compare/${entry.slug}`;
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}${sourcePage}`;
  const lastModifiedIso = getRouteLastModified(sourcePage);
  const clusterLinks = getClusterLinksForRoute(sourcePage);
  const sources = getPrimarySourcesBySlugs([entry.toolA.slug, entry.toolB.slug]);
  const heroImage =
    entry.slug.includes('vps') || entry.slug.includes('digitalocean')
      ? '/images/guide-vps-hosting.jpg'
      : entry.slug.includes('instantly') || entry.slug.includes('gohighlevel')
        ? '/images/cold-email-stack.jpg'
        : '/images/hero-automation-stack.jpg';

  const sides = [
    { key: 'A', tool: entry.toolA, points: entry.chooseToolA, placement: 'comparison_choose_tool_a' },
    { key: 'B', tool: entry.toolB, points: entry.chooseToolB, placement: 'comparison_choose_tool_b' },
  ] as const;
  const switcher = comparisons.map((c) => ({
    href: `/compare/${c.slug}`,
    label: `${c.toolA.name} vs ${c.toolB.name}`,
  }));

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: entry.title,
      description: entry.metaDescription,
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
      '@type': 'SoftwareApplication',
      name: entry.toolA.name,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description: entry.toolA.tagline,
      url: pageUrl,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: entry.toolB.name,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description: entry.toolB.tagline,
      url: pageUrl,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: entry.faqs.map((faq) => ({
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
    <article>
      <ReadingProgressBar />
      <JsonLd data={jsonLd} />

      <PageHero
        crumbs={[
          { label: 'Comparisons', href: '/compare' },
          { label: `${entry.toolA.name} vs ${entry.toolB.name}`, href: sourcePage },
        ]}
        pill={entry.eyebrow}
        title={entry.title}
        current={sourcePage}
        links={switcher}
        linksLabel="Comparisons"
      >
        <p className="mt-4 text-[18px] leading-[28px] text-[#36302E]">{entry.summary}</p>
        <div className="[&>div]:justify-center">
          <AuthorByline
            updatedAt={entry.updatedAt}
            category="Head-to-Head Benchmark"
            readTimeMinutes={6}
          />
          <ArticleShareBar title={entry.title} url={pageUrl} />
        </div>
      </PageHero>

      <div className="container-xl py-10 lg:py-14">
        {/* Verdict beside the artwork */}
        <section className="grid overflow-hidden rounded-[16px] bg-[#201515] shadow-lg lg:grid-cols-12">
          <div className="flex flex-col items-start justify-center p-6 sm:p-10 lg:col-span-7">
            <p className="rounded-full bg-white/10 px-3 py-1 text-[12px] font-semibold text-[#FF8A4C]">
              Verdict
            </p>
            <h2 className="mt-3 text-[24px] font-semibold leading-[1.2] tracking-[-0.025em] text-white sm:text-[30px]">
              {entry.verdictTitle}
            </h2>
            <p className="aeo-direct-answer mt-3 mb-6 text-[16px] leading-relaxed text-white/80">
              {entry.verdictBody}
            </p>
            <AffiliateButton
              toolSlug={entry.recommendedToolSlug}
              label={entry.recommendedCtaLabel}
              sourcePage={sourcePage}
              placement="comparison_verdict_cta"
              variant="primary"
            />
          </div>
          <div className="relative min-h-[240px] lg:col-span-5">
            <Image
              src={heroImage}
              alt={entry.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-cover"
            />
          </div>
        </section>
      </div>

      <Band tone="sand">
        <SectionHeading
          pill="Side by side"
          title="Side-by-Side Specifications & Pricing"
          text="A tick marks the stronger option on each row."
        />
        <div className="mt-8">
          <ComparisonTable
            toolA={entry.toolA}
            toolB={entry.toolB}
            rows={entry.rows}
            sourcePage={sourcePage}
            caption={`${entry.toolA.name} vs ${entry.toolB.name} comparison table`}
          />
        </div>
      </Band>

      <Band tone="cream">
        <SectionHeading pill="Decide" title={`${entry.toolA.name} or ${entry.toolB.name}?`} />
        <div className="relative mt-8 grid gap-4 md:grid-cols-2">
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#FF4F00] text-[14px] font-semibold text-white shadow-lg md:flex"
          >
            VS
          </span>
          {sides.map(({ key, tool, points, placement }) => {
            const recommended = tool.slug === entry.recommendedToolSlug;
            return (
              <div
                key={tool.slug}
                className={`flex flex-col rounded-[16px] border-2 bg-white p-6 sm:p-8 ${
                  recommended ? 'border-[#FF4F00]' : 'border-[#E4DFD9]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <ToolLogoBadge slug={tool.slug} />
                  <h3 className="text-[19px] font-semibold text-[#201515]">
                    Choose {tool.name} if...
                  </h3>
                </div>
                <p className="mt-3 text-[13px] text-[#6F6663]">
                  Leads on {entry.rows.filter((r) => r.winner === key).length} of {entry.rows.length}{' '}
                  rows above &middot; from {tool.startingPrice}
                </p>
                <ul className="mt-5 mb-6 space-y-3 text-[15px] text-[#36302E]">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#B83900]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <AffiliateButton
                    toolSlug={tool.slug}
                    label={tool.ctaLabel}
                    sourcePage={sourcePage}
                    placement={placement}
                    variant={recommended ? 'primary' : 'secondary'}
                    fullWidth
                  />
                </div>
              </div>
            );
          })}
        </div>

        {entry.relatedCalculator ? (
          <div className="mt-6 flex flex-col gap-4 rounded-[16px] bg-gradient-to-br from-[#FFD6BF] via-[#FFEDE2] to-[#FFC8A8] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="text-[20px] font-semibold text-[#201515]">
                {entry.relatedCalculator.label}
              </h2>
              <p className="mt-1 text-[15px] text-[#36302E]">
                {entry.relatedCalculator.description}
              </p>
            </div>
            <Link
              href={entry.relatedCalculator.href}
              className="group inline-flex h-11 shrink-0 items-center gap-1.5 rounded-[4px] bg-[#201515] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#FF4F00]"
            >
              <span>Open Calculator</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </Band>

      <Band tone="white">
        <div className="mx-auto max-w-6xl space-y-5">
          {entry.deepDiveSections.map((section) => (
            <SplitCard
              key={section.heading}
              heading={section.heading}
              paragraphs={section.paragraphs}
            />
          ))}
        </div>
        <div className="mx-auto max-w-6xl [&>aside]:rounded-[16px]">
          <HowWeTestBox focusArea="head-to-head platform comparisons" />
          <SourceCitations sources={sources} verifiedDate={entry.updatedAt} />
        </div>
      </Band>

      <Band tone="sand">
        <SectionHeading pill="FAQ" title="Frequently Asked Questions" />
        <FaqList faqs={entry.faqs} />
      </Band>

      <Band tone="white">
        <PageContentSections route={sourcePage} variant="cards" />
        <div className="mx-auto max-w-6xl">
          <AuthorBioCard
            mentionedTools={[
              { name: entry.toolA.name, slug: entry.toolA.slug },
              { name: entry.toolB.name, slug: entry.toolB.slug },
            ]}
          />
        </div>
      </Band>

      <Band tone="cream">
        <RelatedClusterLinks links={clusterLinks} />
      </Band>
    </article>
  );
}
