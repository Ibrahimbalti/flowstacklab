import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { PageContentSections } from '@/components/PageContentSections';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { HowWeTestBox } from '@/components/HowWeTestBox';
import { JsonLd } from '@/components/JsonLd';
import { ToolLogoBadge } from '@/components/ToolLogoBadge';
import { GUIDE_SHORT_TITLES } from '@/data/clusters';
import { comparisons } from '@/data/comparisons';
import { guides } from '@/data/guides';
import { templates } from '@/data/templates';
import { getSiteUrl, SITE_AUTHOR, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = pageMetadata('/best', {
  title: 'Best AI Automation Stacks, VPS Hosts & Voice APIs (2026 Guides)',
  description:
    'Hands-on ranked guides covering the best VPS to self-host n8n, AI voice APIs for WhatsApp & phone bots, under-$50 agency stacks, and B2B cold outreach tools.',
});

export default function BestGuidesHubPage() {
  const siteUrl = getSiteUrl();
  const featured = guides[0];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${SITE_NAME} Ranked Stack Guides`,
      url: `${siteUrl}/best`,
      description:
        'Hands-on ranked stack guides for self-hosting n8n, AI voice bots, small agency automation, and B2B cold outreach.',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: guides.map((g, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: g.title,
          url: `${siteUrl}/best/${g.slug}`,
        })),
      },
    },
  ];

  const featuredCards = [
    {
      category: 'Interactive Calculator',
      href: '/calculators/n8n-vs-make-pricing',
      title: 'n8n vs Make.com Monthly Pricing Calculator',
      excerpt:
        'Drag sliders for 1,000–500,000 workflow runs and steps to compare Make.com ops against n8n Cloud and Hostinger KVM VPS.',
      readTime: 'Interactive tool',
    },
    {
      category: 'Free n8n JSON',
      href: `/templates/${templates[0].slug}`,
      title: templates[0].title,
      excerpt: templates[0].summary,
      readTime: '4 min read',
    },
    {
      category: 'Head-to-Head',
      href: `/compare/${comparisons[0].slug}`,
      title: comparisons[0].title,
      excerpt: comparisons[0].summary,
      readTime: '6 min read',
    },
  ];

  return (
    <div className="container-xl py-12 lg:py-16">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={[{ label: 'Stack Guides', href: '/best' }]} />
      <AffiliateDisclosureBanner />

      {/* Zapier Blog Pattern 1: 2-Column Featured Spotlight */}
      <section className="grid items-center gap-10 border-b border-[#201515] pb-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#B83900]">
            {featured.eyebrow}
          </p>
          <h1 className="mt-3 text-[36px] font-medium leading-[1.06] tracking-[-0.035em] text-[#201515] sm:text-[50px]">
            <Link href={`/best/${featured.slug}`} className="hover:text-[#B83900]">
              {featured.title}
            </Link>
          </h1>
          <p className="mt-4 max-w-[600px] text-[18px] leading-[28px] text-[#36302E]">
            {featured.intro}
          </p>
          <p className="mt-5 text-[13px] text-[#6F6663]">
            By <span className="font-medium text-[#201515]">{SITE_AUTHOR.name}</span> &middot; 7
            min read &middot; Updated {featured.updatedAt}
          </p>
          <div className="mt-6">
            <Link
              href={`/best/${featured.slug}`}
              className="group inline-flex h-12 items-center gap-2 rounded-[4px] bg-[#FF4F00] px-6 text-[15px] font-medium text-white transition-colors hover:bg-[#E04500]"
            >
              <span>Read featured guide</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[12px] bg-gradient-to-br from-[#FFD6BF] via-[#FFEDE2] to-[#FFC8A8] p-4 sm:p-5">
            <div className="overflow-hidden rounded-[8px] border border-[#E4DFD9] bg-white">
              <div className="relative aspect-[16/9] w-full border-b border-[#E4DFD9]">
                <Image
                  src="/images/guide-vps-hosting.jpg"
                  alt="Self-hosted Linux VPS and Docker container architecture diagram"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <span className="absolute right-3 top-3 rounded-full bg-[#201515] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-white">
                  Featured Guide
                </span>
              </div>
              <ol className="divide-y divide-[#E4DFD9] px-5 py-2">
                {featured.picks.map((pick) => (
                  <li key={pick.name} className="flex items-center justify-between gap-2 py-2.5">
                    <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#201515]">
                      <ToolLogoBadge slug={pick.toolSlug} size="sm" />
                      <span>{pick.name}</span>
                    </span>
                    <span className="font-mono text-[11px] text-[#B83900]">{pick.badge}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Zapier Blog Pattern 2: 4-Column Text-Only Quick-Scan Strip */}
      <section className="border-b border-[#E4DFD9] py-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6663]">
          All Ranked Stack Guides
        </p>
        <div className="mt-5 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {guides.map((guide) => (
            <article key={guide.slug} className="group flex flex-col justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#B83900]">
                  {guide.eyebrow}
                </p>
                <h2 className="mt-2 text-[17px] font-semibold leading-snug tracking-[-0.015em] text-[#201515]">
                  <Link
                    href={`/best/${guide.slug}`}
                    className="transition-colors hover:text-[#B83900]"
                  >
                    {GUIDE_SHORT_TITLES[guide.slug] || guide.title}
                  </Link>
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-[#36302E]">
                  {guide.quickVerdict}
                </p>
              </div>
              <p className="mt-4 font-mono text-[11px] text-[#6F6663]">
                {guide.updatedAt} &nbsp;|&nbsp; 7 min read
              </p>
            </article>
          ))}
        </div>
      </section>

      <HowWeTestBox focusArea="ranked stack guides" />

      {/* Zapier Blog Pattern 3: 3-Column Rich Cross-Discovery Grid */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6663]">
              Recommended Companion Tools
            </p>
            <h2 className="mt-1 text-[28px] font-medium tracking-[-0.025em] text-[#201515]">
              Pair these guides with live calculators &amp; JSON blueprints
            </h2>
          </div>
          <Link
            href="/compare"
            className="inline-flex h-9 items-center rounded-[4px] border border-[#201515] px-4 text-[13px] font-medium text-[#201515] transition-colors hover:bg-[#F7F5F2]"
          >
            Browse all comparisons
          </Link>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {featuredCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group flex flex-col justify-between rounded-[4px] border border-[#E4DFD9] bg-white p-6 transition-colors hover:border-[#201515]"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#B83900]">
                  {card.category}
                </p>
                <h3 className="mt-2.5 text-[18px] font-semibold tracking-[-0.015em] text-[#201515] group-hover:text-[#B83900]">
                  {card.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#36302E]">{card.excerpt}</p>
              </div>
              <p className="mt-5 border-t border-[#E4DFD9] pt-3.5 font-mono text-[11px] text-[#6F6663]">
                By {SITE_AUTHOR.name} &middot; {card.readTime}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-16">
        <PageContentSections route="/best" variant="cards" fullWidth />
      </div>
    </div>
  );
}
