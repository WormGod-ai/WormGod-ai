import React from 'react';

interface QuotaBarProps {
  used: number;
  total: number;
}

export const QuotaBar: React.FC<QuotaBarProps> = ({ used, total }) => {
  const pct = total > 0 ? Math.min((used / total) * 100, 100) : 0;

  const barColor =
    pct < 70
      ? 'bg-violet-500'
      : pct < 90
        ? 'bg-amber-500'
        : 'bg-red-500';

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-400">{used.toLocaleString()} / {total.toLocaleString()}</span>
        <span className={`font-medium ${pct >= 90 ? 'text-red-400' : pct >= 70 ? 'text-amber-400' : 'text-violet-400'}`}>
          {pct.toFixed(1)}%
        </span>
      </div>
      <div className="w-full h-[6px] bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${barColor} ${pct >= 90 ? 'animate-pulse' : ''}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};
