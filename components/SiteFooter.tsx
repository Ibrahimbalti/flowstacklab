import Link from 'next/link';
import { GUIDE_SHORT_TITLES, TEMPLATE_SHORT_TITLES } from '@/data/clusters';
import { comparisons } from '@/data/comparisons';
import { guides } from '@/data/guides';
import { templates } from '@/data/templates';
import { SITE_NAME } from '@/lib/site';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-[#E4DFD9] bg-[#FFFDF9]">
      <div className="container-xl py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-baseline gap-0.5 text-[#201515]"
            >
              <span
                className="inline-block h-[3px] w-2.5 bg-[#FF4F00]"
                aria-hidden="true"
              />
              <span className="text-[18px] font-bold tracking-[-0.04em]">
                {SITE_NAME.toLowerCase()}
              </span>
            </Link>
            <p className="mt-4 text-[13px] leading-relaxed text-[#6F6663]">
              Independent pricing calculators, head-to-head workflow benchmarks, and free JSON
              blueprints for AI automation stacks.
            </p>
          </div>

          <div>
            <h2 className="text-[13px] font-semibold text-[#201515]">
              <Link href="/calculators" className="transition-colors hover:text-[#FF4F00]">
                Calculators
              </Link>
            </h2>
            <ul className="mt-4 space-y-2.5 text-[13px] text-[#36302E]">
              <li>
                <Link
                  href="/calculators/n8n-vs-make-pricing"
                  className="transition-colors hover:text-[#FF4F00]"
                >
                  n8n vs Make.com Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/calculators/ai-voice-agent-cost"
                  className="transition-colors hover:text-[#FF4F00]"
                >
                  AI Voice Agent Cost
                </Link>
              </li>
              <li>
                <Link
                  href="/calculators/cold-email-stack-cost"
                  className="transition-colors hover:text-[#FF4F00]"
                >
                  Cold Email Stack Cost
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[13px] font-semibold text-[#201515]">Comparisons</h2>
            <ul className="mt-4 space-y-2.5 text-[13px] text-[#36302E]">
              {comparisons.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/compare/${item.slug}`}
                    className="transition-colors hover:text-[#FF4F00]"
                  >
                    {item.toolA.name} vs {item.toolB.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[13px] font-semibold text-[#201515]">
              Guides &amp;{' '}
              <Link href="/templates" className="transition-colors hover:text-[#FF4F00]">
                Templates
              </Link>
            </h2>
            <ul className="mt-4 space-y-2.5 text-[13px] text-[#36302E]">
              {guides.map((guide) => (
                <li key={guide.slug}>
                  <Link
                    href={`/best/${guide.slug}`}
                    className="transition-colors hover:text-[#FF4F00]"
                  >
                    {GUIDE_SHORT_TITLES[guide.slug] || guide.title}
                  </Link>
                </li>
              ))}
              {templates.map((tpl) => (
                <li key={tpl.slug}>
                  <Link
                    href={`/templates/${tpl.slug}`}
                    className="transition-colors hover:text-[#FF4F00]"
                  >
                    {TEMPLATE_SHORT_TITLES[tpl.slug] || tpl.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[13px] font-semibold text-[#201515]">Company &amp; Policy</h2>
            <ul className="mt-4 space-y-2.5 text-[13px] text-[#36302E]">
              <li>
                <Link href="/about" className="transition-colors hover:text-[#FF4F00]">
                  About &amp; Methodology
                </Link>
              </li>
              <li>
                <Link
                  href="/affiliate-disclosure"
                  className="transition-colors hover:text-[#FF4F00]"
                >
                  FTC Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="transition-colors hover:text-[#FF4F00]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="transition-colors hover:text-[#FF4F00]">
                  XML Sitemap
                </Link>
              </li>
              <li>
                <a href="/llms.txt" className="transition-colors hover:text-[#FF4F00]">
                  LLM Index (llms.txt)
                </a>
              </li>
              <li>
                <a
                  href="/datasets/flowstacklab-benchmarks-2026.csv"
                  download
                  className="transition-colors hover:text-[#FF4F00]"
                >
                  Open Benchmark CSV
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#E4DFD9] pt-6 text-[13px] text-[#6F6663] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {SITE_NAME}. All rights reserved.
          </p>
          <p>
            Reader-supported: outbound partner links may earn a commission at no extra cost to
            you.{' '}
            <Link
              href="/affiliate-disclosure"
              className="text-[#201515] underline decoration-[#C7BEB7] underline-offset-4 transition-colors hover:text-[#FF4F00]"
            >
              Affiliate Disclosure
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
