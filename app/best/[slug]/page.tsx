import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Check, Minus } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { AuthorByline } from '@/components/AuthorByline';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { RelatedClusterLinks } from '@/components/RelatedClusterLinks';
import {
  getClusterLinksForRoute,
  getRouteLastModified,
  GUIDE_SHORT_TITLES,
} from '@/data/clusters';
import { getGuideBySlug, guides } from '@/data/guides';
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
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}${sourcePage}`;
  const lastModifiedIso = getRouteLastModified(sourcePage);
  const clusterLinks = getClusterLinksForRoute(sourcePage);
  const shortTitle = GUIDE_SHORT_TITLES[guide.slug] || guide.title;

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
    <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd data={jsonLd} />
      <Breadcrumbs
        items={[
          { label: 'Stack Guides', href: '/best/vps-to-self-host-n8n' },
          { label: shortTitle, href: sourcePage },
        ]}
      />
      <AffiliateDisclosureBanner />

      <header className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
          {guide.eyebrow}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-neutral-950 sm:text-4xl">
          {guide.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-neutral-600">{guide.intro}</p>
        <AuthorByline updatedAt={guide.updatedAt} category="Ranked Stack Guide" />
      </header>

      <section className="mt-8 rounded-lg border border-neutral-200 border-l-4 border-l-emerald-700 bg-white p-6">
        <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-700">
          Quick Verdict
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-neutral-700">{guide.quickVerdict}</p>
      </section>

      {/* Ranked Picks */}
      <section className="mt-12 space-y-5">
        <h2 className="text-xl font-semibold tracking-tight text-neutral-950">
          Ranked Recommendations
        </h2>

        {guide.picks.map((pick) => (
          <div
            key={pick.name}
            className={`rounded-lg border p-6 ${
              pick.rank === 1
                ? 'border-neutral-300 bg-white ring-1 ring-emerald-700/15'
                : 'border-neutral-200 bg-white'
            }`}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-neutral-400">
                    0{pick.rank}
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight text-neutral-950">
                    {pick.name}
                  </h3>
                  <span className="rounded-xs border border-neutral-300 bg-[#FAF9F6] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-neutral-700">
                    {pick.badge}
                  </span>
                </div>
                <p className="mt-2 font-mono text-xs font-semibold text-blue-700 tabular-nums">
                  {pick.priceLabel}
                </p>
                <p className="mt-1 text-xs text-neutral-500">{pick.specs}</p>
                <p className="mt-2 text-sm text-neutral-700">
                  <strong className="font-semibold text-neutral-950">Best for:</strong>{' '}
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

            <div className="mt-5 grid gap-5 border-t border-neutral-200 pt-5 md:grid-cols-2">
              <div>
                <h4 className="font-mono text-[11px] font-medium uppercase tracking-wider text-emerald-700">
                  Strengths
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-neutral-600">
                  {pick.pros.map((pro) => (
                    <li key={pro} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-500">
                  Tradeoffs
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-neutral-600">
                  {pick.cons.map((con) => (
                    <li key={con} className="flex items-start gap-2">
                      <Minus
                        className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400"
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
      <section className="mt-12 rounded-lg border border-neutral-200 bg-white p-6 sm:p-8">
        <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
          Deployment Playbook
        </p>
        <h2 className="mt-1 text-xl font-semibold tracking-tight text-neutral-950">
          {guide.setupStepsTitle}
        </h2>

        <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-neutral-700">
          {guide.setupSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>

        {guide.codeSnippet ? (
          <div className="mt-6">
            {guide.codeSnippetTitle ? (
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                {guide.codeSnippetTitle}
              </p>
            ) : null}
            <pre className="overflow-x-auto rounded-md bg-neutral-950 p-4 font-mono text-xs leading-relaxed text-neutral-200">
              <code>{guide.codeSnippet}</code>
            </pre>
          </div>
        ) : null}
      </section>

      {/* FAQs */}
      <section className="mt-14 border-t border-neutral-200 pt-10">
        <h2 className="text-xl font-semibold tracking-tight text-neutral-950">
          Frequently Asked Questions
        </h2>
        <div className="mt-4 divide-y divide-neutral-200">
          {guide.faqs.map((faq) => (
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
