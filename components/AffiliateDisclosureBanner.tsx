import Link from 'next/link';

export function AffiliateDisclosureBanner() {
  return (
    <div className="mb-8 border-b border-[#E4DFD9] pb-3 text-[12px] leading-relaxed text-[#6F6663]">
      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#201515]">
        Disclosure
      </span>
      <span className="mx-2 text-[#C7BEB7]">/</span>
      Reader-supported benchmark. Outbound partner links may earn a referral commission at no
      extra cost to you; pricing models remain independent.{' '}
      <Link
        href="/affiliate-disclosure"
        className="text-[#201515] underline decoration-[#C7BEB7] underline-offset-4 transition-colors hover:text-[#FF4F00] hover:decoration-[#FF4F00]"
      >
        Full policy
      </Link>
    </div>
  );
}
