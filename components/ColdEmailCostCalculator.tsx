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

// About 30 emails per inbox per business day, over 22 business days.
const SENDS_PER_INBOX_MONTH = 30 * 22;

const PRESETS = [
  { label: 'Founder (10k)', emails: 10_000, inboxes: 16 },
  { label: 'Growth (50k)', emails: 50_000, inboxes: 76 },
  { label: 'Agency (150k)', emails: 150_000, inboxes: 228 },
];

export function ColdEmailCostCalculator({
  sourcePage = '/calculators/cold-email-stack-cost',
}: {
  sourcePage?: string;
}) {
  const [monthlyEmails, setMonthlyEmails] = useState<number>(50_000);
  const [inboxes, setInboxes] = useState<number>(76);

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
  const recommendedInboxes = Math.max(3, Math.ceil(monthlyEmails / SENDS_PER_INBOX_MONTH));
  const dailyPerInbox = Math.round(monthlyEmails / Math.max(1, inboxes) / 22);

  return (
    <section aria-label="Interactive Cold Email Stack Cost Calculator" className="space-y-8">
      <div className="rounded-[16px] bg-gradient-to-br from-[#FFD6BF] via-[#FFEDE2] to-[#FFC8A8] p-3 sm:p-6">
        <div className="overflow-hidden rounded-[12px] border border-[#E4DFD9] bg-white">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4DFD9] bg-[#F7F5F2] px-6 py-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6663]">
                Outbound Parameters
              </p>
              <h2 className="mt-0.5 text-[16px] font-semibold text-[#201515]">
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
                  <label
                    htmlFor="monthly-emails"
                    className="text-[14px] font-medium text-[#201515]"
                  >
                    Monthly Emails Sent
                  </label>
                  <span className="font-mono text-[16px] font-semibold text-[#FF4F00] tabular-nums">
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
                <div className="mt-2 flex justify-between font-mono text-[10px] text-[#6F6663]">
                  <span>5,000</span>
                  <span>50,000</span>
                  <span>100,000</span>
                  <span>200,000</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="sending-inboxes"
                    className="text-[14px] font-medium text-[#201515]"
                  >
                    Connected Sending Inboxes
                  </label>
                  <span className="font-mono text-[16px] font-semibold text-[#FF4F00] tabular-nums">
                    {inboxes} ({domainsNeeded} domains)
                  </span>
                </div>
                <input
                  id="sending-inboxes"
                  type="range"
                  min={3}
                  max={310}
                  step={1}
                  value={inboxes}
                  onChange={(e) => setInboxes(Number(e.target.value))}
                  className="editorial-slider mt-3.5"
                />
                <div className="mt-2 flex justify-between font-mono text-[10px] text-[#6F6663]">
                  <span>3</span>
                  <span>Safe target: ~{recommendedInboxes}</span>
                  <span>310</span>
                </div>
              </div>

              <div className="border-t border-[#E4DFD9] pt-4 font-mono text-[12px] text-[#36302E] tabular-nums">
                Load per inbox:{' '}
                <strong className={dailyPerInbox > 30 ? 'text-[#FF4F00]' : 'text-[#201515]'}>
                  ~{dailyPerInbox} emails/business day
                </strong>{' '}
                (recommended: about 30)
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 lg:col-span-6">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6F6663]">
                    Live All-In Monthly Cost
                  </p>
                  <span className="rounded-[4px] bg-[#FFF3ED] px-2.5 py-0.5 font-mono text-[12px] font-semibold text-[#FF4F00] tabular-nums">
                    ${winner.costPer10k.toFixed(2)} / 10k emails
                  </span>
                </div>

                <div className="mt-5 space-y-5">
                  {estimates.map((opt) => {
                    const isWinner = opt.id === winner.id;
                    const pct = Math.max(8, Math.round((opt.totalMonthlyCost / maxCost) * 100));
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
                            ${opt.totalMonthlyCost}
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
                  Lowest cost/10k: <strong className="text-[#201515]">{winner.name}</strong>
                </div>
                <AffiliateButton
                  toolSlug="instantly"
                  label="Try Instantly.ai"
                  sourcePage={sourcePage}
                  placement="cold_email_calc_winner_cta"
                  variant="primary"
                  size="sm"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2-Column Stack Breakdown */}
      <div className="grid divide-y divide-[#E4DFD9] overflow-hidden rounded-[4px] border border-[#E4DFD9] bg-white md:grid-cols-2 md:divide-x md:divide-y-0">
        {estimates.map((opt) => {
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
                      Lowest Cost
                    </span>
                  ) : null}
                </div>

                <div className="mt-5 border-y border-[#E4DFD9] py-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-mono text-[32px] font-semibold tracking-tight text-[#201515] tabular-nums">
                        ${opt.totalMonthlyCost}
                      </span>
                      <span className="text-[13px] text-[#6F6663]">/ month total</span>
                    </div>
                    <span className="font-mono text-[13px] font-semibold text-[#FF4F00] tabular-nums">
                      ${opt.costPer10k.toFixed(2)} / 10k
                    </span>
                  </div>

                  <dl className="mt-3 space-y-1 text-[13px]">
                    <div className="flex justify-between text-[#36302E]">
                      <dt>Sequencer ({opt.platformTier})</dt>
                      <dd className="font-mono font-medium text-[#201515] tabular-nums">
                        ${opt.platformCost}/mo
                      </dd>
                    </div>
                    <div className="flex justify-between text-[#36302E]">
                      <dt>
                        Inbox &amp; Domain Infra ({inboxes} mailboxes, {domainsNeeded} domains)
                      </dt>
                      <dd className="font-mono font-medium text-[#201515] tabular-nums">
                        ${opt.inboxInfraCost}/mo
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
