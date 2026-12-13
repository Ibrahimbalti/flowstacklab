import type { ClusterLinkItem } from '@/components/RelatedClusterLinks';

export const GUIDE_SHORT_TITLES: Record<string, string> = {
  'vps-to-self-host-n8n': 'Best VPS for Self-Hosting n8n',
  'ai-voice-apis-for-whatsapp-and-phone-bots': 'Best AI Voice APIs (WhatsApp & Phone)',
  'automation-stack-for-small-agencies': 'Small Agency Stack Under $50/mo',
  'cold-outreach-tools-for-b2b-lead-gen': 'Best B2B Cold Outreach Tools',
};

export const TEMPLATE_SHORT_TITLES: Record<string, string> = {
  'whatsapp-appointment-reminder-n8n': 'n8n WhatsApp Reminder JSON',
  'ai-lead-qualification-make-blueprint': 'Make.com AI Lead Qualification JSON',
};

/**
 * Distinct per-route editorial timestamps so sitemap.xml and Article schema
 * reflect genuine staggered publication/review schedules rather than a single build timestamp.
 */
export const ROUTE_LAST_MODIFIED: Record<string, string> = {
  '/': '2026-12-02T18:30:00Z',
  '/compare': '2026-12-14T09:00:00Z',
  '/best': '2026-12-14T09:00:00Z',
  '/calculators': '2026-12-14T09:00:00Z',
  '/templates': '2026-12-14T09:00:00Z',
  '/about': '2026-12-02T18:00:00Z',
  '/affiliate-disclosure': '2026-11-18T10:00:00Z',
  '/privacy-policy': '2026-11-18T10:15:00Z',

  // Calculators (Pillar tools)
  '/calculators/n8n-vs-make-pricing': '2026-12-14T09:00:00Z',
  '/calculators/ai-voice-agent-cost': '2026-12-14T09:00:00Z',
  '/calculators/cold-email-stack-cost': '2026-12-14T09:00:00Z',

  // Comparisons
  '/compare/n8n-vs-make': '2026-12-14T09:00:00Z',
  '/compare/n8n-cloud-vs-self-hosted-vps': '2026-12-14T09:00:00Z',
  '/compare/make-vs-zapier-for-agencies': '2026-12-14T09:00:00Z',
  '/compare/instantly-vs-smartlead': '2026-12-14T09:00:00Z',
  '/compare/hostinger-vps-vs-digitalocean-for-n8n': '2026-12-14T09:00:00Z',
  '/compare/gohighlevel-vs-hubspot-for-agencies': '2026-12-14T09:00:00Z',

  // Guides
  '/best/vps-to-self-host-n8n': '2026-12-14T09:00:00Z',
  '/best/ai-voice-apis-for-whatsapp-and-phone-bots': '2026-12-14T09:00:00Z',
  '/best/automation-stack-for-small-agencies': '2026-12-14T09:00:00Z',
  '/best/cold-outreach-tools-for-b2b-lead-gen': '2026-12-14T09:00:00Z',

  // Templates
  '/templates/whatsapp-appointment-reminder-n8n': '2026-12-14T09:00:00Z',
  '/templates/ai-lead-qualification-make-blueprint': '2026-12-14T09:00:00Z',
};

const ALL_CLUSTER_ITEMS: Record<string, ClusterLinkItem> = {
  '/calculators/n8n-vs-make-pricing': {
    href: '/calculators/n8n-vs-make-pricing',
    label: 'n8n vs Make.com Pricing Calculator',
    description: 'Model 1k–500k monthly workflow runs across Make.com, n8n Cloud, and VPS.',
    kind: 'Calculator',
  },
  '/calculators/ai-voice-agent-cost': {
    href: '/calculators/ai-voice-agent-cost',
    label: 'AI Voice Agent Cost Calculator',
    description: 'Estimate blended monthly cost for ElevenLabs voice minutes + n8n or Make.',
    kind: 'Calculator',
  },
  '/calculators/cold-email-stack-cost': {
    href: '/calculators/cold-email-stack-cost',
    label: 'Cold Email Stack Cost Calculator',
    description: 'Calculate cost per 10,000 emails across Instantly.ai vs Smartlead + inboxes.',
    kind: 'Calculator',
  },
  '/compare/n8n-vs-make': {
    href: '/compare/n8n-vs-make',
    label: 'n8n vs Make.com Full Benchmark',
    description: 'Per-execution vs per-operation billing, AI agent nodes, and agency handoff.',
    kind: 'Comparison',
  },
  '/compare/n8n-cloud-vs-self-hosted-vps': {
    href: '/compare/n8n-cloud-vs-self-hosted-vps',
    label: 'n8n Cloud vs Self-Hosted VPS',
    description: 'Total cost of ownership, Docker maintenance, and community node tradeoffs.',
    kind: 'Comparison',
  },
  '/compare/make-vs-zapier-for-agencies': {
    href: '/compare/make-vs-zapier-for-agencies',
    label: 'Make.com vs Zapier for Agencies',
    description: 'Why agencies cut task bills by 60%–75% migrating from Zapier to Make.',
    kind: 'Comparison',
  },
  '/compare/instantly-vs-smartlead': {
    href: '/compare/instantly-vs-smartlead',
    label: 'Instantly.ai vs Smartlead Benchmark',
    description: 'Deliverability, Unibox speed, white-label portals, and 150k/mo tiers.',
    kind: 'Comparison',
  },
  '/compare/hostinger-vps-vs-digitalocean-for-n8n': {
    href: '/compare/hostinger-vps-vs-digitalocean-for-n8n',
    label: 'Hostinger VPS vs DigitalOcean for n8n',
    description: 'RAM-per-dollar, NVMe bandwidth, and Docker setup compared head to head.',
    kind: 'Comparison',
  },
  '/compare/gohighlevel-vs-hubspot-for-agencies': {
    href: '/compare/gohighlevel-vs-hubspot-for-agencies',
    label: 'GoHighLevel vs HubSpot for Agencies',
    description: 'Unlimited white-label sub-accounts vs per-contact enterprise CRM pricing.',
    kind: 'Comparison',
  },
  '/best/vps-to-self-host-n8n': {
    href: '/best/vps-to-self-host-n8n',
    label: 'Best VPS to Self-Host n8n',
    description: 'Benchmarked 4 GB–8 GB NVMe tiers with copy-paste Docker Compose setup.',
    kind: 'Guide',
  },
  '/best/ai-voice-apis-for-whatsapp-and-phone-bots': {
    href: '/best/ai-voice-apis-for-whatsapp-and-phone-bots',
    label: 'Best AI Voice APIs for WhatsApp & Phone',
    description: 'Sub-250ms latency, prosody, and WhatsApp voice-note pipeline architecture.',
    kind: 'Guide',
  },
  '/best/automation-stack-for-small-agencies': {
    href: '/best/automation-stack-for-small-agencies',
    label: 'Small Agency Automation Stack Under $50/mo',
    description: 'Complete starter blueprint pairing Hostinger KVM, n8n, Make, and ElevenLabs.',
    kind: 'Guide',
  },
  '/best/cold-outreach-tools-for-b2b-lead-gen': {
    href: '/best/cold-outreach-tools-for-b2b-lead-gen',
    label: 'Best Cold Outreach Tools for B2B Lead Gen',
    description: 'Multi-inbox sequencers, warmup hygiene, and AI reply qualification.',
    kind: 'Guide',
  },
  '/templates/whatsapp-appointment-reminder-n8n': {
    href: '/templates/whatsapp-appointment-reminder-n8n',
    label: 'Free n8n WhatsApp Reminder JSON',
    description: 'Downloadable 24-hour WhatsApp Cloud API booking reminder workflow.',
    kind: 'Template',
  },
  '/templates/ai-lead-qualification-make-blueprint': {
    href: '/templates/ai-lead-qualification-make-blueprint',
    label: 'Free Make.com AI Lead Qualification JSON',
    description: 'Score inbound leads with GPT JSON mode and route hot fits to Instantly.',
    kind: 'Template',
  },
};

const ROUTE_CLUSTER_MAP: Record<string, string[]> = {
  // Cluster 1: Workflow Automation & Self-Hosted VPS
  '/calculators/n8n-vs-make-pricing': [
    '/compare/n8n-vs-make',
    '/compare/n8n-cloud-vs-self-hosted-vps',
    '/best/vps-to-self-host-n8n',
  ],
  '/compare/n8n-vs-make': [
    '/calculators/n8n-vs-make-pricing',
    '/compare/make-vs-zapier-for-agencies',
    '/compare/n8n-cloud-vs-self-hosted-vps',
  ],
  '/compare/n8n-cloud-vs-self-hosted-vps': [
    '/best/vps-to-self-host-n8n',
    '/compare/hostinger-vps-vs-digitalocean-for-n8n',
    '/calculators/n8n-vs-make-pricing',
  ],
  '/compare/make-vs-zapier-for-agencies': [
    '/compare/n8n-vs-make',
    '/best/automation-stack-for-small-agencies',
    '/templates/ai-lead-qualification-make-blueprint',
  ],
  '/compare/hostinger-vps-vs-digitalocean-for-n8n': [
    '/best/vps-to-self-host-n8n',
    '/compare/n8n-cloud-vs-self-hosted-vps',
    '/templates/whatsapp-appointment-reminder-n8n',
  ],
  '/best/vps-to-self-host-n8n': [
    '/compare/hostinger-vps-vs-digitalocean-for-n8n',
    '/compare/n8n-cloud-vs-self-hosted-vps',
    '/calculators/n8n-vs-make-pricing',
  ],

  // Cluster 2: AI Voice Bots & WhatsApp Automation
  '/calculators/ai-voice-agent-cost': [
    '/best/ai-voice-apis-for-whatsapp-and-phone-bots',
    '/templates/whatsapp-appointment-reminder-n8n',
    '/best/vps-to-self-host-n8n',
  ],
  '/best/ai-voice-apis-for-whatsapp-and-phone-bots': [
    '/calculators/ai-voice-agent-cost',
    '/templates/whatsapp-appointment-reminder-n8n',
    '/best/automation-stack-for-small-agencies',
  ],
  '/templates/whatsapp-appointment-reminder-n8n': [
    '/best/vps-to-self-host-n8n',
    '/calculators/ai-voice-agent-cost',
    '/compare/n8n-cloud-vs-self-hosted-vps',
  ],

  // Cluster 3: B2B Cold Outreach & Agency CRM
  '/calculators/cold-email-stack-cost': [
    '/compare/instantly-vs-smartlead',
    '/best/cold-outreach-tools-for-b2b-lead-gen',
    '/templates/ai-lead-qualification-make-blueprint',
  ],
  '/compare/instantly-vs-smartlead': [
    '/calculators/cold-email-stack-cost',
    '/best/cold-outreach-tools-for-b2b-lead-gen',
    '/templates/ai-lead-qualification-make-blueprint',
  ],
  '/best/cold-outreach-tools-for-b2b-lead-gen': [
    '/calculators/cold-email-stack-cost',
    '/compare/instantly-vs-smartlead',
    '/compare/gohighlevel-vs-hubspot-for-agencies',
  ],
  '/compare/gohighlevel-vs-hubspot-for-agencies': [
    '/best/automation-stack-for-small-agencies',
    '/best/cold-outreach-tools-for-b2b-lead-gen',
    '/compare/make-vs-zapier-for-agencies',
  ],
  '/best/automation-stack-for-small-agencies': [
    '/calculators/n8n-vs-make-pricing',
    '/compare/gohighlevel-vs-hubspot-for-agencies',
    '/best/vps-to-self-host-n8n',
  ],
  '/templates/ai-lead-qualification-make-blueprint': [
    '/compare/make-vs-zapier-for-agencies',
    '/compare/instantly-vs-smartlead',
    '/calculators/cold-email-stack-cost',
  ],
};

export function getClusterLinksForRoute(route: string): ClusterLinkItem[] {
  const targets = ROUTE_CLUSTER_MAP[route] || [];
  return targets
    .map((href) => ALL_CLUSTER_ITEMS[href])
    .filter((item): item is ClusterLinkItem => Boolean(item));
}

export function getRouteLastModified(route: string): string {
  return ROUTE_LAST_MODIFIED[route] || '2026-12-01T12:00:00Z';
}
