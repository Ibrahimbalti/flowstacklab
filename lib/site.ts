export const SITE_NAME = 'FlowStackLab';
export const SITE_TAGLINE = 'Independent pricing calculators and benchmarks for AI automation stacks';
export const SITE_DESCRIPTION =
  'FlowStackLab is an independent publication with free calculators, head-to-head comparisons and workflow templates for n8n, Make.com, AI voice agents, VPS hosting and cold email stacks.';

export const SITE_AUTHOR = {
  name: 'Muhammad Ibrahim',
  role: 'Founder & Automation Systems Engineer',
  bio: 'Full-stack software engineer and AI workflow architect building production Next.js, PostgreSQL, n8n, and self-hosted VPS automation stacks for agencies and B2B teams.',
  githubUrl: 'https://github.com/Ibrahimbalti',
};

// GA4 Measurement IDs are public (they ship in the page HTML), so a committed
// fallback is safe. NEXT_PUBLIC_* values are inlined at build time.
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-1ECDDM3CJV';

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || 'https://flowstacklab.cloud';
  return raw.replace(/\/+$/, '');
}
