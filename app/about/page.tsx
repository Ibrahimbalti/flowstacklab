import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Band, HeroAnswer, PageHero } from '@/components/PageParts';
import { getPageLastModified } from '@/lib/last-modified';
import { comparisons } from '@/data/comparisons';
import { guides } from '@/data/guides';
import { templates } from '@/data/templates';
import { JsonLd } from '@/components/JsonLd';
import { PageContentSections } from '@/components/PageContentSections';
import { getSiteUrl, SITE_AUTHOR, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = pageMetadata('/about', {
  title: 'About FlowStackLab & Editorial Methodology',
  description: `Meet ${SITE_AUTHOR.name}, the engineer behind ${SITE_NAME}, and learn how we test, model, and benchmark AI workflow and self-hosted automation stacks.`,
});

export default function AboutPage() {
  const siteUrl = getSiteUrl();
  const stats = [
    { value: 3, label: 'Cost calculators', href: '/calculators' },
    { value: comparisons.length, label: 'Comparisons', href: '/compare' },
    { value: guides.length, label: 'Stack guides', href: '/best' },
    { value: templates.length, label: 'Free templates', href: '/templates' },
  ];
  const lastVerified = new Date(getPageLastModified('/calculators/n8n-vs-make-pricing'))
    .toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  const initials = SITE_AUTHOR.name
    .split(' ')
    .map((part) => part[0])
    .join('');

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: `About ${SITE_NAME}`,
      url: `${siteUrl}/about`,
      description: `Editorial standards, pricing benchmark methodology, and author profile for ${SITE_NAME}.`,
      mainEntity: {
        '@type': 'Person',
        name: SITE_AUTHOR.name,
        jobTitle: SITE_AUTHOR.role,
        description: SITE_AUTHOR.bio,
        url: `${siteUrl}/about`,
        sameAs: [SITE_AUTHOR.githubUrl],
        worksFor: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: siteUrl,
        },
      },
    },
  ];

  return (
    <article>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[{ label: 'About & Methodology', href: '/about' }]}
        pill={`About ${SITE_NAME}`}
        title={
          <>
            Built by engineers tired of{' '}
            <span className="text-[#B83900]">hidden SaaS automation markups.</span>
          </>
        }
        links={[]}
        disclosure={false}
      >
        <HeroAnswer>
          {SITE_NAME} is an independent technical publication and interactive calculator hub
          focused on the real unit economics of AI automation stacks—n8n, Make.com, ElevenLabs,
          Instantly.ai, GoHighLevel, and self-hosted Linux VPS infrastructure.
        </HeroAnswer>
      </PageHero>

      <div className="container-xl py-12 lg:py-16">
        <div className="mx-auto max-w-6xl space-y-6">
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((stat) => (
              <li key={stat.href}>
                <Link
                  href={stat.href}
                  className="block rounded-[16px] border border-[#E4DFD9] bg-white p-6 text-center transition-colors hover:border-[#FF4F00]"
                >
                  <span className="block font-mono text-[40px] font-semibold text-[#B83900] tabular-nums">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-[14px] font-medium text-[#201515]">
                    {stat.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Author */}
          <section className="rounded-[16px] bg-[#201515] p-6 sm:p-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <span
                aria-hidden="true"
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#FF4F00] font-mono text-[26px] font-semibold text-white"
              >
                {initials}
              </span>
              <div className="flex-1">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#FF8A4C]">
                  Author &amp; lead reviewer
                </p>
                <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.025em] text-white">
                  {SITE_AUTHOR.name}
                </h2>
                <p className="mt-1 text-[14px] text-white/60">{SITE_AUTHOR.role}</p>
                <ul className="mt-3 flex flex-wrap gap-2 text-[12px] text-white/75">
                  <li className="rounded-full border border-white/20 px-2.5 py-0.5">
                    8+ years production Node.js &amp; PostgreSQL
                  </li>
                  <li className="rounded-full border border-white/20 px-2.5 py-0.5">
                    Ships self-hosted n8n stacks
                  </li>
                  <li className="rounded-full border border-white/20 px-2.5 py-0.5">
                    Make.com &amp; Zapier scenarios in production
                  </li>
                </ul>
                <p className="mt-4 text-[13px] text-white/60">
                  Prices last verified: {lastVerified}
                </p>
                <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-white/80">
                  {SITE_AUTHOR.bio} The calculator formulas and downloadable n8n and Make.com
                  workflow files on {SITE_NAME} are written and published by {SITE_AUTHOR.name}.
                </p>
                <a
                  href={SITE_AUTHOR.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex h-11 items-center gap-1.5 rounded-[4px] bg-white px-5 text-[14px] font-medium text-[#201515] transition-colors hover:bg-[#FFEDE2]"
                >
                  GitHub Profile
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          {/* Methodology */}
          <div className="grid gap-6 md:grid-cols-2">
            <section className="rounded-[16px] border border-[#E4DFD9] bg-white p-6 sm:p-8">
              <h2 className="text-[20px] font-semibold text-[#201515]">
                How We Benchmark Pricing &amp; Limits
              </h2>
              <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#36302E]">
                {[
                  'We model real billing units (Make operations vs n8n executions vs flat VPS RAM/vCPU) rather than headline starter prices.',
                  'We include hidden infrastructure costs—such as secondary cold-email domains, reseller mailboxes, and VPS swap/RAM sizing.',
                  'Workflow blueprints are published as readable JSON, so you can inspect every step before importing it.',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#B83900]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-[16px] border border-[#FFD6BF] bg-[#FFF4EC] p-6 sm:p-8">
              <h2 className="text-[20px] font-semibold text-[#201515]">
                Editorial Independence &amp; Disclosure
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#36302E]">
                {SITE_NAME} is reader-supported via partner referral programs. Outbound partner
                links are routed through <code className="font-mono text-[13px]">/go/</code> and
                explicitly tagged with{' '}
                <code className="font-mono text-[13px]">rel=&quot;sponsored nofollow&quot;</code>.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-[#36302E]">
                Referral commissions never alter calculator math or hide lower-cost self-hosted
                options. Read our full{' '}
                <Link
                  href="/affiliate-disclosure"
                  className="text-[#B83900] underline underline-offset-4 hover:text-[#E04500]"
                >
                  FTC Affiliate Disclosure
                </Link>{' '}
                and{' '}
                <Link
                  href="/privacy-policy"
                  className="text-[#B83900] underline underline-offset-4 hover:text-[#E04500]"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </div>

      <Band tone="sand">
        <PageContentSections route="/about" variant="cards" />
      </Band>
    </article>
  );
}
