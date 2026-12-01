import Link from 'next/link';
import { Layers3 } from 'lucide-react';
import { SITE_NAME } from '@/lib/site';

const navLinks = [
  { href: '/calculators/n8n-vs-make-pricing', label: 'Calculators' },
  { href: '/compare/n8n-vs-make', label: 'Comparisons' },
  { href: '/best/vps-to-self-host-n8n', label: 'Best Stacks' },
  { href: '/templates/whatsapp-appointment-reminder-n8n', label: 'Free Templates' },
  { href: '/affiliate-disclosure', label: 'Disclosure' },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-slate-900 transition hover:opacity-85"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-white">
            <Layers3 className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-base font-bold tracking-tight">{SITE_NAME}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition hover:text-blue-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/calculators/n8n-vs-make-pricing"
          className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-800 sm:text-sm"
        >
          Cost Calculators
        </Link>
      </div>

      <nav
        aria-label="Mobile"
        className="flex items-center gap-4 overflow-x-auto border-t border-slate-100 px-4 py-2 text-xs font-medium text-slate-600 md:hidden"
      >
        {navLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="shrink-0 transition hover:text-blue-700"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
