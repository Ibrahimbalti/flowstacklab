'use client';

import { useMemo, useState } from 'react';
import { Check } from 'lucide-react';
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

  const sorted = useMemo(
    () => [...options].sort((a, b) => a.totalCost - b.totalCost),
    [options]
  );
  const winner = sorted[0];
  const mostExpensive = sorted[sorted.length - 1];
  const maxCost = Math.max(mostExpensive.totalCost, 1);
  const costPerMinute = winner.totalCost / Math.max(1, monthlyMinutes);
  const annualSavings = Math.round((mostExpensive.totalCost - winner.totalCost) * 12);

  return (
    <section aria-label="Interactive AI Voice Agent Cost Calculator" className="space-y-8">
      <div className="rounded-[16px] bg-gradient-to-br from-[#FFD6BF] via-[#FFEDE2] to-[#FFC8A8] p-3 sm:p-6">
        <div className="overflow-hidden rounded-[12px] border border-[#E4DFD9] bg-white">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4DFD9] bg-[#F7F5F2] px-6 py-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6663]">
                Voice Workload Parameters
              </p>
              <h2 className="mt-0.5 text-[16px] font-semibold text-[#201515]">
                Estimate monthly voice minutes &amp; webhook volume
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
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
                    className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
                      active
                        ? 'border-[#201515] bg-[#201515] text-white'
                        : 'border-[#D5CEC6] bg-[#FFFDF9] text-[#201515] hover:border-[#201515]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid divide-y divide-[#E4DFD9] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            <div className="space-y-7 p-6 lg:col-span-6">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label htmlFor="voice-minutes" className="text-[14px] font-medium text-[#201515]">
                    Monthly AI Voice Minutes
                  </label>
                  <span className="font-mono text-[16px] font-semibold text-[#FF4F00] tabular-nums">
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
                  className="editorial-slider mt-3.5"
                />
                <div className="mt-2 flex justify-between font-mono text-[10px] text-[#6F6663]">
                  <span>100</span>
                  <span>2,500</span>
                  <span>5,000</span>
                  <span>10,000</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label htmlFor="voice-tasks" className="text-[14px] font-medium text-[#201515]">
                    Monthly Webhook &amp; CRM Tasks
                  </label>
                  <span className="font-mono text-[16px] font-semibold text-[#FF4F00] tabular-nums">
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
                  className="editorial-slider mt-3.5"
                />
                <div className="mt-2 flex justify-between font-mono text-[10px] text-[#6F6663]">
                  <span>1,000</span>
                  <span>25,000</span>
                  <span>50,000</span>
                  <span>100,000</span>
                </div>
              </div>

              <div className="border-t border-[#E4DFD9] pt-4 font-mono text-[12px] text-[#36302E] tabular-nums">
                Effective blended rate:{' '}
                <strong className="text-[#201515]">${costPerMinute.toFixed(2)}/min</strong> on{' '}
                {winner.name}
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 lg:col-span-6">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6F6663]">
                    Live Stack Cost Comparison
                  </p>
                  <span className="rounded-[4px] bg-[#FFF3ED] px-2.5 py-0.5 font-mono text-[12px] font-semibold text-[#FF4F00] tabular-nums">
                    Save ${annualSavings.toLocaleString()}/yr
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {options.map((opt) => {
                    const isWinner = opt.id === winner.id;
                    const pct = Math.max(4, Math.round((opt.totalCost / maxCost) * 100));
                    return (
                      <div key={opt.id}>
                        <div className="flex items-baseline justify-between gap-2 text-[13px]">
                          <span
                            className={
                              isWinner
                                ? 'font-semibold text-[#201515]'
                                : 'font-normal text-[#36302E]'
                            }
                          >
                            {opt.name}
                          </span>
                          <span
                            className={`font-mono text-[15px] font-semibold tabular-nums ${
                              isWinner ? 'text-[#FF4F00]' : 'text-[#201515]'
                            }`}
                          >
                            {formatUsd(opt.totalCost)}
                            <span className="text-[11px] font-normal text-[#6F6663]">/mo</span>
                          </span>
                        </div>
                        <div className="mt-1.5 h-3 w-full overflow-hidden rounded-[2px] bg-[#F7F5F2]">
                          <div
                            style={{ width: `${pct}%` }}
                            className={`h-full rounded-[2px] transition-all duration-300 ease-out ${
                              isWinner ? 'bg-[#FF4F00]' : 'bg-[#201515]'
                            }`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4DFD9] pt-4">
                <div className="text-[13px] text-[#36302E]">
                  Best margin: <strong className="text-[#201515]">{winner.name}</strong>
                </div>
                <AffiliateButton
                  toolSlug="elevenlabs"
                  label="Try ElevenLabs API"
                  sourcePage={sourcePage}
                  placement="voice_calc_winner_elevenlabs"
                  variant="primary"
                  size="sm"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Column Stack Breakdown */}
      <div className="grid divide-y divide-[#E4DFD9] overflow-hidden rounded-[4px] border border-[#E4DFD9] bg-white lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {options.map((opt) => {
          const isWinner = opt.id === winner.id;
          return (
            <div
              key={opt.id}
              className={`flex flex-col justify-between p-6 ${
                isWinner ? 'bg-[#FFFDF9]' : 'bg-white'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-[#201515]">
                      {opt.name}
                    </h3>
                    <p className="mt-0.5 text-[13px] text-[#6F6663]">{opt.subtitle}</p>
                  </div>
                  {isWinner ? (
                    <span className="shrink-0 rounded-[4px] bg-[#FFF3ED] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#FF4F00]">
                      Best Margin
                    </span>
                  ) : null}
                </div>

                <div className="mt-5 border-y border-[#E4DFD9] py-4">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-mono text-[32px] font-semibold tracking-tight text-[#201515] tabular-nums">
                      {formatUsd(opt.totalCost)}
                    </span>
                    <span className="text-[13px] text-[#6F6663]">/ month est.</span>
                  </div>
                  <dl className="mt-3 space-y-1 text-[13px]">
                    <div className="flex justify-between text-[#36302E]">
                      <dt>Voice ({opt.voiceTier})</dt>
                      <dd className="font-mono font-medium text-[#201515] tabular-nums">
                        {formatUsd(opt.voiceCost)}
                      </dd>
                    </div>
                    <div className="flex justify-between text-[#36302E]">
                      <dt>Automation ({opt.orchestrationTier})</dt>
                      <dd className="font-mono font-medium text-[#201515] tabular-nums">
                        {formatUsd(opt.orchestrationCost)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <ul className="mt-5 space-y-2.5 text-[13px] text-[#36302E]">
                  {opt.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4F00]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-2 pt-2">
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
