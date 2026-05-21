import React from 'react';

interface Tab {
  id: string;
  label: string;
  badge?: number | string;
}

interface TabsProps {
  tabs: Tab[];
  active: string;
  onChange: (id: string) => void;
}

export const Tabs: React.FC<TabsProps> = ({ tabs, active, onChange }) => {
  return (
    <div className="flex border-b border-slate-800">
      {tabs.map((tab) => {
        const isActive = tab.id === active;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`
              relative flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors
              ${isActive ? 'text-violet-400' : 'text-slate-500 hover:text-slate-300'}
            `}
          >
            {tab.label}
            {tab.badge !== undefined && (
              <span
                className={`
                  inline-flex items-center justify-center min-w-[18px] h-[18px] px-1
                  rounded-full text-[10px] font-bold
                  ${isActive ? 'bg-violet-600 text-white' : 'bg-slate-700 text-slate-400'}
                `}
              >
                {tab.badge}
              </span>
            )}
            {isActive && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-violet-500 rounded-full" />
            )}
          </button>
        );
      })}
    </div>
  );
};
