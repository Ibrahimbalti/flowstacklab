'use client';

import { useMemo, useState } from 'react';
import { CalculatorWorkspace } from '@/components/calculator/CalculatorWorkspace';
import {
  estimateMakeMonthlyCost,
  estimateN8nCloudCost,
  estimateSelfHostedCost,
  formatUsd,
} from '@/lib/pricing';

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

  const winner = plans.reduce((low, p) => (p.monthlyCost < low.monthlyCost ? p : low));
  const highest = Math.max(...plans.map((p) => p.monthlyCost));
  const annualSavings = Math.round((highest - winner.monthlyCost) * 12);
  const against = plans.find((p) => p.monthlyCost === highest)!.name;

  return (
    <CalculatorWorkspace
      ariaLabel="Interactive n8n vs Make.com Pricing Calculator"
      sourcePage={sourcePage}
      presets={PRESETS.map((preset) => ({
        label: preset.label,
        active: executions === preset.executions && stepsPerRun === preset.steps,
        onSelect: () => {
          setExecutions(preset.executions);
          setStepsPerRun(preset.steps);
        },
      }))}
      sliders={[
        {
          id: 'monthly-executions',
          label: 'Monthly workflow executions',
          value: executions,
          display: executions.toLocaleString(),
          min: 1_000,
          max: 500_000,
          step: 1_000,
          onChange: setExecutions,
          marks: ['1,000', '500,000'],
        },
        {
          id: 'steps-per-run',
          label: 'Average steps (modules) per run',
          value: stepsPerRun,
          display: `${stepsPerRun} steps`,
          min: 2,
          max: 30,
          step: 1,
          onChange: setStepsPerRun,
          marks: ['2 simple', '30 complex'],
        },
      ]}
      note={
        <>
          Equivalent meter: <strong className="text-white">{totalMakeOps.toLocaleString()}</strong>{' '}
          Make ops/mo vs <strong className="text-white">{executions.toLocaleString()}</strong> n8n
          runs/mo
        </>
      }
      badge={`Save $${annualSavings.toLocaleString()}/yr vs ${against}`}
      winnerId={winner.id}
      winnerLabel="Lowest cost"
      summary={
        <>
          Lowest cost: <strong className="text-[#201515]">{winner.name}</strong>
        </>
      }
      summaryAction={{
        toolSlug: winner.toolSlug,
        label: winner.ctaLabel,
        placement: 'calculator_winner_banner',
        variant: 'primary',
      }}
      options={plans.map((plan) => ({
        id: plan.id,
        name: plan.name,
        subtitle: plan.subtitle,
        cost: plan.monthlyCost,
        price: formatUsd(plan.monthlyCost),
        tier: plan.tierName,
        details: [{ label: plan.tierName }, { label: plan.usageSummary }],
        highlights: plan.highlights,
        actions: [
          {
            toolSlug: plan.toolSlug,
            label: plan.ctaLabel,
            placement: plan.placement,
            variant: plan.id === winner.id ? 'primary' : 'secondary',
          },
        ],
      }))}
    />
  );
}
