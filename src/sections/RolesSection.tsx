import { useState } from 'react';
import { Check, X } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { roles } from '../data/roles';

const levelColors = [
  '', // 0
  'border-slate-600/40 bg-slate-800/30', // Viewer
  'border-blue-700/30 bg-blue-900/20', // Developer
  'border-cyan-700/30 bg-cyan-900/20', // Team Manager
  'border-emerald-700/30 bg-emerald-900/20', // Team Owner
  'border-amber-700/30 bg-amber-900/20', // Enterprise Owner
  'border-orange-700/30 bg-orange-900/20', // Admin
  'border-violet-700/30 bg-violet-900/20', // Super Admin
];

const levelText = [
  '',
  'text-slate-400',
  'text-blue-400',
  'text-cyan-400',
  'text-emerald-400',
  'text-amber-400',
  'text-orange-400',
  'text-violet-400',
];

export default function RolesSection() {
  const [selected, setSelected] = useState('super-admin');
  const role = roles.find((r) => r.id === selected)!;

  return (
    <div>
      <SectionHeader
        number="4"
        title="Système de rôles (7 niveaux)"
        description="WormGod.ai implémente 7 niveaux de rôles hiérarchiques, du Viewer au Super Admin."
      />

      {/* Role selector */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[...roles].reverse().map((r) => (
          <button
            key={r.id}
            onClick={() => setSelected(r.id)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${
              selected === r.id
                ? `${levelColors[r.level]} ${levelText[r.level]} border-opacity-100`
                : 'border-slate-800 text-slate-500 hover:text-slate-300 bg-transparent'
            }`}
          >
            <span className="mr-1.5 opacity-60">Niv.{r.level}</span>
            {r.name}
          </button>
        ))}
      </div>

      {/* Role detail */}
      <div className={`rounded-2xl border p-6 ${levelColors[role.level]}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className={`text-3xl font-black ${levelText[role.level]}`}>#{role.level}</div>
          <div>
            <h3 className="text-white font-bold text-xl">{role.name}</h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">{role.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-slate-900/60 border border-slate-800 p-4">
            <h4 className="text-slate-400 text-xs uppercase tracking-widest mb-3">Responsabilités</h4>
            <ul className="space-y-1.5">
              {role.responsibilities.map((r, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                  <span className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${levelText[role.level].replace('text', 'bg')}`} />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-slate-900/60 border border-slate-800 p-4">
            <h4 className="text-slate-400 text-xs uppercase tracking-widest mb-3">Permissions accordées</h4>
            <ul className="space-y-1.5">
              {role.permissions.map((p, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-emerald-300">
                  <Check className="w-3 h-3 mt-0.5 flex-shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-slate-900/60 border border-slate-800 p-4">
            <h4 className="text-slate-400 text-xs uppercase tracking-widest mb-3">Actions interdites</h4>
            <ul className="space-y-1.5">
              {role.forbiddenActions.map((a, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-red-300">
                  <X className="w-3 h-3 mt-0.5 flex-shrink-0" />
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-slate-900/60 border border-slate-800 p-4">
            <h4 className="text-slate-400 text-xs uppercase tracking-widest mb-3">Pages accessibles</h4>
            <ul className="space-y-1.5">
              {role.accessiblePages.map((p, i) => (
                <li key={i} className="flex items-start gap-2">
                  <code className="text-xs text-violet-300 bg-violet-900/20 border border-violet-700/20 px-1.5 py-0.5 rounded font-mono">{p}</code>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
