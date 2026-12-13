import type { Metadata } from 'next';
import { PageContentSections } from '@/components/PageContentSections';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { AuthorByline } from '@/components/AuthorByline';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ColdEmailCostCalculator } from '@/components/ColdEmailCostCalculator';
import { JsonLd } from '@/components/JsonLd';
import { RelatedClusterLinks } from '@/components/RelatedClusterLinks';
import { SourceCitations } from '@/components/SourceCitations';
import { getClusterLinksForRoute, getRouteLastModified } from '@/data/clusters';
import { getPrimarySourcesBySlugs } from '@/data/sources';
import { getSiteUrl, SITE_AUTHOR, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Cold Email Stack Cost Calculator (Instantly.ai vs Smartlead)',
  description:
    'Calculate your cost per 10,000 B2B cold outreach emails across Instantly.ai vs Smartlead plus secondary domains and sending inboxes.',
  alternates: {
    canonical: '/calculators/cold-email-stack-cost',
  },
};

const SOURCE_PAGE = '/calculators/cold-email-stack-cost';

const OUTBOUND_BENCHMARK_TABLE = [
  {
    scenario: 'Founder Outbound',
    emails: '10,000',
    inboxes: '16 (6 domains)',
    infra: '$62/mo',
    instantlyTotal: '$159/mo',
    smartleadTotal: '$156/mo',
    per10k: '$156.00 / 10k',
  },
  {
    scenario: 'B2B Growth Team',
    emails: '50,000',
    inboxes: '76 (26 domains)',
    infra: '$292/mo',
    instantlyTotal: '$389/mo',
    smartleadTotal: '$386/mo',
    per10k: '$77.20 / 10k',
  },
  {
    scenario: 'Lead-Gen Agency',
    emails: '150,000',
    inboxes: '228 (76 domains)',
    infra: '$874/mo',
    instantlyTotal: '$1,232/mo',
    smartleadTotal: '$968/mo',
    per10k: '$64.53 / 10k',
  },
];

const COLD_EMAIL_FAQS = [
  {
    question: 'How many sending inboxes should I connect for 50,000 cold emails per month?',
    answer:
      'To stay inside safe deliverability limits (about 30 cold emails per inbox per business day), budget roughly 76 inboxes across 26 secondary domains.',
  },
  {
    question: 'Do Instantly.ai and Smartlead charge extra per connected email account?',
    answer:
      'No. Both platforms include unlimited sending accounts and automated warmup on every tier, charging only for monthly send volume and active lead caps.',
  },
];

export default function ColdEmailCostCalculatorPage() {
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}${SOURCE_PAGE}`;
  const lastModifiedIso = getRouteLastModified(SOURCE_PAGE);
  const sources = getPrimarySourcesBySlugs(['instantly', 'smartlead']);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Cold Email Stack Cost Calculator',
      url: pageUrl,
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.aeo-direct-answer'],
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Cold Email Stack Cost Calculator',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: pageUrl,
      publisher: { '@type': 'Organization', name: SITE_NAME, url: siteUrl },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      description:
        'Calculate all-in monthly spend and cost per 10,000 B2B cold outreach emails across Instantly.ai vs Smartlead plus inbox infrastructure.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Dataset',
      name: 'B2B Cold Email Stack Monthly Cost Benchmark (Instantly.ai vs Smartlead, 2026)',
      description:
        'Precomputed monthly outbound email stack costs including sequencer tiers, secondary domains, and reseller mailbox hosting.',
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

      <header className="max-w-4xl">
        <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#6F6663]">
          OUTBOUND ECONOMICS MODEL
        </p>
        <h1 className="mt-3 text-[36px] font-medium leading-[1.06] tracking-[-0.035em] text-[#201515] sm:text-[52px]">
          Cold Email Stack Cost Calculator
        </h1>
        <p className="aeo-direct-answer mt-4 max-w-[680px] text-[18px] leading-[28px] text-[#36302E]">
          At 50,000 cold emails/month across 76 warmed-up mailboxes, an all-in outbound stack
          averages <strong className="font-semibold text-[#FF4F00]">$386–$389/mo ($77.20 per 10k)</strong>{' '}
          across <strong className="font-semibold text-[#201515]">Smartlead</strong> and{' '}
          <strong className="font-semibold text-[#201515]">Instantly.ai</strong> including
          secondary domains and mailboxes.
        </p>
        <AuthorByline updatedAt="December 2026" category="Outbound Cost Calculator" />
      </header>

      <div className="mt-10">
        <ColdEmailCostCalculator sourcePage={SOURCE_PAGE} />
      </div>

      {/* Static Server-Rendered Outbound Benchmark Table */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6663]">
              Quick Reference Dataset
            </p>
            <h2 className="mt-1.5 text-[26px] font-medium tracking-[-0.025em] text-[#201515]">
              Cold Email Stack Cost Reference Table (2026)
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
            <table className="w-full min-w-[640px] border-collapse text-left text-[13px]">
              <caption className="sr-only">
                Precomputed all-in monthly cost comparison across Instantly.ai and Smartlead
              </caption>
              <thead>
                <tr className="border-b border-[#E4DFD9] bg-[#F7F5F2] font-mono text-[11px] uppercase tracking-[0.05em] text-[#6F6663]">
                  <th scope="col" className="px-4 py-3.5">Workload</th>
                  <th scope="col" className="px-4 py-3.5 text-right">Emails / Mo</th>
                  <th scope="col" className="px-4 py-3.5 text-right">Inboxes</th>
                  <th scope="col" className="px-4 py-3.5 text-right">Inbox Infra</th>
                  <th scope="col" className="px-4 py-3.5 text-right">Instantly All-In</th>
                  <th scope="col" className="px-4 py-3.5 text-right">Smartlead All-In</th>
                  <th scope="col" className="px-4 py-3.5 text-right">Lowest / 10k</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4DFD9] tabular-nums">
                {OUTBOUND_BENCHMARK_TABLE.map((row) => (
                  <tr key={row.scenario} className="hover:bg-[#FFFDF9]">
                    <th scope="row" className="px-4 py-3.5 font-semibold text-[#201515]">
                      {row.scenario}
                    </th>
                    <td className="px-4 py-3.5 text-right font-mono text-[#36302E]">{row.emails}</td>
                    <td className="px-4 py-3.5 text-right font-mono text-[#36302E]">{row.inboxes}</td>
                    <td className="px-4 py-3.5 text-right font-mono text-[#36302E]">{row.infra}</td>
                    <td className="px-4 py-3.5 text-right font-mono text-[#201515]">
                      {row.instantlyTotal}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono font-semibold text-[#FF4F00]">
                      {row.smartleadTotal}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono font-semibold text-[#201515]">
                      {row.per10k}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[4px] border border-[#E4DFD9] bg-[#F7F5F2] p-6">
          <h2 className="text-[18px] font-semibold text-[#201515]">Deliverability Sizing Rules Used</h2>
          <ul className="mt-4 space-y-3 text-[14px] leading-relaxed text-[#36302E]">
            <li>
              <strong className="text-[#201515]">Safe Daily Cap:</strong> Keep cold outreach to
              about 30 emails per inbox per business day (~660/month) alongside automated warmup.
            </li>
            <li>
              <strong className="text-[#201515]">Secondary Domains:</strong> Limit to 2–3 inboxes
              per lookalike domain so your primary brand domain reputation is never risked.
            </li>
            <li>
              <strong className="text-[#201515]">Inbox Hosting Estimate:</strong> Models ~$3.50 per
              managed reseller mailbox plus ~$12/year amortized per secondary domain.
            </li>
          </ul>
        </div>

        <div className="rounded-[4px] border border-[#E4DFD9] bg-white p-6">
          <h2 className="text-[18px] font-semibold text-[#201515]">Next Outbound Guides</h2>
          <div className="mt-5 space-y-3">
            <Link
              href="/compare/instantly-vs-smartlead"
              className="group flex items-center justify-between rounded-[4px] border border-[#E4DFD9] p-4 transition-colors hover:border-[#201515]"
            >
              <div>
                <p className="text-[14px] font-semibold text-[#201515] group-hover:text-[#FF4F00]">
                  Instantly.ai vs Smartlead Full Comparison
                </p>
                <p className="text-[12px] text-[#6F6663]">
                  Deliverability, Unibox workflows, API webhooks, and agency pricing
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#6F6663] group-hover:text-[#FF4F00]" />
            </Link>

            <Link
              href="/best/cold-outreach-tools-for-b2b-lead-gen"
              className="group flex items-center justify-between rounded-[4px] border border-[#E4DFD9] p-4 transition-colors hover:border-[#201515]"
            >
              <div>
                <p className="text-[14px] font-semibold text-[#201515] group-hover:text-[#FF4F00]">
                  Best Cold Outreach Tools for B2B Lead Gen
                </p>
                <p className="text-[12px] text-[#6F6663]">
                  Complete B2B lead-gen stack pairing sequencers with AI enrichment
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
          {COLD_EMAIL_FAQS.map((faq) => (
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
