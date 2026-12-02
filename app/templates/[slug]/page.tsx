import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { AuthorByline } from '@/components/AuthorByline';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { JsonTemplateDownload } from '@/components/JsonTemplateDownload';
import { RelatedClusterLinks } from '@/components/RelatedClusterLinks';
import {
  getClusterLinksForRoute,
  getRouteLastModified,
  TEMPLATE_SHORT_TITLES,
} from '@/data/clusters';
import { getTemplateBySlug, templates } from '@/data/templates';
import { getSiteUrl, SITE_AUTHOR, SITE_NAME } from '@/lib/site';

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
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}${sourcePage}`;
  const lastModifiedIso = getRouteLastModified(sourcePage);
  const clusterLinks = getClusterLinksForRoute(sourcePage);
  const shortTitle = TEMPLATE_SHORT_TITLES[template.slug] || template.title;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: template.title,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: template.platform,
      url: pageUrl,
      image: `${siteUrl}/opengraph-image`,
      datePublished: lastModifiedIso,
      dateModified: lastModifiedIso,
      author: { '@type': 'Person', name: SITE_AUTHOR.name, url: `${siteUrl}/about` },
      publisher: { '@type': 'Organization', name: SITE_NAME, url: siteUrl },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      description: template.summary,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: `How to import and run ${template.fileName}`,
      totalTime: `PT${template.estimatedSetupMinutes}M`,
      step: template.setupInstructions.map((instruction, idx) => ({
        '@type': 'HowToStep',
        position: idx + 1,
        text: instruction,
      })),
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
      <Breadcrumbs
        items={[
          { label: 'JSON Templates', href: '/templates/whatsapp-appointment-reminder-n8n' },
          { label: shortTitle, href: sourcePage },
        ]}
      />
      <AffiliateDisclosureBanner />

      <header className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
          {template.platform} Blueprint &middot; ~{template.estimatedSetupMinutes} min setup
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-neutral-950 sm:text-4xl">
          {template.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-neutral-600">{template.summary}</p>
        <AuthorByline updatedAt={template.updatedAt} category={`${template.platform} JSON Template`} />
      </header>

      {/* Downloadable JSON Card */}
      <section className="mt-8">
        <JsonTemplateDownload
          fileName={template.fileName}
          platform={template.platform}
          jsonPayload={template.jsonPayload}
        />
      </section>

      {/* Required Tools Stack */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight text-neutral-950">
          Required Stack to Run This Workflow
        </h2>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {template.requiredTools.map((tool, index) => (
            <div
              key={tool.toolSlug}
              className="flex flex-col justify-between rounded-lg border border-neutral-200 bg-white p-5"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-semibold text-neutral-950">{tool.name}</h3>
                  {tool.badge ? (
                    <span className="rounded-xs border border-neutral-300 bg-[#FAF9F6] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-neutral-700">
                      {tool.badge}
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{tool.role}</p>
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

      {/* Architecture Breakdown + Import Guide */}
      <section className="mt-12 grid divide-y divide-neutral-200 overflow-hidden rounded-lg border border-neutral-200 bg-white lg:grid-cols-2 lg:divide-x lg:divide-y-0">
        <div className="p-6">
          <h2 className="text-base font-semibold text-neutral-950">Workflow Architecture</h2>
          <div className="mt-4 space-y-4">
            {template.workflowSteps.map((node) => (
              <div key={node.step} className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-neutral-950">{node.step}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-neutral-600">{node.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6">
          <h2 className="text-base font-semibold text-neutral-950">Import &amp; Setup Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-neutral-700">
            {template.setupInstructions.map((instruction) => (
              <li key={instruction}>{instruction}</li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQs */}
      <section className="mt-14 border-t border-neutral-200 pt-10">
        <h2 className="text-xl font-semibold tracking-tight text-neutral-950">
          Frequently Asked Questions
        </h2>
        <div className="mt-4 divide-y divide-neutral-200">
          {template.faqs.map((faq) => (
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
