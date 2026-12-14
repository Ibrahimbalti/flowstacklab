import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { PageContentSections } from '@/components/PageContentSections';
import { AuthorByline } from '@/components/AuthorByline';
import { ColdEmailCostCalculator } from '@/components/ColdEmailCostCalculator';
import { JsonLd } from '@/components/JsonLd';
import { RelatedClusterLinks } from '@/components/RelatedClusterLinks';
import { SourceCitations } from '@/components/SourceCitations';
import { getClusterLinksForRoute, getRouteLastModified } from '@/data/clusters';
import { getPrimarySourcesBySlugs } from '@/data/sources';
import { getSiteUrl, SITE_AUTHOR, SITE_NAME } from '@/lib/site';
import {
  Band,
  BenchmarkTable,
  PageHero,
  CsvDownloadLink,
  FaqList,
  HeroAnswer,
  ResourceLinks,
} from '@/components/PageParts';
import { SectionHeading } from '@/components/SectionHeading';

export const metadata: Metadata = pageMetadata('/calculators/cold-email-stack-cost', {
  title: 'Cold Email Stack Cost Calculator (Instantly.ai vs Smartlead)',
  description:
    'Calculate your cost per 10,000 B2B cold outreach emails across Instantly.ai vs Smartlead plus secondary domains and sending inboxes.',
});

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
    <div>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[
          { label: 'Calculators', href: '/calculators' },
          { label: 'Cold Email Stack Cost', href: SOURCE_PAGE },
        ]}
        current={SOURCE_PAGE}
        pill="Outbound cost model"
        title="Cold Email Stack Cost Calculator"
      >
        <HeroAnswer>
          At 50,000 cold emails/month across 76 warmed-up mailboxes, an all-in outbound stack
          averages <strong className="font-semibold text-[#B83900]">$386–$389/mo ($77.20 per 10k)</strong>{' '}
          across <strong className="font-semibold text-[#201515]">Smartlead</strong> and{' '}
          <strong className="font-semibold text-[#201515]">Instantly.ai</strong> including
          secondary domains and mailboxes.
        </HeroAnswer>
        <div className="[&>div]:justify-center">
          <AuthorByline updatedAt="December 2026" category="Outbound Cost Calculator" />
        </div>
      </PageHero>

      <div className="container-xl py-10 lg:py-14">
        <ColdEmailCostCalculator sourcePage={SOURCE_PAGE} />
      </div>

      <Band tone="sand">
        <SectionHeading
          pill="Quick reference"
          title="Cold Email Stack Cost Reference Table (2026)"
          text="Founder, growth and agency volumes with sequencer and inbox costs."
        />
        <BenchmarkTable
          caption="Precomputed all-in monthly cost comparison across Instantly.ai and Smartlead"
          columns={['Workload', 'Emails / Mo', 'Inboxes', 'Inbox Infra', 'Instantly All-In', 'Smartlead All-In', 'Lowest / 10k']}
          highlight={5}
          rows={OUTBOUND_BENCHMARK_TABLE.map((row) => [
            row.scenario,
            row.emails,
            row.inboxes,
            row.infra,
            row.instantlyTotal,
            row.smartleadTotal,
            row.per10k,
          ])}
        />
        <div className="mt-5 flex justify-center">
          <CsvDownloadLink />
        </div>
      </Band>

      <Band tone="white">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-[16px] border border-[#E4DFD9] bg-[#F7F5F2] p-6 sm:p-8">
            <h2 className="text-[20px] font-semibold text-[#201515]">Deliverability Sizing Rules Used</h2>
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

          <div className="rounded-[16px] border border-[#E4DFD9] bg-white p-6 sm:p-8">
            <h2 className="text-[20px] font-semibold text-[#201515]">Next Outbound Guides</h2>
            <ResourceLinks
              links={[
                { href: '/compare/instantly-vs-smartlead', title: 'Instantly.ai vs Smartlead Full Comparison', text: 'Deliverability, Unibox workflows, API webhooks, and agency pricing' },
                { href: '/best/cold-outreach-tools-for-b2b-lead-gen', title: 'Best Cold Outreach Tools for B2B Lead Gen', text: 'Complete B2B lead-gen stack pairing sequencers with AI enrichment' },
              ]}
            />
          </div>
        </div>
        <SourceCitations sources={sources} />
      </Band>

      <Band tone="sand">
        <SectionHeading pill="FAQ" title="Frequently Asked Questions" />
        <FaqList faqs={COLD_EMAIL_FAQS} />
      </Band>

      <Band tone="white">
        <PageContentSections route={SOURCE_PAGE} variant="cards" />
      </Band>

      <Band tone="cream">
        <RelatedClusterLinks links={getClusterLinksForRoute(SOURCE_PAGE)} />
      </Band>
    </div>
  );
}
