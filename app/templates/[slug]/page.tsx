import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { PageContentSections } from '@/components/PageContentSections';
import { notFound } from 'next/navigation';
import { Download } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';
import { ArticleShareBar } from '@/components/ArticleShareBar';
import { AuthorBioCard } from '@/components/AuthorBioCard';
import { AuthorByline } from '@/components/AuthorByline';
import { Band, FaqList, PageHero } from '@/components/PageParts';
import { SectionHeading } from '@/components/SectionHeading';
import { ToolLogoBadge } from '@/components/ToolLogoBadge';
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

  return pageMetadata(`/templates/${template.slug}`, {
    title: template.metaTitle,
    description: template.metaDescription,
  });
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

  const switcher = templates.map((item) => ({
    href: `/templates/${item.slug}`,
    label: TEMPLATE_SHORT_TITLES[item.slug] || item.title,
  }));
  const facts = [
    { label: 'Platform', value: template.platform },
    { label: 'Setup time', value: `About ${template.estimatedSetupMinutes} min` },
    { label: 'Workflow steps', value: String(template.workflowSteps.length) },
    { label: 'Price', value: 'Free' },
  ];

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
    <article>
      <ReadingProgressBar />
      <JsonLd data={jsonLd} />

      <PageHero
        crumbs={[
          { label: 'Templates', href: '/templates' },
          { label: shortTitle, href: sourcePage },
        ]}
        pill={`${template.platform} blueprint`}
        title={template.title}
        current={sourcePage}
        links={switcher}
        linksLabel="Templates"
      >
        <p className="aeo-direct-answer mt-4 text-[18px] leading-[28px] text-[#36302E]">
          {template.summary}
        </p>
        <div className="[&>div]:justify-center">
          <AuthorByline
            updatedAt={template.updatedAt}
            category={`${template.platform} JSON Template`}
            readTimeMinutes={4}
          />
          <ArticleShareBar title={template.title} url={pageUrl} />
        </div>
        <a
          href="#download"
          className="mt-6 inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#FF4F00] px-6 text-[15px] font-medium text-white transition-colors hover:bg-[#E04500]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Get the JSON
        </a>
      </PageHero>

      <div className="container-xl py-10 lg:py-14">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[16px] border border-[#E4DFD9] bg-[#E4DFD9] lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-white p-5 text-center">
              <dt className="text-[12px] text-[#6F6663]">{fact.label}</dt>
              <dd className="mt-1 text-[20px] font-semibold text-[#201515]">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-6 rounded-[16px] bg-[#201515] p-6 sm:p-10">
          <h2 className="text-center text-[24px] font-semibold tracking-[-0.025em] text-white">
            How the workflow runs
          </h2>
          <ol
            className={`mt-8 grid gap-4 md:grid-cols-2 ${
              template.workflowSteps.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
            }`}
          >
            {template.workflowSteps.map((node, i) => (
              <li key={node.step} className="rounded-[12px] border border-white/15 bg-white/5 p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF4F00] font-mono text-[14px] font-semibold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-[16px] font-semibold text-white">
                  {node.step.replace(/^\d+\.\s*/, '')}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/75">{node.detail}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <Band tone="sand">
        <SectionHeading
          pill="Download"
          title="Get the workflow file"
          text="Copy or download the JSON, then import it into your own workspace."
        />
        <div
          id="download"
          className="mx-auto mt-8 max-w-6xl scroll-mt-24 [&>div]:rounded-[16px] [&>div]:shadow-lg"
        >
          <JsonTemplateDownload
            fileName={template.fileName}
            platform={template.platform}
            jsonPayload={template.jsonPayload}
          />
        </div>
      </Band>

      <Band tone="cream">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-12">
          <section className="rounded-[16px] border border-[#E4DFD9] bg-white p-6 sm:p-8 lg:col-span-7">
            <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-[#201515]">
              Import and setup steps
            </h2>
            <ol className="mt-6 space-y-5">
              {template.setupInstructions.map((instruction, i) => (
                <li key={instruction} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFE4D6] font-mono text-[13px] font-semibold text-[#B83900]">
                    {i + 1}
                  </span>
                  <p className="min-w-0 pt-1 text-[15px] leading-relaxed break-words text-[#36302E]">
                    {/* Text between backticks is a file or variable name. */}
                    {instruction.split('`').map((part, j) =>
                      j % 2 ? (
                        <code key={j} className="rounded bg-[#F7F5F2] px-1.5 py-0.5 font-mono text-[13px]">
                          {part}
                        </code>
                      ) : (
                        part
                      )
                    )}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-4 lg:col-span-5">
            <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-[#201515]">
              Tools this workflow uses
            </h2>
            {template.requiredTools.map((tool, index) => (
              <div key={tool.toolSlug} className="rounded-[16px] border border-[#E4DFD9] bg-white p-5">
                <div className="flex items-center gap-3">
                  <ToolLogoBadge slug={tool.toolSlug} />
                  <div>
                    <h3 className="text-[16px] font-semibold text-[#201515]">{tool.name}</h3>
                    {tool.badge ? (
                      <p className="text-[12px] font-semibold text-[#B83900]">{tool.badge}</p>
                    ) : null}
                  </div>
                </div>
                <p className="mt-3 mb-4 text-[14px] leading-relaxed text-[#36302E]">{tool.role}</p>
                <AffiliateButton
                  toolSlug={tool.toolSlug}
                  label={tool.ctaLabel}
                  sourcePage={sourcePage}
                  placement={`template_tool_${tool.toolSlug}`}
                  variant={index === 0 ? 'primary' : 'secondary'}
                  size="sm"
                  fullWidth
                />
              </div>
            ))}
          </section>
        </div>
      </Band>

      <Band tone="white">
        <PageContentSections route={sourcePage} variant="cards" />
        <div className="mx-auto max-w-6xl">
          <SourceCitations sources={sources} verifiedDate={template.updatedAt} />
        </div>
      </Band>

      <Band tone="sand">
        <SectionHeading pill="FAQ" title="Frequently Asked Questions" />
        <FaqList faqs={template.faqs} />
        <div className="mx-auto max-w-6xl">
          <AuthorBioCard
            mentionedTools={template.requiredTools.map((t) => ({ name: t.name, slug: t.toolSlug }))}
          />
        </div>
      </Band>

      <Band tone="cream">
        <RelatedClusterLinks links={clusterLinks} />
      </Band>
    </article>
  );
}
