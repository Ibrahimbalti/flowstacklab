import type { Metadata } from 'next';
import { PageContentSections } from '@/components/PageContentSections';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { ArticleShareBar } from '@/components/ArticleShareBar';
import { AuthorBioCard } from '@/components/AuthorBioCard';
import { AuthorByline } from '@/components/AuthorByline';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { JsonTemplateDownload } from '@/components/JsonTemplateDownload';
import { ReadingProgressBar } from '@/components/ReadingProgressBar';
import { RelatedClusterLinks } from '@/components/RelatedClusterLinks';
import { SourceCitations } from '@/components/SourceCitations';
import {
  getClusterLinksForRoute,
  getRouteLastModified,
  TEMPLATE_SHORT_TITLES,
} from '@/data/clusters';
import { getPrimarySourcesBySlugs } from '@/data/sources';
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
  const sources = getPrimarySourcesBySlugs(template.requiredTools.map((t) => t.toolSlug));

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: template.title,
      url: pageUrl,
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.aeo-direct-answer'],
      },
    },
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
    <article className="container-xl py-12 lg:py-16">
      <ReadingProgressBar />
      <JsonLd data={jsonLd} />
      <Breadcrumbs
        items={[
          { label: 'Templates', href: '/templates/whatsapp-appointment-reminder-n8n' },
          { label: shortTitle, href: sourcePage },
        ]}
      />
      <AffiliateDisclosureBanner />

      <header className="max-w-4xl">
        <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#6F6663]">
          {template.platform} BLUEPRINT &middot; ~{template.estimatedSetupMinutes} MIN SETUP
        </p>
        <h1 className="mt-3 text-[36px] font-medium leading-[1.06] tracking-[-0.035em] text-[#201515] sm:text-[52px]">
          {template.title}
        </h1>
        <p className="aeo-direct-answer mt-4 max-w-[660px] text-[18px] leading-[28px] text-[#36302E]">
          {template.summary}
        </p>
        <AuthorByline
          updatedAt={template.updatedAt}
          category={`${template.platform} JSON Template`}
          readTimeMinutes={4}
        />
        <ArticleShareBar title={template.title} url={pageUrl} />
      </header>

      <hr className="mt-8 border-t border-[#201515]" />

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
        <h2 className="text-[26px] font-medium tracking-[-0.025em] text-[#201515]">
          Required Stack to Run This Workflow
        </h2>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {template.requiredTools.map((tool, index) => (
            <div
              key={tool.toolSlug}
              className="flex flex-col justify-between rounded-[4px] border border-[#E4DFD9] bg-white p-6"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[17px] font-semibold text-[#201515]">{tool.name}</h3>
                  {tool.badge ? (
                    <span className="rounded-[4px] bg-[#FFF3ED] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#FF4F00]">
                      {tool.badge}
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-[14px] leading-relaxed text-[#36302E]">{tool.role}</p>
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
      <section className="mt-12 grid divide-y divide-[#E4DFD9] overflow-hidden rounded-[4px] border border-[#E4DFD9] bg-white lg:grid-cols-2 lg:divide-x lg:divide-y-0">
        <div className="p-6">
          <h2 className="text-[18px] font-semibold text-[#201515]">Workflow Architecture</h2>
          <div className="mt-4 space-y-4">
            {template.workflowSteps.map((node) => (
              <div key={node.step} className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4F00]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[14px] font-semibold text-[#201515]">{node.step}</p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-[#36302E]">{node.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#F7F5F2] p-6">
          <h2 className="text-[18px] font-semibold text-[#201515]">Import &amp; Setup Steps</h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-[14px] leading-relaxed text-[#36302E]">
            {template.setupInstructions.map((instruction) => (
              <li key={instruction}>{instruction}</li>
            ))}
          </ol>
        </div>
      </section>

      <SourceCitations sources={sources} verifiedDate={template.updatedAt} />

      {/* FAQs */}
      <section className="mt-14 border-t border-[#E4DFD9] pt-12">
        <h2 className="text-[26px] font-medium tracking-[-0.025em] text-[#201515]">
          Frequently Asked Questions
        </h2>
        <div className="mt-4 divide-y divide-[#E4DFD9]">
          {template.faqs.map((faq) => (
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
        mentionedTools={template.requiredTools.map((t) => ({ name: t.name, slug: t.toolSlug }))}
      />

      <PageContentSections route={sourcePage} />
      <RelatedClusterLinks links={clusterLinks} />
    </article>
  );
}
