'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';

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

  return (
    <div className="space-y-16">
      {/* Interactive 2-Tool Quick Picker */}
      <section className="rounded-[16px] bg-gradient-to-br from-[#FFD6BF] via-[#FFEDE2] to-[#FFC8A8] p-3 sm:p-6">
        <div className="overflow-hidden rounded-[12px] border border-[#E4DFD9] bg-white">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4DFD9] bg-[#F7F5F2] px-6 py-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6663]">
                Instant 2-Tool Picker
              </p>
              <h2 className="mt-0.5 text-[18px] font-semibold text-[#201515]">
                Compare any two stack tools side by side
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                aria-label="Select first tool"
                value={toolASlug}
                onChange={(e) => setToolASlug(e.target.value)}
                className="h-10 rounded-[4px] border border-[#201515] bg-[#FFFDF9] px-3 text-[13px] font-medium text-[#201515]"
              >
                {TOOL_PROFILES.map((tool) => (
                  <option key={tool.slug} value={tool.slug}>
                    {tool.name}
                  </option>
                ))}
              </select>
              <span className="font-mono text-[12px] font-semibold text-[#6F6663]">vs</span>
              <select
                aria-label="Select second tool"
                value={toolBSlug}
                onChange={(e) => setToolBSlug(e.target.value)}
                className="h-10 rounded-[4px] border border-[#201515] bg-[#FFFDF9] px-3 text-[13px] font-medium text-[#201515]"
              >
                {TOOL_PROFILES.map((tool) => (
                  <option key={tool.slug} value={tool.slug}>
                    {tool.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#E4DFD9] bg-[#FFFDF9]">
                  <th className="w-[24%] px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6F6663]">
                    Dimension
                  </th>
                  <th className="w-[38%] px-5 py-3.5 text-[15px] font-semibold text-[#201515]">
                    {toolA.name}
                  </th>
                  <th className="w-[38%] px-5 py-3.5 text-[15px] font-semibold text-[#201515]">
                    {toolB.name}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4DFD9]">
                <tr>
                  <th className="px-5 py-3.5 font-semibold text-[#201515]">Starting Price</th>
                  <td className="px-5 py-3.5 font-mono font-medium text-[#201515] tabular-nums">
                    {toolA.startingPrice}
                  </td>
                  <td className="px-5 py-3.5 font-mono font-medium text-[#201515] tabular-nums">
                    {toolB.startingPrice}
                  </td>
                </tr>
                <tr>
                  <th className="px-5 py-3.5 font-semibold text-[#201515]">Billing Model</th>
                  <td className="px-5 py-3.5 text-[#36302E]">{toolA.billingModel}</td>
                  <td className="px-5 py-3.5 text-[#36302E]">{toolB.billingModel}</td>
                </tr>
                <tr>
                  <th className="px-5 py-3.5 font-semibold text-[#201515]">Self-Hosting</th>
                  <td className="px-5 py-3.5 text-[#36302E]">{toolA.selfHostable}</td>
                  <td className="px-5 py-3.5 text-[#36302E]">{toolB.selfHostable}</td>
                </tr>
                <tr>
                  <th className="px-5 py-3.5 font-semibold text-[#201515]">Best For</th>
                  <td className="px-5 py-3.5 text-[#201515]">
                    <span className="inline-flex items-start gap-1.5">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF4F00]" />
                      <span>{toolA.bestFor}</span>
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-[#201515]">
                    <span className="inline-flex items-start gap-1.5">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF4F00]" />
                      <span>{toolB.bestFor}</span>
                    </span>
                  </td>
                </tr>
                <tr>
                  <th className="px-5 py-3.5 font-semibold text-[#201515]">Main Tradeoff</th>
                  <td className="px-5 py-3.5 text-[#6F6663]">{toolA.tradeoff}</td>
                  <td className="px-5 py-3.5 text-[#6F6663]">{toolB.tradeoff}</td>
                </tr>
              </tbody>
              <tfoot>
                <tr className="border-t border-[#E4DFD9] bg-[#F7F5F2]">
                  <td className="px-5 py-4">
                    {matchingDeepPage ? (
                      <Link
                        href={matchingDeepPage}
                        className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#FF4F00] hover:text-[#E04500]"
                      >
                        <span>Full benchmark</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6F6663]">
                        Partner links
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <AffiliateButton
                      toolSlug={toolA.slug}
                      label={toolA.ctaLabel}
                      sourcePage="/compare"
                      placement={`compare_picker_a_${toolA.slug}`}
                      variant="primary"
                      size="sm"
                    />
                  </td>
                  <td className="px-5 py-4">
                    <AffiliateButton
                      toolSlug={toolB.slug}
                      label={toolB.ctaLabel}
                      sourcePage="/compare"
                      placement={`compare_picker_b_${toolB.slug}`}
                      variant="secondary"
                      size="sm"
                    />
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </section>

      {/* Filterable Deep Comparisons Directory */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E4DFD9] pb-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6663]">
              Deep Editorial Matchups
            </p>
            <h2 className="mt-1 text-[28px] font-medium tracking-[-0.025em] text-[#201515]">
              All head-to-head benchmarks
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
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
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {filteredCards.map((card) => (
            <article
              key={card.slug}
              className="group flex flex-col justify-between rounded-[4px] border border-[#E4DFD9] bg-white p-6 transition-colors hover:border-[#201515]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6F6663]">
                  <span>{card.category}</span>
                  <span>{card.updatedAt}</span>
                </div>
                <h3 className="mt-2.5 text-[20px] font-semibold tracking-[-0.02em] text-[#201515]">
                  <Link href={`/compare/${card.slug}`} className="hover:text-[#FF4F00]">
                    {card.pairLabel}
                  </Link>
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#36302E]">{card.summary}</p>
              </div>
              <div className="mt-5 border-t border-[#E4DFD9] pt-4">
                <Link
                  href={`/compare/${card.slug}`}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#FF4F00] hover:text-[#E04500]"
                >
                  <span>Read full spec table &amp; verdict</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
