import Link from 'next/link';
import { SITE_NAME } from '@/lib/site';

const navLinks = [
  { href: '/calculators/n8n-vs-make-pricing', label: 'Calculators' },
  { href: '/compare/n8n-vs-make', label: 'Comparisons' },
  { href: '/best/vps-to-self-host-n8n', label: 'Stack Guides' },
  { href: '/templates/whatsapp-appointment-reminder-n8n', label: 'Templates' },
];

export function SiteHeader() {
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
                className="inline-flex h-9 items-center rounded-[4px] px-3 text-[14px] font-normal text-[#201515] transition-colors hover:bg-[#F7F5F2]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/about"
            className="hidden h-9 items-center rounded-[4px] px-3 text-[14px] font-normal text-[#201515] transition-colors hover:bg-[#F7F5F2] sm:inline-flex"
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
        className="flex items-center gap-4 overflow-x-auto border-t border-[#E4DFD9] px-5 py-2 text-[13px] font-normal text-[#201515] md:hidden"
      >
        {navLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="shrink-0 transition-colors hover:text-[#FF4F00]"
          >
            {item.label}
          </Link>
        ))}
        <Link href="/about" className="shrink-0 transition-colors hover:text-[#FF4F00]">
          About
        </Link>
      </nav>
    </header>
  );
}
