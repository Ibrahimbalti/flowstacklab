import { SITE_NAME } from '@/lib/site';

/**
 * Transparent wordmark; pass a height class such as "h-7".
 * Plain <img> on purpose: the source PNG is already sized (320x66) and
 * < 4 KB, so Next's srcset expansion is pure waste — it preloaded 15
 * variants for this tiny logo and hurt LCP.
 */
export function Logo({ className = 'h-7' }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/flowstacklab-logo.png"
      alt={SITE_NAME}
      width={320}
      height={66}
      decoding="async"
      className={`w-auto ${className}`}
    />
  );
}
