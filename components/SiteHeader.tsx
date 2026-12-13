'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE_NAME } from '@/lib/site';

const navLinks = [
  { href: '/calculators', label: 'Calculators' },
  { href: '/compare', label: 'Comparisons' },
  { href: '/best', label: 'Stack Guides' },
  { href: '/templates', label: 'Templates' },
];

// Orange bar under the item for the section you are in.
const activeBar =
  'after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:rounded-full after:bg-[#FF4F00]';
const activeMobileBar =
  'after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:rounded-full after:bg-[#FF4F00]';

export function SiteHeader() {
  const pathname = usePathname();
  // A section stays marked on its sub-pages, e.g. /compare/n8n-vs-make.
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4DFD9] bg-[#FFFDF9]/95 backdrop-blur-xs">
      <div className="container-xl flex h-14 items-center justify-between gap-4">
        <div className="flex items-center gap-7">
          <Link
            href="/"
            className="inline-flex items-baseline gap-0.5 text-[#201515] transition-opacity hover:opacity-80"
          >
            <span
              className="inline-block h-[3px] w-3 bg-[#FF4F00]"
              aria-hidden="true"
            />
            <span className="text-[19px] font-bold tracking-[-0.04em]">
              {SITE_NAME.toLowerCase()}
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`relative inline-flex h-14 items-center px-3 text-[14px] text-[#201515] transition-colors hover:bg-[#F7F5F2] ${
                  isActive(item.href) ? `font-semibold ${activeBar}` : 'font-normal'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/about"
            aria-current={isActive('/about') ? 'page' : undefined}
            className={`relative hidden h-14 items-center px-3 text-[14px] text-[#201515] transition-colors hover:bg-[#F7F5F2] sm:inline-flex ${
              isActive('/about') ? `font-semibold ${activeBar}` : 'font-normal'
            }`}
          >
            About
          </Link>
          <Link
            href="/calculators/n8n-vs-make-pricing"
            className="inline-flex h-9 items-center justify-center rounded-full bg-[#FF4F00] px-4 text-[14px] font-medium text-white transition-colors hover:bg-[#E04500]"
          >
            Pricing Calculator
          </Link>
        </div>
      </div>

      <nav
        aria-label="Mobile"
        className="flex items-center gap-4 overflow-x-auto border-t border-[#E4DFD9] px-5 text-[13px] font-normal text-[#201515] md:hidden"
      >
        {navLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(item.href) ? 'page' : undefined}
            className={`relative shrink-0 py-2 transition-colors hover:text-[#FF4F00] ${
              isActive(item.href) ? `font-semibold ${activeMobileBar}` : ''
            }`}
          >
            {item.label}
          </Link>
        ))}
        <Link
          href="/about"
          aria-current={isActive('/about') ? 'page' : undefined}
          className={`relative shrink-0 py-2 transition-colors hover:text-[#FF4F00] ${
            isActive('/about') ? `font-semibold ${activeMobileBar}` : ''
          }`}
        >
          About
        </Link>
      </nav>
    </header>
  );
}
