import type { Metadata } from 'next';
import { PageContentSections } from '@/components/PageContentSections';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { ArticleShareBar } from '@/components/ArticleShareBar';
import { AuthorBioCard } from '@/components/AuthorBioCard';
import { AuthorByline } from '@/components/AuthorByline';
import { Breadcrumbs } from '@/components/Breadcrumbs';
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

  return {
    title: entry.metaTitle,
    description: entry.metaDescription,
    alternates: {
      canonical: `/compare/${entry.slug}`,
    },
  };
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
    <article className="container-xl py-12 lg:py-16">
      <ReadingProgressBar />
      <JsonLd data={jsonLd} />
      <Breadcrumbs
        items={[
          { label: 'Comparisons', href: '/compare' },
          { label: `${entry.toolA.name} vs ${entry.toolB.name}`, href: sourcePage },
        ]}
      />
      <AffiliateDisclosureBanner />

      <header className="max-w-4xl">
        <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#6F6663]">
          {entry.eyebrow}
        </p>
        <h1 className="mt-3 text-[36px] font-medium leading-[1.06] tracking-[-0.035em] text-[#201515] sm:text-[52px]">
          {entry.title}
        </h1>
        <p className="mt-4 max-w-[660px] text-[18px] leading-[28px] text-[#36302E]">
          {entry.summary}
        </p>
        <AuthorByline
          updatedAt={entry.updatedAt}
          category="Head-to-Head Benchmark"
          readTimeMinutes={6}
        />
        <ArticleShareBar title={entry.title} url={pageUrl} />
      </header>

      <hr className="mt-8 border-t border-[#201515]" />

      {/* Editorial Hero Artwork */}
      <div className="mt-8 overflow-hidden rounded-[8px] border border-[#E4DFD9] bg-white">
        <div className="relative aspect-[16/9] max-h-[420px] w-full">
          <Image
            src={heroImage}
            alt={entry.title}
            fill
            priority
            sizes="(max-width: 1264px) 100vw, 1224px"
            className="object-cover"
          />
        </div>
      </div>

      {/* Editorial Verdict Callout */}
      <section className="mt-8 rounded-[4px] border border-[#E4DFD9] border-l-4 border-l-[#FF4F00] bg-white p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#FF4F00]">
              Verdict
            </p>
            <h2 className="mt-1 text-[18px] font-semibold text-[#201515]">
              {entry.verdictTitle}
            </h2>
            <p className="aeo-direct-answer mt-1.5 text-[15px] leading-relaxed text-[#36302E]">
              {entry.verdictBody}
            </p>
          </div>
          <div className="shrink-0">
            <AffiliateButton
              toolSlug={entry.recommendedToolSlug}
              label={entry.recommendedCtaLabel}
              sourcePage={sourcePage}
              placement="comparison_verdict_cta"
              variant="primary"
            />
          </div>
        </div>
      </section>

      <HowWeTestBox focusArea="head-to-head platform comparisons" />

      {/* Side-by-Side Comparison Table */}
      <section className="mt-12">
        <h2 className="mb-4 text-[26px] font-medium tracking-[-0.025em] text-[#201515]">
          Side-by-Side Specifications &amp; Pricing
        </h2>
        <ComparisonTable
          toolA={entry.toolA}
          toolB={entry.toolB}
          rows={entry.rows}
          sourcePage={sourcePage}
          caption={`${entry.toolA.name} vs ${entry.toolB.name} comparison table`}
        />
      </section>

      {/* Related Calculator Callout */}
      {entry.relatedCalculator ? (
        <section className="mt-10 rounded-[4px] border border-[#E4DFD9] bg-[#F7F5F2] p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#FF4F00]">
                Interactive Cost Model
              </p>
              <h2 className="mt-1 text-[18px] font-semibold text-[#201515]">
                {entry.relatedCalculator.label}
              </h2>
              <p className="mt-1 text-[14px] text-[#36302E]">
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
        </section>
      ) : null}

      {/* Decision Matrix */}
      <section className="mt-12 grid divide-y divide-[#E4DFD9] overflow-hidden rounded-[4px] border border-[#E4DFD9] bg-white md:grid-cols-2 md:divide-x md:divide-y-0">
        <div className="flex flex-col justify-between p-6">
          <div>
            <h2 className="text-[18px] font-semibold text-[#201515]">
              Choose {entry.toolA.name} if...
            </h2>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#36302E]">
              {entry.chooseToolA.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4F00]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6">
            <AffiliateButton
              toolSlug={entry.toolA.slug}
              label={entry.toolA.ctaLabel}
              sourcePage={sourcePage}
              placement="comparison_choose_tool_a"
              fullWidth
            />
          </div>
        </div>

        <div className="flex flex-col justify-between p-6">
          <div>
            <h2 className="text-[18px] font-semibold text-[#201515]">
              Choose {entry.toolB.name} if...
            </h2>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#36302E]">
              {entry.chooseToolB.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#201515]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6">
            <AffiliateButton
              toolSlug={entry.toolB.slug}
              label={entry.toolB.ctaLabel}
              sourcePage={sourcePage}
              placement="comparison_choose_tool_b"
              variant="secondary"
              fullWidth
            />
          </div>
        </div>
      </section>

      {/* Deep Dive Editorial Sections */}
      <section className="mt-14 max-w-3xl space-y-9">
        {entry.deepDiveSections.map((section) => (
          <div key={section.heading}>
            <h2 className="text-[24px] font-medium tracking-[-0.025em] text-[#201515]">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-4 text-[16px] leading-[1.7] text-[#36302E]">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        ))}
      </section>

      <SourceCitations sources={sources} verifiedDate={entry.updatedAt} />

      {/* FAQs */}
      <section className="mt-14 border-t border-[#E4DFD9] pt-12">
        <h2 className="text-[26px] font-medium tracking-[-0.025em] text-[#201515]">
          Frequently Asked Questions
        </h2>
        <div className="mt-4 divide-y divide-[#E4DFD9]">
          {entry.faqs.map((faq) => (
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
        mentionedTools={[
          { name: entry.toolA.name, slug: entry.toolA.slug },
          { name: entry.toolB.name, slug: entry.toolB.slug },
        ]}
      />

      <PageContentSections route={sourcePage} />
      <RelatedClusterLinks links={clusterLinks} />
    </article>
  );
}
