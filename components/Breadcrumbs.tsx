import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { getSiteUrl } from '@/lib/site';

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const siteUrl = getSiteUrl();
  const trail: BreadcrumbItem[] = [{ label: 'Home', href: '/' }, ...items];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: `${siteUrl}${item.href === '/' ? '' : item.href}`,
    })),
  };

  return (
    <>
      <JsonLd data={schema} />
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-neutral-500"
      >
        {trail.map((item, idx) => {
          const isLast = idx === trail.length - 1;
          return (
            <span key={item.href} className="inline-flex items-center gap-1.5">
              {idx > 0 ? (
                <ChevronRight className="h-3 w-3 text-neutral-400" aria-hidden="true" />
              ) : null}
              {isLast ? (
                <span aria-current="page" className="text-neutral-900">
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="transition-colors hover:text-blue-700"
                >
                  {item.label}
                </Link>
              )}
            </span>
          );
        })}
      </nav>
    </>
  );
}
