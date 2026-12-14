import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { PageContentSections } from '@/components/PageContentSections';
import { AuthorByline } from '@/components/AuthorByline';
import { JsonLd } from '@/components/JsonLd';
import { RelatedClusterLinks } from '@/components/RelatedClusterLinks';
import { SourceCitations } from '@/components/SourceCitations';
import { VoiceAgentCostCalculator } from '@/components/VoiceAgentCostCalculator';
import { getClusterLinksForRoute, getRouteLastModified } from '@/data/clusters';
import { getPrimarySourcesBySlugs } from '@/data/sources';
import { getSiteUrl, SITE_AUTHOR, SITE_NAME } from '@/lib/site';
import {
  Band,
  BenchmarkTable,
  PageHero,
  CsvDownloadLink,
  FaqList,
  HeroAnswer,
  ResourceLinks,
} from '@/components/PageParts';
import { SectionHeading } from '@/components/SectionHeading';

export const metadata: Metadata = pageMetadata('/calculators/ai-voice-agent-cost', {
  title: 'AI Voice Agent Cost Calculator (ElevenLabs + n8n vs Make.com)',
  description:
    'Estimate monthly costs for AI phone and WhatsApp voice bots using ElevenLabs minutes paired with self-hosted n8n, n8n Cloud, or Make.com.',
});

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
    <div>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[
          { label: 'Calculators', href: '/calculators' },
          { label: 'AI Voice Agent Cost', href: SOURCE_PAGE },
        ]}
        current={SOURCE_PAGE}
        pill="Voice AI cost model"
        title="AI Voice Agent Monthly Cost Calculator"
      >
        <HeroAnswer>
          At 1,500 monthly voice minutes and 15,000 webhook tasks,{' '}
          <strong className="font-semibold text-[#201515]">ElevenLabs + Self-Hosted n8n</strong>{' '}
          averages <strong className="font-semibold text-[#B83900]">$334.99/mo ($0.22/min)</strong>{' '}
          compared to <strong className="font-semibold text-[#201515]">$449/mo on Make.com</strong>{' '}
          and <strong className="font-semibold text-[#201515]">$475/mo on n8n Cloud</strong>.
        </HeroAnswer>
        <div className="[&>div]:justify-center">
          <AuthorByline updatedAt="December 2026" category="Voice AI Cost Calculator" />
        </div>
      </PageHero>

      <div className="container-xl py-10 lg:py-14">
        <VoiceAgentCostCalculator sourcePage={SOURCE_PAGE} />
      </div>

      <Band tone="sand">
        <SectionHeading
          pill="Quick reference"
          title="AI Voice Bot Stack Cost Reference Table (2026)"
          text="Three typical voice workloads, priced across all three stacks."
        />
        <BenchmarkTable
          caption="Precomputed monthly cost comparison for ElevenLabs paired with Self-Hosted n8n, n8n Cloud, and Make.com"
          columns={['Workload', 'Voice Mins/Mo', 'Webhook Tasks', 'ElevenLabs + VPS n8n', 'ElevenLabs + n8n Cloud', 'ElevenLabs + Make', 'Winner / Min']}
          highlight={3}
          rows={VOICE_BENCHMARK_TABLE.map((row) => [
            row.scenario,
            row.mins,
            row.tasks,
            row.selfHosted,
            row.n8nCloud,
            row.makeCost,
            row.perMin,
          ])}
        />
        <div className="mt-5 flex justify-center">
          <CsvDownloadLink />
        </div>
      </Band>

      <Band tone="white">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-[16px] border border-[#E4DFD9] bg-[#F7F5F2] p-6 sm:p-8">
            <h2 className="text-[20px] font-semibold text-[#201515]">What Else to Budget For</h2>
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

          <div className="rounded-[16px] border border-[#E4DFD9] bg-white p-6 sm:p-8">
            <h2 className="text-[20px] font-semibold text-[#201515]">Related Voice &amp; Bot Resources</h2>
            <ResourceLinks
              links={[
                { href: '/best/ai-voice-apis-for-whatsapp-and-phone-bots', title: 'Best AI Voice APIs for WhatsApp & Phone Bots', text: 'Latency, multilingual quality, and pricing compared across leading voice APIs' },
                { href: '/templates/whatsapp-appointment-reminder-n8n', title: 'Free n8n WhatsApp Appointment Reminder JSON', text: 'Downloadable workflow template ready to import into self-hosted n8n' },
              ]}
            />
          </div>
        </div>
        <SourceCitations sources={sources} />
      </Band>

      <Band tone="sand">
        <SectionHeading pill="FAQ" title="Frequently Asked Questions" />
        <FaqList faqs={VOICE_FAQS} />
      </Band>

      <Band tone="white">
        <PageContentSections route={SOURCE_PAGE} variant="cards" />
      </Band>

      <Band tone="cream">
        <RelatedClusterLinks links={getClusterLinksForRoute(SOURCE_PAGE)} />
      </Band>
    </div>
  );
}
