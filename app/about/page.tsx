import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { PageContentSections } from '@/components/PageContentSections';
import { getSiteUrl, SITE_AUTHOR, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About FlowStackLab & Editorial Methodology',
  description: `Meet ${SITE_AUTHOR.name}, the engineer behind ${SITE_NAME}, and learn how we test, model, and benchmark AI workflow and self-hosted automation stacks.`,
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  const siteUrl = getSiteUrl();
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
    <article className="container-xl py-12 lg:py-16">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={[{ label: 'About & Methodology', href: '/about' }]} />

      <header className="max-w-4xl">
        <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#6F6663]">
          ABOUT {SITE_NAME.toUpperCase()}
        </p>
        <h1 className="mt-3 text-[36px] font-medium leading-[1.06] tracking-[-0.035em] text-[#201515] sm:text-[52px]">
          Built by engineers tired of{' '}
          <span className="text-[#FF4F00]">hidden SaaS automation markups.</span>
        </h1>
        <p className="mt-4 max-w-[660px] text-[18px] leading-[28px] text-[#36302E]">
          {SITE_NAME} is an independent technical publication and interactive calculator hub
          focused on the real unit economics of AI automation stacks—n8n, Make.com, ElevenLabs,
          Instantly.ai, GoHighLevel, and self-hosted Linux VPS infrastructure.
        </p>
      </header>

      <hr className="mt-8 border-t border-[#201515]" />

      {/* Author Bio Card */}
      <section className="mt-10 rounded-[4px] border border-[#E4DFD9] bg-white p-6 sm:p-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6663]">
          Author &amp; Lead Reviewer
        </p>
        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-[22px] font-semibold text-[#201515]">{SITE_AUTHOR.name}</h2>
            <p className="mt-0.5 font-mono text-[12px] text-[#FF4F00]">{SITE_AUTHOR.role}</p>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#36302E]">
              {SITE_AUTHOR.bio} Every calculator formula, Docker Compose config, and downloadable
              n8n/Make JSON workflow published on {SITE_NAME} is authored and verified directly on
              real Ubuntu VPS and PostgreSQL environments before publication.
            </p>
          </div>
          <a
            href={SITE_AUTHOR.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-[4px] border border-[#201515] bg-transparent px-4 text-[13px] font-medium text-[#201515] transition-colors hover:bg-[#F7F5F2]"
          >
            GitHub Profile
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Methodology */}
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-[4px] border border-[#E4DFD9] bg-white p-6">
          <h2 className="text-[18px] font-semibold text-[#201515]">
            How We Benchmark Pricing &amp; Limits
          </h2>
          <ul className="mt-4 space-y-3 text-[14px] text-[#36302E]">
            {[
              'We model real billing units (Make operations vs n8n executions vs flat VPS RAM/vCPU) rather than headline starter prices.',
              'We include hidden infrastructure costs—such as secondary cold-email domains, reseller mailboxes, and VPS swap/RAM sizing.',
              'All workflow blueprints are exported as valid JSON files tested for clean import into n8n and Make.com.',
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4F00]"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[4px] border border-[#E4DFD9] bg-[#F7F5F2] p-6">
          <h2 className="text-[18px] font-semibold text-[#201515]">
            Editorial Independence &amp; Disclosure
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[#36302E]">
            {SITE_NAME} is reader-supported via partner referral programs. Outbound partner links
            are routed through <code className="font-mono text-[12px]">/go/</code> and explicitly
            tagged with{' '}
            <code className="font-mono text-[12px]">rel=&quot;sponsored nofollow&quot;</code>.
          </p>
          <p className="mt-3 text-[14px] leading-relaxed text-[#36302E]">
            Referral commissions never alter calculator math or hide lower-cost self-hosted
            options. Read our full{' '}
            <Link
              href="/affiliate-disclosure"
              className="text-[#FF4F00] underline underline-offset-4 hover:text-[#E04500]"
            >
              FTC Affiliate Disclosure
            </Link>{' '}
            and{' '}
            <Link
              href="/privacy-policy"
              className="text-[#FF4F00] underline underline-offset-4 hover:text-[#E04500]"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </section>

      <PageContentSections route="/about" />
    </article>
  );
}
