import Link from 'next/link';
import { GUIDE_SHORT_TITLES, TEMPLATE_SHORT_TITLES } from '@/data/clusters';
import { comparisons } from '@/data/comparisons';
import { guides } from '@/data/guides';
import { templates } from '@/data/templates';
import { SITE_NAME } from '@/lib/site';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 text-neutral-950">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect x="2" y="3" width="20" height="4.5" rx="1" fill="#111827" />
                <rect x="2" y="9.75" width="14" height="4.5" rx="1" fill="#1D4ED8" />
                <rect x="2" y="16.5" width="8" height="4.5" rx="1" fill="#047857" />
              </svg>
              <span className="text-sm font-semibold tracking-tight">{SITE_NAME}</span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-neutral-500">
              Unit-economics calculators, workflow benchmarks, and self-hosting blueprints for
              technical teams and automation agencies.
            </p>
          </div>

          <div>
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-900">
              Calculators
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-neutral-600">
              <li>
                <Link
                  href="/calculators/n8n-vs-make-pricing"
                  className="transition-colors hover:text-blue-700"
                >
                  n8n vs Make.com Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/calculators/ai-voice-agent-cost"
                  className="transition-colors hover:text-blue-700"
                >
                  AI Voice Agent Cost
                </Link>
              </li>
              <li>
                <Link
                  href="/calculators/cold-email-stack-cost"
                  className="transition-colors hover:text-blue-700"
                >
                  Cold Email Stack Cost
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-900">
              Comparisons
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-neutral-600">
              {comparisons.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/compare/${item.slug}`}
                    className="transition-colors hover:text-blue-700"
                  >
                    {item.toolA.name} vs {item.toolB.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-900">
              Guides &amp; JSON
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-neutral-600">
              {guides.map((guide) => (
                <li key={guide.slug}>
                  <Link
                    href={`/best/${guide.slug}`}
                    className="transition-colors hover:text-blue-700"
                  >
                    {GUIDE_SHORT_TITLES[guide.slug] || guide.title}
                  </Link>
                </li>
              ))}
              {templates.map((tpl) => (
                <li key={tpl.slug}>
                  <Link
                    href={`/templates/${tpl.slug}`}
                    className="transition-colors hover:text-blue-700"
                  >
                    {TEMPLATE_SHORT_TITLES[tpl.slug] || tpl.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-900">
              Transparency
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-neutral-600">
              <li>
                <Link href="/about" className="transition-colors hover:text-blue-700">
                  About &amp; Methodology
                </Link>
              </li>
              <li>
                <Link
                  href="/affiliate-disclosure"
                  className="transition-colors hover:text-blue-700"
                >
                  FTC Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="transition-colors hover:text-blue-700">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="transition-colors hover:text-blue-700">
                  XML Sitemap
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-neutral-200 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {SITE_NAME}. Independent software benchmarks.
          </p>
          <p>
            Outbound partner links may earn a referral fee at no cost to you.{' '}
            <Link
              href="/affiliate-disclosure"
              className="text-neutral-800 underline decoration-neutral-300 underline-offset-4 hover:text-blue-700"
            >
              Affiliate Disclosure
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
