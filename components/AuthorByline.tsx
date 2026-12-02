import Link from 'next/link';
import { SITE_AUTHOR } from '@/lib/site';

interface AuthorBylineProps {
  updatedAt: string;
  category?: string;
}

export function AuthorByline({ updatedAt, category }: AuthorBylineProps) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500">
      <span>
        By{' '}
        <Link
          href="/about"
          rel="author"
          className="font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-700"
        >
          {SITE_AUTHOR.name}
        </Link>
      </span>
      <span className="text-neutral-300">&middot;</span>
      <span>Updated {updatedAt}</span>
      {category ? (
        <>
          <span className="text-neutral-300">&middot;</span>
          <span className="font-mono text-[11px] text-neutral-600">{category}</span>
        </>
      ) : null}
    </div>
  );
}
