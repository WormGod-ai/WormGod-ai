interface Props {
  children: React.ReactNode;
  variant?: 'violet' | 'blue' | 'green' | 'amber' | 'red' | 'slate';
}

const variants = {
  violet: 'bg-violet-900/40 text-violet-300 border-violet-700/40',
  blue: 'bg-blue-900/40 text-blue-300 border-blue-700/40',
  green: 'bg-emerald-900/40 text-emerald-300 border-emerald-700/40',
  amber: 'bg-amber-900/40 text-amber-300 border-amber-700/40',
  red: 'bg-red-900/40 text-red-300 border-red-700/40',
  slate: 'bg-slate-700/40 text-slate-400 border-slate-600/40',
};

export default function Badge({ children, variant = 'slate' }: Props) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${variants[variant]}`}>
      {children}
    </span>
  );
}
