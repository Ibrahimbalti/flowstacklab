import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { PageContentSections } from '@/components/PageContentSections';
import Link from 'next/link';
import { ArrowDown, Clock, Download } from 'lucide-react';
import { Band, BenchmarkTable, HeroAnswer, PageHero } from '@/components/PageParts';
import { SectionHeading } from '@/components/SectionHeading';
import { ToolLogoBadge } from '@/components/ToolLogoBadge';
import { JsonLd } from '@/components/JsonLd';
import { TEMPLATE_SHORT_TITLES } from '@/data/clusters';
import { templates } from '@/data/templates';
import { getSiteUrl, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = pageMetadata('/templates', {
  title: 'Free n8n & Make.com JSON Workflow Templates (Import-Ready)',
  description:
    'Download free, import-ready n8n and Make.com JSON workflow blueprints — WhatsApp appointment reminders and AI lead qualification — with setup steps and zero lock-in.',
});

export default function TemplatesHubPage() {
  const siteUrl = getSiteUrl();

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${SITE_NAME} Free Workflow Templates`,
      url: `${siteUrl}/templates`,
      description:
        'Free downloadable n8n and Make.com JSON workflow templates with setup instructions.',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: templates.map((tpl, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: tpl.title,
          url: `${siteUrl}/templates/${tpl.slug}`,
        })),
      },
    },
  ];

  return (
    <div>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[{ label: 'Templates', href: '/templates' }]}
        pill="Free workflow templates"
        title="Import-ready JSON blueprints. Zero lock-in."
        links={[]}
      >
        <HeroAnswer>
          Free n8n and Make.com workflows you can download, import and wire up with your own
          accounts, each with the tools and setup steps it needs.
        </HeroAnswer>
      </PageHero>

      <div className="container-xl py-12 lg:py-16">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
          {templates.map((tpl) => (
            <article
              key={tpl.slug}
              className="flex flex-col overflow-hidden rounded-[16px] border border-[#E4DFD9] bg-white shadow-lg"
            >
              {/* The workflow, step by step */}
              <div className="bg-[#201515] p-6 sm:p-8">
                <p className="text-[12px] font-semibold text-[#FF8A4C]">{tpl.platform} workflow</p>
                <ol className="mt-4">
                  {tpl.workflowSteps.map((node, i) => (
                    <li key={node.step}>
                      {i > 0 ? (
                        <ArrowDown className="mx-auto my-1 h-4 w-4 text-white/40" aria-hidden="true" />
                      ) : null}
                      <p className="rounded-[10px] border border-white/15 bg-white/10 px-4 py-2.5 text-center text-[13px] font-medium text-white">
                        {node.step}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <p className="flex items-center gap-1.5 text-[13px] text-[#6F6663]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  About {tpl.estimatedSetupMinutes} minutes to set up
                </p>
                <h2 className="mt-3 text-[22px] font-semibold leading-snug tracking-[-0.02em] text-[#201515]">
                  <Link href={`/templates/${tpl.slug}`} className="hover:text-[#B83900]">
                    {tpl.title}
                  </Link>
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#36302E]">{tpl.summary}</p>
                <ul className="mt-5 mb-6 flex flex-wrap gap-2">
                  {tpl.requiredTools.map((tool) => (
                    <li
                      key={tool.toolSlug}
                      className="inline-flex items-center gap-2 rounded-full border border-[#E4DFD9] py-1 pr-3 pl-1 text-[12px] font-medium text-[#201515]"
                    >
                      <ToolLogoBadge slug={tool.toolSlug} size="sm" />
                      {tool.name}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/templates/${tpl.slug}`}
                  className="mt-auto inline-flex h-12 items-center justify-center gap-2 rounded-[4px] bg-[#FF4F00] px-5 text-[15px] font-medium text-white transition-colors hover:bg-[#E04500]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  View and download
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Band tone="sand">
        <SectionHeading pill="At a glance" title="Compare the templates" />
        <div className="mx-auto max-w-6xl">
          <BenchmarkTable
            caption="Free workflow templates compared by platform, setup time and connected tools"
            columns={['Template', 'Platform', 'Setup time', 'Steps', 'Connects to']}
            highlight={1}
            rows={templates.map((tpl) => [
              TEMPLATE_SHORT_TITLES[tpl.slug] || tpl.title,
              tpl.platform,
              `~${tpl.estimatedSetupMinutes} min`,
              String(tpl.workflowSteps.length),
              tpl.requiredTools.map((tool) => tool.name).join(', '),
            ])}
          />
        </div>
      </Band>

      <Band tone="white">
        <PageContentSections route="/templates" variant="cards" />
      </Band>
    </div>
  );
}
