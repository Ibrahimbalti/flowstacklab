import Link from 'next/link';
import {
  ArrowRight,
  Calculator,
  Download,
  FileJson,
  GitCompareArrows,
  Mail,
  Mic,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';
import { comparisons } from '@/data/comparisons';
import { guides } from '@/data/guides';
import { templates } from '@/data/templates';

const CALCULATOR_CARDS = [
  {
    href: '/calculators/n8n-vs-make-pricing',
    badge: 'Most Popular',
    title: 'n8n vs Make.com Pricing Calculator',
    description:
      'Compare Make.com operations against n8n Cloud executions and flat-rate Hostinger KVM VPS hosting.',
    icon: Calculator,
  },
  {
    href: '/calculators/ai-voice-agent-cost',
    badge: 'Voice AI',
    title: 'AI Voice Agent Cost Calculator',
    description:
      'Estimate monthly spend for AI phone and WhatsApp voice bots using ElevenLabs + n8n or Make.',
    icon: Mic,
  },
  {
    href: '/calculators/cold-email-stack-cost',
    badge: 'B2B Outbound',
    title: 'Cold Email Stack Cost Calculator',
    description:
      'Calculate true cost per 10,000 cold outreach emails across Instantly.ai vs Smartlead + inboxes.',
    icon: Mail,
  },
];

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
              Interactive cost calculators, head-to-head SaaS benchmarks, self-hosting VPS guides,
              and free downloadable JSON blueprints for agencies and automation engineers.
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
                href="/templates/whatsapp-appointment-reminder-n8n"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Free JSON Templates
              </Link>
            </div>
          </div>

          {/* 3 Interactive Calculators Grid */}
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {CALCULATOR_CARDS.map((calc) => {
              const Icon = calc.icon;
              return (
                <Link
                  key={calc.href}
                  href={calc.href}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-blue-300 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                        {calc.badge}
                      </span>
                    </div>
                    <h2 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-blue-700">
                      {calc.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {calc.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue-700">
                    Launch Calculator
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Head-to-Head Comparisons (6 Pages) */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
            <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
            Head-to-Head Benchmarks
          </div>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900">
            Automation, Outbound, CRM &amp; VPS Comparisons
          </h2>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {comparisons.map((item) => (
            <article
              key={item.slug}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-blue-300"
            >
              <div>
                <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                  {item.eyebrow}
                </span>
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  <Link href={`/compare/${item.slug}`} className="hover:text-blue-700">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.summary}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-[11px] text-slate-500">Updated {item.updatedAt}</span>
                <Link
                  href={`/compare/${item.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
                >
                  Read Benchmark
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Free Downloadable Workflow Templates (2 Pages) */}
      <section className="border-t border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
            <FileJson className="h-4 w-4" aria-hidden="true" />
            Free Downloadable Blueprints
          </div>
          <h2 className="mt-1.5 text-2xl font-bold text-slate-900">
            Import-Ready n8n &amp; Make.com JSON Templates
          </h2>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {templates.map((tpl) => (
              <article
                key={tpl.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-blue-300"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      {tpl.eyebrow}
                    </span>
                    <span className="text-xs text-slate-500">
                      ~{tpl.estimatedSetupMinutes} min setup
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-slate-900">
                    <Link href={`/templates/${tpl.slug}`} className="hover:text-blue-700">
                      {tpl.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{tpl.summary}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <code className="rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-700">
                    {tpl.fileName}
                  </code>
                  <Link
                    href={`/templates/${tpl.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Get JSON Free
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ranked Stack Guides (4 Pages) + Partner Directory */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
              <Server className="h-4 w-4" aria-hidden="true" />
              Ranked Stack Guides
            </div>
            <h2 className="mt-1.5 text-2xl font-bold text-slate-900">
              Best-For Infrastructure &amp; Agency Guides
            </h2>
            <div className="mt-5 space-y-4">
              {guides.map((guide) => (
                <article
                  key={guide.slug}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-blue-300"
                >
                  <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    {guide.eyebrow}
                  </span>
                  <h3 className="mt-2.5 text-base font-bold text-slate-900">
                    <Link href={`/best/${guide.slug}`} className="hover:text-blue-700">
                      {guide.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{guide.intro}</p>
                  <div className="mt-3">
                    <Link
                      href={`/best/${guide.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
                    >
                      Read Ranked Guide
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Core Stack Picks
            </div>
            <h2 className="mt-1.5 text-2xl font-bold text-slate-900">
              Top Benchmarked Tools
            </h2>
            <div className="mt-5 space-y-3">
              {[
                {
                  name: 'Hostinger KVM VPS',
                  slug: 'hostinger',
                  desc: '4 GB RAM NVMe Ubuntu VPS from $4.99/mo for self-hosting n8n.',
                  cta: 'View KVM',
                },
                {
                  name: 'n8n Cloud & Self-Hosted',
                  slug: 'n8n',
                  desc: 'Visual workflow & AI agent orchestration without per-node fees.',
                  cta: 'Try n8n',
                },
                {
                  name: 'Make.com',
                  slug: 'make',
                  desc: 'Visual scenario builder with 1,800+ native SaaS connectors.',
                  cta: 'Try Make',
                },
                {
                  name: 'ElevenLabs Voice AI',
                  slug: 'elevenlabs',
                  desc: 'Ultra-low-latency voice synthesis for phone & WhatsApp bots.',
                  cta: 'Try Voice AI',
                },
                {
                  name: 'Instantly.ai',
                  slug: 'instantly',
                  desc: 'Unlimited cold email mailboxes, warmup & Unibox reply routing.',
                  cta: 'Try Instantly',
                },
                {
                  name: 'GoHighLevel',
                  slug: 'gohighlevel',
                  desc: 'White-label CRM, calendars & SMS/WhatsApp for agencies.',
                  cta: 'Try HighLevel',
                },
              ].map((tool) => (
                <div
                  key={tool.slug}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4"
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
      </section>
    </div>
  );
}
