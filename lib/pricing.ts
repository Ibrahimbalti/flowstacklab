// Shared automation-cost math used by the homepage hero slider and the
// full n8n-vs-Make calculator, so both always show identical numbers.

export interface PlanCost {
  cost: number;
  tier: string;
}

export function estimateMakeMonthlyCost(totalOps: number): PlanCost {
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

export function estimateN8nCloudCost(executions: number): PlanCost {
  if (executions <= 2_500) return { cost: 24, tier: 'Starter (2.5k runs)' };
  if (executions <= 10_000) return { cost: 60, tier: 'Pro (10k runs)' };
  if (executions <= 50_000) return { cost: 145, tier: 'Pro (50k runs)' };
  const extraBlocks = Math.ceil((executions - 50_000) / 50_000);
  return {
    cost: 145 + extraBlocks * 120,
    tier: `Scale / Business (${Math.round(executions / 1_000)}k runs)`,
  };
}

export function estimateSelfHostedCost(executions: number): PlanCost {
  if (executions <= 25_000) {
    return { cost: 4.99, tier: 'Hostinger KVM 1 (1 vCPU, 4 GB RAM)' };
  }
  if (executions <= 150_000) {
    return { cost: 6.99, tier: 'Hostinger KVM 2 (2 vCPU, 8 GB RAM)' };
  }
  return { cost: 10.99, tier: 'Hostinger KVM 4 (4 vCPU, 16 GB RAM + Queue Mode)' };
}

export function formatUsd(amount: number): string {
  return Number.isInteger(amount) ? `$${amount.toLocaleString()}` : `$${amount.toFixed(2)}`;
}
