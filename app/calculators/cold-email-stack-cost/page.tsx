import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { AuthorByline } from '@/components/AuthorByline';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ColdEmailCostCalculator } from '@/components/ColdEmailCostCalculator';
import { JsonLd } from '@/components/JsonLd';
import { RelatedClusterLinks } from '@/components/RelatedClusterLinks';
import { getClusterLinksForRoute } from '@/data/clusters';
import { getSiteUrl, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Cold Email Stack Cost Calculator (Instantly.ai vs Smartlead)',
  description:
    'Calculate your cost per 10,000 B2B cold outreach emails across Instantly.ai vs Smartlead plus secondary domains and sending inboxes.',
  alternates: {
    canonical: '/calculators/cold-email-stack-cost',
  },
};

const SOURCE_PAGE = '/calculators/cold-email-stack-cost';

const COLD_EMAIL_FAQS = [
  {
    question: 'How many sending inboxes should I connect for 50,000 cold emails per month?',
    answer:
      'To stay inside safe deliverability limits (30–40 cold emails per inbox per business day), budget roughly 55–65 inboxes distributed across 18–22 secondary domains.',
  },
  {
    question: 'Do Instantly.ai and Smartlead charge extra per connected email account?',
    answer:
      'No. Both platforms include unlimited sending accounts and automated warmup on every tier, charging only for monthly send volume and active lead caps.',
  },
];

export default function ColdEmailCostCalculatorPage() {
  const pageUrl = `${getSiteUrl()}${SOURCE_PAGE}`;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Cold Email Stack Cost Calculator',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: pageUrl,
      publisher: { '@type': 'Organization', name: SITE_NAME },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      description:
        'Calculate all-in monthly spend and cost per 10,000 B2B cold outreach emails across Instantly.ai vs Smartlead plus inbox infrastructure.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: COLD_EMAIL_FAQS.map((faq) => ({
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
          { label: 'Cold Email Stack Cost', href: SOURCE_PAGE },
        ]}
      />
      <AffiliateDisclosureBanner />

      <header className="max-w-3xl">
        <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#6F6663]">
          OUTBOUND ECONOMICS MODEL
        </p>
        <h1 className="mt-3 text-[36px] font-medium leading-[1.06] tracking-[-0.035em] text-[#201515] sm:text-[52px]">
          Cold Email Stack Cost Calculator
        </h1>
        <p className="mt-4 text-[18px] leading-[28px] text-[#36302E]">
          Compare all-in monthly spend and cost per 10,000 B2B outreach emails across{' '}
          <strong className="font-semibold text-[#201515]">Instantly.ai</strong> vs{' '}
          <strong className="font-semibold text-[#201515]">Smartlead</strong> including secondary domains and
          sending mailboxes.
        </p>
        <AuthorByline updatedAt="December 2026" category="Outbound Cost Calculator" />
      </header>

      <div className="mt-8">
        <ColdEmailCostCalculator sourcePage="/calculators/cold-email-stack-cost" />
      </div>

      <section className="mt-14 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
          <h2 className="text-lg font-bold text-slate-900">Deliverability Sizing Rules Used</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
            <li>
              <strong className="text-slate-900">Safe Daily Cap:</strong> Keep cold outreach to
              30–40 emails per inbox per business day (~700–900/month) alongside automated warmup.
            </li>
            <li>
              <strong className="text-slate-900">Secondary Domains:</strong> Limit to 2–3 inboxes
              per lookalike domain so your primary brand domain reputation is never risked.
            </li>
            <li>
              <strong className="text-slate-900">Inbox Hosting Estimate:</strong> Models ~$3.50 per
              managed reseller mailbox plus ~$12/year amortized per secondary domain.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Next Outbound Guides</h2>
          <div className="mt-5 space-y-3">
            <Link
              href="/compare/instantly-vs-smartlead"
              className="group flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50/30"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                  Instantly.ai vs Smartlead Full Comparison
                </p>
                <p className="text-xs text-slate-500">
                  Deliverability, Unibox workflows, API webhooks, and agency pricing
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-700" />
            </Link>

            <Link
              href="/best/cold-outreach-tools-for-b2b-lead-gen"
              className="group flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50/30"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                  Best Cold Outreach Tools for B2B Lead Gen
                </p>
                <p className="text-xs text-slate-500">
                  Complete B2B lead-gen stack pairing sequencers with AI enrichment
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
          {COLD_EMAIL_FAQS.map((faq) => (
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
