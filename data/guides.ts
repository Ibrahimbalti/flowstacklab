export interface GuidePick {
  rank: number;
  name: string;
  toolSlug: string;
  badge: string;
  priceLabel: string;
  specs: string;
  bestFor: string;
  pros: string[];
  cons: string[];
  ctaLabel: string;
}

export interface GuideEntry {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  updatedAt: string;
  intro: string;
  quickVerdict: string;
  picks: GuidePick[];
  setupStepsTitle: string;
  setupSteps: string[];
  codeSnippetTitle?: string;
  codeSnippet?: string;
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const guides: GuideEntry[] = [
  {
    slug: 'vps-to-self-host-n8n',
    title: 'Best VPS to Self-Host n8n in 2026 (Under $10/mo & $25/mo Tiers)',
    metaTitle: 'Best VPS to Self-Host n8n (Docker Benchmarks & Pricing)',
    metaDescription:
      'Ranked VPS providers for self-hosting n8n with Docker Compose. Compare RAM, NVMe speed, bandwidth, and setup ease across Hostinger KVM and DigitalOcean.',
    eyebrow: 'Self-Hosting Infrastructure Guide',
    updatedAt: 'December 2026',
    intro:
      'Self-hosting n8n eliminates per-execution SaaS markups, but choosing an underpowered 1 GB RAM server causes Node.js out-of-memory crashes during large JSON merges. Below are the best-value VPS tiers benchmarked specifically for Dockerized n8n + Postgres/MySQL stacks.',
    quickVerdict:
      'Hostinger KVM 1 (4 GB RAM, 50 GB NVMe from $4.99/mo) delivers the best RAM-per-dollar for solo builders and small agencies. Choose DigitalOcean Droplets if you need predictable hourly billing, managed Postgres upgrades, and Terraform-friendly APIs.',
    picks: [
      {
        rank: 1,
        name: 'Hostinger KVM 1 / KVM 2',
        toolSlug: 'hostinger',
        badge: 'Best Overall Value',
        priceLabel: 'From $4.99/mo (4 GB RAM, 50 GB NVMe, 4 TB bandwidth)',
        specs: '1–2 vCPU · 4–8 GB RAM · 50–100 GB NVMe · One-click Ubuntu + Docker template',
        bestFor: 'Agencies, indie builders, and cost-sensitive n8n + webhook stacks',
        pros: [
          '4 GB RAM at the entry tier prevents Node.js OOM crashes during heavy AI payloads',
          'Pre-built Ubuntu + Docker / n8n VPS templates cut initial setup to under 15 minutes',
          '4 TB monthly bandwidth handles high-volume webhook and media automation cleanly',
        ],
        cons: [
          'Lowest pricing requires multi-month billing commitment',
          'Fewer managed cloud add-ons (like managed Redis clusters) than hyperscalers',
        ],
        ctaLabel: 'View Hostinger KVM Plans',
      },
      {
        rank: 2,
        name: 'DigitalOcean Regular / Premium Droplets',
        toolSlug: 'digitalocean',
        badge: 'Best Developer Ecosystem',
        priceLabel: 'From $12–$24/mo (2–4 GB RAM Droplets)',
        specs: '1–2 vCPU · 2–4 GB RAM · NVMe SSD · Hourly billing + Managed Postgres/Redis',
        bestFor: 'Engineering teams needing hourly scaling, VPC networking, and managed DBs',
        pros: [
          'Transparent monthly/hourly pricing with zero renewal price jumps',
          'Seamless upgrade path to Managed PostgreSQL and Managed Redis for n8n queue mode',
          'Best-in-class documentation, CLI (`doctl`), and Terraform provider',
        ],
        cons: [
          '4 GB RAM tier costs roughly 3–4× more per month than Hostinger KVM 1',
          'Basic 1 GB ($6/mo) Droplet is too tight for production n8n without heavy swap tuning',
        ],
        ctaLabel: 'Deploy on DigitalOcean',
      },
      {
        rank: 3,
        name: 'n8n Cloud (Managed Alternative)',
        toolSlug: 'n8n',
        badge: 'Best Zero-DevOps Option',
        priceLabel: 'From $20/mo (2,500 executions)',
        specs: 'Fully managed workspaces · Automatic SSL, upgrades & backups',
        bestFor: 'Teams that prefer paying a small monthly premium to avoid Linux maintenance',
        pros: [
          'Zero server patching, firewall rules, or Docker Compose maintenance',
          'Official support and instant OAuth callback setup out of the box',
        ],
        cons: [
          'Costs scale steeply past 10,000–50,000 monthly executions compared to a VPS',
          'Restricted community node ecosystem compared to self-hosted Docker',
        ],
        ctaLabel: 'Try n8n Cloud Instead',
      },
    ],
    setupStepsTitle: '5-Step Production Docker Setup for n8n on Ubuntu 24.04',
    setupSteps: [
      'Provision Ubuntu 24.04 LTS with at least 4 GB RAM (or add a 2 GB swap file immediately).',
      'Point an A-record (e.g., `n8n.yourdomain.com`) to your VPS IPv4 address.',
      'Install Docker Engine and Docker Compose plugin, and allow ports 22, 80, and 443 via UFW.',
      'Deploy n8n behind Nginx or Caddy with automatic Let’s Encrypt HTTPS so OAuth callbacks work cleanly.',
      'Enable execution pruning (`EXECUTIONS_DATA_PRUNE=true`, `EXECUTIONS_DATA_MAX_AGE=168`) and a nightly database backup cron job.',
    ],
    codeSnippetTitle: 'Minimal Production docker-compose.yml for Self-Hosted n8n',
    codeSnippet: `services:
  n8n:
    image: docker.n8n.io/n8nio/n8n:latest
    restart: unless-stopped
    ports:
      - "127.0.0.1:5678:5678"
    environment:
      - N8N_HOST=n8n.yourdomain.com
      - N8N_PORT=5678
      - N8N_PROTOCOL=https
      - WEBHOOK_URL=https://n8n.yourdomain.com/
      - GENERIC_TIMEZONE=UTC
      - EXECUTIONS_DATA_PRUNE=true
      - EXECUTIONS_DATA_MAX_AGE=168
    volumes:
      - n8n_data:/home/node/.n8n

volumes:
  n8n_data:`,
    faqs: [
      {
        question: 'How much RAM do I actually need to self-host n8n?',
        answer:
          '2 GB RAM is the bare minimum for light workflows, but 4 GB RAM (such as Hostinger KVM 1) is the practical sweet spot so n8n, Postgres/MySQL, and Nginx run comfortably without out-of-memory kills.',
      },
      {
        question: 'Can I run n8n and a Next.js site on the same Hostinger KVM 1 VPS?',
        answer:
          'Yes, for moderate traffic. With 4 GB RAM + a 2 GB swap file, Nginx reverse proxy can route your main domain to Next.js on port 3000 and `n8n.yourdomain.com` to Docker on port 5678.',
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideEntry | undefined {
  return guides.find((item) => item.slug === slug);
}
