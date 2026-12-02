export const SITE_NAME = 'FlowStackLab';
export const SITE_TAGLINE = 'n8n vs Make.com Pricing Calculator & AI Automation Benchmarks';
export const SITE_DESCRIPTION =
  'Interactive n8n vs Make.com pricing calculators, AI voice agent cost models, VPS self-hosting benchmarks, and free downloadable n8n & Make JSON templates.';

export const SITE_AUTHOR = {
  name: 'Muhammad Ibrahim',
  role: 'Founder & Automation Systems Engineer',
  bio: 'Full-stack software engineer and AI workflow architect building production Next.js, PostgreSQL, n8n, and self-hosted VPS automation stacks for agencies and B2B teams.',
  githubUrl: 'https://github.com/Ibrahimbalti',
};

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || 'https://flowstacklab.cloud';
  return raw.replace(/\/+$/, '');
}
