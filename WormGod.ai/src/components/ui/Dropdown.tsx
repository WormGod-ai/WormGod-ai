import React, { useState, useRef, useEffect } from 'react';
import type { LucideIcon } from 'lucide-react';

interface DropdownItem {
  label: string;
  onClick: () => void;
  danger?: boolean;
  icon?: LucideIcon;
}

interface DropdownProps {
  trigger: React.ReactNode;
  items: DropdownItem[];
  align?: 'left' | 'right';
}

export const Dropdown: React.FC<DropdownProps> = ({ trigger, items, align = 'left' }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className="relative inline-block" ref={ref}>
      <div onClick={() => setOpen((prev) => !prev)} className="cursor-pointer">
        {trigger}
      </div>
      {open && (
        <div
          className={`
            absolute z-50 mt-2 min-w-[180px] bg-slate-800 border border-slate-700
            rounded-xl shadow-lg py-1
            ${align === 'right' ? 'right-0' : 'left-0'}
            animate-[dropdownIn_0.15s_ease-out]
          `}
          style={{ animation: 'dropdownIn 0.15s ease-out' }}
        >
          {items.map((item, i) => (
            <button
              key={i}
              onClick={() => { item.onClick(); setOpen(false); }}
              className={`
                w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors
                ${item.danger ? 'text-red-400 hover:bg-red-500/10' : 'text-slate-200 hover:bg-slate-700'}
              `}
            >
              {item.icon && <item.icon className="h-4 w-4" />}
              {item.label}
            </button>
          ))}
        </div>
      )}
      <style>{`
        @keyframes dropdownIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};
