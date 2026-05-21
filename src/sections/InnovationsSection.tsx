import { Cpu, FileText, ShieldCheck, Lightbulb, History, Presentation, GitCompare, Download, GraduationCap, Star } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

const innovations = [
  {
    icon: Cpu,
    name: 'Assistant IA spécialisé par framework',
    tagline: 'Expert contextualisé',
    color: 'text-violet-400',
    bg: 'bg-violet-900/15 border-violet-700/25',
    description: 'L\'utilisateur choisit le framework de son projet (React, Vue, Next.js, Node, Python Django…). L\'IA est alors chargée avec un système prompt spécialisé pour ce framework, connaissant ses conventions, ses patterns, ses pièges courants et ses meilleures pratiques.',
    differentiator: 'Une IA généraliste ne connaît pas les subtilités de chaque framework. WormGod.ai offre une expertise ciblée.',
  },
  {
    icon: FileText,
    name: 'Génération automatique de documentation',
    tagline: 'Doc toujours à jour',
    color: 'text-blue-400',
    bg: 'bg-blue-900/15 border-blue-700/25',
    description: 'À tout moment, l\'utilisateur peut demander à l\'IA de générer une documentation technique complète du projet : README, description des composants, API docs, guide de déploiement. La doc est générée en Markdown et peut être exportée en PDF.',
    differentiator: 'Élimine la corvée de documentation manuelle — critique pour un projet académique présenté devant jury.',
  },
  {
    icon: Star,
    name: 'Analyse de qualité du code',
    tagline: 'Score de qualité instantané',
    color: 'text-amber-400',
    bg: 'bg-amber-900/15 border-amber-700/25',
    description: 'L\'IA analyse le code du projet et génère un rapport de qualité : complexité cyclomatique, dette technique estimée, code dupliqué, bonnes pratiques respectées / violées, lisibilité. Chaque problème est accompagné d\'une suggestion de correction.',
    differentiator: 'Feedback pédagogique et formatif sur la qualité du code, idéal pour un contexte universitaire.',
  },
  {
    icon: Lightbulb,
    name: 'Suggestion d\'architecture',
    tagline: 'Architectural advisor',
    color: 'text-emerald-400',
    bg: 'bg-emerald-900/15 border-emerald-700/25',
    description: 'Lors de la création d\'un projet ou à la demande, l\'IA analyse le brief du projet (description, type d\'application, stack) et suggère une architecture optimale : structure des dossiers, patterns à utiliser (MVC, hexagonale, feature-based…), services à intégrer.',
    differentiator: 'Guide les développeurs juniors dans les décisions d\'architecture souvent sous-estimées.',
  },
  {
    icon: ShieldCheck,
    name: 'Score de sécurité',
    tagline: 'Security posture indicator',
    color: 'text-red-400',
    bg: 'bg-red-900/15 border-red-700/25',
    description: 'Analyse statique du code à la recherche de vulnérabilités courantes (OWASP Top 10) : injections SQL, XSS, secrets exposés, CORS mal configuré, dépendances vulnérables. Un score de 0 à 100 est attribué avec des recommandations prioritaires.',
    differentiator: 'Sensibilise les développeurs à la sécurité dès la phase de développement.',
  },
  {
    icon: History,
    name: 'Historique intelligent des prompts',
    tagline: 'Prompt memory & learning',
    color: 'text-cyan-400',
    bg: 'bg-cyan-900/15 border-cyan-700/25',
    description: 'L\'IA mémorise et analyse les prompts récurrents de l\'utilisateur pour : suggérer des reformulations plus efficaces, détecter les patterns de travail, proposer des raccourcis pour les actions fréquentes, et créer une bibliothèque de prompts réutilisables.',
    differentiator: 'Améliore l\'efficacité de l\'utilisateur avec l\'IA au fil du temps.',
  },
  {
    icon: Presentation,
    name: 'Mode présentation pour jury',
    tagline: 'Jury-ready mode',
    color: 'text-violet-400',
    bg: 'bg-violet-900/15 border-violet-700/25',
    description: 'Un mode spécial "Présentation" transforme l\'interface en une vue épurée, sans distractions, optimisée pour la projection sur grand écran. Affiche les points clés du projet, les captures d\'écran, la démo live et les statistiques d\'utilisation IA en un tableau de bord narratif.',
    differentiator: 'Fonctionnalité unique adaptée au contexte académique et soutenance de projet.',
  },
  {
    icon: GitCompare,
    name: 'Comparaison avant/après du code',
    tagline: 'Visual diff viewer',
    color: 'text-blue-400',
    bg: 'bg-blue-900/15 border-blue-700/25',
    description: 'Chaque suggestion de l\'IA affiche un diff visuel côte à côte : code original à gauche, code suggéré à droite, avec coloration syntaxique des ajouts (vert) et suppressions (rouge). L\'utilisateur peut naviguer hunk par hunk et accepter / refuser des changements sélectivement.',
    differentiator: 'Transparence totale sur ce que fait l\'IA, renforçant la confiance et l\'apprentissage.',
  },
  {
    icon: Download,
    name: 'Export du rapport technique',
    tagline: 'Technical report generator',
    color: 'text-emerald-400',
    bg: 'bg-emerald-900/15 border-emerald-700/25',
    description: 'Génère un rapport PDF complet du projet : architecture, dépendances, documentation des composants, historique des prompts IA, statistiques d\'utilisation, score de qualité et de sécurité. Format professionnel prêt pour une annexe de rapport de fin d\'étude.',
    differentiator: 'Livrable académique directement exploitable dans un rapport de fin d\'étude.',
  },
  {
    icon: GraduationCap,
    name: 'Tableau de bord pédagogique',
    tagline: 'Learning progress tracker',
    color: 'text-amber-400',
    bg: 'bg-amber-900/15 border-amber-700/25',
    description: 'Un tableau de bord dédié à la progression pédagogique : compétences développées par domaine (frontend, backend, sécurité, architecture), niveau de maîtrise estimé par l\'IA basé sur les prompts et le code produit, jalons atteints, comparaison avec des objectifs définis.',
    differentiator: 'Transforme WormGod.ai en outil d\'apprentissage actif, pas seulement de production de code.',
  },
];

export default function InnovationsSection() {
  return (
    <div>
      <SectionHeader
        number="11"
        title="Fonctionnalités innovantes"
        description="10 fonctionnalités différenciantes pour positionner WormGod.ai au-delà des standards du marché."
      />
      <div className="grid grid-cols-1 gap-4">
        {innovations.map((inn, i) => (
          <div key={inn.name} className={`rounded-xl border p-5 ${inn.bg}`}>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-0.5">
                <inn.icon className={`w-5 h-5 ${inn.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center flex-wrap gap-2 mb-1">
                  <span className="text-slate-500 text-xs font-mono">#{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="text-white font-semibold text-sm">{inn.name}</h3>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full bg-slate-800/80 border border-slate-700/50 ${inn.color}`}>{inn.tagline}</span>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed mb-3">{inn.description}</p>
                <div className="flex items-start gap-2 bg-slate-900/50 rounded-lg px-3 py-2">
                  <span className={`text-xs font-semibold ${inn.color} flex-shrink-0`}>Differenciateur :</span>
                  <span className="text-slate-400 text-xs leading-relaxed">{inn.differentiator}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
