import Link from 'next/link';
import { Layers3 } from 'lucide-react';
import { comparisons } from '@/data/comparisons';
import { guides } from '@/data/guides';
import { templates } from '@/data/templates';
import { SITE_NAME } from '@/lib/site';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 text-slate-900">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-700 text-white">
                <Layers3 className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold tracking-tight">{SITE_NAME}</span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              Data-backed cost calculators, workflow comparisons, and free JSON blueprints for
              agencies and technical teams building AI automation stacks.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Calculators
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-slate-600">
              <li>
                <Link
                  href="/calculators/n8n-vs-make-pricing"
                  className="hover:text-blue-700"
                >
                  n8n vs Make.com Pricing
                </Link>
              </li>
              <li>
                <Link href="/calculators/ai-voice-agent-cost" className="hover:text-blue-700">
                  AI Voice Agent Cost
                </Link>
              </li>
              <li>
                <Link href="/calculators/cold-email-stack-cost" className="hover:text-blue-700">
                  Cold Email Stack Cost
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Comparisons
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-slate-600">
              {comparisons.map((item) => (
                <li key={item.slug}>
                  <Link href={`/compare/${item.slug}`} className="hover:text-blue-700">
                    {item.toolA.name} vs {item.toolB.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Guides &amp; Templates
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-slate-600">
              {guides.map((guide) => (
                <li key={guide.slug}>
                  <Link href={`/best/${guide.slug}`} className="hover:text-blue-700">
                    {guide.slug
                      .split('-')
                      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                      .join(' ')}
                  </Link>
                </li>
              ))}
              {templates.map((tpl) => (
                <li key={tpl.slug}>
                  <Link href={`/templates/${tpl.slug}`} className="hover:text-blue-700">
                    {tpl.platform} Template: {tpl.slug.includes('whatsapp') ? 'WhatsApp Reminder' : 'AI Lead Qualification'}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Compliance
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-slate-600">
              <li>
                <Link href="/affiliate-disclosure" className="hover:text-blue-700">
                  FTC Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-blue-700">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="hover:text-blue-700">
                  XML Sitemap
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {SITE_NAME}. All rights reserved.
          </p>
          <p>
            Reader-supported: outbound partner links may earn a referral commission at no cost to
            you.{' '}
            <Link
              href="/affiliate-disclosure"
              className="font-medium text-slate-700 underline underline-offset-2 hover:text-blue-700"
            >
              Affiliate Disclosure
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
