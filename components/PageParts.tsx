import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, Download, Plus } from 'lucide-react';
import { AffiliateDisclosureBanner } from '@/components/AffiliateDisclosureBanner';
import { Breadcrumbs, type BreadcrumbItem } from '@/components/Breadcrumbs';

const TONES = {
  cream: 'bg-[#FFFDF9]',
  white: 'bg-white',
  sand: 'border-y border-[#E4DFD9] bg-[#F7F5F2]',
};

/** Full-width section band. Resets the top rule of whatever it opens with. */
export function Band({ tone, children }: { tone: keyof typeof TONES; children: ReactNode }) {
  return (
    <div className={TONES[tone]}>
      <div className="container-xl py-14 lg:py-20 [&>*:first-child]:mt-0 [&>*:first-child]:border-t-0 [&>*:first-child]:pt-0">
        {children}
      </div>
    </div>
  );
}

const CALCULATOR_LINKS = [
  { href: '/calculators/n8n-vs-make-pricing', label: 'Workflow automation' },
  { href: '/calculators/ai-voice-agent-cost', label: 'AI voice agent' },
  { href: '/calculators/cold-email-stack-cost', label: 'Cold email' },
];

export function PageHero({
  crumbs,
  pill,
  title,
  current,
  links = CALCULATOR_LINKS,
  linksLabel = 'Calculators',
  disclosure = true,
  children,
}: {
  crumbs: BreadcrumbItem[];
  pill: string;
  title: ReactNode;
  /** Route of the open page, for the switcher. */
  current?: string;
  /** Sibling pages shown under the header; pass an empty list to hide. */
  links?: { href: string; label: string }[];
  linksLabel?: string;
  /** Off on the policy pages, which are the disclosure. */
  disclosure?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="border-b border-[#E4DFD9] bg-gradient-to-b from-[#FFEDE2] to-[#FFFDF9]">
      <div className="container-xl pt-8 pb-10">
        <Breadcrumbs items={crumbs} />
        {disclosure ? <AffiliateDisclosureBanner /> : null}

        <header className="mx-auto max-w-3xl text-center">
          <p className="inline-block rounded-full bg-[#FFE4D6] px-3 py-1 text-[12px] font-semibold text-[#B83900]">
            {pill}
          </p>
          <h1 className="mt-4 text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#201515] sm:text-[52px]">
            {title}
          </h1>
          {children}
        </header>

        {links.length ? (
          <nav aria-label={linksLabel} className="mt-8 flex flex-wrap justify-center gap-2">
            {links.map((item) => {
              const active = item.href === current;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${
                    active
                      ? 'border-[#201515] bg-[#201515] text-white'
                      : 'border-[#E4DFD9] bg-white text-[#201515] hover:border-[#201515]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        ) : null}
      </div>
    </div>
  );
}

/** Lead paragraph under the h1; the class name is referenced by speakable JSON-LD. */
export function HeroAnswer({ children }: { children: ReactNode }) {
  return (
    <p className="aeo-direct-answer mt-4 text-[18px] leading-[28px] text-[#36302E]">{children}</p>
  );
}

export function CsvDownloadLink() {
  return (
    <a
      href="/datasets/flowstacklab-benchmarks-2026.csv"
      download
      className="inline-flex h-10 items-center gap-2 rounded-[4px] border border-[#201515] bg-white px-4 text-[13px] font-medium text-[#201515] transition-colors hover:bg-[#F7F5F2]"
    >
      <Download className="h-4 w-4" aria-hidden="true" />
      Download CSV Dataset
    </a>
  );
}

export function BenchmarkTable({
  caption,
  columns,
  rows,
  highlight,
}: {
  caption: string;
  columns: string[];
  /** First cell of each row is the row header. */
  rows: string[][];
  /** Column index to print in brand orange. */
  highlight: number;
}) {
  return (
    <div className="mt-8 overflow-hidden rounded-[16px] border border-[#E4DFD9] bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left text-[13px]">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="bg-[#201515] text-[12px] text-white">
              {columns.map((column, i) => (
                <th
                  key={column}
                  scope="col"
                  className={`px-4 py-4 font-semibold ${i > 0 ? 'text-right' : ''}`}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E4DFD9] tabular-nums">
            {rows.map((row) => (
              <tr key={row[0]} className="hover:bg-[#FFF8F4]">
                <th scope="row" className="px-4 py-4 font-semibold text-[#201515]">
                  {row[0]}
                </th>
                {row.slice(1).map((cell, i) => (
                  <td
                    key={columns[i + 1]}
                    className={`px-4 py-4 text-right font-mono ${
                      i + 1 === highlight ? 'font-semibold text-[#FF4F00]' : 'text-[#36302E]'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ResourceLinks({
  links,
}: {
  links: { href: string; title: string; text: string }[];
}) {
  return (
    <div className="mt-5 space-y-3">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="group flex items-center justify-between gap-3 rounded-[10px] border border-[#E4DFD9] p-4 transition-colors hover:border-[#FF4F00]"
        >
          <div>
            <p className="text-[14px] font-semibold text-[#201515] group-hover:text-[#FF4F00]">
              {link.title}
            </p>
            <p className="mt-0.5 text-[12px] text-[#6F6663]">{link.text}</p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#6F6663] group-hover:text-[#FF4F00]" />
        </Link>
      ))}
    </div>
  );
}

/** Native accordion, so every answer stays in the server-rendered HTML. */
export function FaqList({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <div className="mx-auto mt-8 max-w-3xl space-y-3">
      {faqs.map((faq, i) => (
        <details
          key={faq.question}
          open={i === 0}
          className="group rounded-[12px] border border-[#E4DFD9] bg-white px-5 py-4"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
            <h3 className="text-[16px] font-semibold text-[#201515]">{faq.question}</h3>
            <Plus
              className="h-4 w-4 shrink-0 text-[#FF4F00] transition-transform group-open:rotate-45"
              aria-hidden="true"
            />
          </summary>
          <p className="mt-3 text-[15px] leading-relaxed text-[#36302E]">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

/** Long-form text block: heading on the left, paragraphs beside an orange rule. */
export function SplitCard({ heading, paragraphs }: { heading: string; paragraphs?: string[] }) {
  return (
    <section className="grid gap-5 rounded-[16px] border border-[#E4DFD9] bg-[#FFFDF9] p-6 sm:p-10 lg:grid-cols-12 lg:gap-10">
      <h2 className="text-[24px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#201515] sm:text-[30px] lg:col-span-5">
        {heading}
      </h2>
      <div className="space-y-4 border-l-4 border-[#FF4F00] pl-5 lg:col-span-7">
        {paragraphs?.map((paragraph) => (
          <p key={paragraph} className="text-[16px] leading-[1.7] text-[#36302E]">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
