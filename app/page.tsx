import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';
import { ExplainerVideoCard } from '@/components/ExplainerVideoCard';
import { JsonLd } from '@/components/JsonLd';
import { StackRecommenderWidget } from '@/components/StackRecommenderWidget';
import { ToolLogoBadge } from '@/components/ToolLogoBadge';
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
    image: '/images/hero-automation-stack.jpg',
    imageAlt: 'AI workflow automation nodes and server cost comparison diagram',
  },
  {
    index: '02',
    href: '/calculators/ai-voice-agent-cost',
    category: 'Voice AI Stacks',
    title: 'AI Voice Agent Cost',
    summary:
      'Combines ElevenLabs spoken minutes with webhook orchestration across n8n and Make.com.',
    metric: '100–10k mins/mo',
    image: '/images/voice-ai-stack.jpg',
    imageAlt: 'AI voice agent waveform and WhatsApp phone bot pipeline diagram',
  },
  {
    index: '03',
    href: '/calculators/cold-email-stack-cost',
    category: 'B2B Outbound',
    title: 'Cold Email Stack Cost',
    summary:
      'All-in cost per 10,000 emails across Instantly.ai vs Smartlead including domains and inboxes.',
    metric: '5k–200k emails/mo',
    image: '/images/cold-email-stack.jpg',
    imageAlt: 'B2B cold email multi-inbox routing and lead qualification diagram',
  },
];

const HERO_BENCHMARK_BARS = [
  {
    label: 'Self-Hosted n8n (Hostinger KVM 1)',
    detail: '4 GB RAM NVMe · Unlimited steps & webhooks',
    cost: '$4.99',
    widthPct: 5,
    winner: true,
  },
  {
    label: 'n8n Cloud (Pro 50k)',
    detail: '25,000 executions · Fully managed workspaces',
    cost: '$145',
    widthPct: 66,
    winner: false,
  },
  {
    label: 'Make.com (Teams 300k)',
    detail: '250,000 module operations (25k × 10 steps)',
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
    {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: 'The Automation Cost Trap: n8n vs Make.com & Self-Hosted VPS Economics (2026)',
      description:
        'An 8-minute Google NotebookLM visual walkthrough comparing n8n Cloud, Make.com per-operation pricing, and self-hosted n8n on a 4 GB Hostinger KVM VPS from 10,000 to 500,000 monthly operations.',
      thumbnailUrl: [
        `${siteUrl}/images/hero-automation-stack.jpg`,
        'https://i.ytimg.com/vi/3claxbY5Ugg/hqdefault.jpg',
      ],
      uploadDate: '2026-12-03T00:00:00Z',
      duration: 'PT8M19S',
      embedUrl: 'https://www.youtube-nocookie.com/embed/3claxbY5Ugg',
      contentUrl: 'https://youtu.be/3claxbY5Ugg',
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}/opengraph-image`,
        },
      },
    },
  ];

  return (
    <div>
      <JsonLd data={homeJsonLd} />

      {/* Band 1: Zapier-Style Hero (bgNeutral100 #FFFDF9) */}
      <section className="bg-[#FFFDF9] pt-12 pb-20 lg:pt-[72px] lg:pb-28">
        <div className="container-xl">
          <p className="font-mono text-[12px] font-normal uppercase leading-[18px] tracking-[0.06em] text-[#6F6663]">
            INDEX VERIFIED 2026-12-02 &middot; RANKINGS CANNOT BE BOUGHT &middot; 15 LIVE BENCHMARKS
          </p>

          <h1 className="mt-5 text-[44px] font-medium leading-[1.03] tracking-[-0.04em] text-[#201515] sm:text-[64px] lg:text-[84px] xl:text-[96px]">
            n8n vs Make.com pricing
            <br />
            for AI workflow stacks.
            <span className="block text-[#FF4F00]">Benchmark on FlowStackLab.</span>
          </h1>

          {/* Signature 1px dark horizontal rule */}
          <hr className="mt-10 border-t border-[#201515]" />

          {/* Split Subheading + Dual 48px CTAs */}
          <div className="mt-7 flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <p className="max-w-[600px] text-[18px] font-normal leading-[28px] text-[#36302E]">
              Model real monthly costs across n8n Cloud, self-hosted Hostinger VPS, Make.com,
              ElevenLabs voice bots, and B2B cold email stacks—plus download production JSON
              blueprints you can import in minutes.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/calculators/n8n-vs-make-pricing"
                className="inline-flex h-12 items-center justify-center rounded-[4px] bg-[#FF4F00] px-6 text-[15px] font-medium text-white transition-colors hover:bg-[#E04500]"
              >
                Open pricing calculator
              </Link>
              <Link
                href="/templates/whatsapp-appointment-reminder-n8n"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[4px] border border-[#201515] bg-transparent px-6 text-[15px] font-medium text-[#201515] transition-colors hover:bg-[#F7F5F2]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Free JSON blueprints</span>
              </Link>
            </div>
          </div>

          {/* Warm Peach-Orange Framed Interactive Stack Matcher + Benchmark Stage */}
          <div className="mt-14 space-y-6 rounded-[16px] bg-gradient-to-br from-[#FFD6BF] via-[#FFEDE2] to-[#FFC8A8] p-4 sm:p-8 lg:p-10">
            <StackRecommenderWidget />

            <div className="rounded-[12px] border border-[#E4DFD9] bg-white p-6 shadow-xs sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#E4DFD9] pb-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6663]">
                    Live Workload Snapshot
                  </p>
                  <p className="mt-1 text-[20px] font-medium tracking-[-0.02em] text-[#201515]">
                    25,000 monthly workflow runs &times; 10 average steps
                  </p>
                </div>
                <span className="rounded-[4px] bg-[#FFF3ED] px-3 py-1 font-mono text-[12px] font-semibold text-[#FF4F00]">
                  97.7% lower cost self-hosted
                </span>
              </div>

              <div className="mt-6 space-y-5">
                {HERO_BENCHMARK_BARS.map((bar) => (
                  <div key={bar.label}>
                    <div className="flex items-baseline justify-between gap-3 text-[14px]">
                      <span
                        className={
                          bar.winner
                            ? 'font-semibold text-[#201515]'
                            : 'font-normal text-[#36302E]'
                        }
                      >
                        {bar.label}
                      </span>
                      <span
                        className={`font-mono text-[16px] font-semibold tabular-nums ${
                          bar.winner ? 'text-[#FF4F00]' : 'text-[#201515]'
                        }`}
                      >
                        {bar.cost}
                        <span className="text-[12px] font-normal text-[#6F6663]">/mo</span>
                      </span>
                    </div>
                    <div className="mt-2 h-3 w-full overflow-hidden rounded-[2px] bg-[#F7F5F2]">
                      <div
                        style={{ width: `${bar.widthPct}%` }}
                        className={`h-full rounded-[2px] ${
                          bar.winner ? 'bg-[#FF4F00]' : 'bg-[#201515]'
                        }`}
                      />
                    </div>
                    <p className="mt-1 text-[12px] text-[#6F6663]">{bar.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4DFD9] pt-5">
                <Link
                  href="/calculators/n8n-vs-make-pricing"
                  className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[#FF4F00] hover:text-[#E04500]"
                >
                  <span>Customize sliders for your exact volume</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <AffiliateButton
                  toolSlug="hostinger"
                  label="Check Hostinger KVM VPS"
                  sourcePage="/"
                  placement="home_hero_benchmark_hostinger"
                  variant="secondary"
                  size="sm"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Interactive Cost Calculators (bgNeutral200 #F7F5F2) */}
      <section className="border-y border-[#E4DFD9] bg-[#F7F5F2] py-20 lg:py-28">
        <div className="container-xl">
          <div className="max-w-2xl">
            <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#6F6663]">
              INTERACTIVE COST MODELS
            </p>
            <h2 className="mt-3 text-[32px] font-medium leading-[1.08] tracking-[-0.03em] text-[#201515] sm:text-[44px]">
              Calculate your real monthly bill.{' '}
              <span className="text-[#FF4F00]">Before you subscribe.</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {CALCULATORS.map((calc) => (
              <Link
                key={calc.href}
                href={calc.href}
                className="group flex flex-col justify-between overflow-hidden rounded-[4px] border border-[#E4DFD9] bg-[#FFFDF9] transition-colors hover:border-[#201515]"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#E4DFD9] bg-[#FFFDF9]">
                    <Image
                      src={calc.image}
                      alt={calc.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 pb-0">
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.06em] text-[#6F6663]">
                      <span>{calc.index}</span>
                      <span>{calc.category}</span>
                    </div>
                    <h3 className="mt-3 text-[20px] font-semibold tracking-[-0.02em] text-[#201515] group-hover:text-[#FF4F00]">
                      {calc.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#36302E]">
                      {calc.summary}
                    </p>
                  </div>
                </div>

                <div className="mx-6 mt-6 mb-6 flex items-center justify-between border-t border-[#E4DFD9] pt-4 text-[13px]">
                  <span className="font-mono text-[#6F6663]">{calc.metric}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#FF4F00]">
                    <span>Open calculator</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Band 2.5: NotebookLM Video Overview Briefing */}
      <ExplainerVideoCard />

      {/* Band 3: Head-to-Head Comparisons (bgNeutral100 #FFFDF9) */}
      <section className="bg-[#FFFDF9] py-20 lg:py-28">
        <div className="container-xl">
          <div className="max-w-2xl">
            <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#6F6663]">
              HEAD-TO-HEAD BENCHMARKS
            </p>
            <h2 className="mt-3 text-[32px] font-medium leading-[1.08] tracking-[-0.03em] text-[#201515] sm:text-[44px]">
              Side-by-side specs across automation, VPS &amp; outbound.
            </h2>
          </div>

          <div className="mt-10 grid gap-x-10 divide-y divide-[#E4DFD9] border-y border-[#E4DFD9] md:grid-cols-2">
            {comparisons.map((item) => (
              <article key={item.slug} className="group py-7">
                <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6F6663]">
                  <span className="inline-flex items-center gap-2">
                    <ToolLogoBadge slug={item.toolA.slug} size="sm" />
                    <span className="text-[#C7BEB7]">vs</span>
                    <ToolLogoBadge slug={item.toolB.slug} size="sm" />
                    <span className="ml-1">{item.eyebrow}</span>
                  </span>
                  <span>{item.updatedAt}</span>
                </div>
                <h3 className="mt-2.5 text-[19px] font-semibold tracking-[-0.015em] text-[#201515]">
                  <Link
                    href={`/compare/${item.slug}`}
                    className="transition-colors hover:text-[#FF4F00]"
                  >
                    {item.toolA.name} vs {item.toolB.name}
                  </Link>
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#36302E]">{item.summary}</p>
                <div className="mt-4">
                  <Link
                    href={`/compare/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#FF4F00] hover:text-[#E04500]"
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
        </div>
      </section>

      {/* Band 4: Template Wall — Free JSON Blueprints (bgNeutral200 #F7F5F2) */}
      <section className="border-y border-[#E4DFD9] bg-[#F7F5F2] py-20 lg:py-28">
        <div className="container-xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#6F6663]">
                FREE WORKFLOW TEMPLATES
              </p>
              <h2 className="mt-3 text-[32px] font-medium leading-[1.08] tracking-[-0.03em] text-[#201515] sm:text-[44px]">
                Import-ready JSON blueprints.{' '}
                <span className="text-[#FF4F00]">Zero lock-in.</span>
              </h2>
            </div>
            <span className="font-mono text-[12px] text-[#6F6663]">02 templates ready</span>
          </div>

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
                  <h3 className="mt-3 text-[20px] font-semibold tracking-[-0.02em] text-[#201515]">
                    <Link href={`/templates/${tpl.slug}`} className="hover:text-[#FF4F00]">
                      {tpl.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#36302E]">
                    {tpl.summary}
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between gap-3 border-t border-[#E4DFD9] pt-4">
                  <code className="truncate font-mono text-[12px] text-[#6F6663]">
                    {tpl.fileName}
                  </code>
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
        </div>
      </section>

      {/* Band 5: Ranked Stack Guides & Core Tool Index (bgNeutral100 #FFFDF9) */}
      <section className="bg-[#FFFDF9] py-20 lg:py-28">
        <div className="container-xl">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#6F6663]">
                RANKED STACK GUIDES
              </p>
              <h2 className="mt-3 text-[30px] font-medium leading-[1.1] tracking-[-0.03em] text-[#201515] sm:text-[36px]">
                Best-for infrastructure &amp; agency blueprints
              </h2>

              <div className="mt-7 divide-y divide-[#E4DFD9] border-y border-[#E4DFD9]">
                {guides.map((guide) => (
                  <article key={guide.slug} className="py-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6F6663]">
                      {guide.eyebrow}
                    </p>
                    <h3 className="mt-2 text-[18px] font-semibold tracking-[-0.015em] text-[#201515]">
                      <Link
                        href={`/best/${guide.slug}`}
                        className="transition-colors hover:text-[#FF4F00]"
                      >
                        {guide.title}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[#36302E]">
                      {guide.quickVerdict}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#6F6663]">
                CORE STACK DIRECTORY
              </p>
              <h2 className="mt-3 text-[30px] font-medium leading-[1.1] tracking-[-0.03em] text-[#201515] sm:text-[36px]">
                Top benchmarked tools
              </h2>

              <div className="mt-7 divide-y divide-[#E4DFD9] overflow-hidden rounded-[4px] border border-[#E4DFD9] bg-white">
                {CORE_STACK_TOOLS.map((tool) => (
                  <div
                    key={tool.slug}
                    className="flex items-center justify-between gap-4 px-4 py-4"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <ToolLogoBadge slug={tool.slug} size="md" />
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2">
                          <h3 className="text-[15px] font-semibold text-[#201515]">{tool.name}</h3>
                          <span className="font-mono text-[12px] text-[#6F6663] tabular-nums">
                            {tool.price}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[13px] text-[#36302E]">{tool.role}</p>
                      </div>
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
        </div>
      </section>
    </div>
  );
}
