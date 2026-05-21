import React from 'react';

type SkeletonVariant = 'text' | 'card' | 'circle';

interface SkeletonProps {
  className?: string;
  variant?: SkeletonVariant;
  count?: number;
}

const variantStyles: Record<SkeletonVariant, string> = {
  text: 'h-4 rounded-md',
  card: 'h-32 rounded-xl',
  circle: 'h-10 w-10 rounded-full',
};

const SkeletonItem: React.FC<{ variant: SkeletonVariant; className: string }> = ({ variant, className }) => (
  <div
    className={`
      bg-slate-800 animate-pulse
      ${variantStyles[variant]}
      ${className}
      relative overflow-hidden
    `}
  >
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-700/30 to-transparent shimmer" />
  </div>
);

export const Skeleton: React.FC<SkeletonProps> = ({ className = '', variant = 'text', count = 1 }) => {
  return (
    <>
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .shimmer {
          animation: shimmer 1.5s infinite;
        }
      `}</style>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonItem key={i} variant={variant} className={className} />
      ))}
    </>
  );
};
