import { Cpu, Globe, Users, Layers, ShieldCheck } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import Badge from '../components/Badge';

const highlights = [
  { icon: Globe, label: 'Plateforme SaaS', desc: 'Application web full-stack accessible depuis n\'importe quel navigateur', color: 'text-blue-400' },
  { icon: Cpu, label: 'Génération IA', desc: 'Chat IA contextuel pour générer, modifier et déboguer du code en langage naturel', color: 'text-violet-400' },
  { icon: Users, label: 'Collaboration', desc: 'Édition multi-utilisateurs en temps réel, gestion d\'équipes et d\'organisations', color: 'text-emerald-400' },
  { icon: Layers, label: 'Multi-framework', desc: 'Support React, Vue, Next.js, Node.js, Python, et plus selon les templates', color: 'text-amber-400' },
  { icon: ShieldCheck, label: 'Sécurité & Rôles', desc: '7 niveaux de rôles, RLS, SSO entreprise et audit log complet', color: 'text-red-400' },
  { icon: Globe, label: 'Déploiement intégré', desc: 'Publication vers Vercel, Netlify ou Supabase en un clic depuis l\'éditeur', color: 'text-cyan-400' },
];

const stack = [
  { label: 'Frontend', value: 'React 18 + TypeScript + Vite', badge: 'violet' as const },
  { label: 'Styling', value: 'Tailwind CSS', badge: 'blue' as const },
  { label: 'Backend', value: 'Supabase (PostgreSQL + Edge Functions)', badge: 'green' as const },
  { label: 'Auth', value: 'Supabase Auth (email/password + OAuth)', badge: 'amber' as const },
  { label: 'Temps réel', value: 'Supabase Realtime + CRDT', badge: 'violet' as const },
  { label: 'IA', value: 'API LLM (OpenAI / Anthropic) via Edge Functions', badge: 'slate' as const },
  { label: 'Déploiement', value: 'Vercel / Netlify / Supabase Edge', badge: 'blue' as const },
];

export default function OverviewSection() {
  return (
    <div>
      <SectionHeader number="0" title="Vue d'ensemble" description="Cahier des charges complet pour WormGod.ai — Plateforme de développement assisté par IA." />

      {/* Hero card */}
      <div className="relative overflow-hidden rounded-2xl border border-violet-700/30 bg-gradient-to-br from-violet-950/60 via-slate-900 to-slate-900 p-8 mb-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-violet-800/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-violet-700 flex items-center justify-center">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-white tracking-tight">WormGod<span className="text-violet-400">.ai</span></h1>
              <p className="text-slate-400 text-sm">Plateforme de développement assisté par intelligence artificielle</p>
            </div>
          </div>
          <p className="text-slate-300 text-base leading-relaxed max-w-3xl mb-6">
            WormGod.ai est une plateforme SaaS moderne permettant à des développeurs individuels,
            des équipes et des entreprises de créer, modifier et déployer des applications web
            grâce à un assistant IA conversationnel intégré directement dans l'éditeur de code.
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="violet">Projet de fin d'étude</Badge>
            <Badge variant="blue">Usage académique</Badge>
            <Badge variant="slate">Non commercialisé</Badge>
            <Badge variant="green">Version 1.0</Badge>
          </div>
        </div>
      </div>

      {/* Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {highlights.map((h) => (
          <div key={h.label} className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 hover:border-slate-700 transition-colors">
            <h.icon className={`w-5 h-5 ${h.color} mb-3`} />
            <h3 className="text-white font-semibold text-sm mb-1">{h.label}</h3>
            <p className="text-slate-400 text-xs leading-relaxed">{h.desc}</p>
          </div>
        ))}
      </div>

      {/* Stack overview */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-800">
          <h3 className="text-white font-semibold text-sm">Stack technique recommandée</h3>
        </div>
        <div className="divide-y divide-slate-800">
          {stack.map((s) => (
            <div key={s.label} className="flex items-center justify-between px-5 py-3">
              <span className="text-slate-400 text-xs w-28 flex-shrink-0">{s.label}</span>
              <span className="text-slate-200 text-xs flex-1">{s.value}</span>
              <Badge variant={s.badge}>{s.label}</Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
