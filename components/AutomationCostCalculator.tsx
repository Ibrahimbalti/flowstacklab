'use client';

import { useMemo, useState } from 'react';
import { Check } from 'lucide-react';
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
  { label: 'Solo (5k)', executions: 5_000, steps: 6 },
  { label: 'Agency (25k)', executions: 25_000, steps: 10 },
  { label: 'AI Ops (100k)', executions: 100_000, steps: 12 },
  { label: 'Scale (300k)', executions: 300_000, steps: 15 },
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
        usageSummary: `${executions.toLocaleString()} runs · Unlimited steps`,
        toolSlug: 'hostinger',
        ctaLabel: 'Deploy on Hostinger VPS',
        placement: 'calculator_card_hostinger',
        highlights: [
          'Zero per-execution or per-operation surcharges',
          'Full access to community nodes & local Postgres/MySQL',
          '15-minute Ubuntu + Docker setup',
        ],
      },
      {
        id: 'n8n_cloud',
        name: 'n8n Cloud (Managed)',
        subtitle: 'Hosted by n8n — billed per workflow run',
        monthlyCost: n8nCloud.cost,
        tierName: n8nCloud.tier,
        usageSummary: `${executions.toLocaleString()} executions · ${stepsPerRun} steps/run included`,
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
          'Best fit below 20k–40k total monthly operations',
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
  const maxCost = Math.max(mostExpensive.monthlyCost, 1);
  const monthlySavings = Math.max(0, mostExpensive.monthlyCost - winner.monthlyCost);
  const annualSavings = Math.round(monthlySavings * 12);

  return (
    <section aria-label="Interactive n8n vs Make.com Pricing Calculator" className="space-y-8">
      {/* Unified Input + Live Visual Cost Chart Card */}
      <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 bg-[#FAF9F6] px-6 py-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
              Workload Parameters
            </p>
            <h2 className="mt-0.5 text-base font-semibold text-neutral-950">
              Adjust executions and workflow complexity
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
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
                  className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                    active
                      ? 'border-neutral-950 bg-neutral-950 text-white'
                      : 'border-neutral-300 bg-white text-neutral-700 hover:border-neutral-900'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid divide-y divide-neutral-200 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Sliders */}
          <div className="space-y-7 p-6 lg:col-span-6">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="monthly-executions"
                  className="text-sm font-medium text-neutral-900"
                >
                  Monthly Workflow Executions
                </label>
                <span className="font-mono text-base font-semibold text-blue-700 tabular-nums">
                  {executions.toLocaleString()}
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
                className="editorial-slider mt-3.5"
              />
              <div className="mt-2 flex justify-between font-mono text-[10px] text-neutral-400">
                <span>1,000</span>
                <span>100,000</span>
                <span>250,000</span>
                <span>500,000</span>
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="steps-per-run" className="text-sm font-medium text-neutral-900">
                  Average Steps (Modules) per Run
                </label>
                <span className="font-mono text-base font-semibold text-blue-700 tabular-nums">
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
                className="editorial-slider mt-3.5"
              />
              <div className="mt-2 flex justify-between font-mono text-[10px] text-neutral-400">
                <span>2 simple</span>
                <span>10 typical</span>
                <span>20 AI agent</span>
                <span>30 complex</span>
              </div>
            </div>

            <div className="border-t border-neutral-200 pt-4 font-mono text-xs text-neutral-600 tabular-nums">
              Equivalent meter:{' '}
              <strong className="text-neutral-950">{totalMakeOps.toLocaleString()}</strong> Make
              ops/mo vs <strong className="text-neutral-950">{executions.toLocaleString()}</strong>{' '}
              n8n runs/mo
            </div>
          </div>

          {/* Live Proportional Cost Bar Chart */}
          <div className="flex flex-col justify-between p-6 lg:col-span-6">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                  Live Monthly Cost Comparison
                </p>
                <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                  Save ${annualSavings.toLocaleString()}/yr
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {plans.map((plan) => {
                  const isWinner = plan.id === winner.id;
                  const pct = Math.max(3, Math.round((plan.monthlyCost / maxCost) * 100));
                  return (
                    <div key={plan.id}>
                      <div className="flex items-baseline justify-between gap-2 text-xs">
                        <span
                          className={`font-medium ${
                            isWinner ? 'text-neutral-950' : 'text-neutral-700'
                          }`}
                        >
                          {plan.name}
                        </span>
                        <span
                          className={`font-mono text-sm font-semibold tabular-nums ${
                            isWinner ? 'text-emerald-700' : 'text-neutral-900'
                          }`}
                        >
                          {formatUsd(plan.monthlyCost)}
                          <span className="text-[11px] font-normal text-neutral-400">/mo</span>
                        </span>
                      </div>
                      <div className="mt-1.5 h-3 w-full overflow-hidden rounded-xs bg-neutral-100">
                        <div
                          style={{ width: `${pct}%` }}
                          className={`h-full rounded-xs transition-all duration-300 ease-out ${
                            isWinner ? 'bg-emerald-600' : 'bg-neutral-800'
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-4">
              <div className="text-xs text-neutral-600">
                Lowest cost:{' '}
                <strong className="text-neutral-950">
                  {winner.name} ({formatUsd(winner.monthlyCost)}/mo)
                </strong>
              </div>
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
      </div>

      {/* 3-Column Detailed Breakdown */}
      <div className="grid divide-y divide-neutral-200 overflow-hidden rounded-lg border border-neutral-200 bg-white lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {plans.map((plan) => {
          const isWinner = plan.id === winner.id;
          return (
            <div
              key={plan.id}
              className={`flex flex-col justify-between p-6 ${
                isWinner ? 'bg-emerald-50/20' : 'bg-white'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-neutral-950">
                      {plan.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-neutral-500">{plan.subtitle}</p>
                  </div>
                  {isWinner ? (
                    <span className="shrink-0 rounded-xs border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                      Lowest Cost
                    </span>
                  ) : null}
                </div>

                <div className="mt-5 border-y border-neutral-200 py-4">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-mono text-3xl font-semibold tracking-tight text-neutral-950 tabular-nums">
                      {formatUsd(plan.monthlyCost)}
                    </span>
                    <span className="text-xs text-neutral-500">/ month est.</span>
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-neutral-800">{plan.tierName}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-neutral-500">
                    {plan.usageSummary}
                  </p>
                </div>

                <ul className="mt-5 space-y-2.5 text-xs text-neutral-600">
                  {plan.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700"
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
