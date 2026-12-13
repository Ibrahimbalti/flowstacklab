import Link from 'next/link';
import { Info } from 'lucide-react';

export function AffiliateDisclosureBanner() {
  return (
    <div className="mb-8 flex items-start gap-3 rounded-[12px] border border-[#FFD6BF] bg-white px-4 py-3 text-[13px] leading-relaxed text-[#36302E]">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4F00]" aria-hidden="true" />
      <p>
        <strong className="font-semibold text-[#201515]">Affiliate disclosure:</strong> some
        outbound links may earn us a commission at no extra cost to you. Our pricing models stay
        independent.{' '}
        <Link
          href="/affiliate-disclosure"
          className="font-medium text-[#FF4F00] underline decoration-[#FFD2BD] underline-offset-4 hover:text-[#E04500]"
        >
          Full policy
        </Link>
      </p>
    </div>
  );
}
