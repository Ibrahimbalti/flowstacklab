import Link from 'next/link';
import {
  ArrowRight,
  Calculator,
  FileJson,
  GitCompareArrows,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';
import { comparisons } from '@/data/comparisons';
import { guides } from '@/data/guides';

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Independent AI Automation Stack Benchmarks
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Stop Overpaying for AI Workflows &amp; Automation Tools.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Interactive pricing calculators, head-to-head SaaS benchmarks, and self-hosting VPS
              blueprints built for agencies, indie founders, and automation engineers.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/calculators/n8n-vs-make-pricing"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-800"
              >
                <Calculator className="h-4 w-4" aria-hidden="true" />
                <span>Open n8n vs Make Calculator</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/compare/n8n-vs-make"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                Read Top Comparisons
              </Link>
            </div>
          </div>

          {/* Featured Calculator Highlight Card */}
          <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-700">
                  <Calculator className="h-4 w-4" aria-hidden="true" />
                  Featured Interactive Tool
                </div>
                <h2 className="mt-2 text-2xl font-bold text-slate-900">
                  n8n vs Make.com Monthly Cost Calculator
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Running 25,000 ten-step AI workflows a month consumes{' '}
                  <strong className="text-slate-900">250,000 Make.com operations (~$219/mo)</strong>{' '}
                  versus <strong className="text-slate-900">$4.99–$6.99/mo</strong> self-hosted on
                  a Hostinger KVM VPS. Model your exact workflow volume in seconds.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    href="/calculators/n8n-vs-make-pricing"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                  >
                    Launch Interactive Calculator
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <AffiliateButton
                    toolSlug="hostinger"
                    label="Check Hostinger KVM VPS"
                    sourcePage="/"
                    placement="home_featured_calc_hostinger"
                    variant="secondary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 lg:col-span-5">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                  <p className="text-[11px] font-semibold text-emerald-800">Self-Hosted n8n</p>
                  <p className="mt-1 text-2xl font-extrabold text-emerald-950">$4.99</p>
                  <p className="mt-0.5 text-[11px] text-emerald-700">flat / mo VPS</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-[11px] font-semibold text-slate-700">n8n Cloud</p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-900">$145</p>
                  <p className="mt-0.5 text-[11px] text-slate-500">25k runs / mo</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-[11px] font-semibold text-slate-700">Make.com</p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-900">$219</p>
                  <p className="mt-0.5 text-[11px] text-slate-500">250k ops / mo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Comparisons Grid */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
              <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
              Head-to-Head Benchmarks
            </div>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900">
              Top Automation &amp; Hosting Comparisons
            </h2>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {comparisons.map((item) => (
            <article
              key={item.slug}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-blue-300"
            >
              <div>
                <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                  {item.eyebrow}
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  <Link href={`/compare/${item.slug}`} className="hover:text-blue-700">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.summary}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs text-slate-500">Updated {item.updatedAt}</span>
                <Link
                  href={`/compare/${item.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-800"
                >
                  Read Comparison
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Self-Hosting Guides + Starter Workflow Templates Preview */}
      <section className="border-t border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Guides Column */}
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
                <Server className="h-4 w-4" aria-hidden="true" />
                Infrastructure Guides
              </div>
              <h2 className="mt-1.5 text-2xl font-bold text-slate-900">
                Best-Value Stacks &amp; VPS Guides
              </h2>
              <div className="mt-5 space-y-4">
                {guides.map((guide) => (
                  <article
                    key={guide.slug}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                  >
                    <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      {guide.eyebrow}
                    </span>
                    <h3 className="mt-3 text-lg font-bold text-slate-900">
                      <Link href={`/best/${guide.slug}`} className="hover:text-blue-700">
                        {guide.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{guide.intro}</p>
                    <div className="mt-4">
                      <Link
                        href={`/best/${guide.slug}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-800"
                      >
                        Read Ranked Guide
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Starter Stack & Workflow Blueprints */}
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
                <FileJson className="h-4 w-4" aria-hidden="true" />
                Recommended Starter Stack
              </div>
              <h2 className="mt-1.5 text-2xl font-bold text-slate-900">
                Core Tools Behind Modern AI Workflows
              </h2>
              <div className="mt-5 space-y-3">
                {[
                  {
                    name: 'n8n Cloud & Self-Hosted',
                    slug: 'n8n',
                    desc: 'Visual workflow orchestration with native AI agent nodes and unlimited self-hosted runs.',
                    cta: 'Visit n8n',
                  },
                  {
                    name: 'Hostinger KVM VPS',
                    slug: 'hostinger',
                    desc: '4 GB RAM NVMe Ubuntu VPS from $4.99/mo—our top benchmark pick for self-hosting n8n.',
                    cta: 'View KVM Plans',
                  },
                  {
                    name: 'Make.com',
                    slug: 'make',
                    desc: 'Fastest visual scenario builder with 1,800+ turnkey SaaS connectors for ops teams.',
                    cta: 'Try Make.com',
                  },
                  {
                    name: 'ElevenLabs Voice AI',
                    slug: 'elevenlabs',
                    desc: 'Ultra-low-latency voice synthesis for automated WhatsApp and phone agent stacks.',
                    cta: 'Explore ElevenLabs',
                  },
                ].map((tool) => (
                  <div
                    key={tool.slug}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{tool.name}</h3>
                      <p className="mt-0.5 text-xs text-slate-600">{tool.desc}</p>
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
