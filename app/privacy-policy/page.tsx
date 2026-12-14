import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import Link from 'next/link';
import { LegalPage } from '@/components/LegalPage';
import { SITE_NAME } from '@/lib/site';

export const metadata: Metadata = pageMetadata('/privacy-policy', {
  title: 'Privacy Policy',
  description: `Privacy policy for ${SITE_NAME}: what analytics cookies we set, how outbound affiliate clicks are logged, what data we keep and for how long, and how to request its deletion.`,
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      path="/privacy-policy"
      title="Privacy Policy"
      updated="December 2026"
      intro={
        <>
          {SITE_NAME} respects your privacy. This policy explains what limited technical
          information is collected when you browse our calculators, comparisons and guides, or
          click outbound partner links.
        </>
      }
      summary={[
        { title: 'No account needed', text: 'No sign-up, login or payment details to use the site.' },
        {
          title: 'Clicks are logged',
          text: 'Partner link clicks are recorded with basic technical details.',
        },
        { title: 'Never sold', text: 'We never sell personal visitor data to third parties.' },
      ]}
      sections={[
        {
          id: 'information-we-collect',
          title: 'Information we collect',
          body: (
            <>
              <p>
                When you click an outbound affiliate link (<code>/go/[tool]</code>), our server
                records in our database:
              </p>
              <ul>
                <li>A randomly generated click identifier (UUID) for conversion attribution.</li>
                <li>The tool, page and button the click came from, and the time.</li>
                <li>
                  Standard HTTP details: referring URL, country code header (if present) and
                  browser user-agent.
                </li>
              </ul>
              <p>
                We do not store your name, email address or payment information as part of click
                tracking.
              </p>
            </>
          ),
        },
        {
          id: 'partner-websites',
          title: 'Partner websites and cookies',
          body: (
            <>
              <p>
                When you leave through a partner link, the click identifier may be added to the
                destination address so the referral can be matched.
              </p>
              <p>
                The vendor or affiliate network (such as PartnerStack or impact.com) may then set
                attribution cookies on their domain under their own privacy policy. We do not
                control third-party cookies set after you leave our site.
              </p>
            </>
          ),
        },
        {
          id: 'embedded-video',
          title: 'Embedded video',
          body: (
            <p>
              Some pages embed a YouTube video using YouTube’s privacy-enhanced domain,{' '}
              <code>youtube-nocookie.com</code>. Your browser connects to YouTube to load it, and
              Google’s privacy policy applies to that connection.
            </p>
          ),
        },
        {
          id: 'logs-and-retention',
          title: 'Analytics and log retention',
          body: (
            <>
              <p>
                We use Google Analytics 4 to understand which pages are visited and how the site is
                used. It sets cookies in your browser and sends Google details such as the pages you
                view, the referring site, your device and browser type and your approximate
                location. See{' '}
                <a href="https://policies.google.com/technologies/partner-sites">
                  how Google uses this data
                </a>
                . You can opt out with the{' '}
                <a href="https://tools.google.com/dlpage/gaoptout">
                  Google Analytics opt-out add-on
                </a>{' '}
                or by blocking cookies in your browser.
              </p>
              <p>
                Server access logs and outbound click records are used to measure site performance,
                diagnose broken links and reconcile partner referrals.
              </p>
            </>
          ),
        },
        {
          id: 'updates',
          title: 'Policy updates',
          body: (
            <p>
              We may update this policy as our site and compliance standards change. Changes take
              effect when posted here. See also our{' '}
              <Link href="/affiliate-disclosure">Affiliate Disclosure</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
