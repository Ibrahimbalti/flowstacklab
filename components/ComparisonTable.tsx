import { Check } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';

export interface ComparisonRow {
  feature: string;
  toolAValue: string;
  toolBValue: string;
  winner?: 'A' | 'B' | 'tie';
}

export interface ComparisonToolColumn {
  name: string;
  slug: string;
  tagline: string;
  startingPrice: string;
  ctaLabel: string;
  badge?: string;
}

interface ComparisonTableProps {
  toolA: ComparisonToolColumn;
  toolB: ComparisonToolColumn;
  rows: ComparisonRow[];
  sourcePage: string;
  caption?: string;
}

export function ComparisonTable({
  toolA,
  toolB,
  rows,
  sourcePage,
  caption,
}: ComparisonTableProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] border-collapse text-left text-sm">
          {caption ? <caption className="sr-only">{caption}</caption> : null}
          <thead>
            <tr className="border-b border-neutral-200 bg-[#FAF9F6]">
              <th
                scope="col"
                className="w-[26%] px-5 py-4 font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-500"
              >
                Specification
              </th>
              <th scope="col" className="w-[37%] px-5 py-4 align-top">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base font-semibold tracking-tight text-neutral-950">
                    {toolA.name}
                  </span>
                  {toolA.badge ? (
                    <span className="rounded-xs border border-neutral-300 bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-neutral-700">
                      {toolA.badge}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-xs font-normal text-neutral-500">{toolA.tagline}</p>
                <p className="mt-2 font-mono text-xs font-medium text-neutral-900 tabular-nums">
                  From {toolA.startingPrice}
                </p>
              </th>
              <th scope="col" className="w-[37%] px-5 py-4 align-top">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base font-semibold tracking-tight text-neutral-950">
                    {toolB.name}
                  </span>
                  {toolB.badge ? (
                    <span className="rounded-xs border border-neutral-300 bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-neutral-700">
                      {toolB.badge}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-xs font-normal text-neutral-500">{toolB.tagline}</p>
                <p className="mt-2 font-mono text-xs font-medium text-neutral-900 tabular-nums">
                  From {toolB.startingPrice}
                </p>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {rows.map((row) => (
              <tr key={row.feature} className="transition-colors hover:bg-neutral-50/70">
                <th
                  scope="row"
                  className="px-5 py-3.5 align-top text-xs font-semibold text-neutral-900 sm:text-sm"
                >
                  {row.feature}
                </th>
                <td
                  className={`px-5 py-3.5 align-top text-xs leading-relaxed sm:text-sm ${
                    row.winner === 'A'
                      ? 'bg-emerald-50/35 text-neutral-950'
                      : 'text-neutral-600'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {row.winner === 'A' ? (
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                        aria-label="Category winner"
                      />
                    ) : null}
                    <span>{row.toolAValue}</span>
                  </div>
                </td>
                <td
                  className={`px-5 py-3.5 align-top text-xs leading-relaxed sm:text-sm ${
                    row.winner === 'B'
                      ? 'bg-emerald-50/35 text-neutral-950'
                      : 'text-neutral-600'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {row.winner === 'B' ? (
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                        aria-label="Category winner"
                      />
                    ) : null}
                    <span>{row.toolBValue}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-neutral-200 bg-[#FAF9F6]">
              <td className="px-5 py-4 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                Partner Links
              </td>
              <td className="px-5 py-4">
                <AffiliateButton
                  toolSlug={toolA.slug}
                  label={toolA.ctaLabel}
                  sourcePage={sourcePage}
                  placement="comparison_table_tool_a"
                  size="sm"
                />
              </td>
              <td className="px-5 py-4">
                <AffiliateButton
                  toolSlug={toolB.slug}
                  label={toolB.ctaLabel}
                  sourcePage={sourcePage}
                  placement="comparison_table_tool_b"
                  variant="secondary"
                  size="sm"
                />
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
