import type { ComparisonRow, ComparisonToolColumn } from '@/components/ComparisonTable';

export interface ComparisonFAQ {
  question: string;
  answer: string;
}

export interface ComparisonEntry {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  updatedAt: string;
  summary: string;
  verdictTitle: string;
  verdictBody: string;
  recommendedToolSlug: string;
  recommendedCtaLabel: string;
  toolA: ComparisonToolColumn;
  toolB: ComparisonToolColumn;
  rows: ComparisonRow[];
  chooseToolA: string[];
  chooseToolB: string[];
  deepDiveSections: {
    heading: string;
    paragraphs: string[];
  }[];
  faqs: ComparisonFAQ[];
  relatedCalculator?: {
    href: string;
    label: string;
    description: string;
  };
}

export const comparisons: ComparisonEntry[] = [
  {
    slug: 'n8n-vs-make',
    title: 'n8n vs Make.com (2026): Pricing, Limits & AI Workflow Benchmark',
    metaTitle: 'n8n vs Make.com: Pricing, Execution Limits & Agency Benchmark',
    metaDescription:
      'Compare n8n and Make.com across per-execution vs per-operation pricing, AI agent nodes, webhooks, and self-hosting economics.',
    eyebrow: 'Automation Platform Comparison',
    updatedAt: 'December 2026',
    summary:
      'Make.com wins on visual onboarding and turnkey app connectors, while n8n dominates multi-step AI workflows and high-volume automation because it never bills per individual node.',
    verdictTitle: 'Bottom Line: When n8n Beats Make.com',
    verdictBody:
      'If your workflows average more than 6 steps, loop over arrays, or chain LLM prompts and webhooks, n8n cuts monthly automation spend by 60%–90%—especially when self-hosted on a $4.99/mo VPS. Choose Make.com when non-technical ops teams need fast visual setup across mainstream SaaS tools.',
    recommendedToolSlug: 'n8n',
    recommendedCtaLabel: 'Try n8n Cloud Free',
    toolA: {
      name: 'n8n',
      slug: 'n8n',
      tagline: 'Fair-code workflow & AI agent engine (Cloud or Self-Hosted)',
      startingPrice: '$20/mo (or ~$5/mo self-hosted)',
      ctaLabel: 'Start with n8n',
      badge: 'Best for AI & Scale',
    },
    toolB: {
      name: 'Make.com',
      slug: 'make',
      tagline: 'Visual no-code scenario builder with 1,800+ app connectors',
      startingPrice: '$9/mo (10,000 ops)',
      ctaLabel: 'Try Make.com Free',
      badge: 'Fastest Setup',
    },
    rows: [
      {
        feature: 'Billing Model',
        toolAValue: 'Per workflow execution (1 run = 1 credit regardless of step count)',
        toolBValue: 'Per module operation (10-step workflow × 1,000 runs = 10,000 ops)',
        winner: 'A',
      },
      {
        feature: 'Self-Hosting Option',
        toolAValue: 'Full Docker self-hosting on any VPS with unlimited executions',
        toolBValue: 'Cloud SaaS only (no self-hosted community edition)',
        winner: 'A',
      },
      {
        feature: 'Native App Connectors',
        toolAValue: '400+ official nodes + universal HTTP Request & custom JS/Python',
        toolBValue: '1,800+ polished native integrations out of the box',
        winner: 'B',
      },
      {
        feature: 'AI Agents & LangChain Nodes',
        toolAValue: 'Native AI Agent, memory, vector store, and tool-calling nodes',
        toolBValue: 'OpenAI/Anthropic modules available, less flexible agent looping',
        winner: 'A',
      },
      {
        feature: 'Learning Curve',
        toolAValue: 'Moderate — comfortable with JSON, webhooks, and expressions',
        toolBValue: 'Low — intuitive drag-and-drop mapping for non-developers',
        winner: 'B',
      },
      {
        feature: 'Webhooks & Sub-Workflows',
        toolAValue: 'Instant webhooks, custom response headers, modular sub-workflows',
        toolBValue: 'Strong webhook support; high-frequency webhooks burn ops fast',
        winner: 'A',
      },
      {
        feature: 'Best Cost at 50k Multi-Step Runs/Mo',
        toolAValue: '$4.99–$6.99/mo self-hosted VPS (or ~$145/mo n8n Cloud)',
        toolBValue: '$219–$349+/mo depending on module count per scenario',
        winner: 'A',
      },
    ],
    chooseToolA: [
      'You build multi-step AI agents, RAG pipelines, or WhatsApp/voice webhook bots.',
      'Your workflows iterate over arrays or run 10,000+ times per month.',
      'You want full data privacy or flat-rate economics via Docker on a VPS.',
      'Your team is comfortable writing occasional JavaScript expressions or HTTP calls.',
    ],
    chooseToolB: [
      'Your marketing or ops team wants visual no-code automation without managing servers.',
      'You rely on niche SaaS integrations where Make already maintains OAuth modules.',
      'Your monthly volume stays under 20,000–40,000 total module operations.',
      'You want fast client handoff without explaining Docker or reverse proxies.',
    ],
    deepDiveSections: [
      {
        heading: '1. Why Billing Model Changes Everything at Scale',
        paragraphs: [
          'The single largest architectural difference between n8n and Make.com is how usage is metered. Make.com charges per operation: every trigger check, iterator item, router branch, OpenAI call, and CRM update consumes at least one operation. A realistic 12-step lead enrichment scenario running 10,000 times a month consumes 120,000 operations.',
          'n8n Cloud bills per completed workflow execution regardless of whether that workflow contains 3 nodes or 45 nodes. Even better, n8n can be self-hosted via Docker on a Hostinger KVM 1 VPS for under $5/month with no execution cap other than your server CPU and RAM.',
        ],
      },
      {
        heading: '2. AI Agent & LLM Orchestration Capabilities',
        paragraphs: [
          'Modern AI automation rarely runs as a straight A-to-B pipeline. Agents need memory, retries, structured JSON parsing, and multi-tool routing. n8n ships with built-in AI Agent nodes, window buffer memory, Postgres/Supabase vector stores, and native tool calling.',
          'Make.com excels at clean linear sequences—such as taking a Typeform lead, summarizing it with GPT, and pushing it to HubSpot or Slack—making it ideal for agencies delivering simple client automations quickly.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is n8n really cheaper than Make.com for agencies?',
        answer:
          'Yes for almost any workflow above 5 steps or 10,000 monthly runs. Because Make bills per module operation while n8n bills per execution (or zero per-run fee when self-hosted), agencies routinely save $150–$400/month per high-volume stack.',
      },
      {
        question: 'Can I migrate existing Make.com scenarios to n8n?',
        answer:
          'There is no 1-click automatic converter, but most Make scenarios map cleanly to n8n triggers, HTTP Request nodes, and Set/Code nodes. Start by migrating your highest-operation webhook scenarios first to cut your Make bill immediately.',
      },
      {
        question: 'Does n8n require coding?',
        answer:
          'You can build most workflows visually without writing code, though knowing basic JSON paths and REST headers unlocks far more flexibility than Make alone.',
      },
    ],
    relatedCalculator: {
      href: '/calculators/n8n-vs-make-pricing',
      label: 'Run the n8n vs Make.com Cost Calculator',
      description:
        'Plug in your exact monthly runs and average steps per workflow to see live savings across Make.com, n8n Cloud, and Self-Hosted VPS.',
    },
  },
  {
    slug: 'n8n-cloud-vs-self-hosted-vps',
    title: 'n8n Cloud vs Self-Hosted VPS: Total Cost & Maintenance Breakdown',
    metaTitle: 'n8n Cloud vs Self-Hosted VPS: True Monthly Cost & Tradeoffs',
    metaDescription:
      'Should you pay for n8n Cloud or self-host n8n on Hostinger VPS / DigitalOcean? Compare real pricing, uptime, upgrades, and webhook scaling.',
    eyebrow: 'Infrastructure Decision Guide',
    updatedAt: 'December 2026',
    summary:
      'Self-hosting n8n on a $4.99/mo VPS saves 75%–95% at scale and unlocks custom community nodes, while n8n Cloud eliminates server patching, SSL renewals, and backup management.',
    verdictTitle: 'Bottom Line: Match Hosting to Your Execution Volume',
    verdictBody:
      'Under 2,500 executions/month, n8n Cloud Starter ($20–$24/mo) is worth the time saved if you do not want to touch Linux. Above 10,000 executions/month—or whenever you need custom community nodes and local databases—self-hosting n8n on a Hostinger KVM 1 VPS pays for itself on day one.',
    recommendedToolSlug: 'hostinger',
    recommendedCtaLabel: 'Deploy on Hostinger VPS',
    toolA: {
      name: 'Self-Hosted n8n (VPS)',
      slug: 'hostinger',
      tagline: 'Docker Compose on Hostinger KVM 1 (1 vCPU, 4 GB RAM, 50 GB NVMe)',
      startingPrice: '$4.99/mo flat',
      ctaLabel: 'Get Hostinger KVM VPS',
      badge: 'Lowest TCO',
    },
    toolB: {
      name: 'n8n Cloud',
      slug: 'n8n',
      tagline: 'Official managed hosting by the n8n team with zero DevOps',
      startingPrice: '$20/mo (2,500 runs)',
      ctaLabel: 'Try n8n Cloud',
      badge: 'Zero Maintenance',
    },
    rows: [
      {
        feature: 'Monthly Cost (25k Runs)',
        toolAValue: '$4.99–$6.99/mo flat VPS cost (unlimited executions)',
        toolBValue: '~$145/mo (Pro 50k tier)',
        winner: 'A',
      },
      {
        feature: 'Initial Setup Time',
        toolAValue: '15–30 minutes (Docker Compose, Nginx/Caddy, DNS, SSL)',
        toolBValue: 'Under 2 minutes (instant workspace provisioning)',
        winner: 'B',
      },
      {
        feature: 'Community & Custom npm Nodes',
        toolAValue: 'Full access to community nodes, Python/CLI tools, local binaries',
        toolBValue: 'Restricted to curated/verified nodes for sandbox security',
        winner: 'A',
      },
      {
        feature: 'Upgrades & Security Patches',
        toolAValue: 'Self-managed (`docker compose pull && up -d` + OS updates)',
        toolBValue: 'Handled automatically by n8n engineers',
        winner: 'B',
      },
      {
        feature: 'Data Residency & Compliance',
        toolAValue: 'Data stays exclusively on your chosen VPS region & database',
        toolBValue: 'Hosted in EU cloud infrastructure managed by n8n',
        winner: 'A',
      },
      {
        feature: 'Backup Responsibility',
        toolAValue: 'Configure automated cron database + workflow JSON backups',
        toolBValue: 'Managed snapshots and uptime SLA included',
        winner: 'B',
      },
    ],
    chooseToolA: [
      'You run 10,000+ executions/month or trigger high-frequency webhooks.',
      'You need community nodes, FFmpeg, Playwright, or co-located MySQL/Postgres.',
      'You are comfortable SSHing into Ubuntu once a month to run Docker updates.',
      'You want predictable agency infrastructure margins under $10/month.',
    ],
    chooseToolB: [
      'You want zero Linux administration, SSL troubleshooting, or server monitoring.',
      'Your team runs under 2,500–10,000 mission-critical workflows per month.',
      'You need official managed uptime guarantees for enterprise stakeholders.',
    ],
    deepDiveSections: [
      {
        heading: '1. Real Hardware Needs for Self-Hosted n8n',
        paragraphs: [
          'A single Hostinger KVM 1 instance (1 vCPU, 4 GB RAM, 50 GB NVMe) easily handles 25,000+ webhook and AI API executions per month when backed by Postgres or SQLite with pruning enabled. Most AI workflows are I/O-bound waiting on external APIs (OpenAI, ElevenLabs, CRM webhooks) rather than CPU-bound.',
          'Once you pass 100,000 monthly executions or heavy binary file processing, stepping up to an 8 GB RAM KVM 2 node with Redis queue mode keeps webhook latency sub-200ms.',
        ],
      },
      {
        heading: '2. Hidden Maintenance Checklist (And How to Keep It Simple)',
        paragraphs: [
          'Self-hosting does not mean full-time DevOps. Three 10-minute safeguards prevent 95% of outages: enable execution history pruning (`EXECUTIONS_DATA_MAX_AGE`), add a 2 GB swap file on 4 GB VPS nodes, and schedule a nightly encrypted backup of your database volume.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is self-hosted n8n free to use for client projects?',
        answer:
          'n8n uses the Sustainable Use License. You can self-host it for your own business and build internal workflows for clients on their own infrastructure, though you cannot resell n8n itself as a multi-tenant white-label SaaS without an enterprise license.',
      },
      {
        question: 'Can I move from n8n Cloud to a VPS later?',
        answer:
          'Yes. Every n8n workflow exports cleanly as a standard JSON file, so you can start on n8n Cloud to validate workflows and migrate to a Hostinger or DigitalOcean VPS once your execution volume climbs.',
      },
    ],
    relatedCalculator: {
      href: '/calculators/n8n-vs-make-pricing',
      label: 'Compare n8n Cloud vs Self-Hosted VPS Costs',
      description:
        'Test the exact break-even point between n8n Cloud tiers and a flat-rate Hostinger VPS.',
    },
  },
];

export function getComparisonBySlug(slug: string): ComparisonEntry | undefined {
  return comparisons.find((item) => item.slug === slug);
}
