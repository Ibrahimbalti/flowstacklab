'use client';

import { useMemo, useState } from 'react';
import { Award, CheckCircle2, Mail, Sparkles } from 'lucide-react';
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
  { label: 'Founder Outbound', emails: 10_000, inboxes: 6 },
  { label: 'B2B Growth Team', emails: 50_000, inboxes: 20 },
  { label: 'Lead-Gen Agency', emails: 150_000, inboxes: 45 },
];

export function ColdEmailCostCalculator({
  sourcePage = '/calculators/cold-email-stack-cost',
}: {
  sourcePage?: string;
}) {
  const [monthlyEmails, setMonthlyEmails] = useState<number>(50_000);
  const [inboxes, setInboxes] = useState<number>(20);

  // Typical Google Workspace / Microsoft 365 reseller inbox cost (~$3.50/inbox) + secondary domains (~$1/mo amortized per 3 inboxes)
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
  const recommendedInboxes = Math.max(3, Math.ceil(monthlyEmails / 900));

  return (
    <section aria-label="Interactive Cold Email Stack Cost Calculator" className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Configure Monthly Outbound Volume &amp; Inboxes
              </h2>
              <p className="text-xs text-slate-500">
                Includes sequencer subscription plus secondary domains &amp; mailbox hosting.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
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
              <label htmlFor="monthly-emails" className="text-sm font-semibold text-slate-800">
                Monthly Emails Sent
              </label>
              <span className="rounded-md bg-white px-2.5 py-1 text-base font-bold text-blue-700 ring-1 ring-slate-200">
                {monthlyEmails.toLocaleString()} / mo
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
              className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-700"
            />
            <div className="mt-2 flex justify-between text-[11px] font-medium text-slate-500">
              <span>5,000</span>
              <span>50,000</span>
              <span>100,000</span>
              <span>200,000</span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="sending-inboxes" className="text-sm font-semibold text-slate-800">
                Sending Inboxes Connected
              </label>
              <span className="rounded-md bg-white px-2.5 py-1 text-base font-bold text-blue-700 ring-1 ring-slate-200">
                {inboxes} inboxes ({domainsNeeded} domains)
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
              className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-700"
            />
            <div className="mt-2 flex justify-between text-[11px] font-medium text-slate-500">
              <span>3 inboxes</span>
              <span>Safe target: ~{recommendedInboxes} inboxes</span>
              <span>60 inboxes</span>
            </div>
          </div>
        </div>

        {/* Deliverability & Winner Banner */}
        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Award className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-emerald-950">
                Lowest Cost Per 10k Emails: {winner.name} — ${winner.costPer10k.toFixed(2)} / 10k
                emails (${winner.totalMonthlyCost}/mo total)
              </p>
              <p className="text-xs text-emerald-800">
                At {monthlyEmails.toLocaleString()} emails/mo across {inboxes} inboxes, each inbox
                sends ~{Math.round(monthlyEmails / Math.max(1, inboxes) / 22)} emails/business day
                (recommended deliverability cap: 30–40/day).
              </p>
            </div>
          </div>
          <div className="shrink-0">
            <AffiliateButton
              toolSlug="instantly"
              label="Try Instantly.ai Free"
              sourcePage={sourcePage}
              placement="cold_email_calc_winner_cta"
              variant="emerald"
              size="sm"
            />
          </div>
        </div>
      </div>

      {/* Side-by-Side Comparison Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {estimates.map((opt) => {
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
                    <h3 className="text-lg font-bold text-slate-900">{opt.name}</h3>
                    <p className="mt-0.5 text-xs text-slate-500">{opt.subtitle}</p>
                  </div>
                  {isWinner ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Best Value
                    </span>
                  ) : null}
                </div>

                <div className="mt-5 border-y border-slate-200/80 py-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl font-extrabold tracking-tight text-slate-900">
                        ${opt.totalMonthlyCost}
                      </span>
                      <span className="text-xs font-medium text-slate-500">/ month total</span>
                    </div>
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-800">
                      ${opt.costPer10k.toFixed(2)} / 10k emails
                    </span>
                  </div>

                  <dl className="mt-3 space-y-1 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <dt>Sequencer ({opt.platformTier})</dt>
                      <dd className="font-semibold text-slate-900">${opt.platformCost}/mo</dd>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <dt>
                        Inbox &amp; Domain Infra ({inboxes} mailboxes, {domainsNeeded} domains)
                      </dt>
                      <dd className="font-semibold text-slate-900">${opt.inboxInfraCost}/mo</dd>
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
