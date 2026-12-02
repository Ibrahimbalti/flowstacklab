import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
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
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={[{ label: 'About & Methodology', href: '/about' }]} />

      <header className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
          About {SITE_NAME}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-neutral-950 sm:text-4xl">
          Built by engineers tired of hidden SaaS automation markups
        </h1>
        <p className="mt-4 text-base leading-relaxed text-neutral-600">
          {SITE_NAME} is an independent technical publication and interactive calculator hub
          focused on the unit economics of modern AI automation stacks—specifically workflow
          engines (n8n, Make.com, Zapier), AI voice APIs (ElevenLabs), B2B outbound sequencers
          (Instantly.ai, Smartlead), agency CRMs (GoHighLevel, HubSpot), and self-hosted Linux VPS
          infrastructure.
        </p>
      </header>

      {/* Author Bio Card */}
      <section className="mt-10 rounded-lg border border-neutral-200 bg-white p-6 sm:p-8">
        <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
          Author &amp; Lead Reviewer
        </p>
        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-neutral-950">{SITE_AUTHOR.name}</h2>
            <p className="mt-0.5 font-mono text-xs text-blue-700">{SITE_AUTHOR.role}</p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600">
              {SITE_AUTHOR.bio} Every calculator formula, Docker Compose config, and downloadable
              n8n/Make JSON workflow published on {SITE_NAME} is authored and verified directly on
              real Ubuntu VPS and PostgreSQL environments before publication.
            </p>
          </div>
          <a
            href={SITE_AUTHOR.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-3.5 py-2 text-xs font-medium text-neutral-900 transition-colors hover:border-neutral-900"
          >
            GitHub Profile
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Methodology */}
      <section className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="rounded-lg border border-neutral-200 bg-white p-6">
          <h2 className="text-base font-semibold text-neutral-950">
            How We Benchmark Pricing &amp; Limits
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-neutral-600">
            {[
              'We model real billing units (Make operations vs n8n executions vs flat VPS RAM/vCPU) rather than headline starter prices.',
              'We include hidden infrastructure costs—such as secondary cold-email domains, reseller mailboxes, and VPS swap/RAM sizing.',
              'All workflow blueprints are exported as valid JSON files tested for clean import into n8n and Make.com.',
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-neutral-200 bg-white p-6">
          <h2 className="text-base font-semibold text-neutral-950">
            Editorial Independence &amp; Disclosure
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            {SITE_NAME} is reader-supported via partner referral programs. Outbound partner links
            are routed through <code className="font-mono text-xs">/go/</code> and explicitly
            tagged with <code className="font-mono text-xs">rel=&quot;sponsored nofollow&quot;</code>.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            Referral commissions never alter calculator math or hide lower-cost self-hosted
            options. Read our full{' '}
            <Link
              href="/affiliate-disclosure"
              className="text-blue-700 underline underline-offset-4 hover:text-blue-800"
            >
              FTC Affiliate Disclosure
            </Link>{' '}
            and{' '}
            <Link
              href="/privacy-policy"
              className="text-blue-700 underline underline-offset-4 hover:text-blue-800"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </section>
    </article>
  );
}
