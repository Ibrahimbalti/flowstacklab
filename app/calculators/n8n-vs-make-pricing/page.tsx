import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { AuthorByline } from '@/components/AuthorByline';
import { AutomationCostCalculator } from '@/components/AutomationCostCalculator';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { RelatedClusterLinks } from '@/components/RelatedClusterLinks';
import { getClusterLinksForRoute } from '@/data/clusters';
import { getSiteUrl, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'n8n vs Make.com Pricing Calculator (Cloud vs Self-Hosted VPS)',
  description:
    'Calculate your true monthly automation cost across Make.com operations, n8n Cloud executions, and self-hosted n8n on a Hostinger KVM VPS.',
  alternates: {
    canonical: '/calculators/n8n-vs-make-pricing',
  },
};

const SOURCE_PAGE = '/calculators/n8n-vs-make-pricing';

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
      'Yes, the model reflects published Make.com Core/Pro/Teams operation brackets, n8n Cloud Starter/Pro execution tiers, and Hostinger KVM 1/2/4 VPS tiers.',
  },
];

export default function N8nVsMakeCalculatorPage() {
  const pageUrl = `${getSiteUrl()}${SOURCE_PAGE}`;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'n8n vs Make.com Pricing Calculator',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: pageUrl,
      publisher: { '@type': 'Organization', name: SITE_NAME },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      description:
        'Interactive monthly cost calculator comparing Make.com operations, n8n Cloud executions, and self-hosted n8n on Hostinger KVM VPS.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: CALCULATOR_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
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

      <header className="max-w-3xl">
        <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#6F6663]">
          INTERACTIVE COST MODEL
        </p>
        <h1 className="mt-3 text-[36px] font-medium leading-[1.06] tracking-[-0.035em] text-[#201515] sm:text-[52px]">
          n8n vs Make.com Pricing Calculator
        </h1>
        <p className="mt-4 text-[18px] leading-[28px] text-[#36302E]">
          Compare monthly bills across <strong className="font-semibold text-[#201515]">Make.com</strong>{' '}
          (per module operation), <strong className="font-semibold text-[#201515]">n8n Cloud</strong> (per
          workflow run), and{' '}
          <strong className="font-semibold text-[#201515]">Self-Hosted n8n on Hostinger KVM VPS</strong>{' '}
          (flat hardware cost).
        </p>
        <AuthorByline updatedAt="December 2026" category="Workflow Cost Calculator" />
      </header>

      <div className="mt-8">
        <AutomationCostCalculator sourcePage={SOURCE_PAGE} />
      </div>

      {/* Methodology & Key Takeaways */}
      <section className="mt-14 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
          <h2 className="text-lg font-bold text-slate-900">How This Pricing Model Works</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
            <li>
              <strong className="text-slate-900">Make.com Operations:</strong> Multiplies your
              monthly runs by average steps per run. Every trigger, router, iterator item, and API
              module counts as an operation.
            </li>
            <li>
              <strong className="text-slate-900">n8n Cloud Executions:</strong> Counts only total
              workflow runs—whether a workflow executes 3 nodes or 30 AI agent nodes, it uses 1
              execution credit.
            </li>
            <li>
              <strong className="text-slate-900">Self-Hosted n8n VPS:</strong> Flat monthly VPS
              tiers sized by concurrency—4 GB RAM (KVM 1) up to 25k runs/mo, 8 GB RAM (KVM 2) up
              to 150k runs/mo, and 16 GB RAM (KVM 4) with Redis queue mode beyond that.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Recommended Next Reads</h2>
          <p className="mt-2 text-sm text-slate-600">
            Dig deeper into the technical tradeoffs behind these numbers before committing to your
            stack.
          </p>
          <div className="mt-5 space-y-3">
            <Link
              href="/compare/n8n-vs-make"
              className="group flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50/30"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                  n8n vs Make.com Full Feature Benchmark
                </p>
                <p className="text-xs text-slate-500">
                  Webhooks, AI agent nodes, error handling, and agency handoff tradeoffs
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-700" />
            </Link>

            <Link
              href="/best/vps-to-self-host-n8n"
              className="group flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50/30"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                  Best VPS to Self-Host n8n (With Docker Compose)
                </p>
                <p className="text-xs text-slate-500">
                  RAM benchmarks and copy-paste Ubuntu 24.04 production setup
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-700" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-12 border-t border-slate-200 pt-10">
        <h2 className="text-xl font-bold text-slate-900">Frequently Asked Questions</h2>
        <div className="mt-5 space-y-4">
          {CALCULATOR_FAQS.map((faq) => (
            <div
              key={faq.question}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-5"
            >
              <h3 className="text-sm font-bold text-slate-900 sm:text-base">{faq.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <RelatedClusterLinks links={getClusterLinksForRoute(SOURCE_PAGE)} />
    </div>
  );
}
