import type { Metadata } from 'next';
import { PageContentSections } from '@/components/PageContentSections';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { getSiteUrl, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Interactive AI Automation Cost Calculators (n8n, Voice, Cold Email)',
  description:
    'Free interactive calculators that model your real monthly bill across n8n Cloud vs Make.com vs self-hosted VPS, ElevenLabs voice agents, and B2B cold email stacks.',
  alternates: {
    canonical: '/calculators',
  },
};

interface CalculatorCard {
  index: string;
  href: string;
  category: string;
  title: string;
  summary: string;
  metric: string;
  image: string;
  imageAlt: string;
}

const CALCULATORS: CalculatorCard[] = [
  {
    index: '01',
    href: '/calculators/n8n-vs-make-pricing',
    category: 'Workflow Engines',
    title: 'n8n vs Make.com Pricing',
    summary:
      'Models Make.com per-module operations against n8n Cloud executions and flat-rate self-hosted VPS hardware from 1,000 to 500,000 monthly runs.',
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
      'Combines ElevenLabs spoken minutes with webhook orchestration across self-hosted n8n, n8n Cloud, and Make.com for phone and WhatsApp bots.',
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
      'All-in cost per 10,000 emails across Instantly.ai vs Smartlead including secondary domains and mailbox infrastructure.',
    metric: '5k–200k emails/mo',
    image: '/images/cold-email-stack.jpg',
    imageAlt: 'B2B cold email multi-inbox routing and lead qualification diagram',
  },
];

export default function CalculatorsHubPage() {
  const siteUrl = getSiteUrl();

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${SITE_NAME} Interactive Cost Calculators`,
      url: `${siteUrl}/calculators`,
      description:
        'Interactive calculators modelling real monthly costs for AI workflow automation, voice agents, and B2B cold email stacks.',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: CALCULATORS.map((calc, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: calc.title,
          url: `${siteUrl}${calc.href}`,
        })),
      },
    },
  ];

  return (
    <div className="container-xl py-12 lg:py-16">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={[{ label: 'Calculators', href: '/calculators' }]} />
      <AffiliateDisclosureBanner />

      <header className="max-w-3xl">
        <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#6F6663]">
          Interactive Cost Models
        </p>
        <h1 className="mt-3 text-[36px] font-medium leading-[1.06] tracking-[-0.035em] text-[#201515] sm:text-[52px]">
          Calculate your real monthly bill before you subscribe.
        </h1>
        <p className="mt-4 text-[18px] leading-[28px] text-[#36302E]">
          Every calculator uses published vendor billing meters — per-operation, per-execution, and
          flat VPS pricing — so you can model your exact volume instead of trusting a headline plan
          price.
        </p>
      </header>

      <hr className="mt-8 border-t border-[#201515]" />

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
                <h2 className="mt-3 text-[20px] font-semibold tracking-[-0.02em] text-[#201515] group-hover:text-[#FF4F00]">
                  {calc.title}
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#36302E]">{calc.summary}</p>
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

      <PageContentSections route="/calculators" />
    </div>
  );
}
