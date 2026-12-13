'use client';

import { useMemo, useState } from 'react';
import { CalculatorWorkspace } from '@/components/calculator/CalculatorWorkspace';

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

  const winner = estimates.reduce((low, e) => (e.totalMonthlyCost < low.totalMonthlyCost ? e : low));
  const recommendedInboxes = Math.max(3, Math.ceil(monthlyEmails / SENDS_PER_INBOX_MONTH));
  const dailyPerInbox = Math.round(monthlyEmails / Math.max(1, inboxes) / 22);

  return (
    <CalculatorWorkspace
      ariaLabel="Interactive Cold Email Stack Cost Calculator"
      sourcePage={sourcePage}
      presets={PRESETS.map((preset) => ({
        label: preset.label,
        active: monthlyEmails === preset.emails && inboxes === preset.inboxes,
        onSelect: () => {
          setMonthlyEmails(preset.emails);
          setInboxes(preset.inboxes);
        },
      }))}
      sliders={[
        {
          id: 'monthly-emails',
          label: 'Monthly emails sent',
          value: monthlyEmails,
          display: monthlyEmails.toLocaleString(),
          min: 5_000,
          max: 200_000,
          step: 5_000,
          onChange: setMonthlyEmails,
          marks: ['5,000', '200,000'],
        },
        {
          id: 'sending-inboxes',
          label: `Sending inboxes (${domainsNeeded} domains)`,
          value: inboxes,
          display: inboxes.toLocaleString(),
          min: 3,
          max: 310,
          step: 1,
          onChange: setInboxes,
          marks: ['3', `Safe target: ~${recommendedInboxes}`, '310'],
        },
      ]}
      note={
        <>
          Load per inbox:{' '}
          <strong className={dailyPerInbox > 30 ? 'text-[#FF8A4C]' : 'text-white'}>
            ~{dailyPerInbox} emails/business day
          </strong>{' '}
          (recommended: about 30)
        </>
      }
      badge={`$${winner.costPer10k.toFixed(2)} per 10k emails`}
      winnerId={winner.id}
      winnerLabel="Lowest cost"
      summary={
        <>
          Lowest cost per 10k: <strong className="text-[#201515]">{winner.name}</strong>
        </>
      }
      summaryAction={{
        toolSlug: 'instantly',
        label: 'Try Instantly.ai',
        placement: 'cold_email_calc_winner_cta',
        variant: 'primary',
      }}
      options={estimates.map((opt) => ({
        id: opt.id,
        name: opt.name,
        subtitle: opt.subtitle,
        cost: opt.totalMonthlyCost,
        price: `$${opt.totalMonthlyCost.toLocaleString()}`,
        tier: opt.platformTier,
        details: [
          { label: `Sequencer (${opt.platformTier})`, value: `$${opt.platformCost}/mo` },
          {
            label: `Inbox & domain infra (${inboxes} mailboxes, ${domainsNeeded} domains)`,
            value: `$${opt.inboxInfraCost}/mo`,
          },
          { label: 'Cost per 10,000 emails', value: `$${opt.costPer10k.toFixed(2)}` },
        ],
        highlights: opt.highlights,
        actions: [
          {
            toolSlug: opt.toolSlug,
            label: opt.ctaLabel,
            placement: opt.placement,
            variant: opt.id === 'instantly' ? 'primary' : 'secondary',
          },
        ],
      }))}
    />
  );
}
