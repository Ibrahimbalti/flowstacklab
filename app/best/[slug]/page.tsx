import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CheckCircle2, MinusCircle, Terminal } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { JsonLd } from '@/components/JsonLd';
import { getGuideBySlug, guides } from '@/data/guides';
import { getSiteUrl } from '@/lib/site';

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

  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: {
      canonical: `/best/${guide.slug}`,
    },
  };
}

export default async function BestGuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const sourcePage = `/best/${guide.slug}`;
  const pageUrl = `${getSiteUrl()}${sourcePage}`;
  const jsonLd = [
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
    <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd data={jsonLd} />
      <AffiliateDisclosureBanner />

      <header className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 font-semibold text-emerald-700">
            {guide.eyebrow}
          </span>
          <span className="text-slate-500">Updated {guide.updatedAt}</span>
        </div>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {guide.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">{guide.intro}</p>
      </header>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
          Quick Verdict
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">{guide.quickVerdict}</p>
      </section>

      {/* Ranked Picks */}
      <section className="mt-10 space-y-6">
        <h2 className="text-xl font-bold text-slate-900">Top Ranked Recommendations</h2>

        {guide.picks.map((pick) => (
          <div
            key={pick.name}
            className={`rounded-2xl border p-6 ${
              pick.rank === 1
                ? 'border-emerald-300 bg-emerald-50/15 shadow-xs ring-1 ring-emerald-200'
                : 'border-slate-200 bg-white'
            }`}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                    {pick.rank}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">{pick.name}</h3>
                  <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    {pick.badge}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-blue-700">{pick.priceLabel}</p>
                <p className="mt-1 text-xs text-slate-500">{pick.specs}</p>
                <p className="mt-2 text-sm text-slate-700">
                  <strong className="text-slate-900">Best for:</strong> {pick.bestFor}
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

            <div className="mt-5 grid gap-4 border-t border-slate-200/80 pt-5 md:grid-cols-2">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  Strengths
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-600">
                  {pick.pros.map((pro) => (
                    <li key={pro} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Tradeoffs
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-600">
                  {pick.cons.map((con) => (
                    <li key={con} className="flex items-start gap-2">
                      <MinusCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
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
      <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-2 text-blue-700">
          <Terminal className="h-5 w-5" aria-hidden="true" />
          <h2 className="text-xl font-bold text-slate-900">{guide.setupStepsTitle}</h2>
        </div>

        <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700">
          {guide.setupSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>

        {guide.codeSnippet ? (
          <div className="mt-6">
            {guide.codeSnippetTitle ? (
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                {guide.codeSnippetTitle}
              </p>
            ) : null}
            <pre className="overflow-x-auto rounded-xl bg-slate-900 p-4 text-xs leading-relaxed text-slate-100">
              <code>{guide.codeSnippet}</code>
            </pre>
          </div>
        ) : null}
      </section>

      {/* FAQs */}
      <section className="mt-12 border-t border-slate-200 pt-10">
        <h2 className="text-xl font-bold text-slate-900">Frequently Asked Questions</h2>
        <div className="mt-5 space-y-4">
          {guide.faqs.map((faq) => (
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
