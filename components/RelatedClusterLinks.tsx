import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export interface ClusterLinkItem {
  href: string;
  label: string;
  description: string;
  kind: 'Calculator' | 'Comparison' | 'Guide' | 'Template';
}

export function RelatedClusterLinks({
  heading = 'Continue Exploring This Stack Cluster',
  links,
}: {
  heading?: string;
  links: ClusterLinkItem[];
}) {
  if (!links.length) return null;

  return (
    <section className="mt-14 border-t border-neutral-200 pt-10">
      <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
        Related Cluster Guides
      </p>
      <h2 className="mt-1 text-xl font-semibold tracking-tight text-neutral-950">{heading}</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex flex-col justify-between rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-400"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                {item.kind}
              </p>
              <h3 className="mt-2 text-sm font-semibold text-neutral-950 group-hover:text-blue-700">
                {item.label}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">{item.description}</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-blue-700">
              <span>View resource</span>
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
