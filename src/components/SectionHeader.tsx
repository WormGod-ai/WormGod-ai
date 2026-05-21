interface Props {
  number: string;
  title: string;
  description?: string;
}

export default function SectionHeader({ number, title, description }: Props) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        <span className="w-8 h-8 rounded-lg bg-violet-700/30 border border-violet-700/40 flex items-center justify-center text-violet-400 font-bold text-sm flex-shrink-0">
          {number}
        </span>
        <h2 className="text-2xl font-bold text-white tracking-tight">{title}</h2>
      </div>
      {description && <p className="text-slate-400 text-sm leading-relaxed ml-11">{description}</p>}
    </div>
  );
}
