import type { ReactNode } from 'react';

type IconProps = { className?: string };

export function StarFilled({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor">
      <path d="M10 1l2.6 5.9 6.4.6-4.8 4.3 1.4 6.3L10 14.8 4.4 18.1l1.4-6.3L1 7.5l6.4-.6L10 1z" />
    </svg>
  );
}

export function StarHalf({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 20 20">
      <defs>
        <linearGradient id="half">
          <stop offset="50%" stopColor="currentColor" />
          <stop offset="50%" stopColor="#d1d5db" />
        </linearGradient>
      </defs>
      <path
        fill="url(#half)"
        d="M10 1l2.6 5.9 6.4.6-4.8 4.3 1.4 6.3L10 14.8 4.4 18.1l1.4-6.3L1 7.5l6.4-.6L10 1z"
      />
    </svg>
  );
}

export function Stars({ rating, className = 'h-4 w-4' }: { rating: number; className?: string }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <span className="inline-flex items-center text-accent-orange">
      {Array.from({ length: 5 }).map((_, i) => {
        if (i < full) return <StarFilled key={i} className={className} />;
        if (i === full && half) return <StarHalf key={i} className={className} />;
        return (
          <svg key={i} className={className} viewBox="0 0 20 20" fill="#d1d5db">
            <path d="M10 1l2.6 5.9 6.4.6-4.8 4.3 1.4 6.3L10 14.8 4.4 18.1l1.4-6.3L1 7.5l6.4-.6L10 1z" />
          </svg>
        );
      })}
    </span>
  );
}

export function Badge({
  children,
  tone = 'green',
  className = '',
}: {
  children: ReactNode;
  tone?: 'green' | 'orange' | 'blue' | 'gray';
  className?: string;
}) {
  const tones: Record<string, string> = {
    green: 'bg-brand-light text-brand-dark border border-brand-primary/30',
    orange: 'bg-orange-50 text-accent-orange border border-accent-orange/30',
    blue: 'bg-blue-50 text-blue-700 border border-blue-300',
    gray: 'bg-gray-100 text-gray-600 border border-gray-200',
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function VerifiedBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full bg-brand-light px-2 py-0.5 text-xs font-semibold text-brand-dark border border-brand-primary/30 ${className}`}
    >
      ✅ যাচাইকৃত কৃষক
    </span>
  );
}

export function ChannelBadge({ channel }: { channel: 'direct' | 'supershop' }) {
  if (channel === 'direct')
    return (
      <Badge tone="green">
        <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" /> সরাসরি কৃষক
      </Badge>
    );
  return (
    <Badge tone="blue">
      <span className="h-1.5 w-1.5 rounded-full bg-blue-600" /> SuperShop
    </Badge>
  );
}
