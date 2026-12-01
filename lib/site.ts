export const SITE_NAME = 'FlowStackLab';
export const SITE_TAGLINE = 'AI Workflow & Automation Stack Benchmarks';
export const SITE_DESCRIPTION =
  'Independent pricing calculators, side-by-side benchmarks, and self-hosting guides for AI automation stacks including n8n, Make.com, ElevenLabs, and VPS hosting.';

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || 'https://flowstacklab.cloud';
  return raw.replace(/\/+$/, '');
}
