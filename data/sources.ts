export interface PrimarySource {
  slug: string;
  label: string;
  url: string;
  scope: string;
}

export const PRIMARY_SOURCES: Record<string, PrimarySource> = {
  n8n: {
    slug: 'n8n',
    label: 'n8n Official Pricing & Self-Hosting Docs',
    url: 'https://n8n.io/pricing/',
    scope: 'Per-execution cloud tiers & Sustainable Use License self-hosting',
  },
  make: {
    slug: 'make',
    label: 'Make.com Official Pricing & Operations Metering',
    url: 'https://www.make.com/en/pricing',
    scope: 'Core, Pro, Teams operation brackets & module billing rules',
  },
  zapier: {
    slug: 'zapier',
    label: 'Zapier Official Plans & Task Metering',
    url: 'https://zapier.com/pricing',
    scope: 'Per-task billing tiers, Paths, and multi-step limits',
  },
  hostinger: {
    slug: 'hostinger',
    label: 'Hostinger KVM VPS Specifications & Pricing',
    url: 'https://www.hostinger.com/vps-hosting',
    scope: 'KVM 1/2/4 vCPU, RAM, NVMe storage, and 4 TB-8 TB bandwidth tiers',
  },
  digitalocean: {
    slug: 'digitalocean',
    label: 'DigitalOcean Droplet Pricing & Specs',
    url: 'https://www.digitalocean.com/pricing/droplets',
    scope: 'Regular & Premium NVMe Droplet RAM tiers and hourly billing',
  },
  elevenlabs: {
    slug: 'elevenlabs',
    label: 'ElevenLabs API Pricing & Voice Models',
    url: 'https://elevenlabs.io/pricing',
    scope: 'Starter, Creator, Pro, Scale character quotas & Flash/Turbo latency',
  },
  instantly: {
    slug: 'instantly',
    label: 'Instantly.ai Pricing & Sending Limits',
    url: 'https://instantly.ai/pricing',
    scope: 'Growth, Hypergrowth, Light Speed monthly email limits & unlimited accounts',
  },
  smartlead: {
    slug: 'smartlead',
    label: 'Smartlead Official Plans & Agency Pricing',
    url: 'https://www.smartlead.ai/pricing',
    scope: 'Basic, Pro (150k/mo), and white-label client portal tiers',
  },
  gohighlevel: {
    slug: 'gohighlevel',
    label: 'GoHighLevel Official Pricing',
    url: 'https://www.gohighlevel.com/pricing',
    scope: 'Starter ($97/mo), Unlimited ($297/mo), and SaaS Pro ($497/mo) plans',
  },
  hubspot: {
    slug: 'hubspot',
    label: 'HubSpot Marketing & CRM Pricing',
    url: 'https://www.hubspot.com/pricing/marketing',
    scope: 'Free CRM vs Marketing Hub Professional contact-tier pricing',
  },
};

export function getPrimarySourcesBySlugs(slugs: string[]): PrimarySource[] {
  const seen = new Set<string>();
  const results: PrimarySource[] = [];
  for (const slug of slugs) {
    if (seen.has(slug)) continue;
    const found = PRIMARY_SOURCES[slug];
    if (found) {
      seen.add(slug);
      results.push(found);
    }
  }
  return results;
}
