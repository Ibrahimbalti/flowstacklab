import type { ReactNode } from 'react';
import { Check, Zap } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';

interface Action {
  toolSlug: string;
  label: string;
  placement: string;
  variant: 'primary' | 'secondary';
  size?: 'sm' | 'md';
}

export interface CostOption {
  id: string;
  name: string;
  subtitle: string;
  cost: number;
  price: string;
  tier: string;
  /** Line items shown under the price on the detail card. */
  details: { label: string; value?: string }[];
  highlights: string[];
  actions: Action[];
}

export interface Preset {
  label: string;
  active: boolean;
  onSelect: () => void;
}

export interface Slider {
  id: string;
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  /** Captions under the track: minimum, optional hint, maximum. */
  marks: string[];
}

interface CalculatorWorkspaceProps {
  ariaLabel: string;
  sourcePage: string;
  presets: Preset[];
  sliders: Slider[];
  note: ReactNode;
  badge: string;
  options: CostOption[];
  winnerId: string;
  winnerLabel: string;
  summary: ReactNode;
  summaryAction: Action;
}

/**
 * Shared layout for the calculators: inputs on a dark panel, live totals beside
 * them, then one detail card per option. Options keep a fixed order so nothing
 * jumps while a slider is being dragged.
 */
export function CalculatorWorkspace({
  ariaLabel,
  sourcePage,
  presets,
  sliders,
  note,
  badge,
  options,
  winnerId,
  winnerLabel,
  summary,
  summaryAction,
}: CalculatorWorkspaceProps) {
  const maxCost = Math.max(...options.map((o) => o.cost), 1);

  return (
    <section aria-label={ariaLabel} className="space-y-6">
      <div className="grid overflow-hidden rounded-[16px] border border-[#E4DFD9] bg-white shadow-lg lg:grid-cols-12">
        {/* Inputs */}
        <div className="bg-[#201515] p-6 text-white sm:p-8 lg:col-span-5">
          <h2 className="text-[18px] font-semibold">Your workload</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {presets.map((preset) => (
              <button
                key={preset.label}
                type="button"
                aria-pressed={preset.active}
                onClick={preset.onSelect}
                className={`rounded-full border px-4 py-1.5 text-[13px] font-medium transition-colors ${
                  preset.active
                    ? 'border-[#FF4F00] bg-[#FF4F00] text-white'
                    : 'border-white/25 text-white/85 hover:border-white'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          {sliders.map((slider) => (
            <div key={slider.id} className="mt-8">
              <div className="flex items-baseline justify-between gap-3">
                <label htmlFor={slider.id} className="text-[14px] text-white/75">
                  {slider.label}
                </label>
                <span className="text-right font-mono text-[24px] font-semibold tabular-nums">
                  {slider.display}
                </span>
              </div>
              <input
                id={slider.id}
                type="range"
                min={slider.min}
                max={slider.max}
                step={slider.step}
                value={slider.value}
                onChange={(e) => slider.onChange(Number(e.target.value))}
                className="editorial-slider mt-3"
              />
              <div className="mt-1.5 flex justify-between font-mono text-[11px] text-white/55">
                {slider.marks.map((mark) => (
                  <span key={mark}>{mark}</span>
                ))}
              </div>
            </div>
          ))}

          <div className="mt-8 rounded-[10px] bg-white/10 px-4 py-3 text-[13px] leading-relaxed text-white/80 tabular-nums">
            {note}
          </div>
        </div>

        {/* Live totals */}
        <div className="flex flex-col p-6 sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[18px] font-semibold text-[#201515]">Estimated monthly cost</h2>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3ED] px-3 py-1 text-[13px] font-semibold text-[#B83900] tabular-nums">
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              {badge}
            </span>
          </div>

          <ul className="mt-6 flex flex-1 flex-col justify-center gap-3">
            {options.map((option) => {
              const winner = option.id === winnerId;
              return (
                <li
                  key={option.id}
                  className={`rounded-[12px] border-2 px-4 py-4 transition-colors sm:px-5 ${
                    winner ? 'border-[#FF4F00] bg-[#FFF8F4]' : 'border-[#E4DFD9]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold text-[#201515]">{option.name}</p>
                      <p className="mt-0.5 text-[12px] text-[#6F6663]">{option.tier}</p>
                    </div>
                    <p
                      className={`shrink-0 font-mono text-[26px] font-semibold tabular-nums ${
                        winner ? 'text-[#B83900]' : 'text-[#201515]'
                      }`}
                    >
                      {option.price}
                      <span className="text-[12px] font-normal text-[#6F6663]">/mo</span>
                    </p>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#F1EDE8]">
                    <div
                      className={`h-full rounded-full transition-[width] duration-500 ${
                        winner ? 'bg-[#FF4F00]' : 'bg-[#201515]'
                      }`}
                      style={{ width: `${Math.max(3, (option.cost / maxCost) * 100)}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4DFD9] pt-5">
            <p className="text-[14px] text-[#36302E]">{summary}</p>
            <AffiliateButton sourcePage={sourcePage} size="sm" {...summaryAction} />
          </div>
        </div>
      </div>

      {/* Detail cards */}
      <div className={`grid gap-4 ${options.length === 2 ? 'md:grid-cols-2' : 'lg:grid-cols-3'}`}>
        {options.map((option) => {
          const winner = option.id === winnerId;
          return (
            <div
              key={option.id}
              className={`relative flex flex-col rounded-[16px] border-2 bg-white p-6 ${
                winner ? 'border-[#FF4F00]' : 'border-[#E4DFD9]'
              }`}
            >
              {winner ? (
                <span className="absolute -top-3 left-6 rounded-full bg-[#FF4F00] px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.04em] text-white">
                  {winnerLabel}
                </span>
              ) : null}

              <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-[#201515]">
                {option.name}
              </h3>
              <p className="mt-1 text-[13px] text-[#6F6663]">{option.subtitle}</p>

              <p className="mt-5 font-mono text-[34px] font-semibold tracking-tight text-[#201515] tabular-nums">
                {option.price}
                <span className="text-[13px] font-normal text-[#6F6663]"> / month est.</span>
              </p>

              <dl className="mt-3 space-y-1.5 rounded-[10px] bg-[#F7F5F2] px-4 py-3 text-[13px] text-[#36302E]">
                {option.details.map((detail) => (
                  <div key={detail.label} className="flex justify-between gap-3">
                    <dt>{detail.label}</dt>
                    {detail.value ? (
                      <dd className="shrink-0 font-mono font-medium text-[#201515] tabular-nums">
                        {detail.value}
                      </dd>
                    ) : null}
                  </div>
                ))}
              </dl>

              <ul className="mt-5 mb-6 space-y-2.5 text-[14px] text-[#36302E]">
                {option.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B83900]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto space-y-2">
                {option.actions.map((action) => (
                  <AffiliateButton
                    key={action.placement}
                    sourcePage={sourcePage}
                    fullWidth
                    {...action}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
