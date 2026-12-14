import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import Link from 'next/link';
import { LegalPage } from '@/components/LegalPage';
import { TOOL_PROFILES } from '@/data/tools';
import { SITE_NAME } from '@/lib/site';

export const metadata: Metadata = pageMetadata('/affiliate-disclosure', {
  title: 'Affiliate Disclosure',
  description: `FTC-compliant affiliate disclosure for ${SITE_NAME}: how partner links work, which vendors we may earn from, and the editorial independence rules behind every ranking on the site.`,
});

export default function AffiliateDisclosurePage() {
  const toolNames = TOOL_PROFILES.map((tool) => tool.name).join(', ');

  return (
    <LegalPage
      path="/affiliate-disclosure"
      title="Affiliate Disclosure"
      updated="December 2026"
      intro={
        <>
          In accordance with Federal Trade Commission (FTC) guidelines and partner program
          requirements, {SITE_NAME} discloses that some outbound links to software platforms, AI
          APIs and cloud hosting providers on this website are affiliate referral links.
        </>
      }
      summary={[
        { title: 'No extra cost', text: 'A referral commission never changes the price you pay.' },
        {
          title: 'Independent estimates',
          text: 'Partnerships do not change calculator formulas or hide cheaper options.',
        },
        {
          title: 'We sell nothing',
          text: 'You buy from the vendor, on the vendor’s own website and terms.',
        },
      ]}
      sections={[
        {
          id: 'how-links-work',
          title: 'How affiliate links work',
          body: (
            <>
              <p>
                When you click an outbound button or link routed through our <code>/go/</code>{' '}
                redirect path and then sign up for a paid plan with a third-party vendor,{' '}
                {SITE_NAME} may receive a referral commission at{' '}
                <strong>no additional cost to you</strong>.
              </p>
              <p>The tools we link to this way are: {toolNames}.</p>
            </>
          ),
        },
        {
          id: 'recognise-links',
          title: 'How to recognise them',
          body: (
            <ul>
              <li>Partner buttons carry an arrow icon and open in a new tab.</li>
              <li>Their address starts with <code>/go/</code> before redirecting to the vendor.</li>
              <li>They are marked as sponsored links for search engines.</li>
              <li>Links under “Primary Sources” go straight to the vendor’s own pages.</li>
            </ul>
          ),
        },
        {
          id: 'editorial-independence',
          title: 'Editorial independence',
          body: (
            <p>
              Our pricing calculators, comparison tables and infrastructure recommendations are
              based on published vendor pricing tiers, technical specifications and practical
              deployment tradeoffs. Affiliate partnerships never dictate calculator formulas or
              hide lower-cost alternatives, such as self-hosting open or fair-code tools.
            </p>
          ),
        },
        {
          id: 'no-direct-sales',
          title: 'No direct sales or checkout',
          body: (
            <p>
              {SITE_NAME} is an independent informational and comparison hub. We do not sell
              software subscriptions, process card payments or provide official customer support
              for third-party vendors. Always check final pricing and terms on the provider’s
              website before buying.
            </p>
          ),
        },
        {
          id: 'your-data',
          title: 'What happens when you click',
          body: (
            <p>
              Partner clicks are logged, and a random click ID may be passed to the vendor so a
              referral can be matched. The <Link href="/privacy-policy">Privacy Policy</Link> lists
              exactly what is recorded.
            </p>
          ),
        },
      ]}
    />
  );
}
