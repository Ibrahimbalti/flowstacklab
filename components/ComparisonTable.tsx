import { CheckCircle2 } from 'lucide-react';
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
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] border-collapse text-left text-sm">
          {caption ? <caption className="sr-only">{caption}</caption> : null}
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80">
              <th scope="col" className="w-[28%] px-5 py-4 font-semibold text-slate-700">
                Specification
              </th>
              <th scope="col" className="w-[36%] px-5 py-4 align-top">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base font-bold text-slate-900">{toolA.name}</span>
                  {toolA.badge ? (
                    <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      {toolA.badge}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-xs font-normal text-slate-500">{toolA.tagline}</p>
                <p className="mt-2 text-xs font-semibold text-slate-800">
                  From {toolA.startingPrice}
                </p>
              </th>
              <th scope="col" className="w-[36%] px-5 py-4 align-top">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base font-bold text-slate-900">{toolB.name}</span>
                  {toolB.badge ? (
                    <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      {toolB.badge}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-xs font-normal text-slate-500">{toolB.tagline}</p>
                <p className="mt-2 text-xs font-semibold text-slate-800">
                  From {toolB.startingPrice}
                </p>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {rows.map((row) => (
              <tr key={row.feature} className="hover:bg-slate-50/60">
                <th
                  scope="row"
                  className="px-5 py-3.5 font-medium text-slate-800 align-top"
                >
                  {row.feature}
                </th>
                <td
                  className={`px-5 py-3.5 align-top ${
                    row.winner === 'A' ? 'bg-emerald-50/35 text-slate-900' : 'text-slate-600'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {row.winner === 'A' ? (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                        aria-label="Category winner"
                      />
                    ) : null}
                    <span>{row.toolAValue}</span>
                  </div>
                </td>
                <td
                  className={`px-5 py-3.5 align-top ${
                    row.winner === 'B' ? 'bg-emerald-50/35 text-slate-900' : 'text-slate-600'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {row.winner === 'B' ? (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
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
            <tr className="border-t border-slate-200 bg-slate-50/80">
              <td className="px-5 py-4 text-xs font-medium text-slate-500">
                Direct partner links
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
