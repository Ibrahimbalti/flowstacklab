import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { AuthorByline } from '@/components/AuthorByline';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ComparisonTable } from '@/components/ComparisonTable';
import { JsonLd } from '@/components/JsonLd';
import { RelatedClusterLinks } from '@/components/RelatedClusterLinks';
import { getClusterLinksForRoute, getRouteLastModified } from '@/data/clusters';
import { comparisons, getComparisonBySlug } from '@/data/comparisons';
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
    <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd data={jsonLd} />
      <Breadcrumbs
        items={[
          { label: 'Comparisons', href: '/compare/n8n-vs-make' },
          { label: `${entry.toolA.name} vs ${entry.toolB.name}`, href: sourcePage },
        ]}
      />
      <AffiliateDisclosureBanner />

      <header className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
          {entry.eyebrow}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-neutral-950 sm:text-4xl">
          {entry.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-neutral-600">{entry.summary}</p>
        <AuthorByline updatedAt={entry.updatedAt} category="Head-to-Head Benchmark" />
      </header>

      {/* Editorial Verdict Callout */}
      <section className="mt-8 rounded-lg border border-neutral-200 border-l-4 border-l-emerald-700 bg-white p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-700">
              Verdict
            </p>
            <h2 className="mt-1 text-base font-semibold text-neutral-950">
              {entry.verdictTitle}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{entry.verdictBody}</p>
          </div>
          <div className="shrink-0">
            <AffiliateButton
              toolSlug={entry.recommendedToolSlug}
              label={entry.recommendedCtaLabel}
              sourcePage={sourcePage}
              placement="comparison_verdict_cta"
              variant="emerald"
            />
          </div>
        </div>
      </section>

      {/* Side-by-Side Comparison Table */}
      <section className="mt-12">
        <h2 className="mb-4 text-xl font-semibold tracking-tight text-neutral-950">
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
        <section className="mt-10 rounded-lg border border-neutral-200 bg-white p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-blue-700">
                Interactive Cost Model
              </p>
              <h2 className="mt-1 text-base font-semibold text-neutral-950">
                {entry.relatedCalculator.label}
              </h2>
              <p className="mt-1 text-sm text-neutral-600">
                {entry.relatedCalculator.description}
              </p>
            </div>
            <Link
              href={entry.relatedCalculator.href}
              className="group inline-flex shrink-0 items-center gap-1.5 rounded-md bg-neutral-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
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
      <section className="mt-12 grid divide-y divide-neutral-200 overflow-hidden rounded-lg border border-neutral-200 bg-white md:grid-cols-2 md:divide-x md:divide-y-0">
        <div className="flex flex-col justify-between p-6">
          <div>
            <h2 className="text-base font-semibold text-neutral-950">
              Choose {entry.toolA.name} if...
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-600">
              {entry.chooseToolA.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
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
            <h2 className="text-base font-semibold text-neutral-950">
              Choose {entry.toolB.name} if...
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-600">
              {entry.chooseToolB.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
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
      <section className="mt-14 max-w-3xl space-y-8">
        {entry.deepDiveSections.map((section) => (
          <div key={section.heading}>
            <h2 className="text-xl font-semibold tracking-tight text-neutral-950">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-3.5 text-sm leading-relaxed text-neutral-700 sm:text-base">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* FAQs */}
      <section className="mt-14 border-t border-neutral-200 pt-10">
        <h2 className="text-xl font-semibold tracking-tight text-neutral-950">
          Frequently Asked Questions
        </h2>
        <div className="mt-4 divide-y divide-neutral-200">
          {entry.faqs.map((faq) => (
            <div key={faq.question} className="py-5">
              <h3 className="text-sm font-semibold text-neutral-950 sm:text-base">
                {faq.question}
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-neutral-600">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      <RelatedClusterLinks links={clusterLinks} />
    </article>
  );
}
