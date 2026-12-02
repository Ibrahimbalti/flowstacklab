'use client';

import { useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';

interface ColdEmailEstimate {
  id: 'instantly' | 'smartlead';
  name: string;
  subtitle: string;
  platformCost: number;
  platformTier: string;
  inboxInfraCost: number;
  totalMonthlyCost: number;
  costPer10k: number;
  toolSlug: string;
  ctaLabel: string;
  placement: string;
  highlights: string[];
}

function estimateInstantlyPlan(emailsPerMonth: number): { cost: number; tier: string } {
  if (emailsPerMonth <= 5_000) return { cost: 37, tier: 'Growth (5,000 emails/mo)' };
  if (emailsPerMonth <= 100_000) return { cost: 97, tier: 'Hypergrowth (100,000 emails/mo)' };
  return { cost: 358, tier: 'Light Speed (500,000 emails/mo)' };
}

function estimateSmartleadPlan(emailsPerMonth: number): { cost: number; tier: string } {
  if (emailsPerMonth <= 6_000) return { cost: 39, tier: 'Basic (6,000 emails/mo)' };
  if (emailsPerMonth <= 150_000) return { cost: 94, tier: 'Pro (150,000 emails/mo)' };
  return { cost: 174, tier: 'Custom / Agency (150k+ + client seats)' };
}

const PRESETS = [
  { label: 'Founder (10k)', emails: 10_000, inboxes: 6 },
  { label: 'Growth (50k)', emails: 50_000, inboxes: 20 },
  { label: 'Agency (150k)', emails: 150_000, inboxes: 45 },
];

export function ColdEmailCostCalculator({
  sourcePage = '/calculators/cold-email-stack-cost',
}: {
  sourcePage?: string;
}) {
  const [monthlyEmails, setMonthlyEmails] = useState<number>(50_000);
  const [inboxes, setInboxes] = useState<number>(20);

  const domainsNeeded = Math.max(1, Math.ceil(inboxes / 3));
  const inboxInfraCost = Math.round(inboxes * 3.5 + domainsNeeded * 1);

  const estimates = useMemo<ColdEmailEstimate[]>(() => {
    const instantly = estimateInstantlyPlan(monthlyEmails);
    const smartlead = estimateSmartleadPlan(monthlyEmails);

    const instantlyTotal = instantly.cost + inboxInfraCost;
    const smartleadTotal = smartlead.cost + inboxInfraCost;

    return [
      {
        id: 'instantly',
        name: 'Instantly.ai + Inbox Stack',
        subtitle: 'Unlimited email accounts, native warmup & built-in B2B lead finder',
        platformCost: instantly.cost,
        platformTier: instantly.tier,
        inboxInfraCost,
        totalMonthlyCost: instantlyTotal,
        costPer10k: Number(((instantlyTotal / Math.max(1, monthlyEmails)) * 10_000).toFixed(2)),
        toolSlug: 'instantly',
        ctaLabel: 'Start with Instantly.ai',
        placement: 'cold_email_calc_instantly',
        highlights: [
          'Unlimited sending accounts & warmup included on every plan',
          'Cleaner Unibox UX + optional Done-For-You domain/inbox setup',
          'Native webhook triggers for n8n & Make lead qualification',
        ],
      },
      {
        id: 'smartlead',
        name: 'Smartlead + Inbox Stack',
        subtitle: 'API-first sequencer with agency white-label portals & auto-rotation',
        platformCost: smartlead.cost,
        platformTier: smartlead.tier,
        inboxInfraCost,
        totalMonthlyCost: smartleadTotal,
        costPer10k: Number(((smartleadTotal / Math.max(1, monthlyEmails)) * 10_000).toFixed(2)),
        toolSlug: 'smartlead',
        ctaLabel: 'Compare Smartlead Plans',
        placement: 'cold_email_calc_smartlead',
        highlights: [
          'Unlimited mailboxes + high-volume Pro cap (150k emails/mo)',
          'Strong multi-client white-label reporting for lead-gen agencies',
          'Flexible webhook & API automation for custom CRM syncs',
        ],
      },
    ];
  }, [monthlyEmails, inboxInfraCost]);

  const sorted = useMemo(
    () => [...estimates].sort((a, b) => a.totalMonthlyCost - b.totalMonthlyCost),
    [estimates]
  );
  const winner = sorted[0];
  const maxCost = Math.max(sorted[sorted.length - 1].totalMonthlyCost, 1);
  const recommendedInboxes = Math.max(3, Math.ceil(monthlyEmails / 900));
  const dailyPerInbox = Math.round(monthlyEmails / Math.max(1, inboxes) / 22);

  return (
    <section aria-label="Interactive Cold Email Stack Cost Calculator" className="space-y-8">
      <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 bg-[#FAF9F6] px-6 py-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
              Outbound Parameters
            </p>
            <h2 className="mt-0.5 text-base font-semibold text-neutral-950">
              Model monthly volume, sending inboxes &amp; domains
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((preset) => {
              const active = monthlyEmails === preset.emails && inboxes === preset.inboxes;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setMonthlyEmails(preset.emails);
                    setInboxes(preset.inboxes);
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
          <div className="space-y-7 p-6 lg:col-span-6">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="monthly-emails" className="text-sm font-medium text-neutral-900">
                  Monthly Emails Sent
                </label>
                <span className="font-mono text-base font-semibold text-blue-700 tabular-nums">
                  {monthlyEmails.toLocaleString()}
                </span>
              </div>
              <input
                id="monthly-emails"
                type="range"
                min={5_000}
                max={200_000}
                step={5_000}
                value={monthlyEmails}
                onChange={(e) => setMonthlyEmails(Number(e.target.value))}
                className="editorial-slider mt-3.5"
              />
              <div className="mt-2 flex justify-between font-mono text-[10px] text-neutral-400">
                <span>5,000</span>
                <span>50,000</span>
                <span>100,000</span>
                <span>200,000</span>
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="sending-inboxes" className="text-sm font-medium text-neutral-900">
                  Connected Sending Inboxes
                </label>
                <span className="font-mono text-base font-semibold text-blue-700 tabular-nums">
                  {inboxes} ({domainsNeeded} domains)
                </span>
              </div>
              <input
                id="sending-inboxes"
                type="range"
                min={3}
                max={60}
                step={1}
                value={inboxes}
                onChange={(e) => setInboxes(Number(e.target.value))}
                className="editorial-slider mt-3.5"
              />
              <div className="mt-2 flex justify-between font-mono text-[10px] text-neutral-400">
                <span>3</span>
                <span>Safe target: ~{recommendedInboxes}</span>
                <span>60</span>
              </div>
            </div>

            <div className="border-t border-neutral-200 pt-4 font-mono text-xs text-neutral-600 tabular-nums">
              Load per inbox:{' '}
              <strong
                className={dailyPerInbox > 45 ? 'text-amber-700' : 'text-neutral-950'}
              >
                ~{dailyPerInbox} emails/business day
              </strong>{' '}
              (recommended cap: 30–40)
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 lg:col-span-6">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                  Live All-In Monthly Cost
                </p>
                <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                  ${winner.costPer10k.toFixed(2)} / 10k emails
                </span>
              </div>

              <div className="mt-5 space-y-5">
                {estimates.map((opt) => {
                  const isWinner = opt.id === winner.id;
                  const pct = Math.max(8, Math.round((opt.totalMonthlyCost / maxCost) * 100));
                  return (
                    <div key={opt.id}>
                      <div className="flex items-baseline justify-between gap-2 text-xs">
                        <span
                          className={`font-medium ${
                            isWinner ? 'text-neutral-950' : 'text-neutral-700'
                          }`}
                        >
                          {opt.name}
                        </span>
                        <span
                          className={`font-mono text-sm font-semibold tabular-nums ${
                            isWinner ? 'text-emerald-700' : 'text-neutral-900'
                          }`}
                        >
                          ${opt.totalMonthlyCost}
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
                Lowest cost/10k: <strong className="text-neutral-950">{winner.name}</strong>
              </div>
              <AffiliateButton
                toolSlug="instantly"
                label="Try Instantly.ai"
                sourcePage={sourcePage}
                placement="cold_email_calc_winner_cta"
                variant="emerald"
                size="sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2-Column Stack Breakdown */}
      <div className="grid divide-y divide-neutral-200 overflow-hidden rounded-lg border border-neutral-200 bg-white md:grid-cols-2 md:divide-x md:divide-y-0">
        {estimates.map((opt) => {
          const isWinner = opt.id === winner.id;
          return (
            <div
              key={opt.id}
              className={`flex flex-col justify-between p-6 ${
                isWinner ? 'bg-emerald-50/20' : 'bg-white'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-neutral-950">
                      {opt.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-neutral-500">{opt.subtitle}</p>
                  </div>
                  {isWinner ? (
                    <span className="shrink-0 rounded-xs border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                      Lowest Cost
                    </span>
                  ) : null}
                </div>

                <div className="mt-5 border-y border-neutral-200 py-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-mono text-3xl font-semibold tracking-tight text-neutral-950 tabular-nums">
                        ${opt.totalMonthlyCost}
                      </span>
                      <span className="text-xs text-neutral-500">/ month total</span>
                    </div>
                    <span className="font-mono text-xs font-semibold text-neutral-700 tabular-nums">
                      ${opt.costPer10k.toFixed(2)} / 10k
                    </span>
                  </div>

                  <dl className="mt-3 space-y-1 text-xs">
                    <div className="flex justify-between text-neutral-600">
                      <dt>Sequencer ({opt.platformTier})</dt>
                      <dd className="font-mono font-medium text-neutral-950 tabular-nums">
                        ${opt.platformCost}/mo
                      </dd>
                    </div>
                    <div className="flex justify-between text-neutral-600">
                      <dt>
                        Inbox &amp; Domain Infra ({inboxes} mailboxes, {domainsNeeded} domains)
                      </dt>
                      <dd className="font-mono font-medium text-neutral-950 tabular-nums">
                        ${opt.inboxInfraCost}/mo
                      </dd>
                    </div>
                  </dl>
                </div>

                <ul className="mt-5 space-y-2.5 text-xs text-neutral-600">
                  {opt.highlights.map((item) => (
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
                  toolSlug={opt.toolSlug}
                  label={opt.ctaLabel}
                  sourcePage={sourcePage}
                  placement={opt.placement}
                  variant={opt.id === 'instantly' ? 'primary' : 'secondary'}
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
