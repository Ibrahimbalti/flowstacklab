# Complete Setup & Integration Guide: AI Workflow & Automation Referral Hub (Node.js + MySQL on Hostinger KVM 1)

This blueprint walks you step by step from an empty repository to a live, SEO-ready **Software & AI Referral Hub** (no shopping cart) running **Next.js (Node.js) + MySQL 8** on a **Hostinger KVM 1 VPS**—including the MySQL schema, server-side third-party affiliate link tracking (`/go/[slug]`), conversion webhook handling, Ubuntu VPS deployment commands, Pakistan-ready payout setup, and your first 15 pages.

## 1. System Architecture & Recommended Stack

Using **Node.js (Next.js) + MySQL 8** directly on your Hostinger KVM 1 VPS keeps everything self-hosted with zero external database fees, zero free-tier pausing, and sub-millisecond local database queries (`127.0.0.1`).

| Layer | Recommended Tool | Why It Fits | 
| ----- | ----- | ----- | 
| **Frontend & Backend** | Next.js (App Router) + Node.js + TypeScript + Tailwind CSS | Fast SSR/ISR for SEO plus built-in API routes for `/go/[slug]` redirects and webhooks | 
| **Database** | MySQL 8 (self-hosted on KVM 1) + `mysql2` | Stores tools, affiliate URLs, click logs, and conversion postbacks locally with zero latency | 
| **Server & Process Manager** | [Hostinger KVM 1](https://www.hostinger.com/support/6976044-parameters-and-limits-of-hosting-plans-in-hostinger/) (1 vCPU, 4 GB RAM, 50 GB NVMe, 4 TB bandwidth) + PM2 + Nginx | Plenty of headroom for Node.js + MySQL + Nginx without heavy control panels like cPanel | 
| **SSL & Analytics** | Let's Encrypt (Certbot) + Google Search Console + GA4 / Plausible | Free automatic HTTPS and outbound affiliate click tracking | 
| **Payout Routing (Pakistan)** | Payoneer (USD/EUR receiving bank account) + Pakistani bank | Receives monthly USD affiliate payouts from [PartnerStack](https://partnerstack.com/), [impact.com](https://impact.com/partners/affiliate-partners/), and direct programs | 

## 2. Project Folder Structure

```
ai-automation-hub/
├── app/
│   ├── layout.tsx                      # Global header, footer, FTC disclosure link
│   ├── page.tsx                        # Homepage: featured calculators + top comparisons
│   ├── calculators/
│   │   └── [slug]/page.tsx             # Interactive cost calculators (e.g., n8n vs Make)
│   ├── compare/
│   │   └── [slug]/page.tsx             # Head-to-head pages (e.g., n8n-vs-make)
│   ├── best/
│   │   └── [slug]/page.tsx             # Use-case lists (e.g., best-vps-for-n8n)
│   ├── templates/
│   │   └── [slug]/page.tsx             # Free JSON automation templates with tool links
│   ├── go/
│   │   └── [slug]/route.ts             # Server-side affiliate redirect + MySQL click logger
│   ├── api/
│   │   └── webhooks/
│   │       └── conversions/route.ts    # Optional S2S postback receiver for networks
│   ├── affiliate-disclosure/page.tsx   # Required FTC & partner compliance page
│   ├── privacy-policy/page.tsx         # Required for affiliate network approval
│   └── sitemap.ts                      # Auto-generated XML sitemap for Google
├── components/
│   ├── AffiliateButton.tsx             # Reusable CTA linking to /go/[slug]
│   ├── ComparisonTable.tsx             # Side-by-side specs & pricing table
│   └── AutomationCostCalculator.tsx    # Interactive monthly operations calculator
├── lib/
│   └── db.ts                           # MySQL connection pool (mysql2/promise)
└── public/
    └── robots.txt                      # Disallows crawling /go/ redirect URLs

```

## 3. MySQL 8 Database Schema (Copy-Paste SQL)

Create the database and tables on your Hostinger KVM 1 MySQL server. Storing affiliate URLs in a central `tools` table means whenever a partner updates your tracking link, you update **one row** and every button across your site updates automatically.

```
CREATE DATABASE IF NOT EXISTS affiliate_hub
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE affiliate_hub;

-- 1. Master table of third-party SaaS / AI tools & your affiliate URLs
CREATE TABLE tools (
  id CHAR(36) PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,           -- e.g., 'make', 'n8n', 'elevenlabs', 'hostinger'
  name VARCHAR(150) NOT NULL,                  -- e.g., 'Make.com'
  category VARCHAR(60) NOT NULL,               -- e.g., 'automation', 'ai-voice', 'vps', 'outreach'
  affiliate_network VARCHAR(60) NOT NULL,      -- e.g., 'partnerstack', 'impact', 'direct'
  affiliate_url TEXT NOT NULL,                 -- Your approved third-party tracking URL
  subid_param VARCHAR(50) DEFAULT 'subid',     -- Query param accepted by network for click tracking
  commission_summary VARCHAR(120),             -- e.g., '30% recurring (12 months)'
  starting_price_usd DECIMAL(10,2),
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Every outbound click through /go/[slug]
CREATE TABLE affiliate_clicks (
  id CHAR(36) PRIMARY KEY,
  tool_slug VARCHAR(100) NOT NULL,
  source_page VARCHAR(255),                    -- e.g., '/calculators/n8n-vs-make'
  cta_placement VARCHAR(80),                   -- e.g., 'calculator_winner', 'comparison_table'
  referrer VARCHAR(500),
  country VARCHAR(10),
  user_agent VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_clicks_tool_date (tool_slug, created_at),
  CONSTRAINT fk_clicks_tool FOREIGN KEY (tool_slug)
    REFERENCES tools(slug) ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 3. Optional: S2S conversion postbacks from PartnerStack / Impact / custom networks
CREATE TABLE affiliate_conversions (
  id CHAR(36) PRIMARY KEY,
  click_id CHAR(36),
  tool_slug VARCHAR(100) NOT NULL,
  external_transaction_id VARCHAR(150) NOT NULL UNIQUE,
  commission_usd DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  status VARCHAR(40) NOT NULL DEFAULT 'pending', -- 'pending', 'approved', 'paid', 'reversed'
  raw_payload JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_conversions_click (click_id),
  CONSTRAINT fk_conversions_click FOREIGN KEY (click_id)
    REFERENCES affiliate_clicks(id) ON DELETE SET NULL
) ENGINE=InnoDB;

```

## 4. Environment Variables (`.env.local`)

Install the MySQL driver in your Next.js project (`npm install mysql2`), then configure `.env.local`:

```
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
MYSQL_HOST=127.0.0.1
MYSQL_PORT=3306
MYSQL_USER=affiliate_app
MYSQL_PASSWORD=use-a-strong-random-password
MYSQL_DATABASE=affiliate_hub
CONVERSION_WEBHOOK_SECRET=generate-a-long-random-hex-secret

```

## 5. Integrating Third-Party Affiliate Links (Node.js + MySQL Code)

### A. MySQL Connection Pool (`lib/db.ts`)

Using a cached global pool prevents opening too many connections during Next.js hot reloads or concurrent requests.

```
import mysql from 'mysql2/promise';

const globalForMysql = globalThis as unknown as {
  mysqlPool?: mysql.Pool;
};

export const db =
  globalForMysql.mysqlPool ??
  mysql.createPool({
    host: process.env.MYSQL_HOST || '127.0.0.1',
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });

if (process.env.NODE_ENV !== 'production') {
  globalForMysql.mysqlPool = db;
}

```

### B. Cloaked Redirect & Click-Tracking Route (`app/go/[slug]/route.ts`)

When a visitor clicks `https://yourdomain.com/go/n8n?from=/calculators/n8n-vs-make&pos=winner`, this route looks up the tool in MySQL, logs the click with a unique `clickId`, appends `clickId` as a `subId` parameter to the third-party link, and redirects (`302`) with `noindex, nofollow`.

```
import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import type { RowDataPacket } from 'mysql2';
import { db } from '@/lib/db';

interface ToolRow extends RowDataPacket {
  slug: string;
  affiliate_url: string;
  subid_param: string | null;
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const searchParams = req.nextUrl.searchParams;
  const sourcePage = searchParams.get('from') || 'unknown';
  const ctaPlacement = searchParams.get('pos') || 'default';

  const [rows] = await db.execute<ToolRow[]>(
    'SELECT slug, affiliate_url, subid_param FROM tools WHERE slug = ? AND is_active = 1 LIMIT 1',
    [slug]
  );

  const tool = rows[0];
  if (!tool) {
    return NextResponse.redirect(new URL('/', req.url), { status: 302 });
  }

  const clickId = crypto.randomUUID();
  const referrer = req.headers.get('referer')?.slice(0, 500) || null;
  const country = req.headers.get('cf-ipcountry') || null;
  const userAgent = req.headers.get('user-agent')?.slice(0, 255) || null;

  await db.execute(
    `INSERT INTO affiliate_clicks (id, tool_slug, source_page, cta_placement, referrer, country, user_agent)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [clickId, tool.slug, sourcePage, ctaPlacement, referrer, country, userAgent]
  );

  const targetUrl = new URL(tool.affiliate_url);
  if (tool.subid_param) {
    targetUrl.searchParams.set(tool.subid_param, clickId);
  }

  const res = NextResponse.redirect(targetUrl.toString(), { status: 302 });
  res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  res.headers.set('Cache-Control', 'no-store');
  return res;
}

```

### C. Reusable Affiliate CTA Button (`components/AffiliateButton.tsx`)

Always include `rel="sponsored nofollow noopener noreferrer"` on affiliate links to comply with Google Search guidelines.

```
import Link from 'next/link';

interface AffiliateButtonProps {
  toolSlug: string;
  label: string;
  sourcePage: string;
  placement?: string;
}

export function AffiliateButton({
  toolSlug,
  label,
  sourcePage,
  placement = 'body',
}: AffiliateButtonProps) {
  const href = `/go/${toolSlug}?from=${encodeURIComponent(sourcePage)}&pos=${encodeURIComponent(placement)}`;

  return (
    <Link
      href={href}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition"
    >
      {label}
    </Link>
  );
}

```

### D. Optional Conversion Webhook Receiver (`app/api/webhooks/conversions/route.ts`)

Configure partner networks that support server-to-server postbacks (such as [impact.com](https://impact.com/partners/affiliate-partners/) or [PartnerStack](https://partnerstack.com/)) to call `https://yourdomain.com/api/webhooks/conversions?secret=YOUR_SECRET`.

```
import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get('secret');
  if (!secret || secret !== process.env.CONVERSION_WEBHOOK_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const id = crypto.randomUUID();
  const clickId = body.subid || body.sub_id || null;
  const toolSlug = String(body.tool_slug || 'unknown');
  const transactionId = String(body.transaction_id || body.id);
  const commissionUsd = Number(body.commission_usd || body.payout || 0);
  const status = String(body.status || 'pending');

  await db.execute(
    `INSERT INTO affiliate_conversions
       (id, click_id, tool_slug, external_transaction_id, commission_usd, status, raw_payload)
     VALUES (?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       commission_usd = VALUES(commission_usd),
       status = VALUES(status),
       raw_payload = VALUES(raw_payload)`,
    [id, clickId, toolSlug, transactionId, commissionUsd, status, JSON.stringify(body)]
  );

  return NextResponse.json({ ok: true });
}

```

### E. Block Search Engines From Indexing Redirects (`public/robots.txt`)

```
User-agent: *
Allow: /
Disallow: /go/
Disallow: /api/

Sitemap: https://yourdomain.com/sitemap.xml

```

## 6. Deploying Node.js + MySQL on Hostinger KVM 1 (Ubuntu 24.04)

Run these commands via SSH on your fresh Hostinger KVM 1 VPS (1 vCPU, 4 GB RAM, 50 GB NVMe). Skip heavy control panels like cPanel so your 4 GB RAM stays fast and clean ([Hostinger VPS Setup Guide](https://www.hostinger.com/tutorials/host-website-on-vps/)).

### Step 1: Add a 2 GB Swap File (Prevents Next.js Build OOM)

```
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab

```

### Step 2: Install Node.js 20 LTS, PM2, MySQL 8, Nginx & Certbot

```
sudo apt update && sudo apt upgrade -y
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs mysql-server nginx certbot python3-certbot-nginx git ufw
sudo npm install -g pm2

```

### Step 3: Secure MySQL & Cap Memory Usage for KVM 1

```
sudo mysql_secure_installation

```

Edit `/etc/mysql/mysql.conf.d/mysqld.cnf` and add under `[mysqld]`:

```
bind-address = 127.0.0.1
innodb_buffer_pool_size = 512M
max_connections = 50

```

Restart MySQL and create your dedicated app user:

```
sudo systemctl restart mysql
sudo mysql -u root -p -e "
  CREATE DATABASE affiliate_hub CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
  CREATE USER 'affiliate_app'@'127.0.0.1' IDENTIFIED BY 'use-a-strong-random-password';
  GRANT SELECT, INSERT, UPDATE, DELETE ON affiliate_hub.* TO 'affiliate_app'@'127.0.0.1';
  FLUSH PRIVILEGES;
"

```

### Step 4: Build & Start Your Next.js App With PM2

```
cd /var/www
git clone https://github.com/YOUR-USERNAME/ai-automation-hub.git
cd ai-automation-hub
# Create .env.local with your MySQL credentials, then:
npm ci
npm run build
pm2 start npm --name "affiliate-hub" -- start
pm2 save
pm2 startup

```

### Step 5: Configure Nginx Reverse Proxy + Free HTTPS

Create `/etc/nginx/sites-available/yourdomain.com`:

```
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}

```

Enable the site, open firewall ports, and issue your free SSL certificate:

```
sudo ln -s /etc/nginx/sites-available/yourdomain.com /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo ufw allow OpenSSH && sudo ufw allow 'Nginx Full' && sudo ufw --force enable
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

```

## 7. Registering & Connecting Third-Party Affiliate Programs (From Pakistan)

**Important rule:** Publish **at least 10–15 real pages** on your live domain before applying to partner networks so affiliate managers approve your site on the first try.

1. **Verify your Payoneer account:** Activate your Payoneer **USD Receiving Bank Account** using your Pakistani CNIC and local bank account.

2. **Join the two core SaaS networks:** Register on [PartnerStack](https://partnerstack.com/) ([payout setup docs](https://support.partnerstack.com/hc/en-us/articles/360009377934-Configuring-payout-providers)) and [impact.com](https://impact.com/partners/affiliate-partners/).

3. **Apply to your starter programs:**

| Tool | Program Link | Verified Commission | Network / Payout Path | 
| ----- | ----- | ----- | ----- | 
| **n8n** | [n8n Partner Program (via PartnerStack)](https://getreditus.com/affiliate-programs/n8n) | 30% recurring (12 months), 90-day cookie ([AffiliatesML](https://affiliatesml.com/programs/n8n/)) | PartnerStack → Payoneer / Bank | 
| **Make.com** | [Make Affiliate Program](https://www.make.com/affiliate) | 35% commission | Direct / Partner Portal | 
| **ElevenLabs** | [ElevenLabs Affiliates](https://elevenlabs.io/affiliates) | Up to 22% recurring (12 months) ([Way2Earning](https://www.way2earning.com/2026/01/elevenlabs-affiliate-program/)) | PartnerStack → Payoneer / Bank | 
| **Hostinger** | [Hostinger Affiliates (Pakistan)](https://www.hostinger.com/pk/affiliates) | At least 40% per eligible sale | Direct Bank / Payoneer | 
| **DigitalOcean** | [DigitalOcean Affiliates](https://www.digitalocean.com/affiliates) | 10% recurring (12 months) | Direct / Impact | 
| **Instantly.ai** | [Instantly Affiliate Program](https://instantly.ai/affiliate) | 20%–35% recurring (up to 40% via [PartnerStack](https://dash.partnerstack.com/application?company=instantly)) | PartnerStack → Payoneer / Bank | 
| **GoHighLevel** | [HighLevel Affiliate Offers](https://www.gohighlevel.com/affiliateoffers) | 40% recurring (\$38.80–$198.80/mo per customer per [AIGoHighLevel](https://aigohighlevel.com/gohighlevel-affiliate-program/)) | Direct Affiliate Portal | 

4. **Insert your approved links into MySQL:**

```
INSERT INTO tools (id, slug, name, category, affiliate_network, affiliate_url, subid_param, commission_summary, starting_price_usd)
VALUES
  (UUID(), 'n8n', 'n8n Cloud', 'automation', 'partnerstack', 'https://YOUR-APPROVED-N8N-LINK', 'ps_partner_key', '30% recurring (12 mos)', 20.00),
  (UUID(), 'make', 'Make.com', 'automation', 'direct', 'https://YOUR-APPROVED-MAKE-LINK', 'subid', '35% commission', 9.00),
  (UUID(), 'elevenlabs', 'ElevenLabs', 'ai-voice', 'partnerstack', 'https://YOUR-APPROVED-ELEVENLABS-LINK', 'ps_partner_key', '22% recurring (12 mos)', 5.00),
  (UUID(), 'hostinger', 'Hostinger VPS', 'vps', 'direct', 'https://YOUR-APPROVED-HOSTINGER-LINK', 'subid', '40%+ per sale', 4.99);

```

## 8. Your First 15 High-Intent Pages to Publish (2-Week MVP Plan)

### Interactive Calculators (3 Pages — Your Main Competitive Edge)

1. `/calculators/n8n-vs-make-pricing` — Monthly operations/executions cost calculator comparing n8n Cloud, Self-Hosted n8n on Hostinger KVM 1, and Make.com.

2. `/calculators/ai-voice-agent-cost` — Monthly cost estimator for AI phone/WhatsApp voice bots using ElevenLabs minutes + automation tasks.

3. `/calculators/cold-email-stack-cost` — Cost per 10,000 outreach emails comparing Instantly.ai vs Smartlead + inbox infrastructure.

### Head-to-Head Comparisons (6 Pages)

4. `/compare/n8n-vs-make` — Workflow limits, self-hosting, webhooks, and pricing breakdown.

5. `/compare/n8n-cloud-vs-self-hosted-vps` — Total cost of ownership + maintenance tradeoffs (links to n8n + Hostinger/DigitalOcean).

6. `/compare/make-vs-zapier-for-agencies` — Why agencies migrate from Zapier to Make.com.

7. `/compare/instantly-vs-smartlead` — Deliverability, unlimited inboxes, and agency pricing breakdown.

8. `/compare/hostinger-vps-vs-digitalocean-for-n8n` — RAM, bandwidth, setup ease, and annual cost comparison.

9. `/compare/gohighlevel-vs-hubspot-for-agencies` — White-label CRM + automation cost comparison.

### High-Intent "Best For" Guides (4 Pages)

10. `/best/vps-to-self-host-n8n` — Ranked VPS tiers under \$10/mo and $25/mo with Docker setup steps.

11. `/best/ai-voice-apis-for-whatsapp-and-phone-bots` — ElevenLabs vs alternatives with latency & pricing.

12. `/best/automation-stack-for-small-agencies` — Complete starter stack under \$50/month.

13. `/best/cold-outreach-tools-for-b2b-lead-gen` — Ranked tools for B2B outbound teams.

### Free Downloadable Workflow Templates (2 Pages)

14. `/templates/whatsapp-appointment-reminder-n8n` — Free JSON workflow download + links to Hostinger VPS & n8n.

15. `/templates/ai-lead-qualification-make-blueprint` — Free Make.com scenario blueprint + links to Make.com & Instantly/HubSpot.

## 9. Launch, Traffic & Compliance Checklist

* **Compliance pages live before applying:** Publish an **Affiliate Disclosure** page and a visible 1-line disclosure at the top of every comparison/calculator page.

* **Technical SEO & Backups:** Submit `sitemap.xml` to Google Search Console, schedule a daily `mysqldump` cron job on your VPS, and add JSON-LD `FAQPage` and `SoftwareApplication` schema to comparison and calculator pages.

* **Fast initial traffic:** Post 45–60 second screen-capture demos of your calculators and free JSON workflows on YouTube Shorts, LinkedIn, and X linking to your calculator/template pages (never raw affiliate links).

* **Pakistan tax & banking hygiene:** Once payouts arrive in Payoneer and your Pakistani bank account, register your NTN with [FBR](https://www.fbr.gov.pk/categ/register-income-tax/51147/30846/%2071149) and consult a local tax advisor regarding [PSEB registration](https://secpportal.com.pk/blog/freelancer-tax-exemption-pseb-025-percent-guide) for foreign IT/digital export remittances.


## 10. Ready-to-Use AI Prompts for Antigravity

Copy and paste these prompts into **Antigravity** in sequence. Start with **Prompt 1** in an empty project folder to scaffold the entire working MVP, then run **Prompt 2** and **Prompt 3** once the base app builds cleanly.

### Prompt 1 — Scaffold the Full Next.js + MySQL MVP

```text
You are a senior full-stack Next.js and TypeScript engineer. Build a production-ready, SEO-optimized Software & AI Referral Hub (no shopping cart, no user checkout) for the "AI Workflow & Automation Stack" niche.

Tech Stack & Constraints:
- Framework: Next.js (App Router), TypeScript, Tailwind CSS
- Database: MySQL 8 using `mysql2/promise` (NO Prisma, NO Supabase)
- Deployment target: Hostinger KVM 1 Ubuntu VPS (Node.js 20 + PM2 + Nginx)
- Design style: Clean, modern technical editorial UI (light crisp white background, slate typography, cobalt blue primary CTA buttons, emerald highlight badges, mobile-first, fast Core Web Vitals).

Build the following files and features completely:
1. Database Layer:
   - Create `database/schema.sql` with three InnoDB tables (`tools`, `affiliate_clicks`, `affiliate_conversions`) using `CHAR(36)` UUID primary keys, proper indexes, and foreign keys, plus seed INSERT statements for `n8n`, `make`, `elevenlabs`, `hostinger`, `digitalocean`, `instantly`, and `gohighlevel` using placeholder affiliate URLs.
   - Create `lib/db.ts` exporting a singleton `mysql2/promise` connection pool reading `MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_USER`, `MYSQL_PASSWORD`, and `MYSQL_DATABASE` from `.env.local`.
   - Create `.env.example` with all required environment variables including `NEXT_PUBLIC_SITE_URL` and `CONVERSION_WEBHOOK_SECRET`.

2. Third-Party Affiliate Tracking Backend:
   - Create `app/go/[slug]/route.ts` (GET): looks up active `slug` in `tools`, inserts a row into `affiliate_clicks` with a `crypto.randomUUID()` click ID, `source_page` (`from`), `cta_placement` (`pos`), referrer, country header, and user-agent, appends the click ID using the tool's `subid_param` to `affiliate_url`, and returns a `302` redirect with `X-Robots-Tag: noindex, nofollow` and `Cache-Control: no-store`.
   - Create `app/api/webhooks/conversions/route.ts` (POST): validates `?secret=` against `CONVERSION_WEBHOOK_SECRET`, parses conversion payload (`subid`, `tool_slug`, `transaction_id`, `commission_usd`, `status`), and upserts into `affiliate_conversions` using `ON DUPLICATE KEY UPDATE`.

3. Core Reusable Components:
   - `components/AffiliateButton.tsx`: links to `/go/[slug]?from=...&pos=...` with `target="_blank"` and `rel="sponsored nofollow noopener noreferrer"`.
   - `components/AffiliateDisclosureBanner.tsx`: concise 1-line FTC affiliate disclosure banner placed at the top of commercial pages.
   - `components/ComparisonTable.tsx`: clean, responsive side-by-side feature & pricing comparison table.

4. Starter Pages (All with SEO Metadata):
   - Homepage (`app/page.tsx`): clear value proposition, featured interactive calculator card, top comparisons grid, and starter workflow templates.
   - Interactive Calculator (`app/calculators/n8n-vs-make-pricing/page.tsx` + client component): sliders for monthly workflow executions (1,000 to 500,000) and average steps per run, dynamically calculating estimated monthly cost for Make.com, n8n Cloud, and Self-Hosted n8n on Hostinger KVM 1 VPS, with a clear winner badge and `AffiliateButton` CTAs beside each option.
   - Dynamic Comparison Route (`app/compare/[slug]/page.tsx`) backed by a typed data file (`data/comparisons.ts`) with 2 complete seed comparisons (`n8n-vs-make` and `n8n-cloud-vs-self-hosted-vps`).
   - Dynamic Guides Route (`app/best/[slug]/page.tsx`) with 1 complete seed guide (`vps-to-self-host-n8n`).
   - Compliance & Technical SEO: `app/affiliate-disclosure/page.tsx`, `app/privacy-policy/page.tsx`, `app/sitemap.ts`, and `public/robots.txt` (blocking `/go/` and `/api/`).

After generating all files, run `npm run build` and fix any TypeScript or lint errors until the build succeeds cleanly.
```

### Prompt 2 — Add Remaining Calculators, Comparisons & Free JSON Templates

```text
Expand the existing AI Workflow & Automation Referral Hub with the remaining MVP pages so the site has 15 high-intent SEO pages ready before affiliate program applications:

1. Add two more interactive calculators:
   - `/calculators/ai-voice-agent-cost` (sliders for monthly call minutes + automation tasks, comparing ElevenLabs + n8n vs Make.com, with `AffiliateButton` CTAs).
   - `/calculators/cold-email-stack-cost` (sliders for monthly emails sent + inboxes needed, comparing Instantly.ai vs Smartlead, with `AffiliateButton` CTAs).
2. Add 4 more comparison entries in `data/comparisons.ts`:
   - `make-vs-zapier-for-agencies`
   - `instantly-vs-smartlead`
   - `hostinger-vps-vs-digitalocean-for-n8n`
   - `gohighlevel-vs-hubspot-for-agencies`
3. Add 3 more guides in `data/guides.ts`:
   - `ai-voice-apis-for-whatsapp-and-phone-bots`
   - `automation-stack-for-small-agencies`
   - `cold-outreach-tools-for-b2b-lead-gen`
4. Create `app/templates/[slug]/page.tsx` with 2 downloadable starter JSON workflow templates (`whatsapp-appointment-reminder-n8n` and `ai-lead-qualification-make-blueprint`) including a "Download JSON" button and setup steps with `AffiliateButton` CTAs.
5. Update `app/sitemap.ts` so every new route is automatically included, then run `npm run build` to verify zero errors.
```

### Prompt 3 — Production Hardening, JSON-LD Schema & Click Analytics Admin View

```text
Prepare the app for production deployment on Hostinger KVM 1:
1. Add structured JSON-LD (`SoftwareApplication` and `FAQPage`) metadata to all calculator and comparison pages.
2. Add a simple password-protected admin analytics route (`/admin/clicks`, protected by HTTP Basic Auth via `ADMIN_USER` and `ADMIN_PASSWORD` env vars) that queries MySQL and displays total clicks per `tool_slug`, top converting `source_page`, and recent rows from `affiliate_clicks` and `affiliate_conversions`.
3. Add `next.config.ts` production optimizations (image domains, security headers) and verify `npm run build` passes cleanly.
```

## 11. Complete Timeline: How Many Days to Finish This Website

Assuming you work **2–3 hours per day** (part-time alongside a weekday job) using Antigravity, you can take this website from zero to live, deployed, and ready for affiliate applications in **14 days** (or **5–7 days** if working full-time).

| Days | Phase | Exact Tasks to Complete | Milestone Deliverable |
| :--- | :--- | :--- | :--- |
| **Days 1–2** | Domain, VPS & Setup | Buy your domain (e.g., `flowstacklab.tech` or a `.com`), provision Hostinger KVM 1 (Ubuntu 24.04), add 2 GB swap, install Node.js 20, MySQL 8, PM2, Nginx, and run `schema.sql`. | Live VPS + MySQL database ready |
| **Days 3–5** | Core MVP Build (Prompt 1) | Run Antigravity **Prompt 1** locally, connect local MySQL, verify `/go/[slug]` click logging, test the **n8n vs Make.com Calculator**, and verify `npm run build`. | Working Next.js + MySQL MVP |
| **Days 6–9** | Content & 15 SEO Pages (Prompt 2) | Run Antigravity **Prompt 2**, review and refine real pricing numbers, pros/cons, and free JSON templates so every page is genuinely accurate and useful. | 15 high-intent pages + compliance pages |
| **Days 10–11** | SEO Polish & Production Deploy (Prompt 3) | Run Antigravity **Prompt 3**, deploy to Hostinger KVM 1 with PM2 + Nginx + Certbot SSL, verify HTTPS, submit `sitemap.xml` to Google Search Console, and set up daily MySQL backups. | Live HTTPS website indexed by Google |
| **Days 12–13** | Affiliate Applications & Payoneer | Verify your Payoneer USD receiving account, apply to [PartnerStack](https://partnerstack.com/) (n8n, ElevenLabs, Instantly), [Make.com](https://www.make.com/affiliate), [Hostinger](https://www.hostinger.com/pk/affiliates), and [GoHighLevel](https://www.gohighlevel.com/affiliateoffers), then update real URLs in your MySQL `tools` table. | Live monetized tracking links |
| **Day 14** | First Traffic Push | Test every `/go/[slug]` button in production, confirm clicks log in `/admin/clicks`, and publish your first 2 short-form demo videos (YouTube Shorts / LinkedIn / X) linking to your pricing calculator. | First live visitors & tracked clicks |

*Note on revenue timing:* Your **website build takes 14 days**, while Google SEO traffic typically builds over **2–4 months**. Posting short calculator/workflow demos on YouTube Shorts, LinkedIn, and X starting Day 14 is how you generate your first affiliate signups within the first 30 days instead of waiting on SEO alone.