'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CornerDownLeft, Download } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';

interface StackPreset {
  id: string;
  chipLabel: string;
  queryExample: string;
  keywords: string[];
  stackTitle: string;
  estimatedCost: string;
  savingsBadge: string;
  whyItWins: string;
  tools: { name: string; role: string }[];
  primaryLink: { href: string; label: string };
  templateLink?: { href: string; label: string };
  primaryToolSlug: string;
  primaryCtaLabel: string;
  secondaryToolSlug: string;
  secondaryCtaLabel: string;
}

const STACK_PRESETS: StackPreset[] = [
  {
    id: 'cut-make-zapier',
    chipLabel: 'Cut Make / Zapier bill',
    queryExample: 'Running 25,000 multi-step workflows/mo on Make or Zapier and spending $200+/mo',
    keywords: ['make', 'zapier', 'n8n', 'bill', 'cost', 'expensive', 'vps', 'self-host', 'docker', 'webhook'],
    stackTitle: 'Self-Hosted n8n on Hostinger KVM 1',
    estimatedCost: '$4.99/mo flat',
    savingsBadge: 'Saves up to $2,568/yr vs Make',
    whyItWins:
      'Make bills per individual module operation while self-hosted n8n runs unlimited steps and webhooks on a 4 GB RAM NVMe VPS with zero per-run fees.',
    tools: [
      { name: 'Hostinger KVM 1', role: '4 GB RAM NVMe VPS ($4.99/mo)' },
      { name: 'n8n (Docker)', role: 'Unlimited workflows & AI agent nodes' },
    ],
    primaryLink: { href: '/calculators/n8n-vs-make-pricing', label: 'Run n8n vs Make Calculator' },
    templateLink: { href: '/best/vps-to-self-host-n8n', label: 'Docker Setup Guide' },
    primaryToolSlug: 'hostinger',
    primaryCtaLabel: 'Get Hostinger KVM',
    secondaryToolSlug: 'n8n',
    secondaryCtaLabel: 'Try n8n Cloud',
  },
  {
    id: 'whatsapp-bot',
    chipLabel: 'WhatsApp reminder bot',
    queryExample: 'Send automated 24-hour WhatsApp appointment reminders from bookings',
    keywords: ['whatsapp', 'appointment', 'reminder', 'calendar', 'booking', 'clinic', 'no-show'],
    stackTitle: 'Self-Hosted n8n + WhatsApp Cloud API',
    estimatedCost: '$4.99/mo + Meta msg fees',
    savingsBadge: 'Zero hourly cron surcharges',
    whyItWins:
      'Hourly schedule checks run 720 times/month even when idle. Self-hosting our ready-to-import n8n JSON blueprint eliminates polling fees completely.',
    tools: [
      { name: 'Hostinger KVM 1', role: '24/7 Docker host ($4.99/mo)' },
      { name: 'n8n Workflow JSON', role: 'Pre-built 24h WhatsApp Cloud template' },
    ],
    primaryLink: { href: '/templates/whatsapp-appointment-reminder-n8n', label: 'Download Free n8n JSON' },
    templateLink: { href: '/best/ai-voice-apis-for-whatsapp-and-phone-bots', label: 'Voice & WhatsApp Guide' },
    primaryToolSlug: 'hostinger',
    primaryCtaLabel: 'Deploy on Hostinger',
    secondaryToolSlug: 'n8n',
    secondaryCtaLabel: 'Import to n8n Cloud',
  },
  {
    id: 'voice-receptionist',
    chipLabel: 'AI phone receptionist',
    queryExample: 'Build a low-latency AI phone & WhatsApp voice agent handling 1,500 mins/mo',
    keywords: ['voice', 'phone', 'call', 'receptionist', 'elevenlabs', 'audio', 'speech', 'tts'],
    stackTitle: 'ElevenLabs Flash/Turbo + Self-Hosted n8n',
    estimatedCost: '~$335/mo (~$0.22/min)',
    savingsBadge: 'Saves ~$1,368/yr vs Make ops',
    whyItWins:
      'Voice bots fire webhooks on every turn, lookup, and CRM summary. Pairing ElevenLabs sub-250ms synthesis with flat-rate self-hosted n8n protects agency margins.',
    tools: [
      { name: 'ElevenLabs API', role: 'Human-grade Flash/Turbo TTS synthesis' },
      { name: 'Self-Hosted n8n', role: 'Flat-rate webhook & CRM routing' },
    ],
    primaryLink: { href: '/calculators/ai-voice-agent-cost', label: 'Run Voice Cost Calculator' },
    templateLink: { href: '/best/ai-voice-apis-for-whatsapp-and-phone-bots', label: 'Voice API Benchmark' },
    primaryToolSlug: 'elevenlabs',
    primaryCtaLabel: 'Start with ElevenLabs',
    secondaryToolSlug: 'hostinger',
    secondaryCtaLabel: 'Get Hostinger VPS',
  },
  {
    id: 'cold-email',
    chipLabel: '50k/mo B2B cold email',
    queryExample: 'Send 50,000 B2B cold emails/month and qualify hot replies automatically with AI',
    keywords: ['email', 'cold', 'outreach', 'b2b', 'lead', 'instantly', 'smartlead', 'inbox', 'outbound', 'qualify'],
    stackTitle: 'Instantly.ai + Make.com AI Lead Qualifier',
    estimatedCost: '~$174/mo all-in ($34.80/10k)',
    savingsBadge: 'Unlimited warmed-up inboxes',
    whyItWins:
      'Instantly includes unlimited mailboxes and Unibox reply speed; wiring positive replies to our free Make.com GPT JSON scorer routes hot prospects straight into your CRM.',
    tools: [
      { name: 'Instantly.ai', role: 'Unlimited mailboxes, warmup & Unibox' },
      { name: 'Make.com Blueprint', role: 'AI ICP scoring & CRM routing JSON' },
    ],
    primaryLink: { href: '/calculators/cold-email-stack-cost', label: 'Run Cold Email Calculator' },
    templateLink: { href: '/templates/ai-lead-qualification-make-blueprint', label: 'Download Make JSON' },
    primaryToolSlug: 'instantly',
    primaryCtaLabel: 'Try Instantly.ai',
    secondaryToolSlug: 'make',
    secondaryCtaLabel: 'Start with Make.com',
  },
  {
    id: 'agency-under-50',
    chipLabel: 'Agency stack under $50/mo',
    queryExample: 'Start an AI automation agency with high retainers and under $50/mo fixed overhead',
    keywords: ['agency', 'starter', 'budget', '50', 'crm', 'gohighlevel', 'hubspot', 'client', 'retainer', 'white-label'],
    stackTitle: 'Hostinger KVM 1 + Make Core + ElevenLabs',
    estimatedCost: '~$36/mo fixed overhead',
    savingsBadge: '90%+ gross retainer margin',
    whyItWins:
      'Combines flat-rate n8n for heavy AI workflows ($4.99), Make Core for fast OAuth client handoffs ($9), and ElevenLabs Creator ($22) for live voice demos—add GoHighLevel once Client #1 pays.',
    tools: [
      { name: 'Hostinger KVM 1 + n8n', role: 'Core AI engine ($4.99/mo)' },
      { name: 'Make Core + ElevenLabs', role: 'Rapid connectors & voice demos ($31/mo)' },
    ],
    primaryLink: { href: '/best/automation-stack-for-small-agencies', label: 'Read Under-$50 Agency Blueprint' },
    templateLink: { href: '/compare/gohighlevel-vs-hubspot-for-agencies', label: 'GoHighLevel vs HubSpot' },
    primaryToolSlug: 'hostinger',
    primaryCtaLabel: 'Launch KVM 1 ($4.99)',
    secondaryToolSlug: 'gohighlevel',
    secondaryCtaLabel: 'Explore GoHighLevel',
  },
];

function findBestMatch(query: string): StackPreset {
  const lower = query.toLowerCase();
  let best = STACK_PRESETS[0];
  let bestScore = -1;

  for (const preset of STACK_PRESETS) {
    let score = 0;
    for (const kw of preset.keywords) {
      if (lower.includes(kw)) score += 2;
    }
    if (score > bestScore) {
      bestScore = score;
      best = preset;
    }
  }
  return best;
}

export function StackRecommenderWidget() {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(STACK_PRESETS[0].id);

  const activePreset =
    STACK_PRESETS.find((item) => item.id === selectedId) ?? STACK_PRESETS[0];

  function handleMatchSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    const matched = findBestMatch(query);
    setSelectedId(matched.id);
  }

  return (
    <div className="rounded-[12px] border border-[#E4DFD9] bg-white p-6 shadow-xs sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E4DFD9] pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6663]">
            Interactive Stack Matcher
          </p>
          <h2 className="mt-0.5 text-[19px] font-semibold tracking-[-0.02em] text-[#201515]">
            What workflow bottleneck are you trying to automate?
          </h2>
        </div>
        <span className="font-mono text-[11px] text-[#6F6663]">
          Instant unit-economics match &middot; No login
        </span>
      </div>

      {/* Plain-language input */}
      <form onSubmit={handleMatchSubmit} className="mt-5 flex flex-col gap-2.5 sm:flex-row">
        <label htmlFor="stack-goal-input" className="sr-only">
          Describe your workflow or automation goal
        </label>
        <input
          id="stack-goal-input"
          type="text"
          value={query}
          onChange={(e) => {
            const val = e.target.value;
            setQuery(val);
            if (val.trim().length >= 3) {
              setSelectedId(findBestMatch(val).id);
            }
          }}
          placeholder="e.g., Cut $200 Make.com bill, WhatsApp reminder bot, 50k B2B cold emails..."
          className="h-12 flex-1 rounded-[4px] border border-[#D5CEC6] bg-[#FFFDF9] px-4 text-[14px] text-[#201515] placeholder:text-[#8C827E] focus:border-[#201515] focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-[4px] bg-[#FF4F00] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#E04500]"
        >
          <span>Match stack</span>
          <CornerDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </form>

      {/* Clickable Bottleneck Chips (Cofounderbase pattern) */}
      <div className="mt-3.5 flex flex-wrap gap-2">
        {STACK_PRESETS.map((preset) => {
          const isSelected = preset.id === activePreset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                setSelectedId(preset.id);
                setQuery(preset.queryExample);
              }}
              className={`rounded-full border px-3 py-1 text-[12px] font-medium transition-colors ${
                isSelected
                  ? 'border-[#201515] bg-[#201515] text-white'
                  : 'border-[#E4DFD9] bg-[#F7F5F2] text-[#36302E] hover:border-[#201515]'
              }`}
            >
              {preset.chipLabel}
            </button>
          );
        })}
      </div>

      {/* Live Recommended Match Output */}
      <div className="mt-6 rounded-[4px] border border-[#E4DFD9] bg-[#FFFDF9] p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#FF4F00]">
              Recommended Stack
            </p>
            <h3 className="mt-1 text-[18px] font-semibold text-[#201515]">
              {activePreset.stackTitle}
            </h3>
          </div>
          <div className="text-left sm:text-right">
            <p className="font-mono text-[16px] font-semibold text-[#201515] tabular-nums">
              {activePreset.estimatedCost}
            </p>
            <p className="font-mono text-[11px] font-medium text-[#FF4F00]">
              {activePreset.savingsBadge}
            </p>
          </div>
        </div>

        <p className="mt-2.5 text-[14px] leading-relaxed text-[#36302E]">
          {activePreset.whyItWins}
        </p>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {activePreset.tools.map((tool) => (
            <div
              key={tool.name}
              className="rounded-[4px] border border-[#E4DFD9] bg-white px-3.5 py-2.5 text-[12px]"
            >
              <span className="font-semibold text-[#201515]">{tool.name}</span>
              <span className="mx-1.5 text-[#C7BEB7]">&middot;</span>
              <span className="text-[#6F6663]">{tool.role}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4DFD9] pt-4">
          <div className="flex flex-wrap items-center gap-4 text-[13px]">
            <Link
              href={activePreset.primaryLink.href}
              className="group inline-flex items-center gap-1 font-medium text-[#FF4F00] hover:text-[#E04500]"
            >
              <span>{activePreset.primaryLink.label}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            {activePreset.templateLink ? (
              <Link
                href={activePreset.templateLink.href}
                className="inline-flex items-center gap-1 font-medium text-[#201515] underline decoration-[#C7BEB7] underline-offset-4 hover:text-[#FF4F00]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{activePreset.templateLink.label}</span>
              </Link>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <AffiliateButton
              toolSlug={activePreset.primaryToolSlug}
              label={activePreset.primaryCtaLabel}
              sourcePage="/"
              placement={`home_matcher_${activePreset.id}_primary`}
              variant="primary"
              size="sm"
            />
            <AffiliateButton
              toolSlug={activePreset.secondaryToolSlug}
              label={activePreset.secondaryCtaLabel}
              sourcePage="/"
              placement={`home_matcher_${activePreset.id}_secondary`}
              variant="secondary"
              size="sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
