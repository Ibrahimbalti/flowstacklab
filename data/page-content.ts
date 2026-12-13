// Long-form content shown near the bottom of each page, keyed by route.
// Keep it specific to the page. Avoid hard-coding prices here (they drift), and
// do not add claims about testing or results that were not actually done.
// Only add `faqs` to routes that have no FAQ section of their own.

export interface PageContent {
  sections: {
    heading: string;
    paragraphs?: string[];
    points?: string[];
    /** Optional link for each point, in the same order. */
    pointLinks?: string[];
  }[];
  faqs?: { question: string; answer: string }[];
}

export const PAGE_CONTENT: Record<string, PageContent> = {
  '/about': {
    sections: [
      {
        heading: 'What you will find on FlowStackLab',
        points: [
          'Three cost calculators: n8n vs Make pricing, AI voice agent cost and cold email stack cost.',
          'Head-to-head comparisons: workflow automation, VPS hosting, cold email and agency CRM.',
          'Ranked stack guides: options ordered by what each one is best for.',
          'Free workflow templates: n8n and Make.com files you can download as JSON.',
        ],
        pointLinks: ['/calculators', '/compare', '/best', '/templates'],
      },
      {
        heading: 'Who this site is for',
        paragraphs: [
          'It is written for people who pay the automation bill or have to explain it: agency owners, freelancers, founders and small operations teams. If you are choosing between a managed service and running your own server, or pricing a project for a client, the calculators give you a starting figure to work from.',
        ],
      },
      {
        heading: 'Where the numbers come from',
        paragraphs: [
          'Calculators and tables are built on published vendor plans and on how each vendor counts usage: runs, operations, tasks, voice minutes, emails or server size. Where a figure rests on an assumption, such as mailbox price or sends per mailbox per day, the assumption is what drives the result, so change the inputs to match your case.',
          'Vendors change prices and limits without notice. Estimates leave out taxes, currency conversion and some usage fees. Check the official pricing page before you buy, and treat this site as a way to narrow the choice, not as a quote.',
        ],
      },
      {
        heading: 'What we will not do',
        points: [
          'Sell rankings or verdicts to vendors.',
          'Hide a cheaper option because it pays no commission.',
          'Sell software, take payments or act as a vendor’s support desk.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How does FlowStackLab make money?',
        answer:
          'Some outbound links are affiliate links. If you sign up through one, the site may earn a commission at no extra cost to you. The affiliate disclosure page explains this.',
      },
      {
        question: 'Is FlowStackLab connected to n8n, Make or the other vendors?',
        answer:
          'No. It is an independent site. Product names and trademarks belong to their owners.',
      },
      {
        question: 'I found a wrong price. What should I do?',
        answer:
          'Please report it through the GitHub profile linked on this page, with the vendor’s current pricing page so it can be checked.',
      },
    ],
  },
  '/calculators': {
    sections: [
      {
        heading: 'Which calculator should you use?',
        paragraphs: [
          'Start with the bill that is hurting or the project you are about to price. Each calculator answers one question and uses its own inputs.',
        ],
        points: [
          'n8n vs Make pricing: you run multi-step automations and want to know how step count changes the bill.',
          'AI voice agent cost: you are planning a phone or WhatsApp voice bot and need a monthly figure for voice and automation.',
          'Cold email stack cost: you are planning outbound and need the sending tool plus mailboxes and domains.',
        ],
        pointLinks: [
          '/calculators/n8n-vs-make-pricing',
          '/calculators/ai-voice-agent-cost',
          '/calculators/cold-email-stack-cost',
        ],
      },
      {
        heading: 'Why the headline price is rarely the real price',
        paragraphs: [
          'Automation vendors count usage in different units. One charges per completed workflow run, another per step inside the run, and self-hosting replaces both with a server bill. A plan that looks cheapest on a pricing page can become the most expensive once a workflow has ten steps and runs every few minutes.',
          'The calculators convert your volume into each vendor’s own unit before comparing. Treat the results as planning estimates and confirm the current plan on the vendor’s site before you buy.',
        ],
      },
      {
        heading: 'What to gather before you calculate',
        points: [
          'How many times your workflow runs in a normal month, including scheduled checks that find nothing to do.',
          'How many steps or modules run each time, counting loops once per item.',
          'For voice bots, the total minutes of speech you expect, not the number of calls.',
          'For cold email, how many messages you plan to send and from how many mailboxes.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are the calculators free to use?',
        answer: 'Yes. They run in your browser and need no account or email address.',
      },
      {
        question: 'Do the estimates include taxes and add-ons?',
        answer:
          'No. Taxes, currency conversion, annual-billing discounts and optional add-ons are not included, so your invoice can differ.',
      },
    ],
  },
  '/templates': {
    sections: [
      {
        heading: 'Which template should you start with?',
        points: [
          'Appointment reminders: use the n8n WhatsApp template if you take bookings and want to remind clients the day before.',
          'Inbound lead scoring: use the Make.com blueprint if leads arrive from a form and someone sorts them by hand today.',
        ],
        pointLinks: [
          '/templates/whatsapp-appointment-reminder-n8n',
          '/templates/ai-lead-qualification-make-blueprint',
        ],
      },
      {
        heading: 'How to use a workflow template',
        points: [
          'Download or copy the JSON from the template page.',
          'In n8n, create a workflow and import the file. In Make.com, create a scenario and import the blueprint.',
          'Add your own credentials for each connected service. Templates never ship with API keys.',
          'Run it once with test data and read the output of every step.',
          'Turn on the schedule or webhook only after the test run behaves as you expect.',
        ],
      },
      {
        heading: 'Before you put a template into production',
        paragraphs: [
          'A template is a starting point. Add an error path so a failed message or API call tells someone instead of disappearing. Check how your workflow behaves if it runs twice on the same record, because retries happen.',
          'If the workflow touches customer data, confirm you have permission to message those people and that you store no more than you need.',
        ],
      },
      {
        heading: 'What each template page gives you',
        points: [
          'The JSON file: download it or copy it, and read every line before you import it.',
          'The workflow map: each step in order, so you know what the file does before running it.',
          'Setup steps: where to import the file and which accounts and keys to connect.',
          'Required tools: the services the workflow talks to, some of which charge for use.',
        ],
      },
      {
        heading: 'What it costs to run a free template',
        paragraphs: [
          'The file is free. Running it is usually not. The reminder workflow needs somewhere to run n8n and pays Meta for business-initiated messages. The lead blueprint uses Make operations, OpenAI usage, and your outreach and CRM plans.',
          'Estimate the monthly volume first, then price the automation part with the calculators before you switch a workflow on.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I need to pay to use these templates?',
        answer:
          'The JSON files are free. The services they connect to, such as hosting, messaging or AI models, may charge you.',
      },
      {
        question: 'Can I use a template for client work?',
        answer:
          'Yes, you can adapt the workflow. Check the licence terms of the platform you run it on, especially if you host n8n for other people.',
      },
    ],
  },
  '/compare': {
    sections: [
      {
        heading: 'How to read a head-to-head comparison',
        paragraphs: [
          'A comparison is most useful when you already know your own constraint. Decide whether cost at volume, setup time, control over data or client handover matters most, then read the rows that affect it.',
        ],
        points: [
          'Billing unit: what exactly is counted, and what happens when you pass the limit.',
          'Lock-in: whether you can export your work and run it somewhere else.',
          'Who maintains it: you, a teammate, a client or the vendor.',
          'Fit: whether the two or three apps you cannot work without are supported.',
        ],
      },
      {
        heading: 'Categories covered',
        paragraphs: [
          'The comparisons span workflow automation, VPS hosting for self-hosted tools, cold email sending and agency CRM. They are linked: the hosting comparison matters if you choose to self-host n8n, and the sending tools feed leads into a CRM.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do vendors pay to win a comparison?',
        answer:
          'Vendors cannot buy a ranking or verdict. Some links earn a commission, which is explained on the affiliate disclosure page.',
      },
      {
        question: 'How current are the prices?',
        answer:
          'Each comparison shows the month it was last updated. Vendors change plans without notice, so check the official pricing page before subscribing.',
      },
    ],
  },
  '/best': {
    sections: [
      {
        heading: 'How to pick the right guide',
        points: [
          'Self-hosting n8n: start with the VPS guide.',
          'Phone or WhatsApp voice bots: read the voice API guide, then price it with the voice calculator.',
          'Running a small agency: the under-$50 stack guide shows how the pieces fit together.',
          'B2B outbound: the cold outreach guide covers sending, qualification and follow-up.',
        ],
        pointLinks: [
          '/best/vps-to-self-host-n8n',
          '/best/ai-voice-apis-for-whatsapp-and-phone-bots',
          '/best/automation-stack-for-small-agencies',
          '/best/cold-outreach-tools-for-b2b-lead-gen',
        ],
      },
      {
        heading: 'Best depends on your situation',
        paragraphs: [
          'A ranked list is a shortcut, not a verdict on your case. Each pick states what it is best for. If your need is different, the second or third option may suit you better than the first.',
          'Before committing to a yearly plan, use a monthly plan or free tier to run one real workflow from start to finish.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I build one of these stacks without coding?',
        answer:
          'Parts of them, yes. Make.com is visual and needs little technical skill. Self-hosting on a VPS needs comfort with a terminal, updates and backups.',
      },
      {
        question: 'Which should I set up first?',
        answer:
          'Start with the automation platform, because hosting, voice and outreach tools all connect through it.',
      },
    ],
  },
  '/calculators/n8n-vs-make-pricing': {
    sections: [
      {
        heading: 'How this calculator works',
        paragraphs: [
          'You enter monthly workflow runs and average steps per run. For Make, the calculator multiplies the two to get operations. For n8n Cloud it uses runs only, because n8n counts one execution however many steps it has. For self-hosted n8n it picks a VPS size from your run volume.',
          'For example, 10,000 runs of an 8-step workflow is 80,000 operations on Make but 10,000 executions on n8n.',
        ],
      },
      {
        heading: 'How to estimate your own numbers',
        points: [
          'Open your current tool’s usage page and take last month’s total as the baseline.',
          'Count scheduled triggers. A check every five minutes runs about 8,600 times in 30 days.',
          'Count loops by item. Processing 50 rows through 3 steps is far more than 3 steps.',
          'Leave headroom for retries, testing and growth.',
        ],
      },
      {
        heading: 'Costs the estimate leaves out',
        paragraphs: [
          'Self-hosting is not only the server. Plan time for updates, backups, monitoring and fixing things when they break. AI model usage, messaging fees and paid third-party APIs are billed separately on every platform. Plan prices here are estimates, so confirm the current tiers before deciding.',
        ],
      },
    ],
  },
  '/calculators/ai-voice-agent-cost': {
    sections: [
      {
        heading: 'What this calculator includes and excludes',
        paragraphs: [
          'The total covers two things: an ElevenLabs plan sized to your voice minutes, and the automation layer (self-hosted n8n, n8n Cloud or Make) sized to your tasks.',
          'It does not include the language model, speech-to-text, phone numbers, call minutes from a telephony provider or WhatsApp fees. A live voice agent usually needs several of these, so your full cost per minute will be higher than the figure shown.',
        ],
      },
      {
        heading: 'The parts of a voice agent',
        points: [
          'Telephony or WhatsApp: carries the call or message.',
          'Speech-to-text: turns the caller’s words into text.',
          'Language model: decides what to say.',
          'Text-to-speech: speaks the reply.',
          'Automation: looks up records, books appointments and writes the call summary.',
        ],
      },
      {
        heading: 'Ways to keep the bill under control',
        points: [
          'Keep replies short. Spoken minutes are the main variable cost.',
          'Set a maximum call length and hand difficult calls to a person.',
          'Cache fixed lines such as greetings where your provider allows it.',
          'Review a sample of real calls before scaling up.',
        ],
      },
    ],
  },
  '/calculators/cold-email-stack-cost': {
    sections: [
      {
        heading: 'How the total is built',
        paragraphs: [
          'The calculator adds a sending-tool plan, chosen from your monthly email volume, to mailbox infrastructure. It assumes about $3.50 per mailbox per month and three mailboxes per secondary domain, with a small monthly allowance per domain.',
        ],
      },
      {
        heading: 'Check your mailbox count against daily volume',
        paragraphs: [
          'You choose the number of mailboxes, so check that it can carry your volume safely. Sending guidance commonly suggests roughly 25 to 30 cold emails per mailbox per day. At 30 a day over 22 working days, one mailbox sends about 660 a month, so 10,000 emails needs about 16 mailboxes. The preset buttons are sized this way. If you lower the mailbox slider, the total drops but each mailbox has to send more than is advisable.',
        ],
      },
      {
        heading: 'Deliverability basics',
        points: [
          'Set up SPF, DKIM and DMARC on every sending domain.',
          'Warm new mailboxes for a few weeks before sending at volume.',
          'Send from secondary domains, not the domain your business depends on.',
          'Verify addresses first and stop sending to any that bounce.',
          'Include a clear way to opt out, and follow the email and privacy laws that apply to your recipients.',
        ],
      },
    ],
  },
  '/compare/n8n-vs-make': {
    sections: [
      {
        heading: 'A quick way to decide',
        points: [
          'Choose n8n if workflows have many steps or loops, you want to self-host, or you need custom code.',
          'Choose Make if a non-technical team will build and maintain the scenarios and your apps have ready-made modules.',
          'Using both is reasonable: simple client-facing scenarios in one, heavy background jobs in the other.',
        ],
      },
      {
        heading: 'Moving a workflow from Make to n8n',
        paragraphs: [
          'There is no one-click converter, so rebuild one workflow at a time. Start with the one that uses the most operations. Run both side by side on test data, compare the outputs, then switch off the old scenario. Keep note of error handling and filters, which are easy to miss.',
        ],
      },
    ],
  },
  '/compare/n8n-cloud-vs-self-hosted-vps': {
    sections: [
      {
        heading: 'What you take on when you self-host',
        points: [
          'Server updates and n8n version upgrades.',
          'HTTPS certificates, firewall rules and access control.',
          'Database backups, and a tested way to restore them.',
          'Keeping the encryption key safe: without it, saved credentials cannot be read.',
          'Alerts when workflows fail or the server goes down.',
        ],
      },
      {
        heading: 'Who each option suits',
        paragraphs: [
          'Cloud suits people who would rather pay than maintain a server, and teams with nobody to respond when it goes down. Self-hosting suits people who are comfortable on a Linux command line and have enough volume for the saving to be worth the time.',
        ],
      },
    ],
  },
  '/compare/make-vs-zapier-for-agencies': {
    sections: [
      {
        heading: 'Questions to settle for each client',
        points: [
          'Who owns the account and pays the bill: you or the client?',
          'Will the client edit the automation after handover?',
          'Does the client depend on an app that only one platform supports?',
          'What happens to the automations if the contract ends?',
        ],
      },
      {
        heading: 'Estimating a fair comparison',
        paragraphs: [
          'Price one real client workflow on both, counting every step and filter the way each vendor counts them. A comparison based only on plan prices can mislead, because tasks and operations are not the same unit.',
        ],
      },
    ],
  },
  '/compare/instantly-vs-smartlead': {
    sections: [
      {
        heading: 'What to check during a trial',
        points: [
          'How quickly you can connect mailboxes and start warmup.',
          'Whether replies from every mailbox are easy to handle in one place.',
          'How client workspaces and permissions work, if you run an agency.',
          'Whether the API or webhooks send the events your automation needs.',
        ],
      },
      {
        heading: 'The tool is only part of deliverability',
        paragraphs: [
          'Domain authentication, list quality, sending volume and message relevance affect inbox placement whichever platform you use. Fix these before blaming or switching the sender.',
        ],
      },
    ],
  },
  '/compare/hostinger-vps-vs-digitalocean-for-n8n': {
    sections: [
      {
        heading: 'How to size a server for n8n',
        paragraphs: [
          'Memory is usually the first limit. Large files, big datasets and many workflows running at once all need more of it. Start with a modest plan, watch memory use during your busiest hour and upgrade when you have evidence.',
        ],
        points: [
          'Choose a region close to your users and the APIs you call.',
          'Check the renewal price and billing term, not only the introductory price.',
          'Count the cost of backups or snapshots if they are extra.',
        ],
      },
    ],
  },
  '/compare/gohighlevel-vs-hubspot-for-agencies': {
    sections: [
      {
        heading: 'Start from your business model',
        points: [
          'Reselling a CRM and marketing setup to many local clients points towards GoHighLevel.',
          'Running long B2B sales cycles with detailed reporting points towards HubSpot.',
          'A single small team can begin with a free CRM and revisit later.',
        ],
      },
      {
        heading: 'Plan the move before you commit',
        paragraphs: [
          'Changing CRM is slow. Test a contact import, rebuild one pipeline and one follow-up sequence, and check what you can export again. Include SMS, email and telephony usage charges in your estimate as well as the subscription.',
        ],
      },
    ],
  },
  '/best/vps-to-self-host-n8n': {
    sections: [
      {
        heading: 'Security checklist for a new n8n server',
        points: [
          'Use SSH keys and turn off password login.',
          'Allow only the ports you need through the firewall.',
          'Serve n8n over HTTPS on your own domain.',
          'Turn on two-factor authentication for the owner account.',
          'Back up the database and encryption key somewhere off the server.',
        ],
      },
      {
        heading: 'When to upgrade',
        paragraphs: [
          'Upgrade when executions queue up, the editor feels slow or the server runs out of memory. At higher volumes, n8n’s queue mode spreads work across worker processes.',
        ],
      },
    ],
  },
  '/best/ai-voice-apis-for-whatsapp-and-phone-bots': {
    sections: [
      {
        heading: 'How to test a voice API',
        points: [
          'Use your own script, including names, addresses, numbers and prices.',
          'Test every language and accent your callers use.',
          'Measure the delay over a real phone line, not only in the web demo.',
          'Check what happens when the caller interrupts.',
        ],
      },
      {
        heading: 'Consent and honesty',
        paragraphs: [
          'Tell callers they are speaking with an automated assistant, ask before recording and offer a way to reach a person. Rules on automated calls and voice cloning differ between countries, so check yours before launch.',
        ],
      },
    ],
  },
  '/best/automation-stack-for-small-agencies': {
    sections: [
      {
        heading: 'A sensible order to build it',
        points: [
          'Pick one repeated task that costs your team hours each week.',
          'Automate it on one platform and run it for two weeks.',
          'Add error alerts and write down how it works.',
          'Only then add voice, outreach or CRM tools.',
        ],
      },
      {
        heading: 'Keeping the budget honest',
        paragraphs: [
          'Usage-based items such as AI model calls, voice minutes and messages can grow faster than subscriptions. Set spending limits where a provider offers them and review usage monthly. If you bill clients, decide who pays for usage before the work starts.',
        ],
      },
    ],
  },
  '/best/cold-outreach-tools-for-b2b-lead-gen': {
    sections: [
      {
        heading: 'Before you send the first email',
        points: [
          'Write down exactly who you are targeting and why they would care.',
          'Set up secondary domains with SPF, DKIM and DMARC, then warm the mailboxes.',
          'Verify your list and remove risky addresses.',
          'Keep messages short, honest and easy to opt out of.',
        ],
      },
      {
        heading: 'What to measure',
        paragraphs: [
          'Track bounces, spam complaints, positive replies and meetings booked. Open rates are unreliable because many mail apps load images automatically. If bounces or complaints rise, pause and fix the list before sending more.',
        ],
      },
    ],
  },
  '/templates/whatsapp-appointment-reminder-n8n': {
    sections: [
      {
        heading: 'How duplicate reminders are prevented',
        paragraphs: [
          'After WhatsApp accepts a message, the workflow remembers that booking by its id (or phone number) and start time, so later hourly runs skip it. A rejected message is tried again on the next run, and a rescheduled booking gets a new reminder.',
          'n8n keeps this list only while the workflow is active and running on its schedule. Manual test runs do not save it. If you import the workflow again or copy it, the list starts empty.',
        ],
      },
      {
        heading: 'Check these before going live',
        points: [
          'Customers have agreed to receive WhatsApp messages from you.',
          'Reminders sent outside an open conversation use a message template approved by Meta.',
          'Phone numbers include the country code.',
          'The time zone of your booking system matches the one n8n uses.',
          'A booking cannot receive the same reminder twice.',
        ],
      },
      {
        heading: 'Ideas for extending the workflow',
        points: [
          'Let customers confirm or reschedule by replying.',
          'Send a second reminder a few hours before the appointment.',
          'Alert your team when a message fails to deliver.',
        ],
      },
      {
        heading: 'What you need before you start',
        points: [
          'A bookings address: an HTTP endpoint that returns appointments with startTime, phone, clientName and displayTime. Set it as BOOKING_API_URL.',
          'A Meta message template: approved under the name appointment_reminder_24h, language en_US, with two body fields for the client name and the time.',
          'WhatsApp access: your phone number ID and access token, set as WHATSAPP_PHONE_ID and WHATSAPP_TOKEN.',
          'n8n: self-hosted or Cloud. If it denies access to environment variables, move these values into n8n credentials or variables.',
        ],
      },
      {
        heading: 'If something does not work',
        points: [
          'Nothing is sent: check that startTime is a readable date and falls within the next 24 hours.',
          'Meta rejects the request: the template name, language code and number of fields must match the approved template.',
          'Wrong recipient format: the workflow only strips symbols and spaces, so numbers must already include the country code.',
          'A message failed: open the last step of that run to see the response. Accepted does not mean delivered, so use WhatsApp status webhooks if you need proof of delivery.',
        ],
      },
    ],
  },
  '/templates/ai-lead-qualification-make-blueprint': {
    sections: [
      {
        heading: 'Get better lead scores',
        paragraphs: [
          'The model can only score what you describe. Write your ideal customer in concrete terms: industry, company size, role, problem and disqualifiers. Then score twenty past leads whose outcome you know and compare. Adjust the prompt and the score threshold until the results make sense.',
        ],
      },
      {
        heading: 'Handle mistakes safely',
        points: [
          'Send borderline scores to a person instead of a sequence.',
          'Store the model’s reason with each score so you can audit it.',
          'Do not send sensitive personal data to the model.',
          'Add a fallback for when the response is not valid JSON.',
        ],
      },
      {
        heading: 'What you need before you start',
        points: [
          'A lead form: it should post name, email, company, website and notes to the webhook.',
          'An OpenAI API key: used by the second module to score each lead. Usage is billed by OpenAI.',
          'An Instantly.ai campaign: the API key and campaign ID for leads scoring 70 or more.',
          'A HubSpot private app token: for leads scoring below 70, which are saved as contacts.',
        ],
      },
      {
        heading: 'If something does not work',
        points: [
          'A module does not import: add an HTTP module by hand and copy its URL, headers and body from the JSON.',
          'The AI request fails on some leads: quotes or line breaks in form text can break the request body, so clean or escape those fields first.',
          'HubSpot returns an error: the contact may already exist. Search by email before creating it.',
          'Scores look random: describe your ideal customer in the system prompt, which only says to score ICP fit until you do.',
        ],
      },
    ],
  },
};
