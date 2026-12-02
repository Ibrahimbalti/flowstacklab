import Link from 'next/link';
import { SITE_AUTHOR, SITE_NAME } from '@/lib/site';

export function HowWeTestBox({ focusArea }: { focusArea: string }) {
  return (
    <aside
      aria-label="How we evaluate and test tools"
      className="mt-8 rounded-[4px] border border-[#E4DFD9] bg-[#F7F5F2] p-5 sm:p-6"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#201515]">
        How {SITE_NAME} evaluates &amp; tests {focusArea}
      </p>
      <p className="mt-2 text-[14px] leading-relaxed text-[#36302E]">
        Every benchmark on {SITE_NAME} is written and verified by{' '}
        <strong className="font-semibold text-[#201515]">{SITE_AUTHOR.name}</strong> against
        published vendor billing meters (per-operation vs per-execution vs flat VPS RAM/vCPU) and
        tested on real Ubuntu + Docker environments. Vendors cannot pay for rankings or featured
        placement.{' '}
        <Link
          href="/about"
          className="font-medium text-[#FF4F00] underline decoration-[#FFD2BD] underline-offset-4 hover:text-[#E04500]"
        >
          Read our full methodology
        </Link>
        .
      </p>
    </aside>
  );
}
