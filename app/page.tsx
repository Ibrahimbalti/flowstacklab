import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { pageMetadata } from '@/lib/metadata';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Calculator,
  Download,
  GitCompare,
  RefreshCw,
  Scale,
  ShieldCheck,
  Sigma,
} from 'lucide-react';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { AffiliateButton } from '@/components/AffiliateButton';
import { ExplainerVideoCard } from '@/components/ExplainerVideoCard';
import { HeroSlider } from '@/components/HeroSlider';
import { JsonLd } from '@/components/JsonLd';
import { SectionHeading } from '@/components/SectionHeading';
import { ToolLogoBadge } from '@/components/ToolLogoBadge';

// Below-the-fold client component; loaded in a separate chunk so its JS
// (HeroBenchmarkSlider + StackRecommenderWidget) doesn't block hero paint.
const WorkloadTabs = dynamic(
  () => import('@/components/WorkloadTabs').then((m) => m.WorkloadTabs),
  {
    loading: () => <div className="min-h-[520px]" aria-hidden="true" />,
  }
);
import { comparisons } from '@/data/comparisons';
import { guides } from '@/data/guides';
import { templates } from '@/data/templates';
import { TOOL_PROFILES } from '@/data/tools';
import { getSiteUrl, SITE_AUTHOR, SITE_DESCRIPTION, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = pageMetadata('/', {
  title: 'AI Automation Pricing Calculators — n8n, Voice, Cold Email',
  description:
    'Price your automation stack before you subscribe. Interactive n8n vs Make.com, AI voice agent and cold email cost calculators, honest comparisons, and free workflow templates.',
  openGraph: {
    // Brand-first for social previews (WhatsApp, Facebook, LinkedIn, X, Instagram).
    // The browser tab keeps the SEO-optimised title above.
    title: 'FlowStackLab — Pricing calculators & honest benchmarks for AI automation stacks',
    description:
      'FlowStackLab is an independent publication with free calculators, head-to-head comparisons and workflow templates for n8n, Make.com, AI voice agents, VPS hosting and cold email stacks.',
  },
  twitter: {
    title: 'FlowStackLab — Pricing calculators for AI automation stacks',
    description:
      'Independent calculators and benchmarks for n8n, Make.com, AI voice agents, VPS hosting and cold email.',
  },
});

const CATEGORIES = [
  {
    label: 'Workflow automation',
    href: '/compare/n8n-vs-make',
    image: '/images/hero-automation-stack.jpg',
    imageAlt: 'n8n and Make.com workflow nodes side by side.',
  },
  {
    label: 'VPS hosting',
    href: '/best/vps-to-self-host-n8n',
    image: '/images/guide-vps-hosting.jpg',
    imageAlt: 'A Linux VPS running a Docker-hosted n8n stack.',
  },
  {
    label: 'AI voice agents',
    href: '/calculators/ai-voice-agent-cost',
    image: '/images/voice-ai-stack.jpg',
    imageAlt: 'Voice AI waveform connected to a phone and chat interface.',
  },
  {
    label: 'Cold email & CRM',
    href: '/best/cold-outreach-tools-for-b2b-lead-gen',
    image: '/images/cold-email-stack.jpg',
    imageAlt: 'Cold email inboxes routed through warmup and into a CRM.',
  },
];

const CALCULATORS = [
  {
    href: '/calculators/n8n-vs-make-pricing',
    title: 'n8n vs Make.com Pricing',
    summary: 'Compare per-run, per-operation and flat server costs at your volume.',
    points: ['Runs and steps per run', 'Three options side by side', '1,000 to 500,000 runs'],
  },
  {
    href: '/calculators/ai-voice-agent-cost',
    title: 'AI Voice Agent Cost',
    summary: 'Estimate voice minutes plus the automation behind your bot.',
    points: ['Voice minutes and tasks', 'Self-hosted, n8n Cloud or Make', 'Cost per minute'],
  },
  {
    href: '/calculators/cold-email-stack-cost',
    title: 'Cold Email Stack Cost',
    summary: 'Add up the sending tool, mailboxes and domains.',
    points: ['Emails per month', 'Instantly vs Smartlead', 'Cost per 10,000 emails'],
  },
];

const REASONS = [
  { icon: Sigma, title: 'Real billing units', text: 'Runs, operations, tasks and server size, not just the headline price.' },
  { icon: Scale, title: 'Cheaper options shown', text: 'Self-hosted and free choices appear even when they pay no commission.' },
  { icon: RefreshCw, title: 'Dated pages', text: 'Comparisons show when they were updated, so you know what to re-check.' },
  { icon: ShieldCheck, title: 'Clear disclosure', text: 'Affiliate links are marked, and rankings cannot be bought.' },
];

const HOME_FAQS = [
  {
    question: 'Is n8n cheaper than Make.com?',
    answer:
      'It often is for long workflows, because n8n counts one execution per run while Make counts each module operation. For short, low-volume scenarios the difference can be small. Use the calculator with your own numbers.',
  },
  {
    question: 'Are the calculators and templates free?',
    answer: 'Yes. The calculators need no account, and the JSON templates are free to download.',
  },
  {
    question: 'Do I have to self-host n8n?',
    answer:
      'No. n8n Cloud is managed for you. Self-hosting can cost less, but you look after updates, backups and security.',
  },
  {
    question: 'How does FlowStackLab earn money?',
    answer:
      'Some outbound links are affiliate links. The site may earn a commission if you sign up, at no extra cost to you.',
  },
  {
    question: 'How accurate are the prices?',
    answer:
      'They are estimates based on published vendor plans. Vendors change prices without notice, so confirm on the official pricing page before buying.',
  },
  {
    question: 'Where should I start?',
    answer:
      'Start with the calculator that matches your next project, then read the related comparison and guide.',
  },
];

const ACTIONS = [
  { href: '/calculators', icon: Calculator, title: 'Open the calculators', text: 'Price your stack in a few minutes' },
  { href: '/templates', icon: Download, title: 'Download free templates', text: 'n8n and Make.com JSON files' },
  { href: '/compare', icon: GitCompare, title: 'Compare tools', text: 'Side-by-side specs and pricing' },
];

export default function HomePage() {
  const siteUrl = getSiteUrl();
  const homeJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_NAME,
      url: siteUrl,
      logo: `${siteUrl}/images/flowstacklab-logo.png`,
      founder: {
        '@type': 'Person',
        name: SITE_AUTHOR.name,
        url: `${siteUrl}/about`,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      url: siteUrl,
      description: SITE_DESCRIPTION,
      publisher: { '@type': 'Organization', name: SITE_NAME },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: 'The Automation Cost Trap: n8n vs Make.com & Self-Hosted VPS Economics (2026)',
      description:
        'An 8-minute Google NotebookLM visual walkthrough comparing n8n Cloud, Make.com per-operation pricing, and self-hosted n8n on a 4 GB Hostinger KVM VPS from 10,000 to 500,000 monthly operations.',
      thumbnailUrl: [
        `${siteUrl}/images/hero-automation-stack.jpg`,
        'https://i.ytimg.com/vi/3claxbY5Ugg/hqdefault.jpg',
      ],
      uploadDate: '2026-12-03T00:00:00Z',
      duration: 'PT8M19S',
      embedUrl: 'https://www.youtube-nocookie.com/embed/3claxbY5Ugg',
      contentUrl: 'https://youtu.be/3claxbY5Ugg',
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}/images/flowstacklab-logo.png`,
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: HOME_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ];

  return (
    <div>
      <JsonLd data={homeJsonLd} />

      <HeroSlider />

      <div className="bg-white">
        <div className="container-xl pt-6 [&>div]:mb-0">
          <AffiliateDisclosureBanner />
        </div>
      </div>

      {/* Categories */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-xl">
          <SectionHeading pill="Browse" title="Explore by category" text="Pick the part of your stack you are working on." />
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {CATEGORIES.map((category) => (
              <Link
                key={category.label}
                href={category.href}
                className="group relative block aspect-[4/3] overflow-hidden rounded-[14px] bg-[#201515]"
              >
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 300px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#201515]/90 via-[#201515]/20 to-transparent" />
                <span className="absolute bottom-3 left-4 right-4 text-[16px] font-semibold text-white">
                  {category.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Every website we compare */}
      <section className="border-t border-[#E4DFD9] bg-[#F7F5F2] py-16 lg:py-20">
        <div className="container-xl">
          <SectionHeading pill="10 tools" title="Tools we compare" text="Starting prices and what each one is good at." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {TOOL_PROFILES.map((tool) => (
              <article
                key={tool.slug}
                className="flex flex-col rounded-[14px] border border-[#E4DFD9] bg-white p-5 transition-shadow hover:shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <ToolLogoBadge slug={tool.slug} size="lg" />
                  <div className="min-w-0">
                    <h3 className="truncate text-[16px] font-semibold text-[#201515]">{tool.name}</h3>
                    <p className="text-[12px] text-[#6F6663]">{tool.category}</p>
                  </div>
                </div>
                <p className="mt-4 text-[13px] leading-relaxed text-[#36302E]">{tool.tagline}</p>
                <div className="mt-auto pt-4">
                  <p className="font-mono text-[20px] font-semibold text-[#B83900]">{tool.price}</p>
                  <p className="mb-3 text-[11px] text-[#6F6663]">{tool.priceNote}</p>
                  <AffiliateButton
                    toolSlug={tool.slug}
                    label="Visit site"
                    sourcePage="/"
                    placement={`home_tool_card_${tool.slug}`}
                    size="sm"
                    fullWidth
                  />
                  {tool.compareHref ? (
                    <Link
                      href={tool.compareHref}
                      className="mt-2 block text-center text-[12px] font-medium text-[#201515] hover:text-[#B83900]"
                    >
                      Compare
                    </Link>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Calculators */}
      <section className="bg-gradient-to-br from-[#FFEDE2] via-[#FFF6F0] to-[#FFDCC8] py-16 lg:py-20">
        <div className="container-xl">
          <SectionHeading pill="Free calculators" title="Know your bill before you subscribe" />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {CALCULATORS.map((calc, index) => (
              <article
                key={calc.href}
                className={`relative flex flex-col rounded-[16px] border bg-white p-6 ${
                  index === 0 ? 'border-[#FF4F00] shadow-lg' : 'border-[#E4DFD9]'
                }`}
              >
                {index === 0 ? (
                  <span className="absolute -top-3 left-6 rounded-full bg-[#FF4F00] px-3 py-1 text-[11px] font-semibold text-white">
                    Start here
                  </span>
                ) : null}
                <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[#201515]">{calc.title}</h3>
                <p className="mt-2 text-[14px] text-[#36302E]">{calc.summary}</p>
                <ul className="mt-5 space-y-2 text-[14px] text-[#36302E]">
                  {calc.points.map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FF4F00]" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  href={calc.href}
                  className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-[6px] bg-[#201515] text-[14px] font-semibold text-white transition-colors hover:bg-[#FF4F00]"
                >
                  Open calculator
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive try-it */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-xl">
          <SectionHeading pill="Try it now" title="Test your own workload" text="Drag the sliders to compare costs, or describe what you are building." />
          <WorkloadTabs />
        </div>
      </section>

      {/* Why us */}
      <section className="bg-[#201515] py-16 lg:py-20">
        <div className="container-xl">
          <SectionHeading dark pill="How we work" title="Why use FlowStackLab?" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {REASONS.map((reason) => (
              <div key={reason.title} className="rounded-[14px] border border-white/10 bg-white/5 p-6">
                <reason.icon className="h-7 w-7 text-[#B83900]" aria-hidden="true" />
                <h3 className="mt-4 text-[17px] font-semibold text-white">{reason.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/70">{reason.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ExplainerVideoCard />

      {/* Comparisons */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-xl">
          <SectionHeading pill="Head to head" title="Popular comparisons" />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {comparisons.map((item) => (
              <Link
                key={item.slug}
                href={`/compare/${item.slug}`}
                className="group flex flex-col rounded-[14px] border border-[#E4DFD9] bg-[#FFFDF9] p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex items-center gap-2">
                  <ToolLogoBadge slug={item.toolA.slug} size="md" />
                  <span className="text-[12px] text-[#6F6663]">vs</span>
                  <ToolLogoBadge slug={item.toolB.slug} size="md" />
                </span>
                <h3 className="mt-4 text-[18px] font-semibold text-[#201515] group-hover:text-[#B83900]">
                  {item.toolA.name} vs {item.toolB.name}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#36302E]">{item.summary}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13px] font-semibold text-[#B83900]">
                  Read comparison
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="border-t border-[#E4DFD9] bg-[#F7F5F2] py-16 lg:py-20">
        <div className="container-xl">
          <SectionHeading pill="Ranked guides" title="Find the best tool for the job" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {guides.map((guide, index) => (
              <Link
                key={guide.slug}
                href={`/best/${guide.slug}`}
                className="group flex flex-col overflow-hidden rounded-[14px] border border-[#E4DFD9] bg-white transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={CATEGORIES[[1, 2, 0, 3][index % 4]].image}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 50vw, 300px"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6F6663]">
                    {guide.eyebrow}
                  </p>
                  <h3 className="mt-2 text-[16px] font-semibold leading-snug text-[#201515] group-hover:text-[#B83900]">
                    {guide.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Templates */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-xl">
          <SectionHeading pill="Free downloads" title="Workflow templates" text="Import the JSON, add your credentials and test." />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {templates.map((tpl) => (
              <Link
                key={tpl.slug}
                href={`/templates/${tpl.slug}`}
                className="group rounded-[14px] border border-[#E4DFD9] bg-[#FFFDF9] p-6 transition-shadow hover:shadow-lg"
              >
                <p className="text-[12px] text-[#6F6663]">
                  {tpl.platform} &middot; about {tpl.estimatedSetupMinutes} min setup
                </p>
                <h3 className="mt-2 text-[18px] font-semibold text-[#201515] group-hover:text-[#B83900]">
                  {tpl.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#36302E]">{tpl.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#B83900]">
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Get the template
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[#E4DFD9] bg-[#F7F5F2] py-16 lg:py-20">
        <div className="container-xl">
          <SectionHeading pill="FAQ" title="Common questions" />
          <div className="mt-10 grid items-start gap-x-8 lg:grid-cols-2">
            {HOME_FAQS.map((faq) => (
              <details key={faq.question} className="group border-b border-[#E4DFD9] py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold text-[#201515]">
                  {faq.question}
                  <span className="text-[22px] leading-none text-[#B83900] group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[14px] leading-relaxed text-[#36302E]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing call to action; -mb-24 closes the gap above the footer */}
      <section className="-mb-24 bg-[#201515] py-16">
        <div className="container-xl grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-[44px]">
              Build your automation stack <span className="text-[#B83900]">without overpaying.</span>
            </h2>
            <p className="mt-4 max-w-md text-[16px] text-white/75">
              Calculate, compare and download. All free, no signup.
            </p>
          </div>
          <div className="space-y-3">
            {ACTIONS.map((action, index) => (
              <Link
                key={action.href}
                href={action.href}
                className={`group flex items-center gap-4 rounded-[12px] p-4 text-white transition-colors ${
                  index === 0 ? 'bg-[#FF4F00] hover:bg-[#E04500]' : 'border border-white/15 bg-white/5 hover:bg-white/10'
                }`}
              >
                <action.icon className="h-6 w-6 shrink-0" aria-hidden="true" />
                <span className="flex-1">
                  <span className="block text-[15px] font-semibold">{action.title}</span>
                  <span className="block text-[13px] text-white/80">{action.text}</span>
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
