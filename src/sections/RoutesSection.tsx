import { useState } from 'react';
import { ChevronDown, ChevronRight, CheckCircle, XCircle, Info, ArrowRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { routes } from '../data/routes';

export default function RoutesSection() {
  const [open, setOpen] = useState<string | null>(routes[0].url);

  const toggle = (url: string) => setOpen(open === url ? null : url);

  return (
    <div>
      <SectionHeader
        number="2"
        title="Navigation & Routes"
        description="Détail de chaque page : objectif, contenu affiché, actions disponibles, boutons, modals, messages et redirections."
      />
      <div className="space-y-2">
        {routes.map((route) => {
          const isOpen = open === route.url;
          return (
            <div key={route.url} className={`rounded-xl border transition-colors ${isOpen ? 'border-violet-700/40 bg-slate-900' : 'border-slate-800 bg-slate-900/40'}`}>
              <button
                onClick={() => toggle(route.url)}
                className="w-full flex items-center gap-3 px-5 py-4 text-left"
              >
                {isOpen
                  ? <ChevronDown className="w-4 h-4 text-violet-400 flex-shrink-0" />
                  : <ChevronRight className="w-4 h-4 text-slate-500 flex-shrink-0" />
                }
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-white font-medium text-sm">{route.name}</span>
                    <code className="text-xs text-violet-400 bg-violet-900/20 border border-violet-700/30 px-2 py-0.5 rounded font-mono">{route.url}</code>
                  </div>
                </div>
              </button>
              {isOpen && (
                <div className="px-5 pb-5 space-y-4">
                  {/* Objective */}
                  <div>
                    <h4 className="text-slate-400 text-xs uppercase tracking-widest mb-2">Objectif</h4>
                    <p className="text-slate-200 text-sm leading-relaxed">{route.objective}</p>
                  </div>

                  {/* Display */}
                  <div>
                    <h4 className="text-slate-400 text-xs uppercase tracking-widest mb-2">Informations affichées</h4>
                    <ul className="space-y-1">
                      {route.display.map((d, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-1.5 flex-shrink-0" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Buttons */}
                  <div>
                    <h4 className="text-slate-400 text-xs uppercase tracking-widest mb-2">Boutons & comportements</h4>
                    <div className="space-y-2">
                      {route.buttons.map((b, i) => (
                        <div key={i} className="flex items-start gap-3 bg-slate-800/50 rounded-lg px-3 py-2.5">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-violet-700/30 border border-violet-600/30 text-violet-300 text-xs font-medium flex-shrink-0">{b.label}</span>
                          <div className="flex items-start gap-1.5 flex-1 min-w-0">
                            <ArrowRight className="w-3 h-3 text-slate-500 mt-0.5 flex-shrink-0" />
                            <span className="text-slate-300 text-xs leading-relaxed">{b.behavior}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Modals */}
                  {route.modals && route.modals.length > 0 && (
                    <div>
                      <h4 className="text-slate-400 text-xs uppercase tracking-widest mb-2">Modals</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {route.modals.map((m, i) => (
                          <span key={i} className="text-xs text-blue-300 bg-blue-900/20 border border-blue-700/30 px-2.5 py-1 rounded-full">{m}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Messages */}
                  {route.messages && route.messages.length > 0 && (
                    <div>
                      <h4 className="text-slate-400 text-xs uppercase tracking-widest mb-2">Messages d'état</h4>
                      <div className="space-y-1.5">
                        {route.messages.map((m, i) => (
                          <div key={i} className={`flex items-start gap-2 rounded-lg px-3 py-2 text-xs ${
                            m.type === 'success' ? 'bg-emerald-900/20 border border-emerald-700/30 text-emerald-300' :
                            m.type === 'error' ? 'bg-red-900/20 border border-red-700/30 text-red-300' :
                            'bg-blue-900/20 border border-blue-700/30 text-blue-300'
                          }`}>
                            {m.type === 'success' ? <CheckCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" /> :
                             m.type === 'error' ? <XCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" /> :
                             <Info className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />}
                            {m.text}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Redirects */}
                  {route.redirects && route.redirects.length > 0 && (
                    <div>
                      <h4 className="text-slate-400 text-xs uppercase tracking-widest mb-2">Redirections possibles</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {route.redirects.map((r, i) => (
                          <code key={i} className="text-xs text-slate-300 bg-slate-800 border border-slate-700 px-2.5 py-1 rounded font-mono">{r}</code>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
