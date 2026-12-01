import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CheckCircle2, Clock, Layers } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { JsonLd } from '@/components/JsonLd';
import { JsonTemplateDownload } from '@/components/JsonTemplateDownload';
import { getTemplateBySlug, templates } from '@/data/templates';
import { getSiteUrl, SITE_NAME } from '@/lib/site';

interface TemplatePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return templates.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: TemplatePageProps): Promise<Metadata> {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);
  if (!template) {
    return { title: 'Template Not Found' };
  }

  return {
    title: template.metaTitle,
    description: template.metaDescription,
    alternates: {
      canonical: `/templates/${template.slug}`,
    },
  };
}

export default async function WorkflowTemplatePage({ params }: TemplatePageProps) {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);

  if (!template) {
    notFound();
  }

  const sourcePage = `/templates/${template.slug}`;
  const pageUrl = `${getSiteUrl()}${sourcePage}`;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: template.title,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: template.platform,
      url: pageUrl,
      publisher: { '@type': 'Organization', name: SITE_NAME },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      description: template.summary,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: template.faqs.map((faq) => ({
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
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 font-semibold text-emerald-700">
            {template.eyebrow}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-500">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />~{template.estimatedSetupMinutes} min
            setup
          </span>
          <span className="text-slate-400">·</span>
          <span className="text-slate-500">Updated {template.updatedAt}</span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {template.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">{template.summary}</p>
      </header>

      {/* Downloadable JSON Card */}
      <section className="mt-8">
        <JsonTemplateDownload
          fileName={template.fileName}
          platform={template.platform}
          jsonPayload={template.jsonPayload}
        />
      </section>

      {/* Required Tools Stack with Affiliate CTAs */}
      <section className="mt-10">
        <div className="flex items-center gap-2 text-blue-700">
          <Layers className="h-5 w-5" aria-hidden="true" />
          <h2 className="text-xl font-bold text-slate-900">
            Recommended Tools to Run This Workflow
          </h2>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {template.requiredTools.map((tool, index) => (
            <div
              key={tool.toolSlug}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-bold text-slate-900">{tool.name}</h3>
                  {tool.badge ? (
                    <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      {tool.badge}
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{tool.role}</p>
              </div>
              <div className="mt-5">
                <AffiliateButton
                  toolSlug={tool.toolSlug}
                  label={tool.ctaLabel}
                  sourcePage={sourcePage}
                  placement={`template_tool_${tool.toolSlug}`}
                  variant={index === 0 ? 'primary' : 'secondary'}
                  size="sm"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture Breakdown */}
      <section className="mt-12 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
          <h2 className="text-lg font-bold text-slate-900">How the Workflow Runs</h2>
          <div className="mt-4 space-y-4">
            {template.workflowSteps.map((node) => (
              <div key={node.step} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-bold text-slate-900">{node.step}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{node.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Step-by-Step Import Instructions</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-slate-700">
            {template.setupInstructions.map((instruction) => (
              <li key={instruction}>{instruction}</li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQs */}
      <section className="mt-12 border-t border-slate-200 pt-10">
        <h2 className="text-xl font-bold text-slate-900">Frequently Asked Questions</h2>
        <div className="mt-5 space-y-4">
          {template.faqs.map((faq) => (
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
