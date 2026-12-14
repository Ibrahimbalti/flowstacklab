import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { PageContentSections } from '@/components/PageContentSections';
import { AuthorByline } from '@/components/AuthorByline';
import { AutomationCostCalculator } from '@/components/AutomationCostCalculator';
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

export const metadata: Metadata = pageMetadata('/calculators/n8n-vs-make-pricing', {
  title: 'n8n vs Make.com Pricing Calculator (Cloud vs Self-Hosted VPS)',
  description:
    'Calculate your true monthly automation cost across Make.com operations, n8n Cloud executions, and self-hosted n8n on a Hostinger KVM VPS.',
});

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
    <div>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[
          { label: 'Calculators', href: '/calculators' },
          { label: 'n8n vs Make.com Pricing', href: SOURCE_PAGE },
        ]}
        current={SOURCE_PAGE}
        pill="Interactive cost model"
        title="n8n vs Make.com Pricing Calculator"
      >
        <HeroAnswer>
          At 25,000 ten-step workflows per month,{' '}
          <strong className="font-semibold text-[#201515]">Self-Hosted n8n on Hostinger KVM 1</strong>{' '}
          costs <strong className="font-semibold text-[#B83900]">$4.99/mo</strong> versus{' '}
          <strong className="font-semibold text-[#201515]">$145/mo on n8n Cloud</strong> and{' '}
          <strong className="font-semibold text-[#201515]">$219/mo on Make.com</strong> (250,000
          operations) — $2,568/year less than Make.com at the same workload.
        </HeroAnswer>
        <div className="[&>div]:justify-center">
          <AuthorByline updatedAt="December 2026" category="Workflow Cost Calculator" />
        </div>
      </PageHero>

      <div className="container-xl py-10 lg:py-14">
        <AutomationCostCalculator sourcePage={SOURCE_PAGE} />
      </div>

      <Band tone="sand">
        <SectionHeading
          pill="Quick reference"
          title="n8n vs Make.com Monthly Cost Reference Table (2026)"
          text="Four common workloads, priced across all three options."
        />
        <BenchmarkTable
          caption="Precomputed monthly cost comparison across Self-Hosted n8n, n8n Cloud, and Make.com"
          columns={['Workload', 'Runs / Mo', 'Steps', 'Make Ops', 'Self-Hosted n8n', 'n8n Cloud', 'Make.com', 'Annual Savings']}
          highlight={4}
          rows={BENCHMARK_TABLE.map((row) => [
            row.scenario,
            row.runs,
            row.steps,
            row.makeOps,
            row.selfHosted,
            row.n8nCloud,
            row.makeCost,
            row.savings,
          ])}
        />
        <div className="mt-5 flex justify-center">
          <CsvDownloadLink />
        </div>
      </Band>

      <Band tone="white">
        {/* Video Walkthrough Powered by Google NotebookLM */}
      <section className="mt-14 rounded-[12px] border border-[#E4DFD9] bg-[#F7F5F2] p-6 sm:p-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#B83900]">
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
      </Band>

      <Band tone="cream">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-[16px] border border-[#E4DFD9] bg-[#F7F5F2] p-6 sm:p-8">
            <h2 className="text-[20px] font-semibold text-[#201515]">How This Pricing Model Works</h2>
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

          <div className="rounded-[16px] border border-[#E4DFD9] bg-white p-6 sm:p-8">
            <h2 className="text-[20px] font-semibold text-[#201515]">Recommended Next Reads</h2>
            <ResourceLinks
              links={[
                { href: '/compare/n8n-vs-make', title: 'n8n vs Make.com Full Feature Benchmark', text: 'Webhooks, AI agent nodes, error handling, and agency handoff tradeoffs' },
                { href: '/best/vps-to-self-host-n8n', title: 'Best VPS to Self-Host n8n (With Docker Compose)', text: 'RAM benchmarks and copy-paste Ubuntu 24.04 production setup' },
              ]}
            />
          </div>
        </div>
        <SourceCitations sources={sources} />
      </Band>

      <Band tone="sand">
        <SectionHeading pill="FAQ" title="Frequently Asked Questions" />
        <FaqList faqs={CALCULATOR_FAQS} />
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
