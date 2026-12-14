import { Check } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';
import { ToolLogoBadge } from '@/components/ToolLogoBadge';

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
    <div className="overflow-hidden rounded-[16px] border border-[#E4DFD9] bg-white shadow-lg">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] border-collapse text-left text-[14px]">
          {caption ? <caption className="sr-only">{caption}</caption> : null}
          <thead>
            <tr className="bg-[#201515] text-white">
              <th
                scope="col"
                className="w-[26%] px-5 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-white/60"
              >
                Specification
              </th>
              <th scope="col" className="w-[37%] px-5 py-4 align-top">
                <div className="flex flex-wrap items-center gap-2">
                  <ToolLogoBadge slug={toolA.slug} size="sm" />
                  <span className="text-[16px] font-semibold tracking-[-0.015em] text-white">
                    {toolA.name}
                  </span>
                  {toolA.badge ? (
                    <span className="rounded-[4px] bg-[#FFF3ED] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#B83900]">
                      {toolA.badge}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-[12px] font-normal text-white/70">{toolA.tagline}</p>
                <p className="mt-2 font-mono text-[12px] font-semibold text-[#FF8A4C] tabular-nums">
                  From {toolA.startingPrice}
                </p>
              </th>
              <th scope="col" className="w-[37%] px-5 py-4 align-top">
                <div className="flex flex-wrap items-center gap-2">
                  <ToolLogoBadge slug={toolB.slug} size="sm" />
                  <span className="text-[16px] font-semibold tracking-[-0.015em] text-white">
                    {toolB.name}
                  </span>
                  {toolB.badge ? (
                    <span className="rounded-[4px] border border-[#D5CEC6] bg-[#FFFDF9] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#36302E]">
                      {toolB.badge}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-[12px] font-normal text-white/70">{toolB.tagline}</p>
                <p className="mt-2 font-mono text-[12px] font-semibold text-[#FF8A4C] tabular-nums">
                  From {toolB.startingPrice}
                </p>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E4DFD9]">
            {rows.map((row) => (
              <tr key={row.feature} className="transition-colors hover:bg-[#FFFDF9]">
                <th
                  scope="row"
                  className="px-5 py-4 align-top text-[13px] font-semibold text-[#201515] sm:text-[14px]"
                >
                  {row.feature}
                </th>
                <td
                  className={`px-5 py-4 align-top text-[13px] leading-relaxed sm:text-[14px] ${
                    row.winner === 'A'
                      ? 'bg-[#FFF4EC] font-medium text-[#201515]'
                      : 'text-[#36302E]'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {row.winner === 'A' ? (
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#B83900]"
                        aria-label="Category winner"
                      />
                    ) : null}
                    <span>{row.toolAValue}</span>
                  </div>
                </td>
                <td
                  className={`px-5 py-4 align-top text-[13px] leading-relaxed sm:text-[14px] ${
                    row.winner === 'B'
                      ? 'bg-[#FFF4EC] font-medium text-[#201515]'
                      : 'text-[#36302E]'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {row.winner === 'B' ? (
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#B83900]"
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
            <tr className="border-t border-[#E4DFD9] bg-[#F7F5F2]">
              <td className="px-5 py-4 font-mono text-[11px] uppercase tracking-[0.06em] text-[#6F6663]">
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
