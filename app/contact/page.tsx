import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/LegalPage';
import { pageMetadata } from '@/lib/metadata';
import { SITE_AUTHOR, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = pageMetadata('/contact', {
  title: 'Contact FlowStackLab',
  description: `Reach the FlowStackLab team to report a wrong price, suggest a comparison or ask about our n8n and Make.com benchmarks.`,
});

export default function ContactPage() {
  return (
    <LegalPage
      path="/contact"
      title="Contact"
      updated="December 2026"
      intro={
        <>
          {SITE_NAME} is run by one person, {SITE_AUTHOR.name}. Use the methods below to report a
          wrong price, suggest a comparison or ask about a calculator.
        </>
      }
      summary={[
        { title: 'Report a wrong price', text: 'Open a GitHub issue with the vendor page you checked.' },
        { title: 'Suggest a comparison', text: 'Tell us the two tools and the decision you are facing.' },
        { title: 'Press and partnership', text: 'Use GitHub for the first contact; we will reply in email.' },
      ]}
      sections={[
        {
          id: 'report-an-issue',
          title: 'Report an issue with a page',
          body: (
            <>
              <p>
                If a price, limit or figure looks wrong, please{' '}
                <a href={`${SITE_AUTHOR.githubUrl}`} target="_blank" rel="noopener noreferrer">
                  open an issue on {SITE_AUTHOR.name}&apos;s GitHub profile
                </a>{' '}
                with:
              </p>
              <ul>
                <li>The page URL on {SITE_NAME}.</li>
                <li>The vendor pricing page you checked and the date you checked it.</li>
                <li>What the page says vs what the vendor says.</li>
              </ul>
              <p>We re-verify and update on a rolling basis.</p>
            </>
          ),
        },
        {
          id: 'suggest-content',
          title: 'Suggest a comparison, calculator or guide',
          body: (
            <p>
              We prioritise additions by how many readers face the same decision. Describe your
              scenario, the two or three tools you are picking between, and the volume you expect.
            </p>
          ),
        },
        {
          id: 'privacy-and-affiliate',
          title: 'Privacy, disclosure and corrections',
          body: (
            <p>
              Privacy or affiliate-disclosure questions are answered through the same GitHub issue
              tracker so the response is on the public record. See the{' '}
              <Link href="/privacy-policy">Privacy Policy</Link> and{' '}
              <Link href="/affiliate-disclosure">Affiliate Disclosure</Link> for the published
              policies.
            </p>
          ),
        },
      ]}
    />
  );
}
