import { forwardRef, useState } from 'react';
import type { LucideIcon } from 'lucide-react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  success?: boolean;
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  onIconClick?: () => void;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, success, icon: Icon, iconPosition = 'left', onIconClick, className = '', ...props }, ref) => {
    const [focused, setFocused] = useState(false);

    const borderColor = error
      ? 'border-red-500 focus:border-red-500'
      : success
        ? 'border-emerald-500 focus:border-emerald-500'
        : focused
          ? 'border-violet-500'
          : 'border-slate-700';

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-sm font-medium text-slate-300">{label}</label>
        )}
        <div className="relative">
          {Icon && (
            <button
              type="button"
              tabIndex={-1}
              onClick={onIconClick}
              className={`absolute inset-y-0 flex items-center px-3 ${onIconClick ? 'cursor-pointer' : 'pointer-events-none'} ${iconPosition === 'left' ? 'left-0' : 'right-0'}`}
            >
              <Icon className="h-4 w-4 text-slate-500" />
            </button>
          )}
          <input
            ref={ref}
            onFocus={(e) => { setFocused(true); props.onFocus?.(e); }}
            onBlur={(e) => { setFocused(false); props.onBlur?.(e); }}
            className={`
              w-full bg-slate-800 text-slate-100 placeholder-slate-500
              rounded-lg px-3 py-2 text-sm
              border transition-colors duration-200
              focus:outline-none focus:ring-2
              ${error ? 'focus:ring-red-500/30' : success ? 'focus:ring-emerald-500/30' : 'focus:ring-violet-500/30'}
              ${borderColor}
              ${Icon && iconPosition === 'left' ? 'pl-10' : ''}
              ${Icon && iconPosition === 'right' ? 'pr-10' : ''}
              ${props.disabled ? 'opacity-50 cursor-not-allowed' : ''}
              ${className}
            `}
            {...props}
          />
        </div>
        {error && <p className="text-xs text-red-400">{error}</p>}
        {hint && !error && <p className="text-xs text-slate-500">{hint}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
