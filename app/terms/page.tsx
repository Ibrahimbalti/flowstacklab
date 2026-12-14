import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/metadata';
import { LegalPage } from '@/components/LegalPage';
import { SITE_NAME } from '@/lib/site';

export const metadata: Metadata = pageMetadata('/terms', {
  title: 'Terms of use',
  description: `Terms of use for ${SITE_NAME}: the ground rules for reading the site, downloading the templates and clicking the affiliate links.`,
});

const UPDATED = 'December 2026';

export default function TermsPage() {
  return (
    <LegalPage
      path="/terms"
      title="Terms of use"
      updated={UPDATED}
      intro={
        <>
          By using {SITE_NAME} you accept the rules on this page. If you do not,
          please close the tab and do not download any of the templates.
        </>
      }
      summary={[
        {
          title: 'Read and use freely',
          text: 'Read the comparisons, open the calculators and share the links. No signup is needed.',
        },
        {
          title: 'Templates are provided as-is',
          text: 'The workflow files are examples. Test them in your own account before relying on them.',
        },
        {
          title: 'Prices change',
          text: 'The figures reflect the vendor pages at the time we last checked. Always confirm the current price before paying.',
        },
      ]}
      sections={[
        {
          id: 'who-we-are',
          title: 'Who runs this site',
          body: (
            <p>
              {SITE_NAME} is an independent publication. Reach us through the{' '}
              <Link href="/contact" className="text-[#B83900] hover:underline">
                contact page
              </Link>
              .
            </p>
          ),
        },
        {
          id: 'using-the-site',
          title: 'Using the site',
          body: (
            <>
              <p>You may read, bookmark and share pages from this site for any lawful purpose.</p>
              <p className="mt-3">You agree not to:</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>Scrape the site in a way that disrupts other readers</li>
                <li>Republish large parts of the written content without attribution</li>
                <li>Impersonate the site, its author or any vendor named on it</li>
              </ul>
            </>
          ),
        },
        {
          id: 'calculators',
          title: 'Calculators and benchmark figures',
          body: (
            <p>
              The calculators and benchmark numbers are estimates. They use the public pricing of
              each vendor at the time we last checked, applied to a workload you supply. They are
              not a quote and not advice. Confirm the current price on the vendor&apos;s own page
              before paying for any plan.
            </p>
          ),
        },
        {
          id: 'templates',
          title: 'Workflow templates',
          body: (
            <>
              <p>
                The workflow files on {SITE_NAME} are provided as examples, free to use, with no
                warranty. You run them in your own account and are responsible for what they do
                there.
              </p>
              <p className="mt-3">
                Before you activate a template in production, import it, run it on test data and
                verify the behaviour over at least one full schedule cycle. Pay particular attention
                to anything that sends messages, charges cards or deletes records.
              </p>
            </>
          ),
        },
        {
          id: 'affiliate-links',
          title: 'Affiliate links',
          body: (
            <p>
              Some outbound links to vendors are affiliate links. When you click one and sign up or
              pay, we may receive a commission at no extra cost to you. The vendor sets the terms of
              its own trial, plan and refund policy; those are not our terms. For the full policy
              see the{' '}
              <Link href="/affiliate-disclosure" className="text-[#B83900] hover:underline">
                affiliate disclosure
              </Link>
              .
            </p>
          ),
        },
        {
          id: 'third-party',
          title: 'Third-party trademarks',
          body: (
            <p>
              Product names, logos and trademarks (n8n, Make.com, Zapier, Hostinger, DigitalOcean,
              Smartlead, Instantly, ElevenLabs, Vapi and others) belong to their respective owners.
              We use them for identification only. Mention of a vendor does not imply endorsement by
              the vendor.
            </p>
          ),
        },
        {
          id: 'no-warranty',
          title: 'No warranty',
          body: (
            <p>
              The site, the figures and the templates are provided &quot;as is&quot; without
              warranty of any kind, express or implied. To the fullest extent allowed by law,{' '}
              {SITE_NAME} is not liable for any loss or damage arising from reading the site, using
              the calculators or running the templates.
            </p>
          ),
        },
        {
          id: 'changes',
          title: 'Changes to these terms',
          body: (
            <p>
              We update these terms from time to time. The date at the top of the page shows when it
              last changed. Continued use of the site after a change means you accept the new
              terms.
            </p>
          ),
        },
        {
          id: 'contact',
          title: 'Contact',
          body: (
            <p>
              Questions about these terms go to the{' '}
              <Link href="/contact" className="text-[#B83900] hover:underline">
                contact page
              </Link>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
