import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { ComparisonTable } from '@/components/ComparisonTable';
import { JsonLd } from '@/components/JsonLd';
import { comparisons, getComparisonBySlug } from '@/data/comparisons';
import { getSiteUrl } from '@/lib/site';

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
  const pageUrl = `${getSiteUrl()}${sourcePage}`;
  const jsonLd = [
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
      <AffiliateDisclosureBanner />

      <header className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-0.5 font-semibold text-blue-700">
            {entry.eyebrow}
          </span>
          <span className="text-slate-500">Updated {entry.updatedAt}</span>
        </div>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {entry.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">{entry.summary}</p>
      </header>

      {/* Quick Verdict Box */}
      <section className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-base font-bold text-emerald-950">{entry.verdictTitle}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-emerald-900">
              {entry.verdictBody}
            </p>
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
      <section className="mt-10">
        <h2 className="mb-4 text-xl font-bold text-slate-900">
          Side-by-Side Specs &amp; Pricing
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
        <section className="mt-10 rounded-2xl border border-blue-200 bg-blue-50/50 p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Interactive Cost Tool
              </p>
              <h2 className="mt-1 text-lg font-bold text-slate-900">
                {entry.relatedCalculator.label}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {entry.relatedCalculator.description}
              </p>
            </div>
            <Link
              href={entry.relatedCalculator.href}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Open Calculator
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      ) : null}

      {/* Who Should Choose What */}
      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Choose {entry.toolA.name} if...</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
            {entry.chooseToolA.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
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

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Choose {entry.toolB.name} if...</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
            {entry.chooseToolB.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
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
      <section className="mt-12 space-y-8">
        {entry.deepDiveSections.map((section) => (
          <div key={section.heading}>
            <h2 className="text-xl font-bold text-slate-900">{section.heading}</h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* FAQs */}
      <section className="mt-12 border-t border-slate-200 pt-10">
        <h2 className="text-xl font-bold text-slate-900">Frequently Asked Questions</h2>
        <div className="mt-5 space-y-4">
          {entry.faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-5"
            >
              <h3 className="text-sm font-bold text-slate-900 sm:text-base">{faq.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
