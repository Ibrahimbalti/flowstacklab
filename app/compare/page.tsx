import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { PageContentSections } from '@/components/PageContentSections';
import { Band, HeroAnswer, PageHero } from '@/components/PageParts';
import { CompareHubClient, type CompareHubCard } from '@/components/CompareHubClient';
import { JsonLd } from '@/components/JsonLd';
import { comparisons } from '@/data/comparisons';
import { getSiteUrl, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = pageMetadata('/compare', {
  title: 'Compare AI Workflow, VPS, Cold Email & CRM Tools Side by Side',
  description:
    'Interactive 2-tool stack picker and head-to-head pricing benchmarks across n8n, Make.com, Zapier, Hostinger VPS, DigitalOcean, Instantly.ai, Smartlead, and GoHighLevel.',
});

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
    toolASlug: c.toolA.slug,
    toolBSlug: c.toolB.slug,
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
    <div>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[{ label: 'Comparisons', href: '/compare' }]}
        pill="Index verified 2026-12-02 · Rankings cannot be bought"
        title={
          <>
            Compare AI automation &amp; agency stacks{' '}
            <span className="text-[#B83900]">side by side.</span>
          </>
        }
        links={[]}
      >
        <HeroAnswer>
          Pick any two platforms below for an instant unit-economics breakdown, or browse our deep
          head-to-head specification benchmarks.
        </HeroAnswer>
      </PageHero>

      <CompareHubClient cards={cards} />

      <Band tone="white">
        <PageContentSections route="/compare" variant="cards" />
      </Band>
    </div>
  );
}
