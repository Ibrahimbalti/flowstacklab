// Directory of every website covered on FlowStackLab, shown in the homepage slider.
// Prices and facts mirror data/comparisons.ts and database/schema.sql.

export interface ToolProfile {
  slug: string;
  name: string;
  category: string;
  website: string;
  tagline: string;
  price: string;
  priceNote: string;
  features: string[];
  image: string;
  compareHref?: string;
}

const AUTOMATION_IMAGE = '/images/hero-automation-stack.jpg';
const VPS_IMAGE = '/images/guide-vps-hosting.jpg';
const VOICE_IMAGE = '/images/voice-ai-stack.jpg';
const OUTBOUND_IMAGE = '/images/cold-email-stack.jpg';

export const TOOL_PROFILES: ToolProfile[] = [
  {
    slug: 'n8n',
    name: 'n8n',
    category: 'Workflow Automation',
    website: 'n8n.io',
    tagline: 'Fair-code workflow and AI agent engine, in the cloud or self-hosted.',
    price: '$20/mo',
    priceNote: 'About $5/mo self-hosted',
    features: [
      'Bills per workflow run, not per step',
      '400+ official nodes plus HTTP and custom code',
      'Native AI agent, memory and vector store nodes',
    ],
    image: AUTOMATION_IMAGE,
    compareHref: '/compare/n8n-vs-make',
  },
  {
    slug: 'make',
    name: 'Make.com',
    category: 'Workflow Automation',
    website: 'make.com',
    tagline: 'Visual no-code scenario builder with routers and iterators.',
    price: '$9/mo',
    priceNote: '10,000 operations',
    features: [
      '1,800+ app connectors out of the box',
      'Fast visual setup for non-technical teams',
      'Bills per module operation',
    ],
    image: AUTOMATION_IMAGE,
    compareHref: '/compare/n8n-vs-make',
  },
  {
    slug: 'zapier',
    name: 'Zapier',
    category: 'Workflow Automation',
    website: 'zapier.com',
    tagline: 'Large app directory for quick, linear two-step automations.',
    price: '$29.99/mo',
    priceNote: '750 tasks',
    features: [
      'Very large turnkey app directory',
      'Quick to set up simple Zaps',
      'Bills per task',
    ],
    image: AUTOMATION_IMAGE,
    compareHref: '/compare/make-vs-zapier-for-agencies',
  },
  {
    slug: 'hostinger',
    name: 'Hostinger VPS',
    category: 'VPS Hosting',
    website: 'hostinger.com',
    tagline: 'Low-cost NVMe virtual servers for self-hosting n8n.',
    price: '$4.99/mo',
    priceNote: 'KVM 1 plan',
    features: [
      '1 vCPU, 4 GB RAM, 50 GB NVMe',
      '4 TB monthly bandwidth',
      'No per-run fees for self-hosted tools',
    ],
    image: VPS_IMAGE,
    compareHref: '/compare/hostinger-vps-vs-digitalocean-for-n8n',
  },
  {
    slug: 'digitalocean',
    name: 'DigitalOcean',
    category: 'VPS Hosting',
    website: 'digitalocean.com',
    tagline: 'Developer cloud with hourly billing and managed databases.',
    price: '$6/mo',
    priceNote: '4 GB Droplet is $24/mo',
    features: [
      'Hourly billing on Droplets',
      'Managed Postgres and Redis',
      'Regular and Premium NVMe tiers',
    ],
    image: VPS_IMAGE,
    compareHref: '/compare/hostinger-vps-vs-digitalocean-for-n8n',
  },
  {
    slug: 'elevenlabs',
    name: 'ElevenLabs',
    category: 'AI Voice',
    website: 'elevenlabs.io',
    tagline: 'Voice synthesis for phone and WhatsApp bots.',
    price: '$5/mo',
    priceNote: 'Starter plan',
    features: [
      'Flash and Turbo low-latency voice models',
      'Conversational AI for voice agents',
      'Pairs with n8n or Make webhooks',
    ],
    image: VOICE_IMAGE,
  },
  {
    slug: 'instantly',
    name: 'Instantly.ai',
    category: 'Cold Email',
    website: 'instantly.ai',
    tagline: 'Cold email sending with warmup, Unibox and a lead database.',
    price: '$37/mo',
    priceNote: 'Growth plan',
    features: [
      'Unlimited sending accounts',
      'Built-in email warmup',
      'One inbox view for all replies',
    ],
    image: OUTBOUND_IMAGE,
    compareHref: '/compare/instantly-vs-smartlead',
  },
  {
    slug: 'smartlead',
    name: 'Smartlead',
    category: 'Cold Email',
    website: 'smartlead.ai',
    tagline: 'API-first cold email sequencer with white-label client views.',
    price: '$39/mo',
    priceNote: 'Basic plan',
    features: [
      'Unlimited mailboxes and warmup',
      'White-label portals for agencies',
      'Up to 150k emails/mo on Pro',
    ],
    image: OUTBOUND_IMAGE,
    compareHref: '/compare/instantly-vs-smartlead',
  },
  {
    slug: 'gohighlevel',
    name: 'GoHighLevel',
    category: 'Agency CRM',
    website: 'gohighlevel.com',
    tagline: 'White-label CRM with pipelines, SMS and funnels.',
    price: '$97/mo',
    priceNote: '$297/mo for unlimited sub-accounts',
    features: [
      'White-label client sub-accounts',
      'SMS, WhatsApp and calendar tools',
      'Funnel and pipeline builder',
    ],
    image: OUTBOUND_IMAGE,
    compareHref: '/compare/gohighlevel-vs-hubspot-for-agencies',
  },
  {
    slug: 'hubspot',
    name: 'HubSpot',
    category: 'CRM',
    website: 'hubspot.com',
    tagline: 'B2B CRM suite with attribution and revenue reporting.',
    price: 'Free CRM',
    priceNote: 'Marketing Pro from $800/mo',
    features: [
      'Free CRM to start',
      'Deep attribution reporting',
      'Built for larger revenue teams',
    ],
    image: OUTBOUND_IMAGE,
    compareHref: '/compare/gohighlevel-vs-hubspot-for-agencies',
  },
];
