import { ExternalLink } from 'lucide-react';
import type { PrimarySource } from '@/data/sources';

export function SourceCitations({
  sources,
  verifiedDate = 'December 2026',
}: {
  sources: PrimarySource[];
  verifiedDate?: string;
}) {
  if (!sources.length) return null;

  return (
    <section
      aria-label="Primary Pricing and Documentation Sources"
      className="mt-12 rounded-[4px] border border-[#E4DFD9] bg-[#F7F5F2] p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6663]">
          Primary Sources &amp; Verification
        </p>
        <span className="font-mono text-[11px] text-[#6F6663]">
          Verified against vendor pages: {verifiedDate}
        </span>
      </div>
      <ul className="mt-4 divide-y divide-[#E4DFD9]">
        {sources.map((src) => (
          <li
            key={src.slug}
            className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
          >
            <a
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#201515] underline decoration-[#C7BEB7] underline-offset-4 transition-colors hover:text-[#FF4F00] hover:decoration-[#FF4F00]"
            >
              <span>{src.label}</span>
              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
            <span className="text-[12px] text-[#6F6663]">{src.scope}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
