-- PostgreSQL 18 Schema for FlowStackLab Affiliate Hub
-- Target database: flowstacklab

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Helper trigger to keep updated_at current
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 1. Master table of third-party SaaS / AI tools & affiliate URLs
CREATE TABLE IF NOT EXISTS tools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(100) NOT NULL UNIQUE,           -- e.g., 'make', 'n8n', 'elevenlabs', 'hostinger'
  name VARCHAR(150) NOT NULL,                  -- e.g., 'Make.com'
  category VARCHAR(60) NOT NULL,               -- e.g., 'automation', 'ai-voice', 'vps', 'outreach', 'crm'
  affiliate_network VARCHAR(60) NOT NULL,      -- e.g., 'partnerstack', 'impact', 'direct'
  affiliate_url TEXT NOT NULL,                 -- Approved third-party tracking URL
  subid_param VARCHAR(50) DEFAULT 'subid',     -- Query param accepted by network for click tracking
  commission_summary VARCHAR(120),             -- e.g., '30% recurring (12 months)'
  starting_price_usd NUMERIC(10,2),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tools_category_active ON tools (category, is_active);

DROP TRIGGER IF EXISTS trg_tools_updated_at ON tools;
CREATE TRIGGER trg_tools_updated_at
  BEFORE UPDATE ON tools
  FOR EACH ROW
  EXECUTE FUNCTION set_updated_at();

-- 2. Every outbound click through /go/[slug]
CREATE TABLE IF NOT EXISTS affiliate_clicks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tool_slug VARCHAR(100) NOT NULL REFERENCES tools(slug) ON UPDATE CASCADE,
  source_page VARCHAR(255),                    -- e.g., '/calculators/n8n-vs-make-pricing'
  cta_placement VARCHAR(80),                   -- e.g., 'calculator_winner_banner'
  referrer VARCHAR(500),
  country VARCHAR(10),
  user_agent VARCHAR(255),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_clicks_tool_date ON affiliate_clicks (tool_slug, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_clicks_source_page ON affiliate_clicks (source_page);

-- 3. S2S conversion postbacks from PartnerStack / Impact / custom networks
CREATE TABLE IF NOT EXISTS affiliate_conversions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  click_id UUID REFERENCES affiliate_clicks(id) ON DELETE SET NULL,
  tool_slug VARCHAR(100) NOT NULL,
  external_transaction_id VARCHAR(150) NOT NULL UNIQUE,
  commission_usd NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  status VARCHAR(40) NOT NULL DEFAULT 'pending', -- 'pending', 'approved', 'paid', 'reversed'
  raw_payload JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_conversions_click ON affiliate_conversions (click_id);
CREATE INDEX IF NOT EXISTS idx_conversions_tool_status ON affiliate_conversions (tool_slug, status);

DROP TRIGGER IF EXISTS trg_conversions_updated_at ON affiliate_conversions;
CREATE TRIGGER trg_conversions_updated_at
  BEFORE UPDATE ON affiliate_conversions
  FOR EACH ROW
  EXECUTE FUNCTION set_updated_at();

-- Seed starter tools. These point to each vendor's real official site so every
-- /go/[slug] click lands on the correct destination. Swap in your approved
-- affiliate tracking links (via the /admin/clicks editor) once accepted into
-- each partner program — those edits are preserved across deploys (see below).
INSERT INTO tools (
  slug,
  name,
  category,
  affiliate_network,
  affiliate_url,
  subid_param,
  commission_summary,
  starting_price_usd,
  is_active
)
VALUES
  ('n8n', 'n8n Cloud', 'automation', 'partnerstack', 'https://n8n.io/', 'ps_partner_key', '30% recurring (12 months)', 20.00, TRUE),
  ('make', 'Make.com', 'automation', 'direct', 'https://www.make.com/', 'subid', '35% commission', 9.00, TRUE),
  ('elevenlabs', 'ElevenLabs', 'ai-voice', 'partnerstack', 'https://elevenlabs.io/', 'ps_partner_key', 'Up to 22% recurring (12 months)', 5.00, TRUE),
  ('hostinger', 'Hostinger VPS', 'vps', 'direct', 'https://www.hostinger.com/vps-hosting', 'subid', '40%+ per eligible sale', 4.99, TRUE),
  ('digitalocean', 'DigitalOcean', 'vps', 'impact', 'https://www.digitalocean.com/', 'subid', '10% recurring (12 months)', 6.00, TRUE),
  ('instantly', 'Instantly.ai', 'outreach', 'partnerstack', 'https://instantly.ai/', 'ps_partner_key', '20%-35% recurring', 37.00, TRUE),
  ('gohighlevel', 'GoHighLevel', 'crm', 'direct', 'https://www.gohighlevel.com/', 'subid', '40% recurring', 97.00, TRUE),
  ('smartlead', 'Smartlead', 'outreach', 'direct', 'https://www.smartlead.ai/', 'subid', '15%-20% recurring', 39.00, TRUE),
  ('zapier', 'Zapier', 'automation', 'direct', 'https://zapier.com/', 'subid', 'Reference link', 29.99, TRUE),
  ('hubspot', 'HubSpot CRM', 'crm', 'impact', 'https://www.hubspot.com/', 'subid', '30% recurring (12 months)', 0.00, TRUE)
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  affiliate_network = EXCLUDED.affiliate_network,
  commission_summary = EXCLUDED.commission_summary,
  starting_price_usd = EXCLUDED.starting_price_usd;

-- One-time repair: upgrade any row still holding a legacy placeholder URL to the
-- real destination above. The `LIKE '%replace-with-approved-link%'` guard means
-- real affiliate links entered later via /admin/clicks are NEVER overwritten.
UPDATE tools AS t
SET affiliate_url = v.url
FROM (
  VALUES
    ('n8n', 'https://n8n.io/'),
    ('make', 'https://www.make.com/'),
    ('elevenlabs', 'https://elevenlabs.io/'),
    ('hostinger', 'https://www.hostinger.com/vps-hosting'),
    ('digitalocean', 'https://www.digitalocean.com/'),
    ('instantly', 'https://instantly.ai/'),
    ('gohighlevel', 'https://www.gohighlevel.com/'),
    ('smartlead', 'https://www.smartlead.ai/'),
    ('hubspot', 'https://www.hubspot.com/')
) AS v(slug, url)
WHERE t.slug = v.slug
  AND t.affiliate_url LIKE '%replace-with-approved-link%';
