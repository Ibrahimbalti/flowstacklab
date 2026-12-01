import Link from 'next/link';
import { Info } from 'lucide-react';

export function AffiliateDisclosureBanner() {
  return (
    <div className="mb-8 flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
      <p>
        <strong className="font-semibold text-slate-800">Affiliate Disclosure:</strong>{' '}
        Some links on this page are partner links. If you sign up through them, we may earn a
        commission at no extra cost to you. Our pricing models and recommendations remain
        independent.{' '}
        <Link
          href="/affiliate-disclosure"
          className="font-medium text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-800"
        >
          Read full disclosure
        </Link>
        .
      </p>
    </div>
  );
}
