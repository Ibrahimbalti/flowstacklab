import Link from 'next/link';

export function AffiliateDisclosureBanner() {
  return (
    <div className="mb-8 border-b border-neutral-200 pb-3 text-xs leading-relaxed text-neutral-500">
      <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-700">
        Disclosure
      </span>
      <span className="mx-2 text-neutral-300">/</span>
      Reader-supported benchmark. Outbound partner links may earn a referral fee at no added cost
      to you; pricing formulas remain independent.{' '}
      <Link
        href="/affiliate-disclosure"
        className="text-neutral-800 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-700"
      >
        Full policy
      </Link>
    </div>
  );
}
