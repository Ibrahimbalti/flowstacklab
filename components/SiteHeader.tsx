import Link from 'next/link';
import { SITE_NAME } from '@/lib/site';

const navLinks = [
  { href: '/calculators/n8n-vs-make-pricing', label: 'Calculators' },
  { href: '/compare/n8n-vs-make', label: 'Comparisons' },
  { href: '/best/vps-to-self-host-n8n', label: 'Stack Guides' },
  { href: '/templates/whatsapp-appointment-reminder-n8n', label: 'JSON Templates' },
  { href: '/about', label: 'About' },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/90 bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-neutral-950 transition-opacity hover:opacity-80"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect x="2" y="3" width="20" height="4.5" rx="1" fill="#111827" />
            <rect x="2" y="9.75" width="14" height="4.5" rx="1" fill="#1D4ED8" />
            <rect x="2" y="16.5" width="8" height="4.5" rx="1" fill="#047857" />
          </svg>
          <span className="text-[15px] font-semibold tracking-tight">{SITE_NAME}</span>
          <span className="hidden border-l border-neutral-300 pl-2.5 font-mono text-[10px] uppercase tracking-widest text-neutral-500 sm:inline">
            Stack Benchmarks
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/calculators/n8n-vs-make-pricing"
          className="inline-flex items-center justify-center rounded-md bg-neutral-950 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-700"
        >
          Run Calculator
        </Link>
      </div>

      <nav
        aria-label="Mobile"
        className="flex items-center gap-5 overflow-x-auto border-t border-neutral-200/70 px-4 py-2 text-xs font-medium text-neutral-600 md:hidden"
      >
        {navLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="shrink-0 transition-colors hover:text-neutral-950"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
