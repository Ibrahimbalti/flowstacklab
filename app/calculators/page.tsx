import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { PageContentSections } from '@/components/PageContentSections';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { getSiteUrl, SITE_NAME } from '@/lib/site';
import { Band, PageHero, HeroAnswer } from '@/components/PageParts';

export const metadata: Metadata = pageMetadata('/calculators', {
  title: 'Interactive AI Automation Cost Calculators (n8n, Voice, Cold Email)',
  description:
    'Free interactive calculators that model your real monthly bill across n8n Cloud vs Make.com vs self-hosted VPS, ElevenLabs voice agents, and B2B cold email stacks.',
});

interface CalculatorCard {
  index: string;
  href: string;
  category: string;
  title: string;
  summary: string;
  metric: string;
  points: string[];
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
    points: ['Runs and steps per run', 'Three options side by side', 'Yearly savings'],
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
    points: ['Voice minutes and tasks', 'Self-hosted, n8n Cloud or Make', 'Cost per minute'],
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
    points: ['Emails and inboxes', 'Instantly vs Smartlead', 'Cost per 10,000 emails'],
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
    <div>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[{ label: 'Calculators', href: '/calculators' }]}
        pill="Interactive cost models"
        title="Calculate your real monthly bill before you subscribe."
      >
        <HeroAnswer>
          Every calculator uses published vendor billing meters — per-operation, per-execution, and
          flat VPS pricing — so you can model your exact volume instead of trusting a headline plan
          price.
        </HeroAnswer>
      </PageHero>

      <div className="container-xl py-12 lg:py-16">
        <div className="grid gap-5 lg:grid-cols-3">
          {CALCULATORS.map((calc) => (
            <Link
              key={calc.href}
              href={calc.href}
              className="group flex flex-col overflow-hidden rounded-[16px] border border-[#E4DFD9] bg-white transition-all hover:-translate-y-1 hover:border-[#FF4F00] hover:shadow-lg"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#201515]">
                <Image
                  src={calc.image}
                  alt={calc.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-[12px] font-semibold text-[#201515]">
                  {calc.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#201515] group-hover:text-[#B83900]">
                  {calc.title}
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-[#36302E]">{calc.summary}</p>
                <ul className="mt-4 mb-6 space-y-2 text-[14px] text-[#36302E]">
                  {calc.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B83900]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#E4DFD9] pt-4 text-[13px]">
                  <span className="font-mono text-[#6F6663]">{calc.metric}</span>
                  <span className="inline-flex h-9 items-center gap-1.5 rounded-[4px] bg-[#FF4F00] px-3.5 font-medium text-white transition-colors group-hover:bg-[#E04500]">
                    Open calculator
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <Band tone="sand">
        <PageContentSections route="/calculators" variant="cards" />
      </Band>
    </div>
  );
}
