'use client';

import { useMemo, useState } from 'react';
import { CalculatorWorkspace } from '@/components/calculator/CalculatorWorkspace';

interface VoiceStackOption {
  id: 'elevenlabs_self_hosted' | 'elevenlabs_n8n_cloud' | 'elevenlabs_make';
  name: string;
  subtitle: string;
  voiceCost: number;
  orchestrationCost: number;
  totalCost: number;
  voiceTier: string;
  orchestrationTier: string;
  primaryToolSlug: string;
  primaryCtaLabel: string;
  secondaryToolSlug: string;
  secondaryCtaLabel: string;
  placementPrefix: string;
  highlights: string[];
}

function estimateElevenLabsCost(minutes: number): { cost: number; tier: string } {
  if (minutes <= 30) return { cost: 5, tier: 'Starter (~30 mins)' };
  if (minutes <= 100) return { cost: 22, tier: 'Creator (~100 mins)' };
  if (minutes <= 500) return { cost: 99, tier: 'Pro (~500 mins)' };
  if (minutes <= 2_000) return { cost: 330, tier: 'Scale (~2,000 mins)' };
  const extraMins = minutes - 2_000;
  const cost = Math.round(330 + extraMins * 0.14);
  return { cost, tier: `Volume (${minutes.toLocaleString()} mins)` };
}

function estimateMakeOpsCost(tasks: number): { cost: number; tier: string } {
  const ops = tasks * 6;
  if (ops <= 10_000) return { cost: 9, tier: `Make Core (${ops.toLocaleString()} ops)` };
  if (ops <= 40_000) return { cost: 34, tier: `Make Pro (${ops.toLocaleString()} ops)` };
  if (ops <= 80_000) return { cost: 64, tier: `Make Pro (${ops.toLocaleString()} ops)` };
  if (ops <= 150_000) return { cost: 119, tier: `Make Pro (${ops.toLocaleString()} ops)` };
  if (ops <= 300_000) return { cost: 219, tier: `Make Teams (${ops.toLocaleString()} ops)` };
  const extraThousands = Math.ceil((ops - 300_000) / 1_000);
  return {
    cost: Math.round(219 + extraThousands * 0.65),
    tier: `Make Scale (${ops.toLocaleString()} ops)`,
  };
}

function estimateN8nCloudTasksCost(tasks: number): { cost: number; tier: string } {
  if (tasks <= 2_500) return { cost: 24, tier: 'n8n Starter (2.5k runs)' };
  if (tasks <= 10_000) return { cost: 60, tier: 'n8n Pro (10k runs)' };
  if (tasks <= 50_000) return { cost: 145, tier: 'n8n Pro (50k runs)' };
  const extraBlocks = Math.ceil((tasks - 50_000) / 50_000);
  return { cost: 145 + extraBlocks * 120, tier: `n8n Scale (${tasks.toLocaleString()} runs)` };
}

function estimateSelfHostedVps(tasks: number): { cost: number; tier: string } {
  if (tasks <= 25_000) return { cost: 4.99, tier: 'Hostinger KVM 1 (4 GB RAM)' };
  if (tasks <= 100_000) return { cost: 6.99, tier: 'Hostinger KVM 2 (8 GB RAM)' };
  return { cost: 10.99, tier: 'Hostinger KVM 4 (16 GB RAM)' };
}

function formatUsd(amount: number): string {
  return Number.isInteger(amount) ? `$${amount.toLocaleString()}` : `$${amount.toFixed(2)}`;
}

const PRESETS = [
  { label: 'Clinic Bot', minutes: 400, tasks: 3_000 },
  { label: 'Agency Desk', minutes: 1_500, tasks: 15_000 },
  { label: 'Call Center', minutes: 5_000, tasks: 60_000 },
];

export function VoiceAgentCostCalculator({
  sourcePage = '/calculators/ai-voice-agent-cost',
}: {
  sourcePage?: string;
}) {
  const [monthlyMinutes, setMonthlyMinutes] = useState<number>(1_500);
  const [monthlyTasks, setMonthlyTasks] = useState<number>(15_000);

  const options = useMemo<VoiceStackOption[]>(() => {
    const voice = estimateElevenLabsCost(monthlyMinutes);
    const vps = estimateSelfHostedVps(monthlyTasks);
    const n8nCloud = estimateN8nCloudTasksCost(monthlyTasks);
    const make = estimateMakeOpsCost(monthlyTasks);

    return [
      {
        id: 'elevenlabs_self_hosted',
        name: 'ElevenLabs + Self-Hosted n8n',
        subtitle: 'Lowest orchestration overhead on Hostinger VPS',
        voiceCost: voice.cost,
        orchestrationCost: vps.cost,
        totalCost: Number((voice.cost + vps.cost).toFixed(2)),
        voiceTier: voice.tier,
        orchestrationTier: vps.tier,
        primaryToolSlug: 'elevenlabs',
        primaryCtaLabel: 'Start with ElevenLabs',
        secondaryToolSlug: 'hostinger',
        secondaryCtaLabel: 'Get Hostinger VPS',
        placementPrefix: 'voice_calc_self_hosted',
        highlights: [
          'Flat VPS cost keeps webhook & CRM logging under $11/mo',
          'Sub-250ms ElevenLabs Flash/Turbo voice synthesis',
          'Direct binary audio streaming without Make op spikes',
        ],
      },
      {
        id: 'elevenlabs_n8n_cloud',
        name: 'ElevenLabs + n8n Cloud',
        subtitle: 'Managed n8n execution with zero server DevOps',
        voiceCost: voice.cost,
        orchestrationCost: n8nCloud.cost,
        totalCost: voice.cost + n8nCloud.cost,
        voiceTier: voice.tier,
        orchestrationTier: n8nCloud.tier,
        primaryToolSlug: 'elevenlabs',
        primaryCtaLabel: 'Start with ElevenLabs',
        secondaryToolSlug: 'n8n',
        secondaryCtaLabel: 'Try n8n Cloud',
        placementPrefix: 'voice_calc_n8n_cloud',
        highlights: [
          'Multi-step voice webhook workflows count as 1 execution',
          'Managed HTTPS webhooks ready for WhatsApp & Twilio',
          'Built-in AI Agent + tool calling for live booking lookups',
        ],
      },
      {
        id: 'elevenlabs_make',
        name: 'ElevenLabs + Make.com',
        subtitle: 'Visual no-code orchestration (6 ops per voice event)',
        voiceCost: voice.cost,
        orchestrationCost: make.cost,
        totalCost: voice.cost + make.cost,
        voiceTier: voice.tier,
        orchestrationTier: make.tier,
        primaryToolSlug: 'elevenlabs',
        primaryCtaLabel: 'Start with ElevenLabs',
        secondaryToolSlug: 'make',
        secondaryCtaLabel: 'Try Make.com',
        placementPrefix: 'voice_calc_make',
        highlights: [
          'Fastest drag-and-drop CRM + calendar setup for clients',
          'Official ElevenLabs & WhatsApp/Twilio modules available',
          'Best suited when monthly voice runs stay under 5k',
        ],
      },
    ];
  }, [monthlyMinutes, monthlyTasks]);

  const winner = options.reduce((low, o) => (o.totalCost < low.totalCost ? o : low));
  const highest = Math.max(...options.map((o) => o.totalCost));
  const costPerMinute = winner.totalCost / Math.max(1, monthlyMinutes);
  const annualSavings = Math.round((highest - winner.totalCost) * 12);
  const against = options.find((o) => o.totalCost === highest)!.name;

  return (
    <CalculatorWorkspace
      ariaLabel="Interactive AI Voice Agent Cost Calculator"
      sourcePage={sourcePage}
      presets={PRESETS.map((preset) => ({
        label: preset.label,
        active: monthlyMinutes === preset.minutes && monthlyTasks === preset.tasks,
        onSelect: () => {
          setMonthlyMinutes(preset.minutes);
          setMonthlyTasks(preset.tasks);
        },
      }))}
      sliders={[
        {
          id: 'voice-minutes',
          label: 'Monthly AI voice minutes',
          value: monthlyMinutes,
          display: `${monthlyMinutes.toLocaleString()} mins`,
          min: 100,
          max: 10_000,
          step: 100,
          onChange: setMonthlyMinutes,
          marks: ['100', '10,000'],
        },
        {
          id: 'voice-tasks',
          label: 'Monthly webhook & CRM tasks',
          value: monthlyTasks,
          display: monthlyTasks.toLocaleString(),
          min: 1_000,
          max: 100_000,
          step: 1_000,
          onChange: setMonthlyTasks,
          marks: ['1,000', '100,000'],
        },
      ]}
      note={
        <>
          Effective blended rate:{' '}
          <strong className="text-white">${costPerMinute.toFixed(2)}/min</strong> on {winner.name}.
          Telephony, speech-to-text and LLM fees are not included.
        </>
      }
      badge={`Save $${annualSavings.toLocaleString()}/yr vs ${against}`}
      winnerId={winner.id}
      winnerLabel="Best margin"
      summary={
        <>
          Best margin: <strong className="text-[#201515]">{winner.name}</strong>
        </>
      }
      summaryAction={{
        toolSlug: 'elevenlabs',
        label: 'Try ElevenLabs API',
        placement: 'voice_calc_winner_elevenlabs',
        variant: 'primary',
      }}
      options={options.map((opt) => ({
        id: opt.id,
        name: opt.name,
        subtitle: opt.subtitle,
        cost: opt.totalCost,
        price: formatUsd(opt.totalCost),
        tier: opt.orchestrationTier,
        details: [
          { label: `Voice (${opt.voiceTier})`, value: formatUsd(opt.voiceCost) },
          { label: `Automation (${opt.orchestrationTier})`, value: formatUsd(opt.orchestrationCost) },
        ],
        highlights: opt.highlights,
        actions: [
          {
            toolSlug: opt.primaryToolSlug,
            label: opt.primaryCtaLabel,
            placement: `${opt.placementPrefix}_primary`,
            variant: opt.id === winner.id ? 'primary' : 'secondary',
          },
          {
            toolSlug: opt.secondaryToolSlug,
            label: opt.secondaryCtaLabel,
            placement: `${opt.placementPrefix}_secondary`,
            variant: 'secondary',
            size: 'sm',
          },
        ],
      }))}
    />
  );
}
