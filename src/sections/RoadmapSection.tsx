import { CheckCircle, Clock, Lightbulb, Rocket, ChevronDown, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { roadmap, techVision } from '../data/roadmap';

const statusConfig = {
  done:    { label: 'Réalisé',  color: 'text-emerald-400', bg: 'bg-emerald-900/20 border-emerald-700/30', icon: CheckCircle },
  current: { label: 'En cours', color: 'text-blue-400',    bg: 'bg-blue-900/20 border-blue-700/30',       icon: Clock       },
  planned: { label: 'Planifié', color: 'text-violet-400',  bg: 'bg-violet-900/20 border-violet-700/30',   icon: Lightbulb   },
  future:  { label: 'Vision',   color: 'text-amber-400',   bg: 'bg-amber-900/20 border-amber-700/30',     icon: Rocket      },
};

const categoryColors: Record<string, string> = {
  'IA':            'bg-violet-900/40 text-violet-300 border-violet-700/40',
  'Éditeur':       'bg-blue-900/40 text-blue-300 border-blue-700/40',
  'Auth':          'bg-amber-900/40 text-amber-300 border-amber-700/40',
  'Sécurité':      'bg-red-900/40 text-red-300 border-red-700/40',
  'Collaboration': 'bg-cyan-900/40 text-cyan-300 border-cyan-700/40',
  'Enterprise':    'bg-orange-900/40 text-orange-300 border-orange-700/40',
  'Analytics':     'bg-teal-900/40 text-teal-300 border-teal-700/40',
  'DevOps':        'bg-slate-700/40 text-slate-300 border-slate-600/40',
  'IA Créative':   'bg-pink-900/40 text-pink-300 border-pink-700/40',
  'Sectoriel':     'bg-lime-900/40 text-lime-300 border-lime-700/40',
  'Plateforme':    'bg-sky-900/40 text-sky-300 border-sky-700/40',
  'Académique':    'bg-emerald-900/40 text-emerald-300 border-emerald-700/40',
};

export default function RoadmapSection() {
  const [open, setOpen] = useState<string>('Phase 1');

  return (
    <div>
      <SectionHeader
        number="12"
        title="Roadmap & Vision long terme"
        description="WormGod.ai est conçu pour évoluer au-delà d'un simple éditeur IA. 4 phases d'évolution vers une plateforme tout-en-un incluant Deep Search, analyse sectorielle, avatars IA et marketplace."
      />

      {/* Phase timeline */}
      <div className="relative mb-10">
        <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-blue-600 via-violet-600 to-amber-600 opacity-30" />
        <div className="space-y-3 pl-0">
          {roadmap.map((phase) => {
            const cfg = statusConfig[phase.status];
            const Icon = cfg.icon;
            const isOpen = open === phase.phase;
            return (
              <div key={phase.phase} className="relative pl-12">
                <div className={`absolute left-0 top-4 w-8 h-8 rounded-full border flex items-center justify-center ${cfg.bg}`}>
                  <Icon className={`w-4 h-4 ${cfg.color}`} />
                </div>

                <div className={`rounded-xl border transition-colors ${isOpen ? cfg.bg : 'border-slate-800 bg-slate-900/30'}`}>
                  <button
                    onClick={() => setOpen(isOpen ? '' : phase.phase)}
                    className="w-full flex items-start gap-3 px-5 py-4 text-left"
                  >
                    {isOpen
                      ? <ChevronDown className={`w-4 h-4 mt-0.5 flex-shrink-0 ${cfg.color}`} />
                      : <ChevronRight className="w-4 h-4 mt-0.5 flex-shrink-0 text-slate-500" />
                    }
                    <div className="flex-1">
                      <div className="flex items-center flex-wrap gap-2 mb-1">
                        <span className="text-white font-semibold text-sm">{phase.phase} — {phase.title}</span>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${cfg.bg} ${cfg.color}`}>
                          {cfg.label}
                        </span>
                      </div>
                      <span className="text-slate-500 text-xs">{phase.period}</span>
                    </div>
                    <span className="text-slate-500 text-xs flex-shrink-0 mt-1">{phase.features.length} fonctionnalités</span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5">
                      <div className="grid grid-cols-1 gap-2.5">
                        {phase.features.map((f, i) => (
                          <div key={i} className="flex items-start gap-3 bg-slate-900/60 border border-slate-800 rounded-lg px-4 py-3">
                            <span className={`text-xs px-2 py-0.5 rounded-full border flex-shrink-0 mt-0.5 ${categoryColors[f.category] ?? 'bg-slate-700/40 text-slate-400 border-slate-600/40'}`}>
                              {f.category}
                            </span>
                            <div>
                              <div className="text-white text-xs font-medium mb-0.5">{f.name}</div>
                              <div className="text-slate-400 text-xs leading-relaxed">{f.description}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Technical vision */}
      <h3 className="text-white font-semibold text-sm mb-4">Vision technique long terme</h3>
      <div className="grid grid-cols-1 gap-4">
        {techVision.map((v) => (
          <div key={v.area} className="rounded-xl border border-slate-800 bg-slate-900/40 p-5">
            <h4 className="text-violet-400 font-semibold text-sm mb-3">{v.area}</h4>
            <ul className="space-y-2">
              {v.items.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-1.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
