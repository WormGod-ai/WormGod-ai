import { useState } from 'react';
import { Check, X, ChevronDown, ChevronRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { sharingRoles, permissionsMatrix } from '../data/roles';

const columns = [
  { key: 'superAdmin',      label: 'Super Admin',      short: 'S.Admin',  color: 'text-violet-400' },
  { key: 'admin',           label: 'Admin',             short: 'Admin',    color: 'text-orange-400' },
  { key: 'enterpriseOwner', label: 'Enterprise Owner',  short: 'E.Owner',  color: 'text-amber-400'  },
  { key: 'teamOwner',       label: 'Team Owner',        short: 'T.Owner',  color: 'text-emerald-400'},
  { key: 'teamManager',     label: 'Team Manager',      short: 'T.Mgr',    color: 'text-cyan-400'   },
  { key: 'developer',       label: 'Developer',         short: 'Dev',      color: 'text-blue-400'   },
  { key: 'viewer',          label: 'Viewer',            short: 'Viewer',   color: 'text-slate-400'  },
];

const categories = ['Projets', 'Équipes', 'Organisation', 'Administration', 'Compte'] as const;

export default function SharingSection() {
  const [tab, setTab] = useState<'sharing' | 'matrix'>('sharing');
  const [openCategory, setOpenCategory] = useState<string>('Projets');

  return (
    <div>
      <SectionHeader
        number="5 & 6"
        title="Rôles de partage & Matrice des permissions"
        description="3 rôles de partage de projet (par ressource) et la matrice complète des 40+ permissions par rôle système."
      />

      <div className="flex gap-1 mb-6 bg-slate-900 border border-slate-800 rounded-xl p-1 w-fit">
        <button
          onClick={() => setTab('sharing')}
          className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${tab === 'sharing' ? 'bg-violet-700 text-white' : 'text-slate-400 hover:text-slate-200'}`}
        >
          3 rôles de partage
        </button>
        <button
          onClick={() => setTab('matrix')}
          className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${tab === 'matrix' ? 'bg-violet-700 text-white' : 'text-slate-400 hover:text-slate-200'}`}
        >
          Matrice des permissions (40+)
        </button>
      </div>

      {tab === 'sharing' && (
        <div className="space-y-4">
          <p className="text-slate-400 text-sm leading-relaxed">
            Les rôles de partage s'appliquent <strong className="text-slate-200">par projet</strong>, indépendamment du rôle système de l'utilisateur.
            Un Developer peut être Project Owner d'un projet et Project Viewer d'un autre.
          </p>

          {sharingRoles.map((sr) => (
            <div key={sr.name} className={`rounded-2xl border p-5 ${sr.bg}`}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className={`text-xl font-bold ${sr.color}`}>{sr.name}</h3>
                  <p className="text-slate-400 text-xs mt-0.5">{sr.label}</p>
                </div>
                <div className="flex flex-wrap gap-2 justify-end">
                  {[
                    { k: 'read',             l: 'Lecture'     },
                    { k: 'write',            l: 'Écriture'    },
                    { k: 'edit',             l: 'Modification'},
                    { k: 'delete',           l: 'Suppression' },
                    { k: 'invite',           l: 'Invitation'  },
                    { k: 'deploy',           l: 'Déploiement' },
                    { k: 'changeSettings',   l: 'Paramètres'  },
                    { k: 'transferOwnership',l: 'Transfert'   },
                  ].map((item) => {
                    const val = sr[item.k as keyof typeof sr] as boolean;
                    return (
                      <span key={item.k} className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border ${val ? 'bg-emerald-900/30 border-emerald-700/40 text-emerald-300' : 'bg-slate-800/50 border-slate-700/40 text-slate-600 line-through'}`}>
                        {val ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                        {item.l}
                      </span>
                    );
                  })}
                </div>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed mb-4">{sr.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
                  <h4 className="text-emerald-400 text-xs font-semibold uppercase tracking-widest mb-3">Permissions accordées</h4>
                  <ul className="space-y-1.5">
                    {sr.permissions.map((p, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-emerald-300">
                        <Check className="w-3 h-3 mt-0.5 flex-shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
                  <h4 className="text-red-400 text-xs font-semibold uppercase tracking-widest mb-3">Actions interdites</h4>
                  <ul className="space-y-1.5">
                    {sr.forbidden.map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-red-300">
                        <X className="w-3 h-3 mt-0.5 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 pt-3 border-t border-slate-800">
                    <span className="text-slate-500 text-xs font-semibold uppercase tracking-widest">Cas d'usage</span>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">{sr.useCases}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'matrix' && (
        <div className="space-y-2">
          <p className="text-slate-400 text-sm leading-relaxed mb-4">
            Matrice complète des <strong className="text-slate-200">40+ actions</strong> par rôle système.
            Organisée en 5 catégories : Projets, Équipes, Organisation Enterprise, Administration, Compte personnel.
          </p>

          {categories.map((cat) => {
            const rows = permissionsMatrix.filter(r => r.category === cat);
            const isOpen = openCategory === cat;
            return (
              <div key={cat} className={`rounded-xl border transition-colors ${isOpen ? 'border-violet-700/40 bg-slate-900' : 'border-slate-800 bg-slate-900/40'}`}>
                <button
                  onClick={() => setOpenCategory(isOpen ? '' : cat)}
                  className="w-full flex items-center gap-3 px-5 py-3 text-left"
                >
                  {isOpen
                    ? <ChevronDown className="w-4 h-4 text-violet-400 flex-shrink-0" />
                    : <ChevronRight className="w-4 h-4 text-slate-500 flex-shrink-0" />
                  }
                  <span className="text-white font-medium text-sm">{cat}</span>
                  <span className="text-slate-500 text-xs ml-1">({rows.length} actions)</span>
                </button>

                {isOpen && (
                  <div className="px-2 pb-3 overflow-x-auto">
                    <table className="w-full min-w-[640px]">
                      <thead>
                        <tr className="border-b border-slate-800">
                          <th className="text-left px-3 py-2 text-slate-500 text-xs font-medium w-64">Action</th>
                          {columns.map((c) => (
                            <th key={c.key} className="px-2 py-2 text-center w-16">
                              <span className={`text-xs font-semibold ${c.color}`}>{c.short}</span>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/40">
                        {rows.map((row, i) => (
                          <tr key={i} className="hover:bg-slate-800/30 transition-colors">
                            <td className="px-3 py-2.5 text-slate-300 text-xs leading-relaxed">{row.action}</td>
                            {columns.map((c) => {
                              const val = row[c.key as keyof typeof row] as boolean;
                              return (
                                <td key={c.key} className="px-2 py-2.5 text-center">
                                  {val
                                    ? <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                                    : <X className="w-3.5 h-3.5 text-slate-700 mx-auto" />
                                  }
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
