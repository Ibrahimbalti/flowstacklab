import Link from 'next/link';
import { SITE_AUTHOR } from '@/lib/site';

interface AuthorBylineProps {
  updatedAt: string;
  category?: string;
  readTimeMinutes?: number;
}

export function AuthorByline({
  updatedAt,
  category,
  readTimeMinutes,
}: AuthorBylineProps) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#6F6663]">
      <span>
        By{' '}
        <Link
          href="/about"
          rel="author"
          className="font-medium text-[#201515] underline decoration-[#C7BEB7] underline-offset-4 transition-colors hover:text-[#FF4F00] hover:decoration-[#FF4F00]"
        >
          {SITE_AUTHOR.name}
        </Link>
      </span>
      <span className="text-[#C7BEB7]">&middot;</span>
      <span>Updated {updatedAt}</span>
      {readTimeMinutes ? (
        <>
          <span className="text-[#C7BEB7]">&middot;</span>
          <span className="font-mono text-[11px] text-[#201515]">{readTimeMinutes} min read</span>
        </>
      ) : null}
      {category ? (
        <>
          <span className="text-[#C7BEB7]">&middot;</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#6F6663]">
            {category}
          </span>
        </>
      ) : null}
    </div>
  );
}
