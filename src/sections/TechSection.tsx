import SectionHeader from '../components/SectionHeader';
import Badge from '../components/Badge';

const techGroups = [
  {
    title: 'Frontend',
    color: 'text-violet-400',
    items: [
      { name: 'React 18', desc: 'Framework UI principal avec hooks, Suspense et concurrent features' },
      { name: 'TypeScript', desc: 'Typage statique pour la robustesse du code' },
      { name: 'Vite', desc: 'Build tool ultra-rapide pour le développement et la production' },
      { name: 'Tailwind CSS', desc: 'Framework CSS utilitaire pour le style' },
      { name: 'Monaco Editor', desc: 'Éditeur de code (même moteur que VS Code)' },
      { name: 'Lucide React', desc: 'Bibliothèque d\'icônes SVG cohérente' },
    ],
  },
  {
    title: 'Backend & Base de données',
    color: 'text-emerald-400',
    items: [
      { name: 'Supabase', desc: 'Backend-as-a-Service : PostgreSQL, Auth, Storage, Realtime, Edge Functions' },
      { name: 'PostgreSQL', desc: 'Base de données relationnelle robuste avec RLS natif' },
      { name: 'Supabase Edge Functions', desc: 'Fonctions serverless Deno pour la logique backend et les appels IA' },
      { name: 'Supabase Realtime', desc: 'Websockets pour la collaboration en temps réel' },
      { name: 'Supabase Storage', desc: 'Stockage des assets, avatars, exports de projets' },
    ],
  },
  {
    title: 'Authentification & Sécurité',
    color: 'text-amber-400',
    items: [
      { name: 'Supabase Auth', desc: 'Authentification email/password + OAuth (Google, GitHub)' },
      { name: 'Row Level Security (RLS)', desc: 'Politique de sécurité au niveau des données PostgreSQL' },
      { name: 'JWT', desc: 'Tokens d\'accès et de rafraîchissement sécurisés' },
      { name: 'HTTPS / TLS', desc: 'Toutes les communications chiffrées' },
      { name: 'CSRF protection', desc: 'Protection contre les attaques cross-site' },
      { name: '2FA (TOTP)', desc: 'Authentification à deux facteurs optionnelle' },
    ],
  },
  {
    title: 'Intégration IA',
    color: 'text-blue-400',
    items: [
      { name: 'OpenAI GPT-4o / Claude 3.5', desc: 'LLM principal pour la génération et modification de code' },
      { name: 'Supabase Edge Functions', desc: 'Proxy sécurisé pour les appels API IA (clés non exposées au client)' },
      { name: 'Streaming responses', desc: 'Réponses IA en streaming pour une UX fluide (Server-Sent Events)' },
      { name: 'Context window management', desc: 'Gestion intelligente du contexte : fichiers pertinents envoyés à l\'IA' },
      { name: 'Embeddings vectoriels', desc: 'Pgvector pour la recherche sémantique dans l\'historique IA' },
    ],
  },
  {
    title: 'Performance & Déploiement',
    color: 'text-cyan-400',
    items: [
      { name: 'Code splitting', desc: 'Chargement à la demande des sections pour un bundle minimal' },
      { name: 'React Query / SWR', desc: 'Cache et synchronisation des données serveur' },
      { name: 'CDN (Vercel Edge)', desc: 'Assets statiques distribués globalement' },
      { name: 'Lighthouse score > 90', desc: 'Objectif de performance, accessibilité et SEO' },
      { name: 'Preview environments', desc: 'Déploiements de prévisualisation par branche' },
    ],
  },
  {
    title: 'Accessibilité & Responsive',
    color: 'text-rose-400',
    items: [
      { name: 'WCAG 2.1 AA', desc: 'Conformité aux standards d\'accessibilité web' },
      { name: 'ARIA labels', desc: 'Attributs sémantiques pour les lecteurs d\'écran' },
      { name: 'Keyboard navigation', desc: 'Navigation complète au clavier' },
      { name: 'Responsive design', desc: 'Breakpoints : 375px / 768px / 1024px / 1280px / 1536px' },
      { name: 'Dark mode natif', desc: 'Thème sombre par défaut, thème clair disponible' },
    ],
  },
];

export default function TechSection() {
  return (
    <div>
      <SectionHeader
        number="10"
        title="Exigences techniques"
        description="Stack technique complète recommandée pour la réalisation de WormGod.ai."
      />
      <div className="grid grid-cols-1 gap-6">
        {techGroups.map((group) => (
          <div key={group.title} className="rounded-xl border border-slate-800 bg-slate-900/40 overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-4 border-b border-slate-800">
              <h3 className={`font-semibold text-sm ${group.color}`}>{group.title}</h3>
            </div>
            <div className="divide-y divide-slate-800/50">
              {group.items.map((item) => (
                <div key={item.name} className="flex items-start gap-3 px-5 py-3 hover:bg-slate-800/30 transition-colors">
                  <Badge variant="violet">{item.name}</Badge>
                  <span className="text-slate-400 text-xs leading-relaxed flex-1">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
