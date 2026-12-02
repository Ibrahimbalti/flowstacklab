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
    'bg-[#FF4F00] text-white border border-[#FF4F00] hover:bg-[#E04500] hover:border-[#E04500] focus-visible:outline-[#FF4F00]',
  secondary:
    'bg-transparent text-[#201515] border border-[#201515] hover:bg-[#F7F5F2] focus-visible:outline-[#201515]',
  emerald:
    'bg-[#FF4F00] text-white border border-[#FF4F00] hover:bg-[#E04500] hover:border-[#E04500] focus-visible:outline-[#FF4F00]',
};

const sizeClasses: Record<NonNullable<AffiliateButtonProps['size']>, string> = {
  sm: 'h-9 px-3.5 text-[13px]',
  md: 'h-12 px-5 text-[15px]',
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
      className={`group inline-flex items-center justify-center gap-1.5 rounded-[4px] font-medium tracking-[-0.01em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
        variantClasses[variant]
      } ${sizeClasses[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight
        className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}
