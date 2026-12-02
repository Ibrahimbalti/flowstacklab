import { ArrowUpRight } from 'lucide-react';

interface AffiliateButtonProps {
  toolSlug: string;
  label: string;
  sourcePage: string;
  placement?: string;
  variant?: 'primary' | 'secondary' | 'emerald';
  size?: 'sm' | 'md';
  fullWidth?: boolean;
  className?: string;
}

const variantClasses: Record<NonNullable<AffiliateButtonProps['variant']>, string> = {
  primary:
    'bg-blue-700 text-white border border-blue-700 hover:bg-blue-800 hover:border-blue-800 focus-visible:outline-blue-700',
  secondary:
    'bg-white text-neutral-900 border border-neutral-300 hover:border-neutral-900 hover:bg-neutral-50 focus-visible:outline-neutral-900',
  emerald:
    'bg-emerald-700 text-white border border-emerald-700 hover:bg-emerald-800 hover:border-emerald-800 focus-visible:outline-emerald-700',
};

const sizeClasses: Record<NonNullable<AffiliateButtonProps['size']>, string> = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-4 py-2.5 text-sm',
};

export function AffiliateButton({
  toolSlug,
  label,
  sourcePage,
  placement = 'body',
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
}: AffiliateButtonProps) {
  const href = `/go/${encodeURIComponent(toolSlug)}?from=${encodeURIComponent(
    sourcePage
  )}&pos=${encodeURIComponent(placement)}`;

  // Native <a> prevents Next.js viewport prefetching from logging phantom clicks.
  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      className={`group inline-flex items-center justify-center gap-1.5 rounded-md font-medium tracking-[-0.01em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
        variantClasses[variant]
      } ${sizeClasses[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight
        className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}
