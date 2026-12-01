import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { AutomationCostCalculator } from '@/components/AutomationCostCalculator';

export const metadata: Metadata = {
  title: 'n8n vs Make.com Pricing Calculator (Cloud vs Self-Hosted VPS)',
  description:
    'Calculate your true monthly automation cost across Make.com operations, n8n Cloud executions, and self-hosted n8n on a Hostinger KVM VPS.',
  alternates: {
    canonical: '/calculators/n8n-vs-make-pricing',
  },
};

const SOURCE_PAGE = '/calculators/n8n-vs-make-pricing';

export default function N8nVsMakeCalculatorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <AffiliateDisclosureBanner />

      <header className="max-w-3xl">
        <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          Interactive Cost Model · Updated December 2026
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          n8n vs Make.com Pricing Calculator
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Compare monthly costs across <strong>Make.com</strong> (billed per module operation),{' '}
          <strong>n8n Cloud</strong> (billed per workflow execution), and{' '}
          <strong>Self-Hosted n8n on Hostinger KVM VPS</strong> (flat hardware pricing with
          unlimited executions).
        </p>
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
    </div>
  );
}
