import React from 'react';

interface CardProps {
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  icon,
  children,
  className = '',
  onClick,
  hoverable = false,
}) => {
  return (
    <div
      onClick={onClick}
      className={`
        bg-slate-900 border border-slate-800 rounded-xl p-5
        ${hoverable ? 'hover:border-slate-700 hover:shadow-lg hover:shadow-slate-900/50 cursor-pointer transition-all duration-200' : ''}
        ${className}
      `}
    >
      {(title || subtitle || icon) && (
        <div className="flex items-start gap-3 mb-4">
          {icon && <div className="w-8 h-8 rounded-lg bg-violet-700/20 flex items-center justify-center flex-shrink-0 text-violet-400">{icon}</div>}
          <div className="min-w-0">
            {title && <h3 className="text-base font-semibold text-slate-100">{title}</h3>}
            {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
          </div>
        </div>
      )}
      {children}
    </div>
  );
};
