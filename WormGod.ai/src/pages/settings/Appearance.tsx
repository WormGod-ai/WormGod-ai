import React, { useState } from 'react';
import { Sun, Moon, Monitor, Check } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { useTheme } from '../../context/ThemeContext';
import type { Theme, Language } from '../../types';

const themes: { id: Theme; label: string; icon: React.ElementType; preview: string }[] = [
  { id: 'dark', label: 'Sombre', icon: Moon, preview: 'bg-slate-900 text-slate-100 border-slate-700' },
  { id: 'light', label: 'Clair', icon: Sun, preview: 'bg-white text-slate-900 border-slate-200' },
  { id: 'system', label: 'Système', icon: Monitor, preview: 'bg-gradient-to-r from-slate-900 to-white text-slate-700 border-slate-400' },
];

const languages: { id: Language; label: string }[] = [
  { id: 'fr', label: 'Français' },
  { id: 'en', label: 'English' },
  { id: 'ar', label: 'العربية' },
  { id: 'es', label: 'Español' },
  { id: 'de', label: 'Deutsch' },
];

const fonts = [
  { id: 'jetbrains', label: 'JetBrains Mono', sample: 'Aa', style: 'font-mono' },
  { id: 'firacode', label: 'Fira Code', sample: 'Aa', style: 'font-mono' },
  { id: 'cascadia', label: 'Cascadia Code', sample: 'Aa', style: 'font-mono' },
];

const densities = [
  { id: 'compact', label: 'Compact', desc: 'Plus d\'informations à l\'écran' },
  { id: 'normal', label: 'Normal', desc: 'Équilibre standard' },
  { id: 'spacious', label: 'Spacieux', desc: 'Plus d\'espace et de confort' },
];

export function Appearance() {
  const { theme, setTheme, resolved } = useTheme();
  const [language, setLanguage] = useState<Language>('fr');
  const [font, setFont] = useState('jetbrains');
  const [fontSize, setFontSize] = useState(14);
  const [density, setDensity] = useState('normal');

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Apparence</h1>
        <p className="text-sm text-slate-500 mt-1">Personnalisez votre expérience visuelle</p>
      </div>

      <Card title="Thème" subtitle="Choisissez votre thème préféré">
        <div className="grid grid-cols-3 gap-4">
          {themes.map((t) => (
            <button
              key={t.id}
              onClick={() => setTheme(t.id)}
              className={`relative rounded-xl border-2 overflow-hidden transition-all ${
                theme === t.id ? 'border-violet-500 shadow-lg shadow-violet-500/10' : 'border-slate-700 hover:border-slate-600'
              }`}
            >
              <div className={`h-24 ${t.preview} flex items-center justify-center`}>
                <t.icon className="h-8 w-8 opacity-50" />
              </div>
              <div className="bg-slate-800 px-3 py-2 flex items-center justify-between">
                <span className="text-sm text-slate-200">{t.label}</span>
                {theme === t.id && (
                  <div className="w-5 h-5 rounded-full bg-violet-600 flex items-center justify-center">
                    <Check className="h-3 w-3 text-white" />
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
        <div className="mt-3 text-xs text-slate-500">
          Thème actuel : <span className="font-medium text-slate-300 capitalize">{resolved}</span>
          {theme === 'system' && ' (suit les préférences système)'}
        </div>
      </Card>

      <Card title="Langue" subtitle="Langue de l'interface">
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value as Language)}
          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-violet-500"
        >
          {languages.map((l) => (
            <option key={l.id} value={l.id}>{l.label}</option>
          ))}
        </select>
      </Card>

      <Card title="Police de l'éditeur" subtitle="Police utilisée dans l'éditeur de code">
        <div className="grid grid-cols-3 gap-3">
          {fonts.map((f) => (
            <button
              key={f.id}
              onClick={() => setFont(f.id)}
              className={`p-4 rounded-xl border text-center transition-all ${
                font === f.id ? 'border-violet-500 bg-violet-500/10' : 'border-slate-700 bg-slate-800 hover:border-slate-600'
              }`}
            >
              <p className="text-2xl text-slate-200 mb-1">{f.sample}</p>
              <p className="text-xs text-slate-500">{f.label}</p>
            </button>
          ))}
        </div>
      </Card>

      <Card title="Taille de la police" subtitle="Ajustez la taille du texte dans l'interface">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-500 w-8">12px</span>
            <input
              type="range"
              min={12}
              max={15}
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="flex-1 accent-violet-500"
            />
            <span className="text-xs text-slate-500 w-8">15px</span>
            <span className="text-sm font-mono text-slate-200 w-10 text-right">{fontSize}px</span>
          </div>
          <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-800">
            <p style={{ fontSize: `${fontSize}px` }} className="text-slate-300 leading-relaxed">
              The quick brown fox jumps over the lazy dog. — Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>
        </div>
      </Card>

      <Card title="Densité" subtitle="Contrôle l'espacement des éléments de l'interface">
        <div className="flex gap-3">
          {densities.map((d) => (
            <button
              key={d.id}
              onClick={() => setDensity(d.id)}
              className={`flex-1 p-4 rounded-xl border text-left transition-all ${
                density === d.id ? 'border-violet-500 bg-violet-500/10' : 'border-slate-700 bg-slate-800 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-200">{d.label}</span>
                {density === d.id && <Check className="h-4 w-4 text-violet-400" />}
              </div>
              <p className="text-xs text-slate-500">{d.desc}</p>
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
