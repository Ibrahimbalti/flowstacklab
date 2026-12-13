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
  {
    slug: 'ai-voice-apis-for-whatsapp-and-phone-bots',
    title: 'Best AI Voice APIs for WhatsApp & Phone Bots in 2026 (Latency & Pricing)',
    metaTitle: 'Best AI Voice APIs for WhatsApp & Phone Bots (ElevenLabs & Stack)',
    metaDescription:
      'Ranked AI voice synthesis and orchestration stack for natural, low-latency WhatsApp voice notes and real-time AI phone receptionists.',
    eyebrow: 'Voice AI Stack Guide',
    updatedAt: 'December 2026',
    intro:
      'Natural-sounding AI phone receptionists and WhatsApp voice-note bots live or die by two metrics: time-to-first-byte latency (under 350ms for live calls) and emotional prosody. Below is the highest-performing voice API and orchestration stack for production bots.',
    quickVerdict:
      'ElevenLabs remains the benchmark for lifelike human cadence, multilingual accents, and ultra-low-latency Flash/Turbo streaming. Pair ElevenLabs with self-hosted n8n on Hostinger VPS to keep webhook and CRM automation costs flat as call minutes scale.',
    picks: [
      {
        rank: 1,
        name: 'ElevenLabs Voice AI (Flash / Turbo v2.5 + Conversational AI)',
        toolSlug: 'elevenlabs',
        badge: 'Best Natural Voice & Latency',
        priceLabel: 'From $5/mo Starter · $22/mo Creator · $99/mo Pro',
        specs: '~75–250ms Flash model latency · 32 languages · Voice cloning & WebSocket streaming',
        bestFor: 'Inbound phone receptionists, outbound appointment confirmations & WhatsApp voice replies',
        pros: [
          'Human-grade intonation and breathing pauses that outperform robotic standard TTS',
          'Sub-250ms Flash models make live two-way phone interruptions feel natural',
          'Simple REST endpoint for WhatsApp `.ogg`/`.mp3` voice-note generation via n8n or Make',
        ],
        cons: [
          'Higher per-minute cost than barebones cloud TTS if you send massive uncached scripts',
          'Needs concise LLM prompt rules so agents avoid rambling and burning characters',
        ],
        ctaLabel: 'Start with ElevenLabs',
      },
      {
        rank: 2,
        name: 'Self-Hosted n8n (Voice Webhook Orchestrator)',
        toolSlug: 'hostinger',
        badge: 'Best Low-Cost Voice Backend',
        priceLabel: 'From $4.99/mo on Hostinger KVM 1 VPS',
        specs: 'Unlimited webhook executions · Direct binary audio handling · AI Agent nodes',
        bestFor: 'Routing WhatsApp audio notes, calling Whisper/LLM/ElevenLabs & updating CRMs',
        pros: [
          'Zero per-operation penalty when processing multi-step audio webhooks',
          'Handles binary audio files natively between WhatsApp Cloud API and ElevenLabs',
          'Co-locate local logging databases on the same VPS for millisecond lookups',
        ],
        cons: [
          'Requires initial Docker + HTTPS reverse-proxy setup (15–30 minutes)',
        ],
        ctaLabel: 'Deploy on Hostinger VPS',
      },
      {
        rank: 3,
        name: 'Make.com (Visual Voice & CRM Glue)',
        toolSlug: 'make',
        badge: 'Fastest No-Code Prototype',
        priceLabel: 'From $9/mo (10,000 operations)',
        specs: 'Official ElevenLabs, OpenAI, Twilio & HubSpot modules',
        bestFor: 'Low-volume client prototypes and quick calendar + voice-note workflows',
        pros: [
          'Fastest way to ship a working WhatsApp voice-note demo for a prospect',
          'No server maintenance required for sub-5,000-run monthly bots',
        ],
        cons: [
          'High-frequency voice webhooks multiply module operations rapidly at scale',
        ],
        ctaLabel: 'Try Make.com Free',
      },
    ],
    setupStepsTitle: '4-Step WhatsApp AI Voice-Note Pipeline Architecture',
    setupSteps: [
      'Receive incoming WhatsApp audio or text message via Meta WhatsApp Cloud API webhook.',
      'If audio, transcribe via Whisper / Gemini Flash; pass transcript + conversation history to your AI Agent node.',
      'Send the concise reply (< 40 words for snappy audio) to ElevenLabs `/v1/text-to-speech/{voice_id}` returning MP3/OGG.',
      'Upload the audio media ID back to WhatsApp Cloud API and log the booking/lead status in your CRM.',
    ],
    faqs: [
      {
        question: 'How much does a 3-minute AI phone call cost with ElevenLabs?',
        answer:
          'At typical speech rates (~800–900 spoken characters per minute by the AI), a 3-minute call uses roughly 1,500–2,000 characters—costing around $0.20–$0.40 on Pro/Scale plans plus ~$0.04 in telephony and LLM tokens.',
      },
      {
        question: 'Should I use WhatsApp voice notes or live phone calls first?',
        answer:
          'WhatsApp voice-note bots are far easier to ship reliably because a 2-second generation delay feels natural in chat, whereas live telephony requires sub-500ms streaming and interruption handling.',
      },
    ],
  },
  {
    slug: 'automation-stack-for-small-agencies',
    title: 'Best AI Automation Stack for Small Agencies Under $50/Month (2026)',
    metaTitle: 'Best Automation Stack for Small Agencies Under $50/Month',
    metaDescription:
      'Build a complete, high-margin AI automation agency stack under $50/month combining self-hosted n8n, Hostinger VPS, Make.com, and ElevenLabs.',
    eyebrow: 'Agency Blueprint Guide',
    updatedAt: 'December 2026',
    intro:
      'New automation agencies often bleed $300–$600/month in overlapping SaaS subscriptions before landing their third client. Here is a lean, production-tested starter stack that stays under $50/month while supporting unlimited client prototypes and real delivery.',
    quickVerdict:
      'Combine Hostinger KVM 1 ($4.99/mo) running self-hosted n8n + Make.com Core ($9/mo) for quick client connectors + ElevenLabs Creator ($22/mo) for voice demos. Total fixed overhead: ~$36/month—leaving 90%+ gross margin on your very first $1,000/mo retainer.',
    picks: [
      {
        rank: 1,
        name: 'Hostinger KVM 1 + Self-Hosted n8n',
        toolSlug: 'hostinger',
        badge: 'Core Engine · $4.99/mo',
        priceLabel: '$4.99/mo flat (4 GB RAM, 50 GB NVMe)',
        specs: 'Unlimited workflows, webhooks, AI Agent nodes & local Postgres/MySQL',
        bestFor: 'Running internal agency ops, heavy webhook scraping & client AI agents',
        pros: [
          'Replaces $150–$300/mo in Zapier/Make execution fees on day one',
          'Hosts both n8n and lightweight client landing pages or APIs on one VPS',
          'Full control over custom JavaScript/Python logic and community nodes',
        ],
        cons: [
          'Requires basic Docker Compose comfort and monthly update checks',
        ],
        ctaLabel: 'Launch Hostinger KVM 1',
      },
      {
        rank: 2,
        name: 'Make.com Core (Client Handoff Tier)',
        toolSlug: 'make',
        badge: 'Rapid Connectors · $9/mo',
        priceLabel: '$9/mo (10,000 operations)',
        specs: '1,800+ native SaaS connectors + visual scenario templates',
        bestFor: 'Clients who want cloud-hosted visual scenarios in their own account',
        pros: [
          'Exportable JSON blueprints let you clone client setups in minutes',
          'Zero DevOps handoff when SMB clients refuse to own a VPS',
        ],
        cons: [
          'Move high-volume AI loops (>40k ops/mo) to n8n to protect margins',
        ],
        ctaLabel: 'Start with Make.com',
      },
      {
        rank: 3,
        name: 'ElevenLabs Starter / Creator (Voice AI Demos)',
        toolSlug: 'elevenlabs',
        badge: 'High-Ticket Hook · $5–$22/mo',
        priceLabel: 'From $5/mo (Starter) or $22/mo (Creator)',
        specs: 'Instant voice cloning & multilingual phone/WhatsApp voice bots',
        bestFor: 'Closing $1,500+ retainers with live voice-bot demos prospects can hear',
        pros: [
          'Hearing an AI receptionist book a live appointment closes deals faster than slide decks',
          'Low entry cost lets you build 5+ niche demos before scaling usage',
        ],
        cons: [
          'Upgrade clients to their own API key once production call volume ramps up',
        ],
        ctaLabel: 'Try ElevenLabs',
      },
      {
        rank: 4,
        name: 'GoHighLevel (Optional Scale-Up CRM)',
        toolSlug: 'gohighlevel',
        badge: 'Scale-Up Add-On · $97/mo',
        priceLabel: '$97/mo Starter (add once you close Client #1)',
        specs: 'White-label CRM, calendars, SMS/WhatsApp & client sub-accounts',
        bestFor: 'Packaging your n8n/voice workflows inside a recurring white-label SaaS portal',
        pros: [
          'Turns one-off automation builds into sticky monthly SaaS retainers',
          'Native webhooks trigger n8n workflows on every new lead or missed call',
        ],
        cons: [
          'Skip until your first client retainer covers the $97/mo subscription',
        ],
        ctaLabel: 'Explore GoHighLevel',
      },
    ],
    setupStepsTitle: 'Budget Allocation Under $50/Month',
    setupSteps: [
      'Infrastructure ($4.99/mo): Provision Hostinger KVM 1 and deploy self-hosted n8n behind HTTPS.',
      'Visual Prototyping ($9.00/mo): Keep a Make.com Core workspace for rapid OAuth testing and blueprint exports.',
      'Voice Demos ($22.00/mo): Use ElevenLabs Creator for lifelike phone/WhatsApp lead-qualification demos.',
      'LLM API Credits (~$10.00/mo): Fund OpenAI/Anthropic pay-as-you-go API credits for testing—total stack sits right around $46/month.',
    ],
    faqs: [
      {
        question: 'Should clients pay for their own API and SaaS accounts?',
        answer:
          'Yes. Put high-variable usage tools (OpenAI, ElevenLabs, Instantly, Make) on the client’s credit card or bill a clean usage markup so a sudden traffic spike never wipes out your agency margin.',
      },
      {
        question: 'Can I start with n8n Cloud instead of Hostinger VPS?',
        answer:
          'Yes—n8n Cloud Starter ($20–$24/mo) still keeps this starter stack near $50/month if you prefer zero Linux administration during your first 60 days.',
      },
    ],
  },
  {
    slug: 'cold-outreach-tools-for-b2b-lead-gen',
    title: 'Best Cold Outreach Tools for B2B Lead Gen in 2026 (Sequencers & AI Stack)',
    metaTitle: 'Best Cold Outreach Tools for B2B Lead Gen (Instantly & AI Stack)',
    metaDescription:
      'Ranked B2B cold email sequencers, inbox warmup platforms, and AI lead-qualification automation tools built for high reply rates.',
    eyebrow: 'B2B Outbound Guide',
    updatedAt: 'December 2026',
    intro:
      'High-performing B2B cold outreach in 2026 combines horizontal multi-inbox sending with AI-personalized first lines and automated reply routing. Below are the core tools powering high-deliverability outbound engines.',
    quickVerdict:
      'Instantly.ai is the best all-around sending and warmup engine for B2B teams thanks to unlimited mailboxes and Unibox reply speed. Pair Instantly with Make.com or n8n to automatically qualify positive replies and push hot leads straight into GoHighLevel or HubSpot.',
    picks: [
      {
        rank: 1,
        name: 'Instantly.ai',
        toolSlug: 'instantly',
        badge: 'Best Overall Sequencer',
        priceLabel: 'From $37/mo Growth · $97/mo Hypergrowth (100k emails/mo)',
        specs: 'Unlimited email accounts · Built-in warmup · Unibox · Optional B2B lead finder',
        bestFor: 'B2B agencies, SaaS founders & outbound teams scaling 5k–100k+ emails/mo',
        pros: [
          'Zero per-inbox fees—connect 5 or 50 warmed-up mailboxes on one plan',
          'Unibox consolidates replies across dozens of secondary domains in one clean view',
          'Instant webhooks fire directly into n8n or Make.com when prospects reply positively',
        ],
        cons: [
          'B2B lead database (SuperSearch) is billed separately from sending plans',
        ],
        ctaLabel: 'Start with Instantly.ai',
      },
      {
        rank: 2,
        name: 'Smartlead',
        toolSlug: 'smartlead',
        badge: 'Best for Multi-Client Agencies',
        priceLabel: 'From $39/mo Basic · $94/mo Pro (150k emails/mo)',
        specs: 'Unlimited mailboxes · White-label client portals · Deep API & sub-sequences',
        bestFor: 'Outbound lead-gen agencies managing 10+ white-label client accounts',
        pros: [
          'Generous 150,000 monthly email allowance on the $94/mo Pro tier',
          'Custom-domain white-label portals let clients inspect results under your brand',
        ],
        cons: [
          'UI has a slightly steeper learning curve than Instantly for solo operators',
        ],
        ctaLabel: 'Compare Smartlead',
      },
      {
        rank: 3,
        name: 'Make.com (AI Lead Qualification & Enrichment Glue)',
        toolSlug: 'make',
        badge: 'Best Outbound Automation Glue',
        priceLabel: 'From $9/mo (10,000 operations)',
        specs: 'Native Instantly, OpenAI, HubSpot, Slack & Google Sheets modules',
        bestFor: 'Enriching leads before campaigns and routing interested replies automatically',
        pros: [
          'Turns raw CSV lead lists into AI-personalized openers in minutes',
          'Automatically scores positive replies and books discovery calls via webhook',
        ],
        cons: [
          'Switch heavy 50k+ lead enrichment batches to self-hosted n8n to save on ops',
        ],
        ctaLabel: 'Try Make.com Free',
      },
      {
        rank: 4,
        name: 'GoHighLevel (Outbound Pipeline & Multi-Channel Follow-Up)',
        toolSlug: 'gohighlevel',
        badge: 'Best Follow-Up CRM',
        priceLabel: 'From $97/mo Starter',
        specs: 'Pipelines, calendar links, SMS reminders & automated no-show follow-up',
        bestFor: 'Converting positive cold-email replies into booked calls and closed retainers',
        pros: [
          'Captures warm replies from Instantly webhooks and triggers SMS/calendar follow-ups',
          'Prevents hot leads from slipping through spreadsheets',
        ],
        cons: [
          'Never send cold bulk emails directly from your primary GoHighLevel domain—always send via Instantly/Smartlead',
        ],
        ctaLabel: 'Try GoHighLevel',
      },
    ],
    setupStepsTitle: '5-Step High-Deliverability Outbound Launch Checklist',
    setupSteps: [
      'Register 3–5 secondary domains closely matching your brand (never send cold email from your root domain).',
      'Configure SPF, DKIM, DMARC, and custom tracking domains for every sending domain.',
      'Connect 2–3 inboxes per domain to Instantly.ai and run automated warmup for 14 full days before launching.',
      'Cap cold volume at about 30 emails per inbox per business day and verify every email address before upload.',
      'Wire an "Interested Reply" webhook to Make.com or n8n to alert Slack and create a CRM deal automatically.',
    ],
    faqs: [
      {
        question: 'How long should I warm up new cold email domains?',
        answer:
          'Plan on a minimum of 14 days of automated warmup in Instantly or Smartlead before sending live prospect sequences, ramping slowly from 10/day to about 30/day per inbox.',
      },
      {
        question: 'Can I personalize cold emails automatically with AI?',
        answer:
          'Yes. Use our free Make.com AI Lead Qualification blueprint or an n8n HTTP scraper to summarize each prospect’s homepage and inject a concise 1-sentence custom icebreaker into your sequencer.',
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideEntry | undefined {
  return guides.find((item) => item.slug === slug);
}
