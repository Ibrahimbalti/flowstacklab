import type { Metadata } from 'next';
import { PageContentSections } from '@/components/PageContentSections';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { AuthorByline } from '@/components/AuthorByline';
import { AutomationCostCalculator } from '@/components/AutomationCostCalculator';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import {
  DEFAULT_EXPLAINER_YOUTUBE_EMBED,
  DEFAULT_EXPLAINER_YOUTUBE_WATCH,
} from '@/components/ExplainerVideoCard';
import { JsonLd } from '@/components/JsonLd';
import { RelatedClusterLinks } from '@/components/RelatedClusterLinks';
import { SourceCitations } from '@/components/SourceCitations';
import { getClusterLinksForRoute, getRouteLastModified } from '@/data/clusters';
import { getPrimarySourcesBySlugs } from '@/data/sources';
import { getSiteUrl, SITE_AUTHOR, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'n8n vs Make.com Pricing Calculator (Cloud vs Self-Hosted VPS)',
  description:
    'Calculate your true monthly automation cost across Make.com operations, n8n Cloud executions, and self-hosted n8n on a Hostinger KVM VPS.',
  alternates: {
    canonical: '/calculators/n8n-vs-make-pricing',
  },
};

const SOURCE_PAGE = '/calculators/n8n-vs-make-pricing';

const BENCHMARK_TABLE = [
  {
    scenario: 'Solo Builder',
    runs: '5,000',
    steps: '6',
    makeOps: '30,000',
    selfHosted: '$4.99/mo (KVM 1)',
    n8nCloud: '$60/mo',
    makeCost: '$34/mo',
    savings: '$660/yr',
  },
  {
    scenario: 'Growing Agency',
    runs: '25,000',
    steps: '10',
    makeOps: '250,000',
    selfHosted: '$4.99/mo (KVM 1)',
    n8nCloud: '$145/mo',
    makeCost: '$219/mo',
    savings: '$2,568/yr',
  },
  {
    scenario: 'AI Voice / Lead Ops',
    runs: '100,000',
    steps: '12',
    makeOps: '1,200,000',
    selfHosted: '$6.99/mo (KVM 2)',
    n8nCloud: '$265/mo',
    makeCost: '$804/mo',
    savings: '$9,564/yr',
  },
  {
    scenario: 'High-Volume Scale',
    runs: '300,000',
    steps: '15',
    makeOps: '4,500,000',
    selfHosted: '$10.99/mo (KVM 4)',
    n8nCloud: '$745/mo',
    makeCost: '$2,949/mo',
    savings: '$35,256/yr',
  },
];

const CALCULATOR_FAQS = [
  {
    question: 'Why does Make.com get more expensive than n8n on multi-step workflows?',
    answer:
      'Make.com bills per individual module operation, so a 10-step workflow running 10,000 times uses 100,000 operations. n8n Cloud bills per workflow execution (10,000 runs regardless of step count), and self-hosted n8n on a VPS has no execution surcharge at all.',
  },
  {
    question: 'What VPS specs do I need to self-host n8n reliably?',
    answer:
      'A 4 GB RAM NVMe VPS such as Hostinger KVM 1 ($4.99/mo) handles up to ~25,000 monthly webhook and AI API executions comfortably. Above 25,000–150,000 runs, upgrade to 8 GB RAM (KVM 2) or enable Redis queue mode.',
  },
  {
    question: 'Are these calculator estimates updated for current vendor tiers?',
    answer:
      'Yes, the model reflects published Make.com Core/Pro/Teams operation brackets, n8n Cloud Starter/Pro execution tiers, and Hostinger KVM 1/2/4 VPS tiers verified in December 2026.',
  },
];

export default function N8nVsMakeCalculatorPage() {
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}${SOURCE_PAGE}`;
  const lastModifiedIso = getRouteLastModified(SOURCE_PAGE);
  const sources = getPrimarySourcesBySlugs(['n8n', 'make', 'hostinger']);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'n8n vs Make.com Pricing Calculator',
      url: pageUrl,
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.aeo-direct-answer'],
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'n8n vs Make.com Pricing Calculator',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: pageUrl,
      publisher: { '@type': 'Organization', name: SITE_NAME, url: siteUrl },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      description:
        'Interactive monthly cost calculator comparing Make.com operations, n8n Cloud executions, and self-hosted n8n on Hostinger KVM VPS.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Dataset',
      name: 'n8n vs Make.com vs Self-Hosted VPS Monthly Cost Benchmark (2026)',
      description:
        'Precomputed monthly workflow cost benchmarks comparing Make.com per-operation tiers, n8n Cloud per-execution tiers, and flat-rate self-hosted n8n on Hostinger KVM 1/2/4.',
      url: pageUrl,
      dateModified: lastModifiedIso,
      creator: { '@type': 'Person', name: SITE_AUTHOR.name, url: `${siteUrl}/about` },
      citation: sources.map((s) => s.url),
      distribution: {
        '@type': 'DataDownload',
        encodingFormat: 'text/csv',
        contentUrl: `${siteUrl}/datasets/flowstacklab-benchmarks-2026.csv`,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: CALCULATOR_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ];

  return (
    <div className="container-xl py-12 lg:py-16">
      <JsonLd data={jsonLd} />
      <Breadcrumbs
        items={[
          { label: 'Calculators', href: '/calculators/n8n-vs-make-pricing' },
          { label: 'n8n vs Make.com Pricing', href: SOURCE_PAGE },
        ]}
      />
      <AffiliateDisclosureBanner />

      <header className="max-w-4xl">
        <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#6F6663]">
          INTERACTIVE COST MODEL
        </p>
        <h1 className="mt-3 text-[36px] font-medium leading-[1.06] tracking-[-0.035em] text-[#201515] sm:text-[52px]">
          n8n vs Make.com Pricing Calculator
        </h1>
        <p className="aeo-direct-answer mt-4 max-w-[680px] text-[18px] leading-[28px] text-[#36302E]">
          At 25,000 ten-step workflows per month,{' '}
          <strong className="font-semibold text-[#201515]">Self-Hosted n8n on Hostinger KVM 1</strong>{' '}
          costs <strong className="font-semibold text-[#FF4F00]">$4.99/mo</strong> versus{' '}
          <strong className="font-semibold text-[#201515]">$145/mo on n8n Cloud</strong> and{' '}
          <strong className="font-semibold text-[#201515]">$219/mo on Make.com</strong> (250,000
          operations)—saving up to $2,568/year.
        </p>
        <AuthorByline updatedAt="December 2026" category="Workflow Cost Calculator" />
      </header>

      <div className="mt-10">
        <AutomationCostCalculator sourcePage={SOURCE_PAGE} />
      </div>

      {/* Static Server-Rendered Benchmark Table for AEO/GEO Direct Extraction */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6663]">
              Quick Reference Dataset
            </p>
            <h2 className="mt-1.5 text-[26px] font-medium tracking-[-0.025em] text-[#201515]">
              n8n vs Make.com Monthly Cost Reference Table (2026)
            </h2>
          </div>
          <a
            href="/datasets/flowstacklab-benchmarks-2026.csv"
            download
            className="inline-flex h-9 items-center rounded-[4px] border border-[#201515] bg-white px-3.5 font-mono text-[12px] font-medium text-[#201515] transition-colors hover:bg-[#F7F5F2]"
          >
            Download CSV Dataset
          </a>
        </div>
        <div className="mt-4 overflow-hidden rounded-[4px] border border-[#E4DFD9] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-[13px]">
              <caption className="sr-only">
                Precomputed monthly cost comparison across Self-Hosted n8n, n8n Cloud, and Make.com
              </caption>
              <thead>
                <tr className="border-b border-[#E4DFD9] bg-[#F7F5F2] font-mono text-[11px] uppercase tracking-[0.05em] text-[#6F6663]">
                  <th scope="col" className="px-4 py-3.5">Workload</th>
                  <th scope="col" className="px-4 py-3.5 text-right">Runs / Mo</th>
                  <th scope="col" className="px-4 py-3.5 text-right">Steps</th>
                  <th scope="col" className="px-4 py-3.5 text-right">Make Ops</th>
                  <th scope="col" className="px-4 py-3.5 text-right">Self-Hosted n8n</th>
                  <th scope="col" className="px-4 py-3.5 text-right">n8n Cloud</th>
                  <th scope="col" className="px-4 py-3.5 text-right">Make.com</th>
                  <th scope="col" className="px-4 py-3.5 text-right">Annual Savings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4DFD9] tabular-nums">
                {BENCHMARK_TABLE.map((row) => (
                  <tr key={row.scenario} className="hover:bg-[#FFFDF9]">
                    <th scope="row" className="px-4 py-3.5 font-semibold text-[#201515]">
                      {row.scenario}
                    </th>
                    <td className="px-4 py-3.5 text-right font-mono text-[#36302E]">{row.runs}</td>
                    <td className="px-4 py-3.5 text-right font-mono text-[#36302E]">{row.steps}</td>
                    <td className="px-4 py-3.5 text-right font-mono text-[#36302E]">
                      {row.makeOps}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono font-semibold text-[#FF4F00]">
                      {row.selfHosted}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-[#201515]">
                      {row.n8nCloud}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-[#201515]">
                      {row.makeCost}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono font-semibold text-[#201515]">
                      {row.savings}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Video Walkthrough Powered by Google NotebookLM */}
      <section className="mt-14 rounded-[12px] border border-[#E4DFD9] bg-[#F7F5F2] p-6 sm:p-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#FF4F00]">
              VIDEO BRIEFING &middot; 8 MIN
            </p>
            <h2 className="mt-2 text-[24px] font-medium leading-[1.15] tracking-[-0.025em] text-[#201515]">
              The Automation Cost Trap Explained
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#36302E]">
              Watch our 8-minute Google NotebookLM briefing comparing Make.com per-operation
              billing against n8n Cloud and self-hosted Hostinger KVM VPS infrastructure.
            </p>
            <a
              href={DEFAULT_EXPLAINER_YOUTUBE_WATCH}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-10 items-center rounded-[4px] border border-[#201515] bg-white px-4 text-[13px] font-medium text-[#201515] transition-colors hover:bg-[#FFFDF9]"
            >
              Open on YouTube
            </a>
          </div>
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[8px] border border-[#E4DFD9] bg-[#201515]">
              <div className="relative aspect-video w-full">
                <iframe
                  src={DEFAULT_EXPLAINER_YOUTUBE_EMBED}
                  title="The Automation Cost Trap — n8n vs Make.com & VPS Economics"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology & Key Takeaways */}
      <section className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[4px] border border-[#E4DFD9] bg-[#F7F5F2] p-6">
          <h2 className="text-[18px] font-semibold text-[#201515]">How This Pricing Model Works</h2>
          <ul className="mt-4 space-y-3 text-[14px] leading-relaxed text-[#36302E]">
            <li>
              <strong className="text-[#201515]">Make.com Operations:</strong> Multiplies monthly
              runs by average steps per run. Every trigger, router, iterator item, and API module
              consumes one operation.
            </li>
            <li>
              <strong className="text-[#201515]">n8n Cloud Executions:</strong> Counts only total
              workflow runs—whether a workflow executes 3 nodes or 30 AI agent nodes, it uses 1
              execution credit.
            </li>
            <li>
              <strong className="text-[#201515]">Self-Hosted n8n VPS:</strong> Flat monthly VPS
              tiers sized by concurrency—4 GB RAM (KVM 1) up to 25k runs/mo, 8 GB RAM (KVM 2) up
              to 150k runs/mo, and 16 GB RAM (KVM 4) with Redis queue mode beyond that.
            </li>
          </ul>
        </div>

        <div className="rounded-[4px] border border-[#E4DFD9] bg-white p-6">
          <h2 className="text-[18px] font-semibold text-[#201515]">Recommended Next Reads</h2>
          <p className="mt-2 text-[14px] text-[#36302E]">
            Dig deeper into the technical tradeoffs behind these numbers before committing to your
            stack.
          </p>
          <div className="mt-5 space-y-3">
            <Link
              href="/compare/n8n-vs-make"
              className="group flex items-center justify-between rounded-[4px] border border-[#E4DFD9] p-4 transition-colors hover:border-[#201515]"
            >
              <div>
                <p className="text-[14px] font-semibold text-[#201515] group-hover:text-[#FF4F00]">
                  n8n vs Make.com Full Feature Benchmark
                </p>
                <p className="text-[12px] text-[#6F6663]">
                  Webhooks, AI agent nodes, error handling, and agency handoff tradeoffs
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#6F6663] group-hover:text-[#FF4F00]" />
            </Link>

            <Link
              href="/best/vps-to-self-host-n8n"
              className="group flex items-center justify-between rounded-[4px] border border-[#E4DFD9] p-4 transition-colors hover:border-[#201515]"
            >
              <div>
                <p className="text-[14px] font-semibold text-[#201515] group-hover:text-[#FF4F00]">
                  Best VPS to Self-Host n8n (With Docker Compose)
                </p>
                <p className="text-[12px] text-[#6F6663]">
                  RAM benchmarks and copy-paste Ubuntu 24.04 production setup
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#6F6663] group-hover:text-[#FF4F00]" />
            </Link>
          </div>
        </div>
      </section>

      <SourceCitations sources={sources} />

      <section className="mt-14 border-t border-[#E4DFD9] pt-12">
        <h2 className="text-[26px] font-medium tracking-[-0.025em] text-[#201515]">
          Frequently Asked Questions
        </h2>
        <div className="mt-4 divide-y divide-[#E4DFD9]">
          {CALCULATOR_FAQS.map((faq) => (
            <div key={faq.question} className="py-5">
              <h3 className="text-[16px] font-semibold text-[#201515]">{faq.question}</h3>
              <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-[#36302E]">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      <PageContentSections route={SOURCE_PAGE} />
      <RelatedClusterLinks links={getClusterLinksForRoute(SOURCE_PAGE)} />
    </div>
  );
}
