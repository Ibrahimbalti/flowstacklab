'use client';

import { useState } from 'react';
import { Zap } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';
import {
  estimateMakeMonthlyCost,
  estimateN8nCloudCost,
  estimateSelfHostedCost,
  formatUsd,
} from '@/lib/pricing';

const PRESETS = [
  { label: 'Solo', runs: 5_000, steps: 6 },
  { label: 'Agency', runs: 25_000, steps: 10 },
  { label: 'AI Ops', runs: 100_000, steps: 12 },
  { label: 'Scale', runs: 300_000, steps: 15 },
];

export function HeroBenchmarkSlider() {
  const [runs, setRuns] = useState(25_000);
  const [steps, setSteps] = useState(10);

  const selfHosted = estimateSelfHostedCost(runs);
  const n8nCloud = estimateN8nCloudCost(runs);
  const make = estimateMakeMonthlyCost(runs * steps);

  // Fixed order, so cards do not jump around while a slider is being dragged.
  const options = [
    { name: 'Self-Hosted n8n', plan: selfHosted, slug: 'hostinger', cta: 'Get VPS' },
    { name: 'n8n Cloud', plan: n8nCloud, slug: 'n8n', cta: 'Start n8n' },
    { name: 'Make.com', plan: make, slug: 'make', cta: 'Start Make' },
  ];
  const lowest = Math.min(...options.map((o) => o.plan.cost));
  const highest = Math.max(...options.map((o) => o.plan.cost));
  const savingsPct = Math.round(((highest - lowest) / highest) * 100);
  const yearlySaving = Math.round((highest - lowest) * 12);
  const against = options.find((o) => o.plan.cost === highest)!.name;

  const sliders = [
    { label: 'Monthly workflow runs', value: runs, set: setRuns, min: 1_000, max: 500_000, step: 1_000 },
    { label: 'Average steps per run', value: steps, set: setSteps, min: 1, max: 20, step: 1 },
  ];

  return (
    <div className="grid overflow-hidden rounded-[16px] border border-[#E4DFD9] bg-white shadow-lg lg:grid-cols-12">
      {/* Inputs */}
      <div className="bg-[#201515] p-6 text-white sm:p-8 lg:col-span-5">
        <h3 className="text-[18px] font-semibold">Your workload</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {PRESETS.map((preset) => {
            const active = preset.runs === runs && preset.steps === steps;
            return (
              <button
                key={preset.label}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setRuns(preset.runs);
                  setSteps(preset.steps);
                }}
                className={`rounded-full border px-4 py-1.5 text-[13px] font-medium transition-colors ${
                  active
                    ? 'border-[#FF4F00] bg-[#FF4F00] text-white'
                    : 'border-white/25 text-white/85 hover:border-white'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        {sliders.map((slider) => (
          <label key={slider.label} className="mt-7 block">
            <span className="flex items-baseline justify-between gap-3">
              <span className="text-[14px] text-white/75">{slider.label}</span>
              <span className="font-mono text-[24px] font-semibold tabular-nums">
                {slider.value.toLocaleString()}
              </span>
            </span>
            <input
              type="range"
              min={slider.min}
              max={slider.max}
              step={slider.step}
              value={slider.value}
              onChange={(e) => slider.set(Number(e.target.value))}
              className="editorial-slider mt-3"
            />
          </label>
        ))}
      </div>

      {/* Results */}
      <div className="p-6 sm:p-8 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-[18px] font-semibold text-[#201515]">Estimated monthly cost</h3>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3ED] px-3 py-1 text-[13px] font-semibold text-[#B83900] tabular-nums">
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            Save {savingsPct}% (${yearlySaving.toLocaleString()}/yr) vs {against}
          </span>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {options.map((option) => {
            const winner = option.plan.cost === lowest;
            return (
              <div
                key={option.slug}
                className={`relative flex flex-col rounded-[12px] border-2 p-4 transition-colors ${
                  winner ? 'border-[#FF4F00] bg-[#FFF8F4]' : 'border-[#E4DFD9]'
                }`}
              >
                {winner ? (
                  <span className="absolute -top-2.5 left-4 rounded-full bg-[#FF4F00] px-2 py-0.5 text-[10px] font-semibold uppercase text-white">
                    Lowest
                  </span>
                ) : null}
                <p className="text-[14px] font-semibold text-[#201515]">{option.name}</p>
                <p
                  className={`mt-3 font-mono text-[28px] font-semibold tabular-nums ${
                    winner ? 'text-[#B83900]' : 'text-[#201515]'
                  }`}
                >
                  {formatUsd(option.plan.cost)}
                  <span className="text-[12px] font-normal text-[#6F6663]">/mo</span>
                </p>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#F1EDE8]">
                  <div
                    className={`h-full rounded-full transition-[width] duration-500 ${
                      winner ? 'bg-[#FF4F00]' : 'bg-[#201515]'
                    }`}
                    style={{ width: `${Math.max(4, (option.plan.cost / highest) * 100)}%` }}
                  />
                </div>
                <p className="mt-3 mb-4 text-[12px] leading-snug text-[#6F6663]">{option.plan.tier}</p>
                <div className="mt-auto">
                  <AffiliateButton
                    toolSlug={option.slug}
                    label={option.cta}
                    sourcePage="/"
                    placement={`home_hero_slider_${option.slug}`}
                    variant={winner ? 'primary' : 'secondary'}
                    size="sm"
                    fullWidth
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
