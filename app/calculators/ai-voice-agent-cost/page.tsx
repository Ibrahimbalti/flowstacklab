import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { AuthorByline } from '@/components/AuthorByline';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { RelatedClusterLinks } from '@/components/RelatedClusterLinks';
import { VoiceAgentCostCalculator } from '@/components/VoiceAgentCostCalculator';
import { getClusterLinksForRoute } from '@/data/clusters';
import { getSiteUrl, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'AI Voice Agent Cost Calculator (ElevenLabs + n8n vs Make.com)',
  description:
    'Estimate monthly costs for AI phone and WhatsApp voice bots using ElevenLabs minutes paired with self-hosted n8n, n8n Cloud, or Make.com.',
  alternates: {
    canonical: '/calculators/ai-voice-agent-cost',
  },
};

const SOURCE_PAGE = '/calculators/ai-voice-agent-cost';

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
  const pageUrl = `${getSiteUrl()}${SOURCE_PAGE}`;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'AI Voice Agent Monthly Cost Calculator',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: pageUrl,
      publisher: { '@type': 'Organization', name: SITE_NAME },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      description:
        'Estimate monthly spend for AI phone and WhatsApp voice bots using ElevenLabs paired with n8n or Make.com.',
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

      <header className="max-w-3xl">
        <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#6F6663]">
          VOICE AI COST MODEL
        </p>
        <h1 className="mt-3 text-[36px] font-medium leading-[1.06] tracking-[-0.035em] text-[#201515] sm:text-[52px]">
          AI Voice Agent Monthly Cost Calculator
        </h1>
        <p className="mt-4 text-[18px] leading-[28px] text-[#36302E]">
          Model the blended monthly cost of phone and WhatsApp voice bots combining{' '}
          <strong className="font-semibold text-[#201515]">ElevenLabs</strong> with{' '}
          <strong className="font-semibold text-[#201515]">Self-Hosted n8n</strong>,{' '}
          <strong className="font-semibold text-[#201515]">n8n Cloud</strong>, or{' '}
          <strong className="font-semibold text-[#201515]">Make.com</strong>.
        </p>
        <AuthorByline updatedAt="December 2026" category="Voice AI Cost Calculator" />
      </header>

      <div className="mt-8">
        <VoiceAgentCostCalculator sourcePage="/calculators/ai-voice-agent-cost" />
      </div>

      <section className="mt-14 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
          <h2 className="text-lg font-bold text-slate-900">What Else to Budget For</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
            <li>
              <strong className="text-slate-900">Telephony / WhatsApp Fees:</strong> Twilio SIP/PSTN
              calls typically add ~$0.013–$0.02/min depending on destination country; WhatsApp
              Business API bills per 24-hour conversation window.
            </li>
            <li>
              <strong className="text-slate-900">LLM Inference:</strong> Using compact low-latency
              models (GPT-4o mini, Gemini Flash, or Claude Haiku) keeps LLM turn generation under
              $0.005–$0.01 per minute of dialogue.
            </li>
            <li>
              <strong className="text-slate-900">Why Orchestration Choice Matters:</strong> Voice
              bots trigger webhooks on every call start, transcript chunk, tool lookup, and CRM
              summary—making flat-rate self-hosted n8n dramatically cheaper than per-operation
              billing.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Related Voice &amp; Bot Resources</h2>
          <div className="mt-5 space-y-3">
            <Link
              href="/best/ai-voice-apis-for-whatsapp-and-phone-bots"
              className="group flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50/30"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                  Best AI Voice APIs for WhatsApp &amp; Phone Bots
                </p>
                <p className="text-xs text-slate-500">
                  Latency, multilingual quality, and pricing compared across leading voice APIs
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-700" />
            </Link>

            <Link
              href="/templates/whatsapp-appointment-reminder-n8n"
              className="group flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50/30"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                  Free n8n WhatsApp Appointment Reminder JSON
                </p>
                <p className="text-xs text-slate-500">
                  Downloadable workflow template ready to import into self-hosted n8n
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-700" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-12 border-t border-slate-200 pt-10">
        <h2 className="text-xl font-bold text-slate-900">Frequently Asked Questions</h2>
        <div className="mt-5 space-y-4">
          {VOICE_FAQS.map((faq) => (
            <div
              key={faq.question}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-5"
            >
              <h3 className="text-sm font-bold text-slate-900 sm:text-base">{faq.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <RelatedClusterLinks links={getClusterLinksForRoute(SOURCE_PAGE)} />
    </div>
  );
}
