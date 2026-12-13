'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';
import { Band } from '@/components/PageParts';
import { SectionHeading } from '@/components/SectionHeading';
import { ToolLogoBadge } from '@/components/ToolLogoBadge';

interface ToolProfile {
  slug: string;
  name: string;
  category: 'Workflow Engines' | 'VPS Hosting' | 'B2B Outbound' | 'Agency CRM' | 'Voice AI';
  startingPrice: string;
  billingModel: string;
  selfHostable: string;
  bestFor: string;
  tradeoff: string;
  ctaLabel: string;
}

export interface CompareHubCard {
  slug: string;
  eyebrow: string;
  category: string;
  title: string;
  pairLabel: string;
  summary: string;
  updatedAt: string;
  toolASlug: string;
  toolBSlug: string;
}

const TOOL_PROFILES: ToolProfile[] = [
  {
    slug: 'n8n',
    name: 'n8n',
    category: 'Workflow Engines',
    startingPrice: '$20/mo Cloud (or $4.99/mo VPS)',
    billingModel: 'Per workflow execution (unlimited steps)',
    selfHostable: 'Yes — full Docker self-hosting',
    bestFor: 'Multi-step AI agents, loops & high-volume webhooks',
    tradeoff: 'Light JSON/HTTP learning curve',
    ctaLabel: 'Start with n8n',
  },
  {
    slug: 'make',
    name: 'Make.com',
    category: 'Workflow Engines',
    startingPrice: '$9/mo (10,000 ops)',
    billingModel: 'Per module operation',
    selfHostable: 'Cloud only',
    bestFor: 'Visual scenarios across 1,800+ native SaaS connectors',
    tradeoff: 'Costs multiply on 10+ step high-volume workflows',
    ctaLabel: 'Try Make.com Free',
  },
  {
    slug: 'zapier',
    name: 'Zapier',
    category: 'Workflow Engines',
    startingPrice: '$29.99/mo (750 tasks)',
    billingModel: 'Per task step',
    selfHostable: 'Cloud only',
    bestFor: 'Simple 2-step connectors across 7,000+ niche apps',
    tradeoff: 'Steepest per-1,000-task cost at agency volume',
    ctaLabel: 'Compare Zapier',
  },
  {
    slug: 'hostinger',
    name: 'Hostinger KVM VPS',
    category: 'VPS Hosting',
    startingPrice: '$4.99/mo (4 GB RAM, 50 GB NVMe)',
    billingModel: 'Flat monthly VPS hardware',
    selfHostable: 'Root Ubuntu 24.04 + Docker templates',
    bestFor: 'Lowest RAM-per-dollar n8n + Postgres self-hosting',
    tradeoff: 'Best pricing requires multi-month billing term',
    ctaLabel: 'View Hostinger KVM',
  },
  {
    slug: 'digitalocean',
    name: 'DigitalOcean Droplets',
    category: 'VPS Hosting',
    startingPrice: '$6/mo (1 GB) · $24/mo (4 GB)',
    billingModel: 'Hourly / flat monthly Droplets',
    selfHostable: 'Full Linux root + Managed Postgres/Redis',
    bestFor: 'Hourly staging servers & multi-worker queue mode',
    tradeoff: '4 GB tier costs ~4x more than Hostinger KVM 1',
    ctaLabel: 'Try DigitalOcean',
  },
  {
    slug: 'instantly',
    name: 'Instantly.ai',
    category: 'B2B Outbound',
    startingPrice: '$37/mo Growth · $97/mo Hypergrowth',
    billingModel: 'Monthly send volume (unlimited mailboxes)',
    selfHostable: 'Cloud SaaS',
    bestFor: 'Fast campaign launch, Unibox UX & built-in lead finder',
    tradeoff: 'Limited custom-domain client white-labeling',
    ctaLabel: 'Start with Instantly.ai',
  },
  {
    slug: 'smartlead',
    name: 'Smartlead',
    category: 'B2B Outbound',
    startingPrice: '$39/mo Basic · $94/mo Pro (150k)',
    billingModel: 'Monthly send volume (unlimited mailboxes)',
    selfHostable: 'Cloud SaaS',
    bestFor: 'Lead-gen agencies needing white-label client portals',
    tradeoff: 'Slightly steeper initial UI learning curve',
    ctaLabel: 'Compare Smartlead',
  },
  {
    slug: 'gohighlevel',
    name: 'GoHighLevel',
    category: 'Agency CRM',
    startingPrice: '$97/mo Starter · $297/mo Unlimited',
    billingModel: 'Flat monthly (unlimited sub-accounts on $297)',
    selfHostable: 'White-label SaaS on your domain',
    bestFor: 'SMB & local agencies reselling CRM + AI follow-up',
    tradeoff: 'Feature-dense; lighter enterprise BI attribution',
    ctaLabel: 'Try GoHighLevel',
  },
  {
    slug: 'hubspot',
    name: 'HubSpot CRM',
    category: 'Agency CRM',
    startingPrice: 'Free CRM · $800+/mo Marketing Pro',
    billingModel: 'Per-seat + marketing contact tiers',
    selfHostable: 'Cloud SaaS',
    bestFor: 'Mid-market B2B SaaS RevOps & multi-touch attribution',
    tradeoff: 'Steep cost cliff once marketing contacts scale',
    ctaLabel: 'Explore HubSpot',
  },
  {
    slug: 'elevenlabs',
    name: 'ElevenLabs',
    category: 'Voice AI',
    startingPrice: '$5/mo Starter · $22/mo Creator',
    billingModel: 'Monthly character / voice minute quota',
    selfHostable: 'Cloud Voice API',
    bestFor: 'Sub-250ms phone receptionists & WhatsApp voice bots',
    tradeoff: 'Requires concise LLM replies to control char usage',
    ctaLabel: 'Try ElevenLabs',
  },
];

const KNOWN_DEEP_PAGES: Record<string, string> = {
  'make|n8n': '/compare/n8n-vs-make',
  'hostinger|n8n': '/compare/n8n-cloud-vs-self-hosted-vps',
  'make|zapier': '/compare/make-vs-zapier-for-agencies',
  'instantly|smartlead': '/compare/instantly-vs-smartlead',
  'digitalocean|hostinger': '/compare/hostinger-vps-vs-digitalocean-for-n8n',
  'gohighlevel|hubspot': '/compare/gohighlevel-vs-hubspot-for-agencies',
};

const ROWS: { label: string; key: keyof ToolProfile }[] = [
  { label: 'Starting price', key: 'startingPrice' },
  { label: 'Billing model', key: 'billingModel' },
  { label: 'Self-hosting', key: 'selfHostable' },
  { label: 'Best for', key: 'bestFor' },
  { label: 'Main tradeoff', key: 'tradeoff' },
];

const FILTER_TABS = ['All', 'Workflow Engines', 'VPS Hosting', 'B2B Outbound', 'Agency CRM'];

export function CompareHubClient({ cards }: { cards: CompareHubCard[] }) {
  const [toolASlug, setToolASlug] = useState<string>('n8n');
  const [toolBSlug, setToolBSlug] = useState<string>('make');
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const toolA = useMemo(
    () => TOOL_PROFILES.find((t) => t.slug === toolASlug) ?? TOOL_PROFILES[0],
    [toolASlug]
  );
  const toolB = useMemo(
    () => TOOL_PROFILES.find((t) => t.slug === toolBSlug) ?? TOOL_PROFILES[1],
    [toolBSlug]
  );

  const deepLinkKey = [toolA.slug, toolB.slug].sort().join('|');
  const matchingDeepPage = KNOWN_DEEP_PAGES[deepLinkKey];

  const filteredCards = useMemo(() => {
    if (activeFilter === 'All') return cards;
    return cards.filter((c) => c.category === activeFilter);
  }, [activeFilter, cards]);

  const picks = [
    { side: 'First tool', tool: toolA, set: setToolASlug, placement: 'compare_picker_a' },
    { side: 'Second tool', tool: toolB, set: setToolBSlug, placement: 'compare_picker_b' },
  ];

  return (
    <>
      <div className="container-xl py-10 lg:py-14">
        {/* Two-tool picker */}
        <section className="mx-auto max-w-6xl overflow-hidden rounded-[16px] border border-[#E4DFD9] bg-white shadow-lg">
          <div className="bg-[#201515] p-6 sm:p-8">
            <h2 className="text-center text-[20px] font-semibold text-white">
              Compare any two stack tools side by side
            </h2>
            <div className="mt-6 grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr] sm:gap-5">
              {picks.map(({ side, tool, set }, i) => (
                <div key={side} className="contents">
                  {i === 1 ? (
                    <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#FF4F00] text-[13px] font-semibold text-white">
                      VS
                    </span>
                  ) : null}
                  <div className="flex items-center gap-3 rounded-[12px] bg-white p-3">
                    <ToolLogoBadge slug={tool.slug} />
                    <select
                      aria-label={side}
                      value={tool.slug}
                      onChange={(e) => set(e.target.value)}
                      className="h-10 min-w-0 flex-1 cursor-pointer bg-white text-[16px] font-semibold text-[#201515]"
                    >
                      {TOOL_PROFILES.map((option) => (
                        <option key={option.slug} value={option.slug}>
                          {option.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <dl className="divide-y divide-[#E4DFD9]">
            {ROWS.map((row) => (
              <div key={row.key} className="px-5 py-4 sm:px-8">
                <dt className="text-center text-[11px] font-semibold uppercase tracking-[0.08em] text-[#B83900]">
                  {row.label}
                </dt>
                <div className="mt-2 grid grid-cols-2 gap-4 text-center text-[14px] leading-relaxed text-[#201515] sm:gap-10">
                  {picks.map(({ side, tool }) => (
                    <dd key={side}>
                      <span className="sr-only">{tool.name}: </span>
                      {tool[row.key]}
                    </dd>
                  ))}
                </div>
              </div>
            ))}
          </dl>

          <div className="border-t border-[#E4DFD9] bg-[#F7F5F2] px-5 py-5 sm:px-8">
            <div className="grid grid-cols-2 justify-items-center gap-4 sm:gap-10">
              {picks.map(({ side, tool, placement }, i) => (
                <AffiliateButton
                  key={side}
                  toolSlug={tool.slug}
                  label={tool.ctaLabel}
                  sourcePage="/compare"
                  placement={`${placement}_${tool.slug}`}
                  variant={i === 0 ? 'primary' : 'secondary'}
                  size="sm"
                />
              ))}
            </div>
            {matchingDeepPage ? (
              <p className="mt-4 text-center">
                <Link
                  href={matchingDeepPage}
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#FF4F00] hover:text-[#E04500]"
                >
                  Read the full benchmark
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </p>
            ) : null}
          </div>
        </section>
      </div>

      {/* All written comparisons */}
      <Band tone="sand">
        <SectionHeading pill="Head to head" title="All head-to-head benchmarks" />
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(tab)}
                className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${
                  active
                    ? 'border-[#201515] bg-[#201515] text-white'
                    : 'border-[#E4DFD9] bg-white text-[#36302E] hover:border-[#201515]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="mx-auto mt-8 grid max-w-6xl gap-5 px-1 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-0">
          {filteredCards.map((card) => (
            <Link
              key={card.slug}
              href={`/compare/${card.slug}`}
              className="group flex flex-col rounded-[16px] border border-[#E4DFD9] bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#FF4F00] hover:shadow-lg"
            >
              <div className="flex items-center justify-center gap-4 rounded-[12px] bg-[#FFF4EC] py-6">
                <ToolLogoBadge slug={card.toolASlug} />
                <span className="text-[13px] font-semibold text-[#B83900]">VS</span>
                <ToolLogoBadge slug={card.toolBSlug} />
              </div>
              <p className="mt-4 text-[12px] text-[#6F6663]">
                {card.category} &middot; Updated {card.updatedAt}
              </p>
              <h3 className="mt-2 text-[18px] font-semibold tracking-[-0.02em] text-[#201515] group-hover:text-[#FF4F00]">
                {card.pairLabel}
              </h3>
              <p className="mt-2 mb-5 text-[14px] leading-relaxed text-[#36302E]">{card.summary}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 border-t border-[#E4DFD9] pt-4 text-[13px] font-semibold text-[#FF4F00]">
                Read full spec table &amp; verdict
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </Band>
    </>
  );
}
