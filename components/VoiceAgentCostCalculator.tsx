'use client';

import { useMemo, useState } from 'react';
import { Award, CheckCircle2, Mic, Sparkles } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';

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

// ElevenLabs approx character & minute cost model (~850 chars/min spoken by agent)
function estimateElevenLabsCost(minutes: number): { cost: number; tier: string } {
  if (minutes <= 30) return { cost: 5, tier: 'Starter (~30 mins)' };
  if (minutes <= 100) return { cost: 22, tier: 'Creator (~100 mins)' };
  if (minutes <= 500) return { cost: 99, tier: 'Pro (~500 mins)' };
  if (minutes <= 2_000) return { cost: 330, tier: 'Scale (~2,000 mins)' };
  const extraMins = minutes - 2_000;
  const cost = Math.round(330 + extraMins * 0.14);
  return { cost, tier: `Business / Volume (${minutes.toLocaleString()} mins)` };
}

function estimateMakeOpsCost(tasks: number): { cost: number; tier: string } {
  // Each voice webhook cycle averages ~6 Make modules (webhook, LLM, TTS, CRM, Slack, logging)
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
  { label: 'Local Clinic Bot', minutes: 400, tasks: 3_000 },
  { label: 'Agency Receptionist', minutes: 1_500, tasks: 15_000 },
  { label: 'High-Volume Call Center', minutes: 5_000, tasks: 60_000 },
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
        subtitle: 'Lowest per-minute orchestration cost on Hostinger VPS',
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
          'Sub-300ms ElevenLabs Flash/Turbo voice synthesis',
          'Direct binary audio streaming without Make operation spikes',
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
          'Best suited when monthly voice automations stay under 5k runs',
        ],
      },
    ];
  }, [monthlyMinutes, monthlyTasks]);

  const sorted = useMemo(
    () => [...options].sort((a, b) => a.totalCost - b.totalCost),
    [options]
  );
  const winner = sorted[0];
  const mostExpensive = sorted[sorted.length - 1];
  const costPerMinute = winner.totalCost / Math.max(1, monthlyMinutes);
  const annualSavings = Math.round((mostExpensive.totalCost - winner.totalCost) * 12);

  return (
    <section aria-label="Interactive AI Voice Agent Cost Calculator" className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
              <Mic className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Estimate Monthly Voice Bot &amp; Automation Spend
              </h2>
              <p className="text-xs text-slate-500">
                Adjust monthly spoken AI minutes and back-office webhook tasks.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {PRESETS.map((preset) => {
              const active =
                monthlyMinutes === preset.minutes && monthlyTasks === preset.tasks;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setMonthlyMinutes(preset.minutes);
                    setMonthlyTasks(preset.tasks);
                  }}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                    active
                      ? 'border-blue-700 bg-blue-700 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="voice-minutes" className="text-sm font-semibold text-slate-800">
                Monthly AI Voice Minutes
              </label>
              <span className="rounded-md bg-white px-2.5 py-1 text-base font-bold text-blue-700 ring-1 ring-slate-200">
                {monthlyMinutes.toLocaleString()} mins
              </span>
            </div>
            <input
              id="voice-minutes"
              type="range"
              min={100}
              max={10_000}
              step={100}
              value={monthlyMinutes}
              onChange={(e) => setMonthlyMinutes(Number(e.target.value))}
              className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-700"
            />
            <div className="mt-2 flex justify-between text-[11px] font-medium text-slate-500">
              <span>100 mins</span>
              <span>2,500 mins</span>
              <span>5,000 mins</span>
              <span>10,000 mins</span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="voice-tasks" className="text-sm font-semibold text-slate-800">
                Monthly Automation Tasks (Webhooks &amp; CRM Syncs)
              </label>
              <span className="rounded-md bg-white px-2.5 py-1 text-base font-bold text-blue-700 ring-1 ring-slate-200">
                {monthlyTasks.toLocaleString()} tasks
              </span>
            </div>
            <input
              id="voice-tasks"
              type="range"
              min={1_000}
              max={100_000}
              step={1_000}
              value={monthlyTasks}
              onChange={(e) => setMonthlyTasks(Number(e.target.value))}
              className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-700"
            />
            <div className="mt-2 flex justify-between text-[11px] font-medium text-slate-500">
              <span>1,000</span>
              <span>25,000</span>
              <span>50,000</span>
              <span>100,000</span>
            </div>
          </div>
        </div>

        {/* Winner Summary */}
        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Award className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-emerald-950">
                Lowest Cost Stack: {winner.name} — {formatUsd(winner.totalCost)}/mo (~$
                {costPerMinute.toFixed(2)}/min)
              </p>
              <p className="text-xs text-emerald-800">
                Saves roughly <strong>${annualSavings.toLocaleString()}/year</strong> on
                orchestration compared to {mostExpensive.name}.
              </p>
            </div>
          </div>
          <div className="shrink-0">
            <AffiliateButton
              toolSlug="elevenlabs"
              label="Try ElevenLabs API"
              sourcePage={sourcePage}
              placement="voice_calc_winner_elevenlabs"
              variant="emerald"
              size="sm"
            />
          </div>
        </div>
      </div>

      {/* Stack Comparison Cards */}
      <div className="grid gap-6 lg:grid-cols-3">
        {options.map((opt) => {
          const isWinner = opt.id === winner.id;
          return (
            <div
              key={opt.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 ${
                isWinner
                  ? 'border-emerald-300 bg-emerald-50/20 shadow-sm ring-1 ring-emerald-200'
                  : 'border-slate-200 bg-white shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{opt.name}</h3>
                    <p className="mt-0.5 text-xs text-slate-500">{opt.subtitle}</p>
                  </div>
                  {isWinner ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Best Margin
                    </span>
                  ) : null}
                </div>

                <div className="mt-5 border-y border-slate-200/80 py-4">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-extrabold tracking-tight text-slate-900">
                      {formatUsd(opt.totalCost)}
                    </span>
                    <span className="text-xs font-medium text-slate-500">/ month est.</span>
                  </div>
                  <dl className="mt-3 space-y-1 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <dt>Voice ({opt.voiceTier})</dt>
                      <dd className="font-semibold text-slate-900">{formatUsd(opt.voiceCost)}</dd>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <dt>Automation ({opt.orchestrationTier})</dt>
                      <dd className="font-semibold text-slate-900">
                        {formatUsd(opt.orchestrationCost)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <ul className="mt-5 space-y-2.5 text-xs text-slate-600">
                  {opt.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-2.5 pt-2">
                <AffiliateButton
                  toolSlug={opt.primaryToolSlug}
                  label={opt.primaryCtaLabel}
                  sourcePage={sourcePage}
                  placement={`${opt.placementPrefix}_primary`}
                  variant={isWinner ? 'primary' : 'secondary'}
                  fullWidth
                />
                <AffiliateButton
                  toolSlug={opt.secondaryToolSlug}
                  label={opt.secondaryCtaLabel}
                  sourcePage={sourcePage}
                  placement={`${opt.placementPrefix}_secondary`}
                  variant="secondary"
                  size="sm"
                  fullWidth
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
