import type { Metadata } from 'next';
import { PageContentSections } from '@/components/PageContentSections';
import Link from 'next/link';
import { Download } from 'lucide-react';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { templates } from '@/data/templates';
import { getSiteUrl, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Free n8n & Make.com JSON Workflow Templates (Import-Ready)',
  description:
    'Download free, import-ready n8n and Make.com JSON workflow blueprints — WhatsApp appointment reminders and AI lead qualification — with setup steps and zero lock-in.',
  alternates: {
    canonical: '/templates',
  },
};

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
    <div className="container-xl py-12 lg:py-16">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={[{ label: 'Templates', href: '/templates' }]} />
      <AffiliateDisclosureBanner />

      <header className="max-w-3xl">
        <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#6F6663]">
          Free Workflow Templates
        </p>
        <h1 className="mt-3 text-[36px] font-medium leading-[1.06] tracking-[-0.035em] text-[#201515] sm:text-[52px]">
          Import-ready JSON blueprints. Zero lock-in.
        </h1>
        <p className="mt-4 text-[18px] leading-[28px] text-[#36302E]">
          Production-tested n8n and Make.com workflows you can download, import, and wire up in
          minutes — each with the exact tools and setup steps it needs.
        </p>
      </header>

      <hr className="mt-8 border-t border-[#201515]" />

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {templates.map((tpl) => (
          <article
            key={tpl.slug}
            className="flex flex-col justify-between rounded-[4px] border border-[#E4DFD9] bg-[#FFFDF9] p-7 transition-colors hover:border-[#201515]"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6F6663]">
                <span className="text-[#201515]">{tpl.platform}</span>
                <span>~{tpl.estimatedSetupMinutes} min setup</span>
              </div>
              <h2 className="mt-3 text-[20px] font-semibold tracking-[-0.02em] text-[#201515]">
                <Link href={`/templates/${tpl.slug}`} className="hover:text-[#FF4F00]">
                  {tpl.title}
                </Link>
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#36302E]">{tpl.summary}</p>
            </div>

            <div className="mt-7 flex items-center justify-between gap-3 border-t border-[#E4DFD9] pt-4">
              <code className="truncate font-mono text-[12px] text-[#6F6663]">{tpl.fileName}</code>
              <Link
                href={`/templates/${tpl.slug}`}
                className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-[#FF4F00] hover:text-[#E04500]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download JSON</span>
              </Link>
            </div>
          </article>
        ))}
      </div>

      <PageContentSections route="/templates" />
    </div>
  );
}
