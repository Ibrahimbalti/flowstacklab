CREATE DATABASE IF NOT EXISTS affiliate_hub
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE affiliate_hub;

-- 1. Master table of third-party SaaS / AI tools & affiliate URLs
CREATE TABLE IF NOT EXISTS tools (
  id CHAR(36) PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,           -- e.g., 'make', 'n8n', 'elevenlabs', 'hostinger'
  name VARCHAR(150) NOT NULL,                  -- e.g., 'Make.com'
  category VARCHAR(60) NOT NULL,               -- e.g., 'automation', 'ai-voice', 'vps', 'outreach', 'crm'
  affiliate_network VARCHAR(60) NOT NULL,      -- e.g., 'partnerstack', 'impact', 'direct'
  affiliate_url TEXT NOT NULL,                 -- Approved third-party tracking URL
  subid_param VARCHAR(50) DEFAULT 'subid',     -- Query param accepted by network for click tracking
  commission_summary VARCHAR(120),             -- e.g., '30% recurring (12 months)'
  starting_price_usd DECIMAL(10,2),
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_tools_category_active (category, is_active)
) ENGINE=InnoDB;

-- 2. Every outbound click through /go/[slug]
CREATE TABLE IF NOT EXISTS affiliate_clicks (
  id CHAR(36) PRIMARY KEY,
  tool_slug VARCHAR(100) NOT NULL,
  source_page VARCHAR(255),                    -- e.g., '/calculators/n8n-vs-make-pricing'
  cta_placement VARCHAR(80),                   -- e.g., 'calculator_winner', 'comparison_table'
  referrer VARCHAR(500),
  country VARCHAR(10),
  user_agent VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_clicks_tool_date (tool_slug, created_at),
  INDEX idx_clicks_source_page (source_page),
  CONSTRAINT fk_clicks_tool FOREIGN KEY (tool_slug)
    REFERENCES tools(slug) ON UPDATE CASCADE
) ENGINE=InnoDB;

-- 3. S2S conversion postbacks from PartnerStack / Impact / custom networks
CREATE TABLE IF NOT EXISTS affiliate_conversions (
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
  INDEX idx_conversions_tool_status (tool_slug, status),
  CONSTRAINT fk_conversions_click FOREIGN KEY (click_id)
    REFERENCES affiliate_clicks(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- Seed starter tools (replace placeholder URLs with your approved tracking links)
INSERT INTO tools (
  id,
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
  (UUID(), 'n8n', 'n8n Cloud', 'automation', 'partnerstack', 'https://n8n.io/?ref=replace-with-approved-link', 'ps_partner_key', '30% recurring (12 months)', 20.00, 1),
  (UUID(), 'make', 'Make.com', 'automation', 'direct', 'https://www.make.com/en/register?pc=replace-with-approved-link', 'subid', '35% commission', 9.00, 1),
  (UUID(), 'elevenlabs', 'ElevenLabs', 'ai-voice', 'partnerstack', 'https://elevenlabs.io/?from=replace-with-approved-link', 'ps_partner_key', 'Up to 22% recurring (12 months)', 5.00, 1),
  (UUID(), 'hostinger', 'Hostinger VPS', 'vps', 'direct', 'https://www.hostinger.com/vps-hosting?ref=replace-with-approved-link', 'subid', '40%+ per eligible sale', 4.99, 1),
  (UUID(), 'digitalocean', 'DigitalOcean', 'vps', 'impact', 'https://www.digitalocean.com/?refcode=replace-with-approved-link', 'subid', '10% recurring (12 months)', 6.00, 1),
  (UUID(), 'instantly', 'Instantly.ai', 'outreach', 'partnerstack', 'https://instantly.ai/?via=replace-with-approved-link', 'ps_partner_key', '20%-35% recurring', 37.00, 1),
  (UUID(), 'gohighlevel', 'GoHighLevel', 'crm', 'direct', 'https://www.gohighlevel.com/?fp_ref=replace-with-approved-link', 'subid', '40% recurring', 97.00, 1)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  category = VALUES(category),
  affiliate_network = VALUES(affiliate_network),
  commission_summary = VALUES(commission_summary),
  starting_price_usd = VALUES(starting_price_usd);
