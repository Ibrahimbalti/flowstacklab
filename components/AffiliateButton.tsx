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
    'bg-blue-700 text-white hover:bg-blue-800 shadow-xs focus-visible:outline-blue-700',
  secondary:
    'bg-white text-slate-900 border border-slate-300 hover:bg-slate-50 hover:border-slate-400 focus-visible:outline-slate-700',
  emerald:
    'bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs focus-visible:outline-emerald-600',
};

const sizeClasses: Record<NonNullable<AffiliateButtonProps['size']>, string> = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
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

  // Use native <a> instead of next/link to prevent viewport prefetching from logging phantom clicks.
  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 ${
        variantClasses[variant]
      } ${sizeClasses[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
    </a>
  );
}
