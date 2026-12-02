interface ToolLogoBadgeProps {
  slug: string;
  size?: 'sm' | 'md' | 'lg';
}

interface ToolBadgeMeta {
  short: string;
  bg: string;
  fg: string;
  border?: string;
}

const TOOL_META: Record<string, ToolBadgeMeta> = {
  n8n: { short: 'n8n', bg: '#EA4B71', fg: '#FFFFFF' },
  make: { short: 'M', bg: '#6D00CC', fg: '#FFFFFF' },
  zapier: { short: '_z', bg: '#FF4F00', fg: '#FFFFFF' },
  hostinger: { short: 'H', bg: '#673DE6', fg: '#FFFFFF' },
  digitalocean: { short: 'DO', bg: '#0080FF', fg: '#FFFFFF' },
  elevenlabs: { short: 'II', bg: '#111111', fg: '#FFFFFF' },
  instantly: { short: '⚡', bg: '#2563EB', fg: '#FFFFFF' },
  smartlead: { short: 'SL', bg: '#4F46E5', fg: '#FFFFFF' },
  gohighlevel: { short: 'HL', bg: '#155EEF', fg: '#FFFFFF' },
  hubspot: { short: 'HS', bg: '#FF7A59', fg: '#FFFFFF' },
};

const sizeMap = {
  sm: 'h-6 w-6 text-[10px]',
  md: 'h-8 w-8 text-[11px]',
  lg: 'h-10 w-10 text-[13px]',
};

export function ToolLogoBadge({ slug, size = 'md' }: ToolLogoBadgeProps) {
  const meta = TOOL_META[slug] || {
    short: slug.slice(0, 2).toUpperCase(),
    bg: '#201515',
    fg: '#FFFDF9',
  };

  // Custom clean vector marks for flagship tools where geometric glyphs are iconic
  if (slug === 'n8n') {
    return (
      <span
        aria-hidden="true"
        style={{ backgroundColor: meta.bg, color: meta.fg }}
        className={`inline-flex shrink-0 items-center justify-center rounded-[4px] font-mono font-bold tracking-tight ${sizeMap[size]}`}
      >
        <svg viewBox="0 0 24 24" className="h-[60%] w-[60%]" fill="none">
          <circle cx="5" cy="12" r="2.6" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="19" cy="7.5" r="2.4" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="19" cy="16.5" r="2.4" stroke="currentColor" strokeWidth="2.2" />
          <path d="M7.6 12h1.8M14.3 10.7l2.5-1.8M14.3 13.3l2.5 1.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
    );
  }

  if (slug === 'elevenlabs') {
    return (
      <span
        aria-hidden="true"
        style={{ backgroundColor: meta.bg, color: meta.fg }}
        className={`inline-flex shrink-0 items-center justify-center rounded-[4px] ${sizeMap[size]}`}
      >
        <svg viewBox="0 0 24 24" className="h-[54%] w-[54%]" fill="currentColor">
          <rect x="6" y="4" width="4" height="16" rx="1" />
          <rect x="14" y="4" width="4" height="16" rx="1" />
        </svg>
      </span>
    );
  }

  if (slug === 'zapier') {
    return (
      <span
        aria-hidden="true"
        style={{ backgroundColor: meta.bg, color: meta.fg }}
        className={`inline-flex shrink-0 items-center justify-center rounded-[4px] ${sizeMap[size]}`}
      >
        <svg viewBox="0 0 24 24" className="h-[60%] w-[60%]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <path d="M12 4v16M4 12h16M6.3 6.3l11.4 11.4M17.7 6.3L6.3 17.7" />
        </svg>
      </span>
    );
  }

  if (slug === 'make') {
    return (
      <span
        aria-hidden="true"
        style={{ backgroundColor: meta.bg, color: meta.fg }}
        className={`inline-flex shrink-0 items-center justify-center rounded-[4px] ${sizeMap[size]}`}
      >
        <svg viewBox="0 0 24 24" className="h-[60%] w-[60%]" fill="currentColor">
          <rect x="3.5" y="6" width="3.8" height="12" rx="1" transform="rotate(-14 5.4 12)" />
          <rect x="10.1" y="6" width="3.8" height="12" rx="1" transform="rotate(-14 12 12)" />
          <rect x="16.7" y="6" width="3.8" height="12" rx="1" transform="rotate(-14 18.6 12)" />
        </svg>
      </span>
    );
  }

  if (slug === 'hostinger') {
    return (
      <span
        aria-hidden="true"
        style={{ backgroundColor: meta.bg, color: meta.fg }}
        className={`inline-flex shrink-0 items-center justify-center rounded-[4px] ${sizeMap[size]}`}
      >
        <svg viewBox="0 0 24 24" className="h-[58%] w-[58%]" fill="currentColor">
          <path d="M5 4h4v6.5h6V4h4v16h-4v-6H9v6H5V4z" />
        </svg>
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      style={{ backgroundColor: meta.bg, color: meta.fg }}
      className={`inline-flex shrink-0 items-center justify-center rounded-[4px] font-mono font-bold tracking-tight ${sizeMap[size]}`}
    >
      {meta.short}
    </span>
  );
}
