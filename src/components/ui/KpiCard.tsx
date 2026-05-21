import React from 'react';
import type { LucideIcon } from 'lucide-react';

type KpiColor = 'violet' | 'emerald' | 'amber' | 'blue';

interface KpiCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: number;
  color?: KpiColor;
}

const colorAccents: Record<KpiColor, { bg: string; text: string; iconBg: string }> = {
  violet: { bg: 'bg-violet-500/10', text: 'text-violet-400', iconBg: 'bg-violet-500/20' },
  emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', iconBg: 'bg-emerald-500/20' },
  amber: { bg: 'bg-amber-500/10', text: 'text-amber-400', iconBg: 'bg-amber-500/20' },
  blue: { bg: 'bg-blue-500/10', text: 'text-blue-400', iconBg: 'bg-blue-500/20' },
};

export const KpiCard: React.FC<KpiCardProps> = ({
  label,
  value,
  icon: Icon,
  trend,
  color = 'violet',
}) => {
  const accent = colorAccents[color];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{label}</span>
          <span className="text-2xl font-bold text-slate-100">{value}</span>
          {trend !== undefined && (
            <span className={`text-xs font-medium ${trend >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {trend >= 0 ? '+' : ''}{trend}%
            </span>
          )}
        </div>
        <div className={`p-2.5 rounded-xl ${accent.iconBg}`}>
          <Icon className={`h-5 w-5 ${accent.text}`} />
        </div>
      </div>
    </div>
  );
};
