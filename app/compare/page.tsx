import type { Metadata } from 'next';
import { PageContentSections } from '@/components/PageContentSections';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CompareHubClient, type CompareHubCard } from '@/components/CompareHubClient';
import { JsonLd } from '@/components/JsonLd';
import { comparisons } from '@/data/comparisons';
import { getSiteUrl, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Compare AI Workflow, VPS, Cold Email & CRM Tools Side by Side',
  description:
    'Interactive 2-tool stack picker and head-to-head pricing benchmarks across n8n, Make.com, Zapier, Hostinger VPS, DigitalOcean, Instantly.ai, Smartlead, and GoHighLevel.',
  alternates: {
    canonical: '/compare',
  },
};

function mapComparisonCategory(slug: string): string {
  if (slug.includes('vps') || slug.includes('digitalocean')) return 'VPS Hosting';
  if (slug.includes('instantly') || slug.includes('smartlead')) return 'B2B Outbound';
  if (slug.includes('gohighlevel') || slug.includes('hubspot')) return 'Agency CRM';
  return 'Workflow Engines';
}

export default function CompareHubPage() {
  const siteUrl = getSiteUrl();
  const cards: CompareHubCard[] = comparisons.map((c) => ({
    slug: c.slug,
    eyebrow: c.eyebrow,
    category: mapComparisonCategory(c.slug),
    title: c.title,
    pairLabel: `${c.toolA.name} vs ${c.toolB.name}`,
    summary: c.summary,
    updatedAt: c.updatedAt,
  }));

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${SITE_NAME} Platform Comparisons Hub`,
      url: `${siteUrl}/compare`,
      description:
        'Side-by-side pricing and technical benchmarks for AI workflow automation, VPS self-hosting, cold email, and agency CRM platforms.',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: cards.map((card, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: card.pairLabel,
          url: `${siteUrl}/compare/${card.slug}`,
        })),
      },
    },
  ];

  return (
    <div className="container-xl py-12 lg:py-16">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={[{ label: 'Comparisons', href: '/compare' }]} />
      <AffiliateDisclosureBanner />

      <header className="max-w-4xl">
        <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#6F6663]">
          INDEX VERIFIED 2026-12-02 &middot; RANKINGS CANNOT BE BOUGHT
        </p>
        <h1 className="mt-3 text-[36px] font-medium leading-[1.06] tracking-[-0.035em] text-[#201515] sm:text-[52px]">
          Compare AI automation &amp; agency stacks{' '}
          <span className="text-[#FF4F00]">side by side.</span>
        </h1>
        <p className="mt-4 max-w-[660px] text-[18px] leading-[28px] text-[#36302E]">
          Pick any two platforms below for an instant unit-economics breakdown, or browse our deep
          head-to-head specification benchmarks.
        </p>
      </header>

      <div className="mt-10">
        <CompareHubClient cards={cards} />
      </div>

      <PageContentSections route="/compare" />
    </div>
  );
}
