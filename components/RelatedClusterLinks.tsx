import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export interface ClusterLinkItem {
  href: string;
  label: string;
  description: string;
  kind: 'Calculator' | 'Comparison' | 'Guide' | 'Template';
}

export function RelatedClusterLinks({
  heading = 'Continue exploring this stack cluster',
  links,
}: {
  heading?: string;
  links: ClusterLinkItem[];
}) {
  if (!links.length) return null;

  return (
    <section className="mt-16 border-t border-[#E4DFD9] pt-12">
      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6663]">
        Related Cluster Guides
      </p>
      <h2 className="mt-2 text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-[#201515]">
        {heading}
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex flex-col justify-between rounded-[4px] border border-[#E4DFD9] bg-white p-5 transition-colors hover:border-[#201515]"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#6F6663]">
                {item.kind}
              </p>
              <h3 className="mt-2 text-[16px] font-semibold text-[#201515] group-hover:text-[#FF4F00]">
                {item.label}
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#36302E]">
                {item.description}
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#FF4F00]">
              <span>Explore</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
