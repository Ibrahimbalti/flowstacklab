'use client';

import { useMemo, useState } from 'react';
import { Zap } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';
import {
  estimateMakeMonthlyCost,
  estimateN8nCloudCost,
  estimateSelfHostedCost,
  formatUsd,
} from '@/lib/pricing';

interface HeroOption {
  id: 'self_hosted' | 'n8n_cloud' | 'make';
  name: string;
  detail: string;
  cost: number;
  toolSlug: string;
  ctaLabel: string;
}

const PRESETS = [
  { label: 'Solo', runs: 5_000, steps: 6 },
  { label: 'Agency', runs: 25_000, steps: 10 },
  { label: 'AI Ops', runs: 100_000, steps: 12 },
  { label: 'Scale', runs: 300_000, steps: 15 },
];

export function HeroBenchmarkSlider() {
  const [runs, setRuns] = useState<number>(25_000);
  const [steps, setSteps] = useState<number>(10);

  const { options, maxCost, savingsPct } = useMemo(() => {
    const totalOps = runs * steps;
    const selfHosted = estimateSelfHostedCost(runs);
    const n8nCloud = estimateN8nCloudCost(runs);
    const make = estimateMakeMonthlyCost(totalOps);

    const base: HeroOption[] = [
      {
        id: 'self_hosted',
        name: 'Self-Hosted n8n',
        detail: selfHosted.tier,
        cost: selfHosted.cost,
        toolSlug: 'hostinger',
        ctaLabel: 'Deploy on Hostinger',
      },
      {
        id: 'n8n_cloud',
        name: 'n8n Cloud',
        detail: n8nCloud.tier,
        cost: n8nCloud.cost,
        toolSlug: 'n8n',
        ctaLabel: 'Start n8n Cloud',
      },
      {
        id: 'make',
        name: 'Make.com',
        detail: make.tier,
        cost: make.cost,
        toolSlug: 'make',
        ctaLabel: 'Start Make.com',
      },
    ];
    const opts = [...base].sort((a, b) => a.cost - b.cost);

    const max = Math.max(...opts.map((o) => o.cost));
    const min = Math.min(...opts.map((o) => o.cost));
    const savings = max > 0 ? Math.round(((max - min) / max) * 100) : 0;

    return { options: opts, maxCost: max, savingsPct: savings };
  }, [runs, steps]);

  const winnerId = options[0]?.id;
  const activePreset = PRESETS.find((p) => p.runs === runs && p.steps === steps)?.label ?? null;

  return (
    <div className="rounded-[12px] border border-[#E4DFD9] bg-white p-6 shadow-xs sm:p-8">
      {/* Header + live savings pill */}
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#E4DFD9] pb-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6663]">
            Live Workload Snapshot
          </p>
          <p className="mt-1 text-[20px] font-medium tracking-[-0.02em] text-[#201515] tabular-nums">
            {runs.toLocaleString()} monthly runs &times; {steps} avg steps
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#FFF3ED] px-3 py-1 font-mono text-[12px] font-semibold text-[#FF4F00] tabular-nums">
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          {savingsPct}% lower cost self-hosted
        </span>
      </div>

      {/* Sliders */}
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="flex items-baseline justify-between text-[13px] text-[#36302E]">
            <span className="font-medium">Monthly workflow runs</span>
            <span className="font-mono font-semibold text-[#201515] tabular-nums">
              {runs.toLocaleString()}
            </span>
          </span>
          <input
            type="range"
            min={1_000}
            max={500_000}
            step={1_000}
            value={runs}
            onChange={(e) => setRuns(Number(e.target.value))}
            className="editorial-slider mt-3"
            aria-label="Monthly workflow runs"
          />
        </label>

        <label className="block">
          <span className="flex items-baseline justify-between text-[13px] text-[#36302E]">
            <span className="font-medium">Avg steps per run</span>
            <span className="font-mono font-semibold text-[#201515] tabular-nums">{steps}</span>
          </span>
          <input
            type="range"
            min={1}
            max={20}
            step={1}
            value={steps}
            onChange={(e) => setSteps(Number(e.target.value))}
            className="editorial-slider mt-3"
            aria-label="Average steps per run"
          />
        </label>
      </div>

      {/* Presets */}
      <div className="mt-5 flex flex-wrap gap-2">
        {PRESETS.map((preset) => {
          const isActive = activePreset === preset.label;
          return (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setRuns(preset.runs);
                setSteps(preset.steps);
              }}
              className={`rounded-[4px] border px-3 py-1.5 font-mono text-[12px] transition-colors ${
                isActive
                  ? 'border-[#FF4F00] bg-[#FFF3ED] text-[#FF4F00]'
                  : 'border-[#E4DFD9] bg-[#FFFDF9] text-[#36302E] hover:border-[#201515]'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* Animated cost bars */}
      <div className="mt-7 space-y-5">
        {options.map((option) => {
          const isWinner = option.id === winnerId;
          const widthPct = maxCost > 0 ? Math.max(4, (option.cost / maxCost) * 100) : 4;
          return (
            <div key={option.id}>
              <div className="flex items-baseline justify-between gap-3 text-[14px]">
                <span className="flex items-center gap-2">
                  <span
                    className={isWinner ? 'font-semibold text-[#201515]' : 'font-normal text-[#36302E]'}
                  >
                    {option.name}
                  </span>
                  {isWinner ? (
                    <span className="rounded-[3px] bg-[#FF4F00] px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.05em] text-white">
                      Lowest
                    </span>
                  ) : null}
                </span>
                <span
                  className={`font-mono text-[16px] font-semibold tabular-nums ${
                    isWinner ? 'text-[#FF4F00]' : 'text-[#201515]'
                  }`}
                >
                  {formatUsd(option.cost)}
                  <span className="text-[12px] font-normal text-[#6F6663]">/mo</span>
                </span>
              </div>
              <div className="mt-2 h-3 w-full overflow-hidden rounded-[2px] bg-[#F7F5F2]">
                <div
                  style={{ width: `${widthPct}%` }}
                  className={`h-full rounded-[2px] transition-[width] duration-500 ease-out ${
                    isWinner ? 'bg-[#FF4F00]' : 'bg-[#201515]'
                  }`}
                />
              </div>
              <div className="mt-2 flex items-center justify-between gap-3">
                <p className="text-[12px] text-[#6F6663]">{option.detail}</p>
                <AffiliateButton
                  toolSlug={option.toolSlug}
                  label={option.ctaLabel}
                  sourcePage="/"
                  placement={`home_hero_slider_${option.toolSlug}`}
                  variant={isWinner ? 'primary' : 'secondary'}
                  size="sm"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
