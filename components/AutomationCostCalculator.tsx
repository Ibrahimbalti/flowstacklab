'use client';

import { useMemo, useState } from 'react';
import { Award, Calculator, CheckCircle2, Server, Sparkles } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';

interface PlanEstimate {
  id: 'self_hosted' | 'n8n_cloud' | 'make';
  name: string;
  subtitle: string;
  monthlyCost: number;
  tierName: string;
  usageSummary: string;
  toolSlug: string;
  ctaLabel: string;
  placement: string;
  highlights: string[];
}

function estimateMakeMonthlyCost(totalOps: number): { cost: number; tier: string } {
  if (totalOps <= 10_000) return { cost: 9, tier: 'Core 10k ops' };
  if (totalOps <= 20_000) return { cost: 18, tier: 'Core 20k ops' };
  if (totalOps <= 40_000) return { cost: 34, tier: 'Pro 40k ops' };
  if (totalOps <= 80_000) return { cost: 64, tier: 'Pro 80k ops' };
  if (totalOps <= 150_000) return { cost: 119, tier: 'Pro 150k ops' };
  if (totalOps <= 300_000) return { cost: 219, tier: 'Teams 300k ops' };
  if (totalOps <= 500_000) return { cost: 349, tier: 'Teams 500k ops' };
  const extraThousands = Math.ceil((totalOps - 500_000) / 1_000);
  const cost = Math.round(349 + extraThousands * 0.65);
  return { cost, tier: `Enterprise (~${Math.round(totalOps / 1_000).toLocaleString()}k ops)` };
}

function estimateN8nCloudCost(executions: number): { cost: number; tier: string } {
  if (executions <= 2_500) return { cost: 24, tier: 'Starter (2.5k runs)' };
  if (executions <= 10_000) return { cost: 60, tier: 'Pro (10k runs)' };
  if (executions <= 50_000) return { cost: 145, tier: 'Pro (50k runs)' };
  const extraBlocks = Math.ceil((executions - 50_000) / 50_000);
  return {
    cost: 145 + extraBlocks * 120,
    tier: `Scale / Business (${Math.round(executions / 1_000)}k runs)`,
  };
}

function estimateSelfHostedCost(executions: number): { cost: number; tier: string } {
  if (executions <= 25_000) {
    return { cost: 4.99, tier: 'Hostinger KVM 1 (1 vCPU, 4 GB RAM)' };
  }
  if (executions <= 150_000) {
    return { cost: 6.99, tier: 'Hostinger KVM 2 (2 vCPU, 8 GB RAM)' };
  }
  return { cost: 10.99, tier: 'Hostinger KVM 4 (4 vCPU, 16 GB RAM + Queue Mode)' };
}

function formatUsd(amount: number): string {
  return Number.isInteger(amount) ? `$${amount.toLocaleString()}` : `$${amount.toFixed(2)}`;
}

const PRESETS = [
  { label: 'Solo Builder', executions: 5_000, steps: 6 },
  { label: 'Growing Agency', executions: 25_000, steps: 10 },
  { label: 'AI Voice / Lead Ops', executions: 100_000, steps: 12 },
  { label: 'High-Volume Scale', executions: 300_000, steps: 15 },
];

export function AutomationCostCalculator({
  sourcePage = '/calculators/n8n-vs-make-pricing',
}: {
  sourcePage?: string;
}) {
  const [executions, setExecutions] = useState<number>(25_000);
  const [stepsPerRun, setStepsPerRun] = useState<number>(10);

  const totalMakeOps = executions * stepsPerRun;

  const plans = useMemo<PlanEstimate[]>(() => {
    const selfHosted = estimateSelfHostedCost(executions);
    const n8nCloud = estimateN8nCloudCost(executions);
    const make = estimateMakeMonthlyCost(totalMakeOps);

    return [
      {
        id: 'self_hosted',
        name: 'Self-Hosted n8n (Hostinger VPS)',
        subtitle: 'Docker Compose on dedicated NVMe VPS',
        monthlyCost: selfHosted.cost,
        tierName: selfHosted.tier,
        usageSummary: `${executions.toLocaleString()} runs · Unlimited steps included`,
        toolSlug: 'hostinger',
        ctaLabel: 'Deploy on Hostinger VPS',
        placement: 'calculator_card_hostinger',
        highlights: [
          'Zero per-execution or per-operation surcharges',
          'Full access to community nodes & local MySQL/Postgres',
          '15-minute Ubuntu + Docker setup',
        ],
      },
      {
        id: 'n8n_cloud',
        name: 'n8n Cloud (Managed)',
        subtitle: 'Hosted by n8n — billed per workflow run',
        monthlyCost: n8nCloud.cost,
        tierName: n8nCloud.tier,
        usageSummary: `${executions.toLocaleString()} executions · ${stepsPerRun} steps/run free`,
        toolSlug: 'n8n',
        ctaLabel: 'Start n8n Cloud',
        placement: 'calculator_card_n8n',
        highlights: [
          'No Linux updates, SSL certs, or backups to manage',
          'Multi-step AI agent loops count as 1 execution',
          'Instant OAuth setup for Google, Slack & HubSpot',
        ],
      },
      {
        id: 'make',
        name: 'Make.com',
        subtitle: 'Visual no-code — billed per module operation',
        monthlyCost: make.cost,
        tierName: make.tier,
        usageSummary: `${totalMakeOps.toLocaleString()} total operations/mo`,
        toolSlug: 'make',
        ctaLabel: 'Try Make.com Free',
        placement: 'calculator_card_make',
        highlights: [
          '1,800+ turnkey SaaS modules for non-technical teams',
          'Fastest drag-and-drop visual scenario builder',
          'Best value below 20k–40k total monthly operations',
        ],
      },
    ];
  }, [executions, stepsPerRun, totalMakeOps]);

  const sortedByPrice = useMemo(
    () => [...plans].sort((a, b) => a.monthlyCost - b.monthlyCost),
    [plans]
  );

  const winner = sortedByPrice[0];
  const mostExpensive = sortedByPrice[sortedByPrice.length - 1];
  const monthlySavings = Math.max(0, mostExpensive.monthlyCost - winner.monthlyCost);
  const annualSavings = Math.round(monthlySavings * 12);

  return (
    <section aria-label="Interactive n8n vs Make.com Pricing Calculator" className="space-y-8">
      {/* Controls Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
              <Calculator className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Configure Your Monthly Workflow Volume
              </h2>
              <p className="text-xs text-slate-500">
                Slide to match your expected executions and average nodes per workflow.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {PRESETS.map((preset) => {
              const active =
                executions === preset.executions && stepsPerRun === preset.steps;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setExecutions(preset.executions);
                    setStepsPerRun(preset.steps);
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
          {/* Executions Slider */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor="monthly-executions"
                className="text-sm font-semibold text-slate-800"
              >
                Monthly Workflow Executions
              </label>
              <span className="rounded-md bg-white px-2.5 py-1 text-base font-bold text-blue-700 ring-1 ring-slate-200">
                {executions.toLocaleString()} / mo
              </span>
            </div>
            <input
              id="monthly-executions"
              type="range"
              min={1_000}
              max={500_000}
              step={1_000}
              value={executions}
              onChange={(e) => setExecutions(Number(e.target.value))}
              className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-700"
            />
            <div className="mt-2 flex justify-between text-[11px] font-medium text-slate-500">
              <span>1,000</span>
              <span>100,000</span>
              <span>250,000</span>
              <span>500,000</span>
            </div>
          </div>

          {/* Steps Per Run Slider */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor="steps-per-run"
                className="text-sm font-semibold text-slate-800"
              >
                Average Steps (Modules) per Run
              </label>
              <span className="rounded-md bg-white px-2.5 py-1 text-base font-bold text-blue-700 ring-1 ring-slate-200">
                {stepsPerRun} steps
              </span>
            </div>
            <input
              id="steps-per-run"
              type="range"
              min={2}
              max={30}
              step={1}
              value={stepsPerRun}
              onChange={(e) => setStepsPerRun(Number(e.target.value))}
              className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-700"
            />
            <div className="mt-2 flex justify-between text-[11px] font-medium text-slate-500">
              <span>2 (Simple)</span>
              <span>10 (Typical)</span>
              <span>20 (AI Agent)</span>
              <span>30 (Complex)</span>
            </div>
          </div>
        </div>

        {/* Live Telemetry Bar */}
        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Award className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-emerald-950">
                Lowest Cost Winner: {winner.name} at {formatUsd(winner.monthlyCost)}/mo
              </p>
              <p className="text-xs text-emerald-800">
                Your workload equals{' '}
                <strong>{totalMakeOps.toLocaleString()} Make operations/mo</strong> vs{' '}
                <strong>{executions.toLocaleString()} n8n executions/mo</strong> — saving up to{' '}
                <strong>${annualSavings.toLocaleString()}/year</strong> vs {mostExpensive.name}.
              </p>
            </div>
          </div>
          <div className="shrink-0">
            <AffiliateButton
              toolSlug={winner.toolSlug}
              label={winner.ctaLabel}
              sourcePage={sourcePage}
              placement="calculator_winner_banner"
              variant="emerald"
              size="sm"
            />
          </div>
        </div>
      </div>

      {/* 3-Column Comparison Cards */}
      <div className="grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => {
          const isWinner = plan.id === winner.id;
          return (
            <div
              key={plan.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition ${
                isWinner
                  ? 'border-emerald-300 bg-emerald-50/20 shadow-sm ring-1 ring-emerald-200'
                  : 'border-slate-200 bg-white shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{plan.name}</h3>
                    <p className="mt-0.5 text-xs text-slate-500">{plan.subtitle}</p>
                  </div>
                  {isWinner ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Best Value
                    </span>
                  ) : null}
                </div>

                <div className="mt-5 border-y border-slate-200/80 py-4">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-extrabold tracking-tight text-slate-900">
                      {formatUsd(plan.monthlyCost)}
                    </span>
                    <span className="text-xs font-medium text-slate-500">/ month est.</span>
                  </div>
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-700">
                    <Server className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    {plan.tierName}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{plan.usageSummary}</p>
                </div>

                <ul className="mt-5 space-y-2.5 text-xs text-slate-600">
                  {plan.highlights.map((item) => (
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

              <div className="mt-6 pt-2">
                <AffiliateButton
                  toolSlug={plan.toolSlug}
                  label={plan.ctaLabel}
                  sourcePage={sourcePage}
                  placement={plan.placement}
                  variant={isWinner ? 'primary' : 'secondary'}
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
