import { useState } from 'react';
import { FileText, LayoutGrid as Layout, Map, Zap, Shield, Share2, Table, Layers, Palette, GitBranch, Server, Sparkles, Menu, X, Cpu, Rocket } from 'lucide-react';
import { sections } from '../data/sections';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  FileText, Layout, Map, Zap, Shield, Share2, Table,
  Layers, Palette, GitBranch, Server, Sparkles, Rocket,
};

interface Props {
  activeSection: string;
  onSelect: (id: string) => void;
}

export default function Sidebar({ activeSection, onSelect }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const nav = (
    <nav className="flex flex-col h-full">
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-slate-800">
        <div className="w-8 h-8 rounded-lg bg-violet-700 flex items-center justify-center flex-shrink-0">
          <Cpu className="w-4 h-4 text-white" />
        </div>
        <div className="leading-tight">
          <div className="text-white font-bold text-sm tracking-wide">WormGod<span className="text-violet-400">.ai</span></div>
          <div className="text-slate-500 text-xs">Cahier des charges</div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {sections.map((s) => {
          const Icon = iconMap[s.icon];
          const active = activeSection === s.id;
          return (
            <button
              key={s.id}
              onClick={() => { onSelect(s.id); setMobileOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-150 group ${
                active
                  ? 'bg-violet-700/20 border border-violet-700/40 text-white'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
              }`}
            >
              {active && <span className="absolute left-0 w-0.5 h-6 bg-violet-500 rounded-r" />}
              <span className={`w-5 h-5 flex-shrink-0 flex items-center justify-center ${active ? 'text-violet-400' : 'text-slate-500 group-hover:text-slate-300'}`}>
                <Icon className="w-4 h-4" />
              </span>
              <span className="text-xs font-medium leading-tight">
                <span className={`mr-1 ${active ? 'text-violet-400' : 'text-slate-600'}`}>{s.number}.</span>
                {s.title}
              </span>
            </button>
          );
        })}
      </div>
      <div className="px-4 py-4 border-t border-slate-800">
        <div className="text-xs text-slate-600">Projet de fin d'étude · 2026</div>
      </div>
    </nav>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 w-9 h-9 bg-slate-800 border border-slate-700 rounded-lg flex items-center justify-center"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X className="w-4 h-4 text-slate-300" /> : <Menu className="w-4 h-4 text-slate-300" />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/60" onClick={() => setMobileOpen(false)} />
      )}

      {/* Mobile sidebar */}
      <div className={`lg:hidden fixed left-0 top-0 bottom-0 w-64 bg-slate-950 border-r border-slate-800 z-40 transform transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        {nav}
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:flex flex-col w-64 bg-slate-950 border-r border-slate-800 flex-shrink-0 fixed top-0 left-0 bottom-0 z-30">
        {nav}
      </div>
    </>
  );
}
