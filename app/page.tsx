import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';
import { JsonLd } from '@/components/JsonLd';
import { comparisons } from '@/data/comparisons';
import { guides } from '@/data/guides';
import { templates } from '@/data/templates';
import { getSiteUrl, SITE_AUTHOR, SITE_DESCRIPTION, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'n8n vs Make.com Pricing Calculator & AI Automation Benchmarks',
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
};

const CALCULATORS = [
  {
    index: '01',
    href: '/calculators/n8n-vs-make-pricing',
    category: 'Workflow Engines',
    title: 'n8n vs Make.com Pricing',
    summary:
      'Models Make.com per-module operations against n8n Cloud executions and flat-rate VPS hardware.',
    metric: '1k–500k runs/mo',
  },
  {
    index: '02',
    href: '/calculators/ai-voice-agent-cost',
    category: 'Voice AI Stacks',
    title: 'AI Voice Agent Cost',
    summary:
      'Combines ElevenLabs spoken minutes with webhook orchestration across n8n and Make.com.',
    metric: '100–10k mins/mo',
  },
  {
    index: '03',
    href: '/calculators/cold-email-stack-cost',
    category: 'B2B Outbound',
    title: 'Cold Email Stack Cost',
    summary:
      'All-in cost per 10,000 emails across Instantly.ai vs Smartlead including domains and inboxes.',
    metric: '5k–200k emails/mo',
  },
];

const HERO_BENCHMARK_BARS = [
  {
    label: 'Self-Hosted n8n (Hostinger KVM 1)',
    detail: '4 GB RAM · Unlimited steps',
    cost: '$4.99',
    widthPct: 5,
    winner: true,
  },
  {
    label: 'n8n Cloud (Pro 50k)',
    detail: '25,000 executions · Managed',
    cost: '$145',
    widthPct: 66,
    winner: false,
  },
  {
    label: 'Make.com (Teams 300k)',
    detail: '250,000 module operations',
    cost: '$219',
    widthPct: 100,
    winner: false,
  },
];

const CORE_STACK_TOOLS = [
  {
    name: 'Hostinger KVM VPS',
    slug: 'hostinger',
    price: '$4.99/mo',
    role: '4 GB RAM NVMe Ubuntu VPS for self-hosting n8n',
    cta: 'View KVM',
  },
  {
    name: 'n8n',
    slug: 'n8n',
    price: '$20/mo',
    role: 'Per-execution workflow & AI agent orchestration',
    cta: 'Try n8n',
  },
  {
    name: 'Make.com',
    slug: 'make',
    price: '$9/mo',
    role: 'Visual scenarios with 1,800+ native SaaS connectors',
    cta: 'Try Make',
  },
  {
    name: 'ElevenLabs',
    slug: 'elevenlabs',
    price: '$5/mo',
    role: 'Sub-250ms voice synthesis for phone & WhatsApp bots',
    cta: 'Try Voice AI',
  },
  {
    name: 'Instantly.ai',
    slug: 'instantly',
    price: '$37/mo',
    role: 'Unlimited cold email mailboxes, warmup & Unibox',
    cta: 'Try Instantly',
  },
  {
    name: 'GoHighLevel',
    slug: 'gohighlevel',
    price: '$97/mo',
    role: 'White-label CRM, calendars & SMS for agencies',
    cta: 'Try HighLevel',
  },
];

export default function HomePage() {
  const siteUrl = getSiteUrl();
  const homeJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_NAME,
      url: siteUrl,
      logo: `${siteUrl}/opengraph-image`,
      founder: {
        '@type': 'Person',
        name: SITE_AUTHOR.name,
        url: `${siteUrl}/about`,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      url: siteUrl,
      description: SITE_DESCRIPTION,
      publisher: { '@type': 'Organization', name: SITE_NAME },
    },
  ];

  return (
    <div>
      <JsonLd data={homeJsonLd} />
      {/* Editorial Hero + Live Benchmark Visual */}
      <section className="border-b border-neutral-200 bg-[#FAF9F6]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                December 2026 &middot; 15 Benchmarks, Calculators &amp; Blueprints
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-neutral-950 sm:text-[46px] sm:leading-[1.08]">
                n8n vs Make.com Pricing Calculators &amp; AI Automation Benchmarks
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg">
                Interactive cost models, side-by-side infrastructure benchmarks, and importable
                JSON blueprints—built for agencies and engineers choosing between n8n, Make.com,
                ElevenLabs, outbound sequencers, and VPS hosting.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/calculators/n8n-vs-make-pricing"
                  className="group inline-flex items-center gap-2 rounded-md bg-blue-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-800"
                >
                  <span>Open Pricing Calculator</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/templates/whatsapp-appointment-reminder-n8n"
                  className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-5 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Free JSON Workflows</span>
                </Link>
              </div>
            </div>

            {/* Right Visual Anchor: Live Proportional Cost Comparison */}
            <div className="lg:col-span-5">
              <div className="rounded-lg border border-neutral-200 bg-white p-6">
                <div className="flex items-baseline justify-between gap-2 border-b border-neutral-200 pb-3.5">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                      Sample Workload
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-neutral-950">
                      25,000 runs/mo &times; 10 steps
                    </p>
                  </div>
                  <span className="font-mono text-xs font-medium text-emerald-700">
                    97.7% lower TCO
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {HERO_BENCHMARK_BARS.map((bar) => (
                    <div key={bar.label}>
                      <div className="flex items-baseline justify-between gap-3 text-xs">
                        <span
                          className={`font-medium ${
                            bar.winner ? 'text-neutral-950' : 'text-neutral-700'
                          }`}
                        >
                          {bar.label}
                        </span>
                        <span
                          className={`font-mono text-sm font-semibold tabular-nums ${
                            bar.winner ? 'text-emerald-700' : 'text-neutral-900'
                          }`}
                        >
                          {bar.cost}
                          <span className="text-[11px] font-normal text-neutral-400">/mo</span>
                        </span>
                      </div>
                      <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-xs bg-neutral-100">
                        <div
                          style={{ width: `${bar.widthPct}%` }}
                          className={`h-full rounded-xs ${
                            bar.winner ? 'bg-emerald-600' : 'bg-neutral-800'
                          }`}
                        />
                      </div>
                      <p className="mt-1 text-[11px] text-neutral-500">{bar.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-neutral-200 pt-4 text-xs">
                  <Link
                    href="/calculators/n8n-vs-make-pricing"
                    className="group inline-flex items-center gap-1 font-medium text-blue-700 hover:text-blue-800"
                  >
                    <span>Adjust volume sliders</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <AffiliateButton
                    toolSlug="hostinger"
                    label="Hostinger KVM"
                    sourcePage="/"
                    placement="home_hero_benchmark_hostinger"
                    variant="secondary"
                    size="sm"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: 3 Interactive Cost Calculators (Architectural Divided Grid) */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
              Interactive Cost Models
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950">
              Calculate your real monthly bill before committing
            </h2>
          </div>
        </div>

        <div className="mt-6 grid divide-y divide-neutral-200 overflow-hidden rounded-lg border border-neutral-200 bg-white lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {CALCULATORS.map((calc) => (
            <Link
              key={calc.href}
              href={calc.href}
              className="group flex flex-col justify-between p-6 transition-colors hover:bg-neutral-50/80"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-neutral-500">
                  <span>{calc.index}</span>
                  <span className="uppercase tracking-wider">{calc.category}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-neutral-950 group-hover:text-blue-700">
                  {calc.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{calc.summary}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-4 text-xs">
                <span className="font-mono text-neutral-500">{calc.metric}</span>
                <span className="inline-flex items-center gap-1 font-medium text-blue-700">
                  <span>Open model</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 2: Head-to-Head Benchmarks (Editorial Ledger) */}
      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="border-b border-neutral-200 pb-4">
          <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
            Head-to-Head Comparisons
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950">
            Side-by-side platform benchmarks
          </h2>
        </div>

        <div className="mt-6 grid gap-x-10 divide-y divide-neutral-200 border-b border-neutral-200 md:grid-cols-2">
          {comparisons.map((item) => (
            <article key={item.slug} className="group py-6">
              <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-neutral-500">
                <span>{item.eyebrow}</span>
                <span>{item.updatedAt}</span>
              </div>
              <h3 className="mt-2 text-base font-semibold tracking-tight text-neutral-950">
                <Link
                  href={`/compare/${item.slug}`}
                  className="transition-colors hover:text-blue-700"
                >
                  {item.toolA.name} vs {item.toolB.name}
                </Link>
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{item.summary}</p>
              <div className="mt-3">
                <Link
                  href={`/compare/${item.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-800"
                >
                  <span>Read benchmark &amp; spec table</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 3: Free Downloadable JSON Blueprints */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="border-b border-neutral-200 pb-4">
          <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
            Starter Workflows
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950">
            Free downloadable JSON blueprints
          </h2>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {templates.map((tpl) => (
            <article
              key={tpl.slug}
              className="flex flex-col justify-between rounded-lg border border-neutral-200 bg-white p-6 transition-colors hover:border-neutral-400"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-neutral-500">
                  <span className="text-neutral-900">{tpl.platform}</span>
                  <span>~{tpl.estimatedSetupMinutes} min setup</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-neutral-950">
                  <Link href={`/templates/${tpl.slug}`} className="hover:text-blue-700">
                    {tpl.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{tpl.summary}</p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-neutral-200 pt-4">
                <code className="truncate font-mono text-[11px] text-neutral-500">
                  {tpl.fileName}
                </code>
                <Link
                  href={`/templates/${tpl.slug}`}
                  className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-800"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download JSON</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 4: Ranked Stack Guides + Core Stack Reference Table */}
      <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="border-b border-neutral-200 pb-4">
              <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                Stack Guides
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950">
                Ranked infrastructure &amp; agency picks
              </h2>
            </div>

            <div className="divide-y divide-neutral-200">
              {guides.map((guide) => (
                <article key={guide.slug} className="group py-5">
                  <p className="font-mono text-[11px] text-neutral-500">{guide.eyebrow}</p>
                  <h3 className="mt-1.5 text-base font-semibold tracking-tight text-neutral-950">
                    <Link
                      href={`/best/${guide.slug}`}
                      className="transition-colors hover:text-blue-700"
                    >
                      {guide.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                    {guide.quickVerdict}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border-b border-neutral-200 pb-4">
              <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                Directory
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950">
                Core stack index
              </h2>
            </div>

            <div className="mt-5 overflow-hidden rounded-lg border border-neutral-200 bg-white divide-y divide-neutral-200">
              {CORE_STACK_TOOLS.map((tool) => (
                <div
                  key={tool.slug}
                  className="flex items-center justify-between gap-4 px-4 py-3.5"
                >
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-sm font-semibold text-neutral-950">{tool.name}</h3>
                      <span className="font-mono text-[11px] text-neutral-500 tabular-nums">
                        {tool.price}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-neutral-600">{tool.role}</p>
                  </div>
                  <div className="shrink-0">
                    <AffiliateButton
                      toolSlug={tool.slug}
                      label={tool.cta}
                      sourcePage="/"
                      placement={`home_stack_${tool.slug}`}
                      variant="secondary"
                      size="sm"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
