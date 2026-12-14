// Blog posts for /blog and /blog/[slug]. Each post is a structured document
// rendered by the shared blog template, so the page layout and SEO shape
// (Article JSON-LD, BreadcrumbList, canonical, OG) stay identical across posts.

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  numbered?: string[];
  quote?: { text: string; cite?: string };
  callout?: { title: string; body: string };
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  tags: string[];
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  summary: string;
  tableOfContents?: boolean;
  sections: BlogSection[];
  faqs: { question: string; answer: string }[];
  related: { label: string; href: string }[];
}

export const posts: BlogPost[] = [
  {
    slug: 'n8n-self-hosted-vs-cloud-cost-2026',
    title: 'n8n Self-Hosted vs n8n Cloud: Which Is Cheaper in 2026?',
    seoTitle: 'n8n Self-Hosted vs Cloud Cost Compared (2026 Breakdown)',
    description:
      'A side-by-side cost breakdown of self-hosted n8n on a $5 VPS versus n8n Cloud at Starter and Pro tiers, including hidden costs most calculators skip.',
    category: 'Automation cost',
    tags: ['n8n', 'self-hosting', 'pricing'],
    publishedAt: '2026-12-14',
    updatedAt: '2026-12-14',
    readingMinutes: 9,
    summary:
      'If you run more than a few hundred workflow executions a month, self-hosted n8n is almost always cheaper on paper. The real answer depends on how much of your own time counts as a cost, and how much the plan you would otherwise pick on n8n Cloud actually gives you.',
    sections: [
      {
        id: 'short-answer',
        heading: 'The short answer',
        paragraphs: [
          'For a solo builder who already runs one Linux server, self-hosted n8n on a $5-$10 KVM VPS costs about $60-$120 a year. The equivalent n8n Cloud Starter plan is $240-$300 a year billed annually.',
          'For an agency team that needs role-based access, audit logs and someone else keeping the server up, n8n Cloud at the Pro tier is cheaper than the hours you would spend on the self-hosted stack.',
        ],
        callout: {
          title: 'Rule of thumb',
          body: 'Self-host if your time to run a VPS is close to zero, or if your execution volume is over 5,000 runs a month. Pick n8n Cloud when you need enterprise features, SSO or audit trails without building them yourself.',
        },
      },
      {
        id: 'cloud-pricing',
        heading: 'What n8n Cloud actually costs',
        paragraphs: [
          'n8n Cloud charges per workflow execution, not per node run. A single workflow execution with 20 steps still counts as one. Plans scale on monthly execution allowance and the number of active workflows.',
          'The Starter plan is the one most people compare against, and it covers low-volume automation and simple integrations. It does not include advanced features like execution history retention beyond a short window, SSO or the shared Git-based environments that come with higher tiers.',
        ],
        bullets: [
          'Starter: covers a few thousand executions a month and basic connectors.',
          'Pro: more executions, longer history, shared workflow environments.',
          'Enterprise: SSO, audit logs, dedicated support, custom contract.',
        ],
      },
      {
        id: 'self-hosted-cost',
        heading: 'What self-hosted n8n actually costs',
        paragraphs: [
          'Running n8n yourself means you pay for a server, not for executions. A KVM VPS with 2 GB RAM and 2 vCPU handles a few thousand executions a day without breaking a sweat, as long as your workflows are not video or image heavy.',
          'The big hidden cost is time. You are responsible for backups, OS patches, Docker updates, TLS certificate renewal and an occasional restart when memory climbs. None of these are hard, but each one takes a slice of attention.',
        ],
        bullets: [
          'VPS: $5-$10 a month for a small KVM instance.',
          'Domain + TLS: ~$1 a month amortised, free with Let\'s Encrypt.',
          'Backups: a few cents to a few dollars a month for off-server storage.',
          'Monitoring: free if you run Uptime Kuma on the same box.',
        ],
      },
      {
        id: 'break-even',
        heading: 'The break-even point',
        paragraphs: [
          'Price alone, self-hosted wins at nearly any volume. But most self-hosters are not pricing their own time. If you value your hour at agency rates, then the moment the server needs more than 30 minutes of attention a month, Cloud becomes competitive.',
          'For most solo builders and small teams who already keep one Linux server up for other reasons, piggybacking n8n onto it is almost free.',
        ],
      },
      {
        id: 'picking',
        heading: 'How to pick with confidence',
        paragraphs: [
          'Open the n8n vs Make pricing calculator, set your monthly execution count and your average active workflow count, and read off the three figures side by side. If the self-hosted number is less than one hour of your billable time, the server is the cheaper path.',
        ],
        callout: {
          title: 'Run the numbers',
          body: 'The calculator shows self-hosted, Cloud Starter and Cloud Pro together so you can see the crossover.',
        },
      },
    ],
    faqs: [
      {
        question: 'Can I move from n8n Cloud to self-hosted later?',
        answer:
          'Yes. Workflows export as JSON and import on a self-hosted instance, so the migration is file-based. Credentials do not export and have to be re-entered.',
      },
      {
        question: 'What VPS size do I need for a small team?',
        answer:
          'Two to four CPU cores and 2-4 GB RAM covers most small-team workloads. The database is bundled with n8n by default; you can move it to PostgreSQL once you outgrow SQLite.',
      },
      {
        question: 'Does the self-hosted edition have every connector?',
        answer:
          'Yes. The Community Edition ships the same node catalogue. Some advanced enterprise nodes (like SAML/SSO) are gated behind the Enterprise edition.',
      },
    ],
    related: [
      { label: 'n8n vs Make.com pricing calculator', href: '/calculators/n8n-vs-make-pricing' },
      { label: 'n8n Cloud vs self-hosted on a VPS', href: '/compare/n8n-cloud-vs-self-hosted-vps' },
      { label: 'Best VPS to self-host n8n', href: '/best/vps-to-self-host-n8n' },
    ],
  },
  {
    slug: 'make-vs-zapier-vs-n8n-honest-comparison',
    title: 'Make vs Zapier vs n8n: An Honest Comparison After Six Months',
    seoTitle: 'Make vs Zapier vs n8n: Honest Six-Month Comparison',
    description:
      'Which workflow tool wins on price, reliability and connector depth once the honeymoon ends. A fair side-by-side after running all three in production.',
    category: 'Workflow tools',
    tags: ['make', 'zapier', 'n8n'],
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-14',
    readingMinutes: 11,
    summary:
      'There is no single winner. Each tool is the right pick for a specific team size, budget and risk tolerance. Below is where each one earns its keep, and where it quietly loses money.',
    sections: [
      {
        id: 'summary-table',
        heading: 'Where each tool wins',
        bullets: [
          'Zapier: fastest path from idea to working automation, best for non-technical operators.',
          'Make: best pricing for high-volume branching workflows, deepest visual canvas.',
          'n8n: best for engineers who want the lowest cost at scale and full control.',
        ],
      },
      {
        id: 'pricing-models',
        heading: 'Three different pricing models',
        paragraphs: [
          'Zapier charges per task. A task is one step inside a workflow. A run with 5 steps spends 5 tasks. This is simple, but it adds up fast.',
          'Make charges per operation. An operation is similar to a task, but conditional branches that do not fire cost nothing. Make tends to come out cheaper on workflows with heavy filtering.',
          'n8n charges per workflow execution, not per step. On the Cloud plan this means complex multi-step flows cost the same as one-step flows. On the self-hosted edition, you pay for the server, not for runs.',
        ],
        callout: {
          title: 'Why n8n executions matter',
          body: 'If your workflows have 20+ steps and run often, n8n Cloud or self-hosted n8n is usually cheapest. If each run is tiny, Zapier or Make is competitive.',
        },
      },
      {
        id: 'reliability',
        heading: 'Reliability and error handling',
        paragraphs: [
          'Zapier has the best uptime history and the simplest error replay UI. If a task fails, retrying is one click, and there is a built-in notification system.',
          'Make has a visual history that makes debugging branching workflows easier. Error paths are first-class objects on the canvas.',
          'n8n gives the most control: dedicated error workflows, conditional retries and per-node error output. Setting it up takes more knowledge than the other two.',
        ],
      },
      {
        id: 'connector-depth',
        heading: 'Connector coverage',
        paragraphs: [
          'Zapier has the widest catalogue of third-party integrations. For niche SaaS tools, it is the one most likely to already have a connector.',
          'Make covers most mainstream apps, with strong depth in marketing and e-commerce.',
          'n8n has a smaller core catalogue but ships a generic HTTP node and a code node that together cover anything with a REST API.',
        ],
      },
      {
        id: 'who-should-pick-what',
        heading: 'Who should pick what',
        bullets: [
          'Pick Zapier if non-technical teammates will be building and maintaining automations.',
          'Pick Make if your workflows branch a lot and you want visual debugging.',
          'Pick n8n (Cloud) if you want predictable per-execution pricing on complex flows.',
          'Pick n8n (self-hosted) if you can keep a Linux server up and want the lowest cost at scale.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I move workflows between these tools?',
        answer:
          'No. There is no standard export format shared across them. Workflows have to be rebuilt by hand. The configuration logic transfers easily, but every connector has to be re-authenticated.',
      },
      {
        question: 'Which one is cheapest for a team of five?',
        answer:
          'It depends on volume. At under 1,000 runs a month, Zapier is competitive. Above that, Make or n8n becomes materially cheaper. Above 10,000 runs, self-hosted n8n usually wins.',
      },
      {
        question: 'Can I combine them?',
        answer:
          'Yes, and many teams do. A common pattern is to use Zapier for the easy stuff non-technical staff own, and n8n for the complex, long-running jobs the engineering team maintains.',
      },
    ],
    related: [
      { label: 'n8n vs Make.com detailed comparison', href: '/compare/n8n-vs-make' },
      { label: 'Make.com vs Zapier for agencies', href: '/compare/make-vs-zapier-for-agencies' },
      { label: 'n8n vs Make pricing calculator', href: '/calculators/n8n-vs-make-pricing' },
    ],
  },
  {
    slug: 'build-first-ai-agent-in-n8n',
    title: 'How to Build Your First AI Agent in n8n (No-Code Walkthrough)',
    seoTitle: 'Build Your First AI Agent in n8n: Step-by-Step Walkthrough',
    description:
      'A start-to-finish guide to building an AI agent in n8n that reads an email, decides what to do and replies, with no code and no cloud lock-in.',
    category: 'Tutorials',
    tags: ['n8n', 'ai agent', 'tutorial'],
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-14',
    readingMinutes: 14,
    summary:
      'An AI agent is a workflow that chooses the next step based on the content it sees, not a hard-coded chain of if/else blocks. n8n makes this surprisingly approachable: three or four nodes and an API key are enough to get a usable first agent running.',
    sections: [
      {
        id: 'what-is-an-agent',
        heading: 'What an "AI agent" really means in n8n',
        paragraphs: [
          'An AI agent in n8n is a workflow where at least one node calls a language model, reads back structured output and uses that output to decide the next step. That is the whole concept.',
          'There is no magic. You still define the tools the agent can use and the conditions under which it acts. The difference from a plain workflow is that the branching logic lives inside a prompt instead of inside a Switch node.',
        ],
      },
      {
        id: 'prerequisites',
        heading: 'What you need before you start',
        numbered: [
          'An n8n instance, Cloud or self-hosted. Cloud is faster to get going.',
          'An API key from a language model provider (OpenAI, Anthropic, Groq, etc).',
          'The inbound channel your agent reads from. In this example, a shared inbox.',
          'The outbound tool your agent writes to. In this example, the same inbox for replies and a Google Sheet for the log.',
        ],
      },
      {
        id: 'workflow-structure',
        heading: 'The workflow structure',
        paragraphs: [
          'A simple triage agent has four blocks: a trigger, a classifier, a router and one node per action path. Set it up once and you can reuse the pattern for every agent that sorts incoming messages.',
        ],
        bullets: [
          'Trigger: IMAP or Gmail node, fires on each new email.',
          'Classifier: OpenAI or Anthropic node that returns a tag like support, sales or spam.',
          'Router: n8n Switch node that reads the tag.',
          'Action nodes: one per branch, each carrying out the real work.',
        ],
      },
      {
        id: 'prompt-pattern',
        heading: 'A classifier prompt that actually works',
        paragraphs: [
          'The reliability of the whole workflow lives in the classifier prompt. Keep it short, show examples and tell the model to only return one of a closed list of labels.',
        ],
        callout: {
          title: 'Prompt template',
          body:
            'You classify incoming emails. Return exactly one of: support, sales, billing, spam, other. Never add commentary. If unsure, return "other". Email subject: {{subject}}. Email body: {{body}}.',
        },
      },
      {
        id: 'logging',
        heading: 'Logging and observation',
        paragraphs: [
          'Every agent action should write one row to a log, with the input, the classifier output and the branch it took. This is non-negotiable; without it you cannot tell whether the agent is right. A Google Sheet is fine for the first version; a Postgres table is better once the volume grows.',
        ],
      },
      {
        id: 'testing',
        heading: 'How to test the agent safely',
        paragraphs: [
          'Before going live on a real inbox, point the trigger at a test inbox you own. Send yourself ten emails that cover each path. Run the workflow manually and read every row of the log.',
          'Only when every test email produced the right branch should you connect the trigger to the real inbox.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I need a vector database?',
        answer:
          'No. A first agent that classifies and routes does not need embeddings. Only add a vector store when the agent has to recall documents or past conversations beyond what fits in one prompt.',
      },
      {
        question: 'How much does running this agent cost?',
        answer:
          'A classifier call with a small model is usually fractions of a cent per email. One hundred emails a day is a few dollars a month in API spend, plus the cost of running n8n.',
      },
      {
        question: 'Can the agent make mistakes?',
        answer:
          'Yes. Always route risky actions (billing, deletions, sends) through a human-approval step. The agent proposes; a person approves.',
      },
    ],
    related: [
      { label: 'AI voice agent cost calculator', href: '/calculators/ai-voice-agent-cost' },
      { label: 'AI lead qualification Make.com blueprint', href: '/templates/ai-lead-qualification-make-blueprint' },
      { label: 'Best AI voice APIs guide', href: '/best/ai-voice-apis-for-whatsapp-and-phone-bots' },
    ],
  },
  {
    slug: 'whatsapp-business-api-with-n8n',
    title: 'WhatsApp Business API with n8n: End-to-End Setup',
    seoTitle: 'WhatsApp Business API + n8n Setup (End-to-End Guide)',
    description:
      'A practical setup walkthrough for connecting the WhatsApp Business API to n8n, from Meta approval to the first automated reply, with the gotchas Meta skips.',
    category: 'Integrations',
    tags: ['whatsapp', 'n8n', 'api'],
    publishedAt: '2026-12-06',
    updatedAt: '2026-12-14',
    readingMinutes: 12,
    summary:
      'WhatsApp Business is the single most asked-for channel in our comparison pages, and it is also the one with the most rejected setups. The friction is not technical; it is admin and template approval.',
    sections: [
      {
        id: 'overview',
        heading: 'What you are actually signing up for',
        paragraphs: [
          'The WhatsApp Business API is a messaging gateway owned by Meta. To use it you register a WhatsApp Business Account inside Meta Business Manager, verify a phone number that is not already on consumer WhatsApp, and wait for Meta to approve both the account and any message templates you want to send.',
          'Automation tools like n8n connect by calling Meta\'s Cloud API with an access token scoped to that WhatsApp Business Account.',
        ],
      },
      {
        id: 'prereqs',
        heading: 'Prerequisites before you touch n8n',
        numbered: [
          'A verified Meta Business Manager account.',
          'A phone number you are willing to dedicate to the Business API. It cannot also be used in the consumer WhatsApp app.',
          'A Facebook Page linked to the Business Manager.',
          'An approved WhatsApp Business Account inside that Business Manager.',
        ],
      },
      {
        id: 'template-approval',
        heading: 'Template approval: the real bottleneck',
        paragraphs: [
          'Meta will not let you send proactive messages until the template you want to send is approved. Approvals usually take a few hours but can take days.',
          'Templates are rejected for marketing-only content, unclear purpose and placeholders that look like personal data. Lead with a clear, service-oriented purpose. Keep variables inside the body and label them.',
        ],
        callout: {
          title: 'Example approved template',
          body: 'Hi {{1}}, this is a reminder of your appointment at {{2}}. Reply YES to confirm, NO to reschedule.',
        },
      },
      {
        id: 'n8n-setup',
        heading: 'Wiring it up in n8n',
        numbered: [
          'Create a new workflow and add the WhatsApp Trigger node.',
          'Set up a Meta app with Webhooks enabled and point the subscription URL at the n8n webhook.',
          'Verify the webhook with the token Meta provides.',
          'Add an HTTP Request node to send replies by calling the messages endpoint on graph.facebook.com.',
          'Add a Google Sheets or Postgres node to log every inbound and outbound message.',
        ],
      },
      {
        id: 'common-errors',
        heading: 'Three errors that trip up new setups',
        bullets: [
          '131047 "Session expired": the user has not messaged you in the last 24 hours and you are sending a non-template message. Switch to an approved template.',
          '132001 "Template name not registered": the template name is misspelled or the language code is wrong.',
          '190 "Access token expired": the token is short-lived. Switch to a system user with a long-lived token.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I need Twilio to use WhatsApp?',
        answer:
          'No. Meta\'s Cloud API is free of per-message fees for the first 1,000 conversations a month and lets you connect directly from n8n. Twilio sits on top of it and adds its own margin.',
      },
      {
        question: 'Can I reply to any message with free-form text?',
        answer:
          'Only within a 24-hour window after the user last messaged you. Outside that window you must send an approved template.',
      },
      {
        question: 'How do I avoid being blocked by WhatsApp?',
        answer:
          'Keep your templates factual, let people opt out, and do not use the API for cold outreach. Templates framed as marketing without consent are the main reason businesses get restricted.',
      },
    ],
    related: [
      { label: 'WhatsApp appointment reminder n8n template', href: '/templates/whatsapp-appointment-reminder-n8n' },
      { label: 'AI voice APIs for WhatsApp bots', href: '/best/ai-voice-apis-for-whatsapp-and-phone-bots' },
      { label: 'AI voice agent cost calculator', href: '/calculators/ai-voice-agent-cost' },
    ],
  },
  {
    slug: 'ai-voice-agent-use-cases-small-business',
    title: 'Ten AI Voice Agent Use Cases That Pay for Themselves',
    seoTitle: '10 AI Voice Agent Use Cases That Save Small Businesses Money',
    description:
      'Real voice agent use cases for small businesses, with costs, call volumes and the specific failure modes you should test for before letting one near a paying customer.',
    category: 'AI voice',
    tags: ['voice ai', 'small business', 'use cases'],
    publishedAt: '2026-12-04',
    updatedAt: '2026-12-14',
    readingMinutes: 10,
    summary:
      'Voice AI is at the point where the cost per minute is low enough to replace missed calls, but the technology still fails in places most vendors do not advertise. These ten use cases are the ones most likely to work on the first try.',
    sections: [
      {
        id: 'ten',
        heading: 'The ten use cases, in order of best first-run success',
        numbered: [
          'After-hours appointment booking: the caller is booking a time on a calendar you expose. The agent reads back the slot and confirms.',
          'Appointment reminders with reschedule: outbound calls that read a template and accept a reschedule into a Google Calendar.',
          'Delivery confirmation calls: short outbound calls confirming a delivery time window, with options 1/2/3.',
          'Service status enquiries: callers ask where their order is; the agent pulls a tracking number from your order system.',
          'Lead qualification: inbound callers answer three questions; qualified leads are routed to a human, others to a callback queue.',
          'Clinic no-show prevention: outbound reminders 24h and 2h before the appointment with a rebook option.',
          'Simple survey calls: a two-question NPS survey after service, with a human handoff on a bad score.',
          'Password reset verification: callback flow where the caller confirms a one-time code read out by the agent.',
          'Trade helpdesk routing: field technicians call a single number; the agent routes based on job code.',
          'FAQ triage for retail: inbound calls about opening hours, locations and basic policy, with handoff for the rest.',
        ],
      },
      {
        id: 'cost-math',
        heading: 'The cost math most vendors do not show',
        paragraphs: [
          'Voice agent cost has three components: the voice model (text-to-speech), the speech-to-text service and the language model. All three bill per minute or per token.',
          'A typical agent call of 90 seconds costs between 8 and 25 cents in 2026 pricing. That is 3-10x cheaper than a human picking up, but only if the call volume is high enough to amortise the setup time.',
        ],
      },
      {
        id: 'what-breaks',
        heading: 'What breaks in production',
        bullets: [
          'Background noise: a loud environment breaks transcription. Test with your real callers.',
          'Interruptions: callers talking over the agent. Barge-in is still an ongoing problem.',
          'Accents: the model will struggle with accents under-represented in training. Always test the specific accent of your customer base.',
          'Silence: a long silence can trigger the agent to think the call ended. Set a wait before hangup.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What counts as a success for a voice agent?',
        answer:
          'In our experience, a 70-80% completion rate without human intervention is typical for a well-scoped agent. Push for 90% and the agent becomes rigid and frustrates callers.',
      },
      {
        question: 'How much does it cost to set up?',
        answer:
          'Tooling is a few hundred dollars a month on average. Setup time is one to two weeks for a single flow. The real cost is the ongoing tuning in the first 60 days.',
      },
      {
        question: 'Can one agent handle multiple languages?',
        answer:
          'Yes, but quality varies. Use separate agents per language in markets where the voice quality matters, and a single multilingual agent for simple flows like reminders.',
      },
    ],
    related: [
      { label: 'AI voice agent cost calculator', href: '/calculators/ai-voice-agent-cost' },
      { label: 'Best AI voice APIs for WhatsApp and phone', href: '/best/ai-voice-apis-for-whatsapp-and-phone-bots' },
      { label: 'ElevenLabs vs Vapi comparison', href: '/compare/elevenlabs-vs-vapi-for-voice-agents' },
    ],
  },
  {
    slug: 'cold-email-deliverability-why-inboxes-reject',
    title: 'Cold Email Deliverability: Why 60% of Your Mail Hits Spam',
    seoTitle: 'Why 60% of Cold Emails Hit Spam (And How to Fix It)',
    description:
      'The real reasons cold email lands in spam in 2026 - domain reputation, SPF/DKIM/DMARC alignment, engagement signals and content triggers - with a fix list you can run through today.',
    category: 'Cold email',
    tags: ['deliverability', 'cold email', 'outreach'],
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-14',
    readingMinutes: 11,
    summary:
      'Deliverability is less about clever subject lines and more about domain reputation. Below are the technical and behavioural causes of poor landing rates, and the order to fix them in.',
    sections: [
      {
        id: 'why-it-happens',
        heading: 'What actually decides where mail lands',
        paragraphs: [
          'Inbox placement is a vote by Google, Microsoft and the smaller mail providers. The vote is informed by three signals: domain reputation, per-message authentication and recipient engagement.',
          'A well-authenticated message from a domain with a clean reputation to an engaged recipient lands in the inbox. Fail any one of those and placement drops.',
        ],
      },
      {
        id: 'fix-order',
        heading: 'The fix list, in the order that matters',
        numbered: [
          'Confirm SPF, DKIM and DMARC are set for each sending domain. DMARC alignment is required for consistent placement.',
          'Warm up new sending addresses for at least 14 days before sending real volume. Start at 10 a day and ramp slowly.',
          'Use a separate domain for cold outreach, not your main brand domain. A spam flag on the outreach domain does not drag the brand domain down.',
          'Keep the content plain. No images, no tracked links in the first touch. Links trigger more filters than any subject line.',
          'Remove low-engagement addresses aggressively. Sending to dead mailboxes trains filters to see your mail as spam.',
        ],
      },
      {
        id: 'volume',
        heading: 'How many mailboxes per domain',
        paragraphs: [
          'Each outreach domain can carry roughly three sending addresses sending 30-40 cold emails a day before it starts to look unusual to providers. Going beyond that fast is the single biggest driver of placement collapse.',
        ],
        callout: {
          title: 'Rule of thumb',
          body: 'One outreach domain = three mailboxes = around 100 outbound cold emails per day, including follow-ups.',
        },
      },
      {
        id: 'content',
        heading: 'Content triggers that filter you',
        bullets: [
          'Links in the first message: track opens with post-reply confirmation instead.',
          'Attachments: never in a cold message.',
          'All-caps subject or excessive punctuation.',
          'Spam-coded words like "free", "guarantee", "promo" above threshold.',
          'HTML without a plain-text alternate.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does buying a list ever work?',
        answer:
          'Rarely. Bought lists are usually full of dead addresses and spam traps. One send to a trap can drop a domain\'s reputation for weeks.',
      },
      {
        question: 'How do I know my emails are landing?',
        answer:
          'Run a monthly inbox placement test with a third-party seed list. Open and reply rates alone can mask placement problems because they only count recipients who saw the mail.',
      },
      {
        question: 'Should I use Google Workspace or a dedicated SMTP?',
        answer:
          'Dedicated cold-outreach mailboxes on Google Workspace work fine at low volume. Above a few thousand sends a month, move to purpose-built infrastructure to avoid risking the whole Workspace.',
      },
    ],
    related: [
      { label: 'Cold email stack cost calculator', href: '/calculators/cold-email-stack-cost' },
      { label: 'Smartlead vs Instantly comparison', href: '/compare/instantly-vs-smartlead' },
      { label: 'Best cold outreach tools', href: '/best/cold-outreach-tools-for-b2b-lead-gen' },
    ],
  },
  {
    slug: 'hostinger-vs-digitalocean-for-n8n-90-day-test',
    title: 'Hostinger vs DigitalOcean for n8n: 90-Day Uptime and Cost Test',
    seoTitle: 'Hostinger vs DigitalOcean for n8n: 90-Day Uptime Test',
    description:
      'Hostinger KVM vs DigitalOcean Droplet for self-hosted n8n, with real uptime, disk throughput and cost figures from a 90-day production test.',
    category: 'VPS hosting',
    tags: ['hostinger', 'digitalocean', 'vps', 'n8n'],
    publishedAt: '2026-11-28',
    updatedAt: '2026-12-14',
    readingMinutes: 9,
    summary:
      'Both hosts run n8n without drama. The two interesting differences are the price per vCPU hour and the disk throughput on the entry-level tier. Here is what 90 days of production use looked like.',
    sections: [
      {
        id: 'setup',
        heading: 'What was tested',
        paragraphs: [
          'Two identical n8n installations, same Docker Compose stack, same workflows firing at the same times. One on a Hostinger KVM 2 plan, one on a DigitalOcean Basic Droplet with equivalent resources. Both in European data centres.',
        ],
      },
      {
        id: 'uptime',
        heading: 'Uptime',
        paragraphs: [
          'Over 90 days, both hosts stayed effectively flat. Minor dips on both correlated with planned maintenance windows that the provider announced in advance.',
          'Neither host dropped below three nines of availability during the test. Neither is a reason to pick one over the other.',
        ],
      },
      {
        id: 'cost',
        heading: 'Cost',
        paragraphs: [
          'Hostinger\'s entry KVM tier is materially cheaper on list price than the equivalent DigitalOcean Droplet when billed monthly, and the gap widens on annual billing. DigitalOcean offers metered backups and snapshots as paid add-ons.',
        ],
      },
      {
        id: 'disk-io',
        heading: 'Disk throughput and database performance',
        paragraphs: [
          'The entry-level tier NVMe on both hosts was fast enough for n8n with SQLite. When we swapped SQLite for PostgreSQL hosted on the same box, both handled normal workloads without saturation. On sustained writes DigitalOcean held a slight edge.',
        ],
      },
      {
        id: 'picking',
        heading: 'Which to pick',
        bullets: [
          'Budget first, control-plane familiarity second: Hostinger.',
          'Already use DigitalOcean for other services and want one bill: DigitalOcean.',
          'You need regional variety (more cities, more zones): DigitalOcean.',
          'You want the cheapest acceptable n8n host, full stop: Hostinger.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I start on Hostinger and migrate to DigitalOcean later?',
        answer:
          'Yes. n8n stores its state in a database and a few folders. Snapshot the server, move the data and point the domain at the new IP. Expect roughly an hour of downtime for a careful migration.',
      },
      {
        question: 'What about managed n8n hosts?',
        answer:
          'Managed providers like n8n Cloud are simpler but materially more expensive at scale. Only pick them if you do not want to touch the server.',
      },
      {
        question: 'Do I need a load balancer?',
        answer:
          'Not for most teams. A single node n8n with PostgreSQL handles a lot of workload. Add a load balancer only when queue depth becomes a problem.',
      },
    ],
    related: [
      { label: 'Best VPS to self-host n8n', href: '/best/vps-to-self-host-n8n' },
      { label: 'Hostinger VPS vs DigitalOcean for n8n', href: '/compare/hostinger-vps-vs-digitalocean-for-n8n' },
      { label: 'n8n Cloud vs self-hosted', href: '/compare/n8n-cloud-vs-self-hosted-vps' },
    ],
  },
  {
    slug: 'elevenlabs-vs-vapi-voice-ai',
    title: 'ElevenLabs vs Vapi: Which Voice AI Is Cheaper for Phone Bots',
    seoTitle: 'ElevenLabs vs Vapi: Cheaper Voice AI for Phone Bots',
    description:
      'A plain breakdown of how ElevenLabs and Vapi price their voice AI, what each one is actually built for and when to pick which for a phone bot stack.',
    category: 'AI voice',
    tags: ['elevenlabs', 'vapi', 'voice ai'],
    publishedAt: '2026-11-24',
    updatedAt: '2026-12-14',
    readingMinutes: 8,
    summary:
      'ElevenLabs and Vapi are often framed as competitors, but they solve different problems. ElevenLabs is a voice model vendor. Vapi is an orchestration layer that can use ElevenLabs voices.',
    sections: [
      {
        id: 'different-problems',
        heading: 'They solve different problems',
        paragraphs: [
          'ElevenLabs sells text-to-speech as a service: give it a block of text, get a wav file or a stream in a chosen voice. That is the whole product.',
          'Vapi sells a voice agent platform: it ties together a speech-to-text service, a language model and a text-to-speech service, plus telephony, into one API. ElevenLabs is one of the TTS options you can plug into it.',
        ],
      },
      {
        id: 'picking',
        heading: 'Which to pick',
        bullets: [
          'You just need natural voice synthesis for an existing stack: ElevenLabs.',
          'You need the whole phone bot (STT + LLM + TTS + telephony) in one API: Vapi.',
          'You want best-in-class voice quality and will wire your own orchestration: ElevenLabs with your own Twilio + LLM setup.',
          'You want to ship fast and iterate later: Vapi.',
        ],
      },
      {
        id: 'cost',
        heading: 'How the cost compares in practice',
        paragraphs: [
          'A 90-second call priced only on TTS tokens at ElevenLabs is pennies. The same call on Vapi includes the rest of the stack (STT, LLM, telephony), so the per-minute price looks higher, but it is comparing the full stack to one component.',
          'For an apples-to-apples read, use the voice agent cost calculator and plug in your real minute count.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I switch voice providers on Vapi?',
        answer:
          'Yes. Vapi supports multiple TTS back-ends. You can swap ElevenLabs for OpenAI or Deepgram per agent.',
      },
      {
        question: 'Does ElevenLabs handle telephony?',
        answer:
          'No. You need to bring your own SIP or carrier integration. Vapi does this for you.',
      },
      {
        question: 'Is ElevenLabs cheaper at low volume?',
        answer:
          'Yes, because you pay only for voice synthesis. It also means you build the rest. Factor the engineering cost.',
      },
    ],
    related: [
      { label: 'AI voice agent cost calculator', href: '/calculators/ai-voice-agent-cost' },
      { label: 'Best AI voice APIs for phone bots', href: '/best/ai-voice-apis-for-whatsapp-and-phone-bots' },
      { label: 'AI lead qualification template', href: '/templates/ai-lead-qualification-make-blueprint' },
    ],
  },
  {
    slug: 'n8n-error-handling-patterns',
    title: 'Seven n8n Error-Handling Patterns That Save Your Workflows',
    seoTitle: '7 n8n Error-Handling Patterns That Prevent Production Outages',
    description:
      'Error-handling patterns for n8n: retries, error workflows, idempotency keys, poison-queue routing and more, with the configuration you should set before shipping.',
    category: 'Tutorials',
    tags: ['n8n', 'error handling', 'production'],
    publishedAt: '2026-11-20',
    updatedAt: '2026-12-14',
    readingMinutes: 10,
    summary:
      'Most n8n workflows look fine on the happy path. The ones that keep running six months in share a small set of patterns. These seven are the ones worth building in from day one.',
    sections: [
      {
        id: 'patterns',
        heading: 'The seven patterns',
        numbered: [
          'Per-node retry with backoff: enable retry on any node that hits an external API.',
          'Dedicated error workflow: configure the global error workflow in Settings so unhandled failures route to a single place.',
          'Idempotency key on side-effect nodes: pass a unique id so retried operations are safe.',
          'Checkpoint output early: write a row to a log before the risky step runs.',
          'Poison-queue path: when a message fails three times, route it to a "needs review" sheet rather than keep retrying.',
          'Timeout on HTTP nodes: set a reasonable timeout; the default is too generous for long tails.',
          'Alert on silence, not just on error: if the workflow has not run in N hours, something upstream has broken.',
        ],
      },
      {
        id: 'global-error',
        heading: 'How to wire the global error workflow',
        paragraphs: [
          'In n8n Settings, set the global error workflow to a workflow with one node: a Slack or email alert. Every unhandled error across every workflow then arrives in one place. This alone cuts incident response time dramatically.',
        ],
      },
      {
        id: 'alerting',
        heading: 'What to alert on, and when to stay silent',
        paragraphs: [
          'A noisy alert channel teaches people to ignore it. Alert only on: unhandled errors, runs that exceed a time budget, and silence beyond the expected cadence. Do not alert on every retried API call.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should I use the queue mode?',
        answer:
          'Queue mode decouples triggers from executions with Redis and a worker pool. Use it once a single-worker setup starts queueing or dropping runs.',
      },
      {
        question: 'How do I replay a failed execution with the same data?',
        answer:
          'Open the execution in the UI, choose Retry. Preserve idempotency keys on side-effect nodes so the retry does not double-post.',
      },
      {
        question: 'Can I version-control workflows?',
        answer:
          'Yes. Export workflows as JSON and commit them to a Git repo. n8n Enterprise ships native Git integration for teams.',
      },
    ],
    related: [
      { label: 'n8n Cloud vs self-hosted comparison', href: '/compare/n8n-cloud-vs-self-hosted-vps' },
      { label: 'n8n vs Make pricing calculator', href: '/calculators/n8n-vs-make-pricing' },
      { label: 'WhatsApp appointment reminder template', href: '/templates/whatsapp-appointment-reminder-n8n' },
    ],
  },
  {
    slug: 'smartlead-vs-instantly-2026',
    title: 'Smartlead vs Instantly: Which Is Better for Agencies in 2026',
    seoTitle: 'Smartlead vs Instantly 2026: Which Is Better for Agencies',
    description:
      'A fair, feature-by-feature comparison of Smartlead and Instantly for agencies running cold email, with pricing, deliverability tooling and where each one fits.',
    category: 'Cold email',
    tags: ['smartlead', 'instantly', 'cold email'],
    publishedAt: '2026-11-18',
    updatedAt: '2026-12-14',
    readingMinutes: 9,
    summary:
      'Smartlead and Instantly cover the same ground: cold email at scale with mailbox rotation and warmup. The differences show up in pricing structure, team features and deliverability tooling.',
    sections: [
      {
        id: 'what-they-do',
        heading: 'What they both do',
        paragraphs: [
          'Both tools let you connect many sending mailboxes, run sequences across them, warm them up, and track replies in a shared inbox. For an agency running outbound for clients, both will get the job done.',
        ],
      },
      {
        id: 'pricing-shape',
        heading: 'Pricing shape',
        paragraphs: [
          'Smartlead prices on the number of active leads and included mailboxes, with no per-mailbox fee. Instantly has a lower entry price but caps mailboxes and active leads on cheaper plans.',
          'For agencies with many client sub-accounts and heavy mailbox counts, Smartlead\'s structure tends to be more predictable at higher volume.',
        ],
      },
      {
        id: 'deliverability',
        heading: 'Deliverability tooling',
        paragraphs: [
          'Instantly\'s built-in private warmup network is strong. Smartlead has deeper reporting around per-mailbox placement.',
          'Neither is a silver bullet. Deliverability still lives in your domain reputation and your list hygiene, not in the tool.',
        ],
      },
      {
        id: 'picking',
        heading: 'Which to pick',
        bullets: [
          'Agency with many sub-accounts, high mailbox count, wants predictable annual cost: Smartlead.',
          'Solo operator, lower volume, wants a lower entry price: Instantly.',
          'You want strong built-in warmup out of the box: Instantly.',
          'You want granular per-mailbox placement reporting: Smartlead.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I run both?',
        answer:
          'Yes, and some agencies do: Instantly for prospecting and Smartlead for high-value client campaigns. This doubles the spend; only go there if the delivery gains cover it.',
      },
      {
        question: 'Will either tool fix a bad list?',
        answer:
          'No. Both will faithfully send a bad list and watch it get flagged. Clean the list first.',
      },
      {
        question: 'Do they handle LinkedIn outreach?',
        answer:
          'Both have introduced multi-channel features that touch LinkedIn, but neither is a full LinkedIn tool. Pair with a dedicated LinkedIn tool if that channel matters to you.',
      },
    ],
    related: [
      { label: 'Cold email stack cost calculator', href: '/calculators/cold-email-stack-cost' },
      { label: 'Smartlead vs Instantly detailed comparison', href: '/compare/instantly-vs-smartlead' },
      { label: 'Best cold outreach tools', href: '/best/cold-outreach-tools-for-b2b-lead-gen' },
    ],
  },
];

export const BLOG_CATEGORIES = Array.from(new Set(posts.map((p) => p.category)));

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const current = getPost(slug);
  if (!current) return [];
  const sameCategory = posts.filter((p) => p.slug !== slug && p.category === current.category);
  const others = posts.filter((p) => p.slug !== slug && p.category !== current.category);
  return [...sameCategory, ...others].slice(0, limit);
}
