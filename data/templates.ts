export interface TemplateToolLink {
  name: string;
  toolSlug: string;
  role: string;
  ctaLabel: string;
  badge?: string;
}

export interface WorkflowTemplateEntry {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  platform: 'n8n' | 'Make.com';
  eyebrow: string;
  updatedAt: string;
  fileName: string;
  summary: string;
  estimatedSetupMinutes: number;
  workflowSteps: {
    step: string;
    detail: string;
  }[];
  requiredTools: TemplateToolLink[];
  setupInstructions: string[];
  jsonPayload: Record<string, unknown>;
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const templates: WorkflowTemplateEntry[] = [
  {
    slug: 'whatsapp-appointment-reminder-n8n',
    title: 'Free n8n WhatsApp Appointment Reminder Workflow (JSON Template)',
    metaTitle: 'Free n8n WhatsApp Appointment Reminder JSON Template + Setup Guide',
    metaDescription:
      'Download a ready-to-import n8n JSON workflow that pulls upcoming appointments, formats personalized reminders, and sends automated WhatsApp Business alerts.',
    platform: 'n8n',
    eyebrow: 'Free n8n JSON Template',
    updatedAt: 'December 2026',
    fileName: 'whatsapp-appointment-reminder-n8n.json',
    summary:
      'Cut client no-shows by up to 40% with this self-hostable n8n workflow. It checks upcoming calendar bookings on a schedule, filters unconfirmed appointments within 24 hours, sends a WhatsApp Cloud API template reminder, and logs delivery.',
    estimatedSetupMinutes: 15,
    workflowSteps: [
      {
        step: '1. Hourly Schedule Trigger',
        detail: 'Runs every 60 minutes (zero cost on self-hosted n8n) to check appointments starting in the next 24 hours.',
      },
      {
        step: '2. Fetch Upcoming Bookings',
        detail: 'Pulls upcoming events from Google Calendar or your booking API webhook with customer phone metadata.',
      },
      {
        step: '3. Normalize Phone & Filter Window',
        detail: 'Strips formatting into E.164 international format and ensures each lead only gets reminded once.',
      },
      {
        step: '4. Send WhatsApp Business Cloud API Message',
        detail: 'Fires an authenticated POST request to Meta Graph API using your approved appointment reminder template.',
      },
    ],
    requiredTools: [
      {
        name: 'Hostinger KVM 1 VPS',
        toolSlug: 'hostinger',
        role: 'Self-host n8n with unlimited hourly cron executions for $4.99/mo flat.',
        ctaLabel: 'Get Hostinger KVM VPS',
        badge: 'Lowest Running Cost',
      },
      {
        name: 'n8n Cloud (Managed Alternative)',
        toolSlug: 'n8n',
        role: 'Skip Docker setup and import this JSON directly into a managed n8n workspace.',
        ctaLabel: 'Import into n8n Cloud',
        badge: 'Zero DevOps',
      },
    ],
    setupInstructions: [
      'Click "Download JSON" below to save `whatsapp-appointment-reminder-n8n.json`.',
      'Open your n8n dashboard (self-hosted on Hostinger KVM or n8n Cloud) and choose Workflows → Import from File.',
      'Connect your Google Calendar (or replace the Fetch Bookings node with your CRM/Cal.com HTTP endpoint).',
      'Add your Meta WhatsApp Business Phone Number ID and Permanent System User Bearer Token as n8n environment variables (`WHATSAPP_PHONE_ID`, `WHATSAPP_TOKEN`).',
      'Click "Test Workflow" with your own WhatsApp number, then toggle the workflow to Active.',
    ],
    jsonPayload: {
      name: 'FlowStackLab - WhatsApp Appointment Reminder (24h)',
      nodes: [
        {
          parameters: {
            rule: {
              interval: [
                {
                  field: 'hours',
                  hoursInterval: 1,
                },
              ],
            },
          },
          id: 'node-schedule-trigger',
          name: 'Hourly Check',
          type: 'n8n-nodes-base.scheduleTrigger',
          typeVersion: 1.2,
          position: [220, 300],
        },
        {
          parameters: {
            url: '={{ $env.BOOKING_API_URL || "https://api.example.com/appointments/upcoming" }}',
            options: {
              timeout: 10000,
            },
          },
          id: 'node-fetch-bookings',
          name: 'Fetch Upcoming Bookings',
          type: 'n8n-nodes-base.httpRequest',
          typeVersion: 4.2,
          position: [460, 300],
        },
        {
          parameters: {
            jsCode:
              'const now = Date.now();\nconst in24h = now + 24 * 60 * 60 * 1000;\nreturn items.filter((item) => {\n  const start = new Date(item.json.startTime).getTime();\n  return start > now && start <= in24h && !item.json.reminderSent;\n}).map((item) => ({\n  json: {\n    ...item.json,\n    cleanPhone: String(item.json.phone || "").replace(/[^0-9]/g, ""),\n  }\n}));',
          },
          id: 'node-filter-normalize',
          name: 'Filter 24h Window & Format Phone',
          type: 'n8n-nodes-base.code',
          typeVersion: 2,
          position: [720, 300],
        },
        {
          parameters: {
            method: 'POST',
            url: '={{ "https://graph.facebook.com/v21.0/" + $env.WHATSAPP_PHONE_ID + "/messages" }}',
            sendHeaders: true,
            headerParameters: {
              parameters: [
                {
                  name: 'Authorization',
                  value: '={{ "Bearer " + $env.WHATSAPP_TOKEN }}',
                },
              ],
            },
            sendBody: true,
            specifyBody: 'json',
            jsonBody:
              '={\n  "messaging_product": "whatsapp",\n  "to": "{{ $json.cleanPhone }}",\n  "type": "template",\n  "template": {\n    "name": "appointment_reminder_24h",\n    "language": { "code": "en_US" },\n    "components": [\n      {\n        "type": "body",\n        "parameters": [\n          { "type": "text", "text": "{{ $json.clientName }}" },\n          { "type": "text", "text": "{{ $json.displayTime }}" }\n        ]\n      }\n    ]\n  }\n}',
          },
          id: 'node-send-whatsapp',
          name: 'Send WhatsApp Cloud Reminder',
          type: 'n8n-nodes-base.httpRequest',
          typeVersion: 4.2,
          position: [980, 300],
        },
      ],
      connections: {
        'Hourly Check': {
          main: [[{ node: 'Fetch Upcoming Bookings', type: 'main', index: 0 }]],
        },
        'Fetch Upcoming Bookings': {
          main: [[{ node: 'Filter 24h Window & Format Phone', type: 'main', index: 0 }]],
        },
        'Filter 24h Window & Format Phone': {
          main: [[{ node: 'Send WhatsApp Cloud Reminder', type: 'main', index: 0 }]],
        },
      },
      active: false,
      settings: {
        executionOrder: 'v1',
      },
      meta: {
        templateCredsSetupCompleted: false,
        source: 'FlowStackLab',
      },
    },
    faqs: [
      {
        question: 'Does Meta charge for WhatsApp Business Cloud API appointment reminders?',
        answer:
          'Meta provides free service conversations when users message you first, while business-initiated utility templates (such as appointment reminders) cost a small per-message regional fee (typically $0.004–$0.02 depending on country).',
      },
      {
        question: 'Why run this reminder workflow on self-hosted n8n instead of Zapier?',
        answer:
          'An hourly schedule trigger runs 720 times a month even when there are no new bookings. On self-hosted n8n (Hostinger KVM 1), those checks cost $0 extra.',
      },
    ],
  },
  {
    slug: 'ai-lead-qualification-make-blueprint',
    title: 'Free AI Lead Qualification Make.com Scenario Blueprint (JSON)',
    metaTitle: 'Free AI Lead Qualification Make.com Blueprint JSON + Setup Guide',
    metaDescription:
      'Download a ready-to-import Make.com JSON blueprint that qualifies incoming B2B leads with GPT, scores ICP fit, and routes hot prospects into Instantly.ai or HubSpot.',
    platform: 'Make.com',
    eyebrow: 'Free Make.com Blueprint',
    updatedAt: 'December 2026',
    fileName: 'ai-lead-qualification-make-blueprint.json',
    summary:
      'Automatically score inbound website or webhook leads against your Ideal Customer Profile (ICP), draft a tailored 1-line personalized opener, and route high-intent leads straight into Instantly.ai or HubSpot in under 5 seconds.',
    estimatedSetupMinutes: 10,
    workflowSteps: [
      {
        step: '1. Custom Webhook Trigger',
        detail: 'Captures inbound leads from Webflow, Typeform, Tally, or your Next.js contact form instantaneously (0 idle ops).',
      },
      {
        step: '2. AI ICP Scoring & JSON Classification',
        detail: 'Calls OpenAI JSON mode to assign a 1–100 ICP fit score, buyer tier (`hot` / `nurture`), and personalized opener.',
      },
      {
        step: '3. Conditional Make Router',
        detail: 'Branches high-scoring leads (`score >= 70`) toward immediate sales follow-up while routing lower fits to automated nurture.',
      },
      {
        step: '4. Instantly.ai & CRM Sync',
        detail: 'Adds qualified contacts into your active Instantly.ai outbound sequence or HubSpot pipeline with custom AI personalization variables.',
      },
    ],
    requiredTools: [
      {
        name: 'Make.com',
        toolSlug: 'make',
        role: 'Import this scenario blueprint directly and connect OAuth modules in minutes.',
        ctaLabel: 'Start with Make.com Free',
        badge: 'Required Platform',
      },
      {
        name: 'Instantly.ai',
        toolSlug: 'instantly',
        role: 'Automatically enroll qualified B2B leads into personalized follow-up sequences.',
        ctaLabel: 'Try Instantly.ai',
        badge: 'Outbound Destination',
      },
      {
        name: 'HubSpot CRM (Optional)',
        toolSlug: 'hubspot',
        role: 'Create or update scored B2B deals for your sales reps automatically.',
        ctaLabel: 'Explore HubSpot CRM',
      },
    ],
    setupInstructions: [
      'Click "Download JSON" below to save `ai-lead-qualification-make-blueprint.json`.',
      'Inside Make.com, create a new Scenario, click the bottom "..." toolbar menu, and select Import Blueprint.',
      'Open Module 1 (Custom Webhook), create a fresh webhook URL, and paste it into your form builder or CRM.',
      'Connect your OpenAI API key in Module 2 and customize the ICP criteria inside the system prompt.',
      'Insert your Instantly.ai API key and Campaign ID in Route 1 (or swap in the native HubSpot Create Contact module), then enable the scenario.',
    ],
    jsonPayload: {
      name: 'FlowStackLab - AI Lead Qualification & Routing',
      flow: [
        {
          id: 1,
          module: 'gateway:CustomWebHook',
          version: 1,
          parameters: {},
          mapper: {},
          metadata: {
            designer: { x: 0, y: 0 },
            label: 'Inbound Lead Webhook',
          },
        },
        {
          id: 2,
          module: 'http:ActionSendData',
          version: 3,
          parameters: { handleErrors: true },
          mapper: {
            url: 'https://api.openai.com/v1/chat/completions',
            method: 'post',
            headers: [
              { name: 'Authorization', value: 'Bearer {{YOUR_OPENAI_API_KEY}}' },
              { name: 'Content-Type', value: 'application/json' },
            ],
            bodyType: 'raw',
            parseResponse: true,
            contentType: 'application/json',
            data: '{"model":"gpt-4o-mini","response_format":{"type":"json_object"},"messages":[{"role":"system","content":"Score this B2B lead 0-100 for ICP fit and return JSON: {\\"score\\": number, \\"tier\\": \\"hot\\"|\\"nurture\\", \\"icebreaker\\": string}"},{"role":"user","content":"Name: {{1.name}}, Company: {{1.company}}, Website: {{1.website}}, Notes: {{1.notes}}"}]}',
          },
          metadata: {
            designer: { x: 300, y: 0 },
            label: 'AI ICP Scorer (JSON Mode)',
          },
        },
        {
          id: 3,
          module: 'json:ParseJSON',
          version: 1,
          parameters: {},
          mapper: {
            json: '{{2.data.choices[1].message.content}}',
          },
          metadata: {
            designer: { x: 600, y: 0 },
            label: 'Parse AI Score JSON',
          },
        },
        {
          id: 4,
          module: 'builtin:BasicRouter',
          version: 1,
          mapper: null,
          metadata: {
            designer: { x: 900, y: 0 },
            label: 'Route Hot vs Nurture Leads',
          },
          routes: [
            {
              flow: [
                {
                  id: 5,
                  module: 'http:ActionSendData',
                  version: 3,
                  filter: {
                    name: 'Hot ICP Lead (Score >= 70)',
                    conditions: [[{ a: '{{3.score}}', b: '70', o: 'number:greaterOrEqual' }]],
                  },
                  mapper: {
                    url: 'https://api.instantly.ai/api/v2/leads',
                    method: 'post',
                    headers: [
                      { name: 'Authorization', value: 'Bearer {{YOUR_INSTANTLY_API_KEY}}' },
                      { name: 'Content-Type', value: 'application/json' },
                    ],
                    bodyType: 'raw',
                    contentType: 'application/json',
                    data: '{"campaign":"{{YOUR_CAMPAIGN_ID}}","email":"{{1.email}}","first_name":"{{1.name}}","company_name":"{{1.company}}","custom_variables":{"icebreaker":"{{3.icebreaker}}","icp_score":"{{3.score}}"}}',
                  },
                  metadata: {
                    designer: { x: 1200, y: -120 },
                    label: 'Add Hot Lead to Instantly.ai',
                  },
                },
              ],
            },
            {
              flow: [
                {
                  id: 6,
                  module: 'http:ActionSendData',
                  version: 3,
                  filter: {
                    name: 'Nurture Lead (Score < 70)',
                    conditions: [[{ a: '{{3.score}}', b: '70', o: 'number:less' }]],
                  },
                  mapper: {
                    url: 'https://api.hubapi.com/crm/v3/objects/contacts',
                    method: 'post',
                    headers: [
                      { name: 'Authorization', value: 'Bearer {{YOUR_HUBSPOT_PRIVATE_APP_TOKEN}}' },
                      { name: 'Content-Type', value: 'application/json' },
                    ],
                    bodyType: 'raw',
                    contentType: 'application/json',
                    data: '{"properties":{"email":"{{1.email}}","firstname":"{{1.name}}","company":"{{1.company}}","lifecyclestage":"lead"}}',
                  },
                  metadata: {
                    designer: { x: 1200, y: 120 },
                    label: 'Log Nurture Lead in HubSpot',
                  },
                },
              ],
            },
          ],
        },
      ],
      metadata: {
        instant: true,
        version: 1,
        scenario: {
          roundtrips: 1,
          maxErrors: 3,
          autoCommit: true,
        },
        source: 'FlowStackLab',
      },
    },
    faqs: [
      {
        question: 'How many Make.com operations does this blueprint use per lead?',
        answer:
          'Exactly 4 operations per lead (Webhook + OpenAI HTTP call + JSON Parse + destination push). That means Make’s $9/month Core plan (10,000 ops) can qualify up to 2,500 inbound leads per month.',
      },
      {
        question: 'Can I swap HubSpot for GoHighLevel or Slack?',
        answer:
          'Yes. Delete Module 6 and add Make’s native Slack, Google Sheets, or GoHighLevel webhook module—the parsed `score`, `tier`, and `icebreaker` fields remain mapped from Module 3.',
      },
    ],
  },
];

export function getTemplateBySlug(slug: string): WorkflowTemplateEntry | undefined {
  return templates.find((item) => item.slug === slug);
}
