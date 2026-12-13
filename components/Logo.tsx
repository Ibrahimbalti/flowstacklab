import Image from 'next/image';
import { SITE_NAME } from '@/lib/site';

/** Transparent wordmark; pass a height class such as "h-7". */
export function Logo({ className = 'h-7' }: { className?: string }) {
  return (
    <Image
      src="/images/flowstacklab-logo.png"
      alt={SITE_NAME}
      width={614}
      height={127}
      sizes="160px"
      loading="eager"
      className={`w-auto ${className}`}
    />
  );
}
