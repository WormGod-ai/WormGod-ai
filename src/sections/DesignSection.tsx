import SectionHeader from '../components/SectionHeader';

const palette = [
  {
    title: 'Primaire — Violet',
    swatches: [
      { name: '950', hex: '#2e1065', label: 'Fond profond' },
      { name: '900', hex: '#4a044e', label: '' },
      { name: '800', hex: '#6b21a8', label: 'Principale' },
      { name: '700', hex: '#7c3aed', label: 'Boutons primaires' },
      { name: '600', hex: '#9333ea', label: 'Hover' },
      { name: '500', hex: '#a855f7', label: 'Focus ring' },
      { name: '400', hex: '#c084fc', label: 'Accents' },
      { name: '300', hex: '#d8b4fe', label: 'Texte accentué' },
    ],
  },
  {
    title: 'Neutres — Slate',
    swatches: [
      { name: '950', hex: '#020617', label: 'Fond global' },
      { name: '900', hex: '#0f172a', label: 'Panneaux' },
      { name: '800', hex: '#1e293b', label: 'Cards' },
      { name: '700', hex: '#334155', label: 'Bordures' },
      { name: '600', hex: '#475569', label: 'Icônes inactives' },
      { name: '400', hex: '#94a3b8', label: 'Texte secondaire' },
      { name: '200', hex: '#e2e8f0', label: 'Texte clair' },
      { name: '50', hex: '#f8fafc', label: 'Texte sur fond sombre' },
    ],
  },
];

const states = [
  { name: 'Succès', bg: '#064e3b', text: '#6ee7b7', border: '#065f46', label: 'Opération réussie' },
  { name: 'Erreur', bg: '#450a0a', text: '#fca5a5', border: '#7f1d1d', label: 'Problème détecté' },
  { name: 'Avertissement', bg: '#451a03', text: '#fcd34d', border: '#78350f', label: 'Attention requise' },
  { name: 'Information', bg: '#0c1a4e', text: '#93c5fd', border: '#1d4ed8', label: 'Notification neutre' },
];

const typography = [
  { role: 'Display H1', size: '48px / 3rem', weight: '800', usage: 'Hero landing page', family: 'Inter' },
  { role: 'Titre H2', size: '32px / 2rem', weight: '700', usage: 'Titres de section', family: 'Inter' },
  { role: 'Titre H3', size: '20px / 1.25rem', weight: '600', usage: 'Sous-titres, cartes', family: 'Inter' },
  { role: 'Body large', size: '16px / 1rem', weight: '400', usage: 'Texte de description', family: 'Inter' },
  { role: 'Body', size: '14px / 0.875rem', weight: '400', usage: 'Texte principal UI', family: 'Inter' },
  { role: 'Small / label', size: '12px / 0.75rem', weight: '500', usage: 'Labels, badges, captions', family: 'Inter' },
  { role: 'Code / mono', size: '13px / 0.8125rem', weight: '400', usage: 'Éditeur, routes, tokens', family: 'JetBrains Mono' },
];

const spacing = [
  { token: 'xs', value: '4px', usage: 'Espacement intérieur compact' },
  { token: 'sm', value: '8px', usage: 'Padding boutons compacts' },
  { token: 'md', value: '16px', usage: 'Padding standard cards/inputs' },
  { token: 'lg', value: '24px', usage: 'Espacement entre sections' },
  { token: 'xl', value: '32px', usage: 'Marges de layout' },
  { token: '2xl', value: '48px', usage: 'Espacement grandes sections' },
  { token: '3xl', value: '64px', usage: 'Hero padding vertical' },
];

const radii = [
  { token: 'sm', value: '4px', usage: 'Badges, tags' },
  { token: 'md', value: '8px', usage: 'Boutons, inputs, menus' },
  { token: 'lg', value: '12px', usage: 'Cartes, modals' },
  { token: 'xl', value: '16px', usage: 'Panneaux, sections' },
  { token: '2xl', value: '24px', usage: 'Hero cards, feature blocks' },
  { token: 'full', value: '9999px', usage: 'Badges pill, avatars, toggles' },
];

export default function DesignSection() {
  return (
    <div>
      <SectionHeader
        number="8"
        title="Charte graphique"
        description="Système de design complet pour WormGod.ai : palette violette, typographie, espacements, arrondis et états UI."
      />

      {/* Palette */}
      <div className="space-y-6 mb-10">
        {palette.map((group) => (
          <div key={group.title}>
            <h3 className="text-white font-semibold text-sm mb-3">{group.title}</h3>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {group.swatches.map((s) => (
                <div key={s.name} className="space-y-1.5">
                  <div
                    className="w-full h-12 rounded-lg border border-white/10"
                    style={{ backgroundColor: s.hex }}
                  />
                  <div>
                    <div className="text-slate-400 text-xs font-mono">{s.name}</div>
                    <div className="text-slate-600 text-xs font-mono">{s.hex}</div>
                    {s.label && <div className="text-slate-500 text-xs">{s.label}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* State colors */}
      <h3 className="text-white font-semibold text-sm mb-4">Couleurs d'état</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
        {states.map((s) => (
          <div
            key={s.name}
            className="flex items-center gap-3 px-4 py-3 rounded-xl border"
            style={{ backgroundColor: s.bg, borderColor: s.border }}
          >
            <div className="w-8 h-8 rounded-lg flex-shrink-0" style={{ backgroundColor: s.border }} />
            <div>
              <div className="font-semibold text-sm" style={{ color: s.text }}>{s.name}</div>
              <div className="text-xs" style={{ color: s.text, opacity: 0.7 }}>{s.label}</div>
            </div>
            <code className="ml-auto text-xs font-mono" style={{ color: s.text }}>{s.text}</code>
          </div>
        ))}
      </div>

      {/* Typography */}
      <h3 className="text-white font-semibold text-sm mb-4">Typographie</h3>
      <div className="rounded-xl border border-slate-800 overflow-hidden mb-10">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-900">
              <th className="text-left px-4 py-3 text-slate-500 text-xs">Rôle</th>
              <th className="text-left px-4 py-3 text-slate-500 text-xs">Taille</th>
              <th className="text-left px-4 py-3 text-slate-500 text-xs">Graisse</th>
              <th className="text-left px-4 py-3 text-slate-500 text-xs">Police</th>
              <th className="text-left px-4 py-3 text-slate-500 text-xs">Usage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {typography.map((t) => (
              <tr key={t.role} className="hover:bg-slate-800/30">
                <td className="px-4 py-3 text-violet-300 text-xs font-medium">{t.role}</td>
                <td className="px-4 py-3 text-slate-200 text-xs font-mono">{t.size}</td>
                <td className="px-4 py-3 text-slate-400 text-xs">{t.weight}</td>
                <td className="px-4 py-3 text-slate-400 text-xs font-mono">{t.family}</td>
                <td className="px-4 py-3 text-slate-500 text-xs">{t.usage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Spacing & radii */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-white font-semibold text-sm mb-4">Système d'espacement (base 8px)</h3>
          <div className="space-y-2">
            {spacing.map((s) => (
              <div key={s.token} className="flex items-center gap-3 bg-slate-900/40 border border-slate-800 rounded-lg px-3 py-2.5">
                <div className="w-16 flex-shrink-0">
                  <div className="h-2 bg-violet-600 rounded" style={{ width: s.value === '4px' ? 4 : s.value === '8px' ? 8 : s.value === '16px' ? 16 : s.value === '24px' ? 24 : s.value === '32px' ? 32 : s.value === '48px' ? 48 : 64 }} />
                </div>
                <code className="text-violet-400 text-xs font-mono w-8">{s.token}</code>
                <code className="text-slate-400 text-xs font-mono w-10">{s.value}</code>
                <span className="text-slate-500 text-xs">{s.usage}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-white font-semibold text-sm mb-4">Arrondis (border-radius)</h3>
          <div className="space-y-2">
            {radii.map((r) => (
              <div key={r.token} className="flex items-center gap-3 bg-slate-900/40 border border-slate-800 rounded-lg px-3 py-2.5">
                <div
                  className="w-8 h-8 bg-violet-700/40 border border-violet-600/40 flex-shrink-0"
                  style={{ borderRadius: r.value === '9999px' ? '9999px' : r.value }}
                />
                <code className="text-violet-400 text-xs font-mono w-8">{r.token}</code>
                <code className="text-slate-400 text-xs font-mono w-14">{r.value}</code>
                <span className="text-slate-500 text-xs">{r.usage}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
