import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { features, uiComponents } from '../data/features';

export default function FeaturesSection() {
  const [openFeature, setOpenFeature] = useState<string | null>(features[0].id);
  const [tab, setTab] = useState<'features' | 'ui'>('features');

  return (
    <div>
      <SectionHeader
        number="3"
        title="Fonctionnalités principales & Composants UI"
        description="Détail des 17 fonctionnalités clés de la plateforme et des 14 composants UI principaux."
      />

      {/* Tab switcher */}
      <div className="flex gap-1 mb-6 bg-slate-900 border border-slate-800 rounded-xl p-1 w-fit">
        <button
          onClick={() => setTab('features')}
          className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${tab === 'features' ? 'bg-violet-700 text-white' : 'text-slate-400 hover:text-slate-200'}`}
        >
          Fonctionnalités (17)
        </button>
        <button
          onClick={() => setTab('ui')}
          className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${tab === 'ui' ? 'bg-violet-700 text-white' : 'text-slate-400 hover:text-slate-200'}`}
        >
          Composants UI (14)
        </button>
      </div>

      {tab === 'features' && (
        <div className="space-y-2">
          {features.map((f, idx) => {
            const isOpen = openFeature === f.id;
            return (
              <div key={f.id} className={`rounded-xl border transition-colors ${isOpen ? 'border-violet-700/40 bg-slate-900' : 'border-slate-800 bg-slate-900/40'}`}>
                <button onClick={() => setOpenFeature(isOpen ? null : f.id)} className="w-full flex items-center gap-3 px-5 py-4 text-left">
                  {isOpen
                    ? <ChevronDown className="w-4 h-4 text-violet-400 flex-shrink-0" />
                    : <ChevronRight className="w-4 h-4 text-slate-500 flex-shrink-0" />
                  }
                  <span className="text-slate-600 text-xs w-5 flex-shrink-0">{String(idx + 1).padStart(2, '0')}</span>
                  <div>
                    <span className="text-white font-medium text-sm">{f.name}</span>
                    {!isOpen && <p className="text-slate-500 text-xs mt-0.5">{f.description}</p>}
                  </div>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5">
                    <p className="text-slate-300 text-sm mb-4 leading-relaxed">{f.description}</p>
                    <ul className="space-y-2">
                      {f.details.map((d, i) => (
                        <li key={i} className="flex items-start gap-2.5 bg-slate-800/40 rounded-lg px-3 py-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-1.5 flex-shrink-0" />
                          <span className="text-slate-300 text-xs leading-relaxed">{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {tab === 'ui' && (
        <div className="grid grid-cols-1 gap-4">
          {uiComponents.map((c) => (
            <div key={c.name} className="rounded-xl border border-slate-800 bg-slate-900/40 p-5">
              <h3 className="text-white font-semibold text-sm mb-1">{c.name}</h3>
              <p className="text-slate-400 text-xs mb-3">{c.description}</p>
              <ul className="space-y-1.5">
                {c.specs.map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-1.5 flex-shrink-0" />
                    <span className="text-slate-300">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
