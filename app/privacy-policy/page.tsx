import type { Metadata } from 'next';
import { SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy Policy detailing analytics, outbound affiliate click logging, and data practices on ${SITE_NAME}.`,
  alternates: {
    canonical: '/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Privacy Policy</h1>
      <p className="mt-2 text-xs text-slate-500">Last updated: December 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
        <p>
          <strong>{SITE_NAME}</strong> respects your privacy. This policy explains what limited
          technical information is collected when you browse our calculators, comparisons, and
          guides, or click outbound partner links.
        </p>

        <section>
          <h2 className="text-lg font-bold text-slate-900">1. Information We Collect</h2>
          <p className="mt-2">
            We do not require user accounts, logins, or payment details to use {SITE_NAME}. When
            you click an outbound affiliate link (<code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">/go/[tool]</code>),
            our server logs minimal aggregated referral telemetry in our database:
          </p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>A randomly generated anonymous click identifier (UUID) for conversion attribution.</li>
            <li>The page and button placement where the click originated.</li>
            <li>Standard HTTP metadata such as referring URL, country code header (if present), and browser user-agent string.</li>
          </ul>
          <p className="mt-2">
            We do not store your name, email address, or payment information as part of affiliate
            click tracking.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">
            2. Third-Party Partner Websites &amp; Cookies
          </h2>
          <p className="mt-2">
            When you leave {SITE_NAME} via a partner link, the destination vendor or affiliate
            network (such as PartnerStack or impact.com) may set attribution cookies on their
            domain according to their own privacy policy. We do not control third-party cookies
            set after you leave our site.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">3. Analytics &amp; Log Retention</h2>
          <p className="mt-2">
            Server access logs and anonymized outbound click metrics are used strictly to measure
            site performance, diagnose broken links, and reconcile partner referrals. We never sell
            personal visitor data to third parties.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">4. Policy Updates</h2>
          <p className="mt-2">
            We may update this Privacy Policy periodically as our site and compliance standards
            evolve. Changes take effect immediately upon posting to this page.
          </p>
        </section>
      </div>
    </article>
  );
}
