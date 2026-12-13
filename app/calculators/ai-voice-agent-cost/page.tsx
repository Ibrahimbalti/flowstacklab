import type { Metadata } from 'next';
import { PageContentSections } from '@/components/PageContentSections';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { AuthorByline } from '@/components/AuthorByline';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { RelatedClusterLinks } from '@/components/RelatedClusterLinks';
import { SourceCitations } from '@/components/SourceCitations';
import { VoiceAgentCostCalculator } from '@/components/VoiceAgentCostCalculator';
import { getClusterLinksForRoute, getRouteLastModified } from '@/data/clusters';
import { getPrimarySourcesBySlugs } from '@/data/sources';
import { getSiteUrl, SITE_AUTHOR, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'AI Voice Agent Cost Calculator (ElevenLabs + n8n vs Make.com)',
  description:
    'Estimate monthly costs for AI phone and WhatsApp voice bots using ElevenLabs minutes paired with self-hosted n8n, n8n Cloud, or Make.com.',
  alternates: {
    canonical: '/calculators/ai-voice-agent-cost',
  },
};

const SOURCE_PAGE = '/calculators/ai-voice-agent-cost';

const VOICE_BENCHMARK_TABLE = [
  {
    scenario: 'Local Clinic Bot',
    mins: '400',
    tasks: '3,000',
    selfHosted: '$103.99/mo',
    n8nCloud: '$159/mo',
    makeCost: '$133/mo',
    perMin: '$0.26/min',
  },
  {
    scenario: 'Agency Receptionist',
    mins: '1,500',
    tasks: '15,000',
    selfHosted: '$334.99/mo',
    n8nCloud: '$475/mo',
    makeCost: '$449/mo',
    perMin: '$0.22/min',
  },
  {
    scenario: 'High-Volume Call Center',
    mins: '5,000',
    tasks: '60,000',
    selfHosted: '$756.99/mo',
    n8nCloud: '$1,015/mo',
    makeCost: '$1,008/mo',
    perMin: '$0.15/min',
  },
];

const VOICE_FAQS = [
  {
    question: 'How does ElevenLabs pricing translate to monthly voice-agent minutes?',
    answer:
      'Conversational AI voice agents typically speak ~800–900 characters per active minute. Starter ($5/mo) covers ~30 minutes, Creator ($22/mo) ~100 minutes, Pro ($99/mo) ~500 minutes, and Scale ($330/mo) ~2,000 minutes.',
  },
  {
    question: 'Why pair ElevenLabs with self-hosted n8n instead of Make.com?',
    answer:
      'Every inbound call or WhatsApp voice message triggers multiple webhook events—transcription, LLM tool calls, TTS audio upload, and CRM logging. Self-hosted n8n handles those webhooks for a flat $4.99–$10.99/mo VPS fee instead of multiplying Make operations.',
  },
];

export default function VoiceAgentCostCalculatorPage() {
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}${SOURCE_PAGE}`;
  const lastModifiedIso = getRouteLastModified(SOURCE_PAGE);
  const sources = getPrimarySourcesBySlugs(['elevenlabs', 'n8n', 'make', 'hostinger']);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'AI Voice Agent Monthly Cost Calculator',
      url: pageUrl,
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.aeo-direct-answer'],
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'AI Voice Agent Monthly Cost Calculator',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: pageUrl,
      publisher: { '@type': 'Organization', name: SITE_NAME, url: siteUrl },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      description:
        'Estimate monthly spend for AI phone and WhatsApp voice bots using ElevenLabs paired with n8n or Make.com.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Dataset',
      name: 'AI Voice Agent Monthly Cost Benchmark (ElevenLabs + n8n vs Make.com, 2026)',
      description:
        'Precomputed monthly voice AI stack cost benchmarks across Clinic, Agency Receptionist, and Call Center workloads.',
      url: pageUrl,
      dateModified: lastModifiedIso,
      creator: { '@type': 'Person', name: SITE_AUTHOR.name, url: `${siteUrl}/about` },
      citation: sources.map((s) => s.url),
      distribution: {
        '@type': 'DataDownload',
        encodingFormat: 'text/csv',
        contentUrl: `${siteUrl}/datasets/flowstacklab-benchmarks-2026.csv`,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: VOICE_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ];

  return (
    <div className="container-xl py-12 lg:py-16">
      <JsonLd data={jsonLd} />
      <Breadcrumbs
        items={[
          { label: 'Calculators', href: '/calculators/n8n-vs-make-pricing' },
          { label: 'AI Voice Agent Cost', href: SOURCE_PAGE },
        ]}
      />
      <AffiliateDisclosureBanner />

      <header className="max-w-4xl">
        <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#6F6663]">
          VOICE AI COST MODEL
        </p>
        <h1 className="mt-3 text-[36px] font-medium leading-[1.06] tracking-[-0.035em] text-[#201515] sm:text-[52px]">
          AI Voice Agent Monthly Cost Calculator
        </h1>
        <p className="aeo-direct-answer mt-4 max-w-[680px] text-[18px] leading-[28px] text-[#36302E]">
          At 1,500 monthly voice minutes and 15,000 webhook tasks,{' '}
          <strong className="font-semibold text-[#201515]">ElevenLabs + Self-Hosted n8n</strong>{' '}
          averages <strong className="font-semibold text-[#FF4F00]">$334.99/mo ($0.22/min)</strong>{' '}
          compared to <strong className="font-semibold text-[#201515]">$449/mo on Make.com</strong>{' '}
          and <strong className="font-semibold text-[#201515]">$475/mo on n8n Cloud</strong>.
        </p>
        <AuthorByline updatedAt="December 2026" category="Voice AI Cost Calculator" />
      </header>

      <div className="mt-10">
        <VoiceAgentCostCalculator sourcePage={SOURCE_PAGE} />
      </div>

      {/* Static Server-Rendered Voice Benchmark Table */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6663]">
              Quick Reference Dataset
            </p>
            <h2 className="mt-1.5 text-[26px] font-medium tracking-[-0.025em] text-[#201515]">
              AI Voice Bot Stack Cost Reference Table (2026)
            </h2>
          </div>
          <a
            href="/datasets/flowstacklab-benchmarks-2026.csv"
            download
            className="inline-flex h-9 items-center rounded-[4px] border border-[#201515] bg-white px-3.5 font-mono text-[12px] font-medium text-[#201515] transition-colors hover:bg-[#F7F5F2]"
          >
            Download CSV Dataset
          </a>
        </div>
        <div className="mt-4 overflow-hidden rounded-[4px] border border-[#E4DFD9] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-[13px]">
              <caption className="sr-only">
                Precomputed monthly cost comparison for ElevenLabs paired with Self-Hosted n8n, n8n
                Cloud, and Make.com
              </caption>
              <thead>
                <tr className="border-b border-[#E4DFD9] bg-[#F7F5F2] font-mono text-[11px] uppercase tracking-[0.05em] text-[#6F6663]">
                  <th scope="col" className="px-4 py-3.5">Workload</th>
                  <th scope="col" className="px-4 py-3.5 text-right">Voice Mins/Mo</th>
                  <th scope="col" className="px-4 py-3.5 text-right">Webhook Tasks</th>
                  <th scope="col" className="px-4 py-3.5 text-right">ElevenLabs + VPS n8n</th>
                  <th scope="col" className="px-4 py-3.5 text-right">ElevenLabs + n8n Cloud</th>
                  <th scope="col" className="px-4 py-3.5 text-right">ElevenLabs + Make</th>
                  <th scope="col" className="px-4 py-3.5 text-right">Winner / Min</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4DFD9] tabular-nums">
                {VOICE_BENCHMARK_TABLE.map((row) => (
                  <tr key={row.scenario} className="hover:bg-[#FFFDF9]">
                    <th scope="row" className="px-4 py-3.5 font-semibold text-[#201515]">
                      {row.scenario}
                    </th>
                    <td className="px-4 py-3.5 text-right font-mono text-[#36302E]">{row.mins}</td>
                    <td className="px-4 py-3.5 text-right font-mono text-[#36302E]">{row.tasks}</td>
                    <td className="px-4 py-3.5 text-right font-mono font-semibold text-[#FF4F00]">
                      {row.selfHosted}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-[#201515]">
                      {row.n8nCloud}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-[#201515]">
                      {row.makeCost}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono font-semibold text-[#201515]">
                      {row.perMin}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[4px] border border-[#E4DFD9] bg-[#F7F5F2] p-6">
          <h2 className="text-[18px] font-semibold text-[#201515]">What Else to Budget For</h2>
          <ul className="mt-4 space-y-3 text-[14px] leading-relaxed text-[#36302E]">
            <li>
              <strong className="text-[#201515]">Telephony / WhatsApp Fees:</strong> Twilio SIP/PSTN
              calls typically add ~$0.013–$0.02/min depending on destination country; WhatsApp
              Business API bills per 24-hour conversation window.
            </li>
            <li>
              <strong className="text-[#201515]">LLM Inference:</strong> Using compact low-latency
              models (GPT-4o mini, Gemini Flash, or Claude Haiku) keeps LLM turn generation under
              $0.005–$0.01 per minute of dialogue.
            </li>
            <li>
              <strong className="text-[#201515]">Why Orchestration Choice Matters:</strong> Voice
              bots trigger webhooks on every call start, transcript chunk, tool lookup, and CRM
              summary—making flat-rate self-hosted n8n dramatically cheaper than per-operation
              billing.
            </li>
          </ul>
        </div>

        <div className="rounded-[4px] border border-[#E4DFD9] bg-white p-6">
          <h2 className="text-[18px] font-semibold text-[#201515]">Related Voice &amp; Bot Resources</h2>
          <div className="mt-5 space-y-3">
            <Link
              href="/best/ai-voice-apis-for-whatsapp-and-phone-bots"
              className="group flex items-center justify-between rounded-[4px] border border-[#E4DFD9] p-4 transition-colors hover:border-[#201515]"
            >
              <div>
                <p className="text-[14px] font-semibold text-[#201515] group-hover:text-[#FF4F00]">
                  Best AI Voice APIs for WhatsApp &amp; Phone Bots
                </p>
                <p className="text-[12px] text-[#6F6663]">
                  Latency, multilingual quality, and pricing compared across leading voice APIs
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#6F6663] group-hover:text-[#FF4F00]" />
            </Link>

            <Link
              href="/templates/whatsapp-appointment-reminder-n8n"
              className="group flex items-center justify-between rounded-[4px] border border-[#E4DFD9] p-4 transition-colors hover:border-[#201515]"
            >
              <div>
                <p className="text-[14px] font-semibold text-[#201515] group-hover:text-[#FF4F00]">
                  Free n8n WhatsApp Appointment Reminder JSON
                </p>
                <p className="text-[12px] text-[#6F6663]">
                  Downloadable workflow template ready to import into self-hosted n8n
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#6F6663] group-hover:text-[#FF4F00]" />
            </Link>
          </div>
        </div>
      </section>

      <SourceCitations sources={sources} />

      <section className="mt-14 border-t border-[#E4DFD9] pt-12">
        <h2 className="text-[26px] font-medium tracking-[-0.025em] text-[#201515]">
          Frequently Asked Questions
        </h2>
        <div className="mt-4 divide-y divide-[#E4DFD9]">
          {VOICE_FAQS.map((faq) => (
            <div key={faq.question} className="py-5">
              <h3 className="text-[16px] font-semibold text-[#201515]">{faq.question}</h3>
              <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-[#36302E]">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      <PageContentSections route={SOURCE_PAGE} />
      <RelatedClusterLinks links={getClusterLinksForRoute(SOURCE_PAGE)} />
    </div>
  );
}
