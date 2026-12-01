import type { Metadata } from 'next';
import { SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Affiliate Disclosure',
  description: `FTC affiliate relationship disclosure and editorial independence policy for ${SITE_NAME}.`,
  alternates: {
    canonical: '/affiliate-disclosure',
  },
};

export default function AffiliateDisclosurePage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
        Affiliate Disclosure
      </h1>
      <p className="mt-2 text-xs text-slate-500">Last updated: December 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
        <p>
          In accordance with Federal Trade Commission (FTC) guidelines and partner program
          requirements, <strong>{SITE_NAME}</strong> discloses that some outbound links to
          software platforms, AI APIs, and cloud hosting providers on this website are affiliate
          referral links.
        </p>

        <section>
          <h2 className="text-lg font-bold text-slate-900">How Affiliate Links Work</h2>
          <p className="mt-2">
            When you click an outbound button or link routed through our{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">/go/</code> redirect path
            and subsequently sign up for a paid plan with a third-party vendor (such as n8n,
            Make.com, ElevenLabs, Hostinger, DigitalOcean, Instantly.ai, or GoHighLevel),{' '}
            {SITE_NAME} may receive a referral commission at <strong>no additional cost to you</strong>.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">Editorial Independence</h2>
          <p className="mt-2">
            Our interactive pricing calculators, side-by-side comparison tables, and infrastructure
            recommendations are based on published vendor pricing tiers, technical specifications,
            and practical deployment tradeoffs. Affiliate partnerships never dictate calculator
            formulas or hide lower-cost alternatives (such as self-hosting open/fair-code tools).
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">No Direct Sales or Checkout</h2>
          <p className="mt-2">
            {SITE_NAME} is an independent informational and comparison hub. We do not sell
            software subscriptions directly, process credit card payments, or provide official
            customer support on behalf of third-party vendors. Always verify final pricing and
            terms directly on the provider&apos;s website before purchasing.
          </p>
        </section>
      </div>
    </article>
  );
}
