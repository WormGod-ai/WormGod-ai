import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FolderKanban, Brain, Users, Rocket, Plus, Clock, ArrowRight,
  Lightbulb, Sparkles, Zap, FileCode, BarChart3, Bell, CheckCircle2, Activity
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

interface KpiCard {
  label: string;
  value: string;
  change: string;
  icon: React.ElementType;
  color: string;
}

const kpiCards: KpiCard[] = [
  { label: 'Projets actifs', value: '12', change: '+2 cette semaine', icon: FolderKanban, color: 'from-violet-500/10 to-violet-500/5 border-violet-500/20' },
  { label: 'Tokens IA utilisés', value: '45 230', change: 'Sur 100 000', icon: Brain, color: 'from-emerald-500/10 to-emerald-500/5 border-emerald-500/20' },
  { label: 'Collaborateurs', value: '8', change: '+3 ce mois', icon: Users, color: 'from-blue-500/10 to-blue-500/5 border-blue-500/20' },
  { label: 'Déploiements', value: '24', change: '92% succès', icon: Rocket, color: 'from-amber-500/10 to-amber-500/5 border-amber-500/20' },
];

interface RecentProject {
  id: string;
  name: string;
  framework: string;
  updatedAt: string;
  status: 'active' | 'archived';
  collaborators: number;
}

const recentProjects: RecentProject[] = [
  { id: '1', name: 'E-commerce Dashboard', framework: 'Next.js', updatedAt: 'Il y a 2 heures', status: 'active', collaborators: 3 },
  { id: '2', name: 'API Gateway Service', framework: 'FastAPI', updatedAt: 'Il y a 5 heures', status: 'active', collaborators: 2 },
  { id: '3', name: 'Mobile App Landing', framework: 'React', updatedAt: 'Hier', status: 'active', collaborators: 4 },
  { id: '4', name: 'Admin Panel v2', framework: 'Vue.js', updatedAt: 'Il y a 2 jours', status: 'active', collaborators: 2 },
  { id: '5', name: 'Documentation Site', framework: 'Astro', updatedAt: 'Il y a 3 jours', status: 'archived', collaborators: 1 },
  { id: '6', name: 'Analytics Platform', framework: 'Nuxt', updatedAt: 'Il y a 5 jours', status: 'active', collaborators: 3 },
];

interface ActivityEvent {
  id: string;
  type: 'deploy' | 'edit' | 'comment' | 'invite' | 'suggestion';
  message: string;
  time: string;
}

const activities: ActivityEvent[] = [
  { id: '1', type: 'deploy', message: 'Déploiement réussi de E-commerce Dashboard sur Vercel', time: 'Il y a 30 min' },
  { id: '2', type: 'edit', message: 'Alexandre a modifié le fichier app/layout.tsx', time: 'Il y a 1 heure' },
  { id: '3', type: 'comment', message: 'Sophie a commenté sur la PR #42', time: 'Il y a 2 heures' },
  { id: '4', type: 'invite', message: 'Thomas a rejoint le projet API Gateway', time: 'Il y a 3 heures' },
  { id: '5', type: 'suggestion', message: "L'IA suggère une optimisation des images", time: 'Il y a 4 heures' },
  { id: '6', type: 'deploy', message: 'Échec du déploiement de Mobile App Landing', time: 'Il y a 6 heures' },
];

interface AiTip {
  id: string;
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
}

const aiTips: AiTip[] = [
  { id: '1', icon: Zap, title: 'Optimisation de code', description: 'Réécrire les composants en utilisant React.memo pour améliorer les performances.', color: 'text-yellow-400' },
  { id: '2', icon: FileCode, title: 'Refactoring suggéré', description: 'Extraire la logique d\'authentification dans un hook personnalisé.', color: 'text-blue-400' },
  { id: '3', icon: BarChart3, title: 'Analyse des bundles', description: 'Réduire la taille du bundle de 12% en utilisant le lazy loading.', color: 'text-emerald-400' },
];

const activityIcons: Record<string, React.ElementType> = {
  deploy: Rocket,
  edit: FileCode,
  comment: MessageSquare,
  invite: Users,
  suggestion: Brain,
};

function MessageSquare({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

const activityColors: Record<string, string> = {
  deploy: 'text-cyan-400 bg-cyan-500/10',
  edit: 'text-violet-400 bg-violet-500/10',
  comment: 'text-blue-400 bg-blue-500/10',
  invite: 'text-emerald-400 bg-emerald-500/10',
  suggestion: 'text-amber-400 bg-amber-500/10',
};

const notificationBadgeCount = 3;

export default function Dashboard() {
  const [showNotif, setShowNotif] = useState(false);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Tableau de bord</h1>
          <p className="text-sm text-slate-500 mt-1">Bienvenue, Alexandre. Voici un aperçu de vos projets.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Button variant="ghost" size="sm" icon={Bell} onClick={() => setShowNotif(!showNotif)} />
            {notificationBadgeCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-red-500 text-white text-[10px] font-bold rounded-full">
                {notificationBadgeCount}
              </span>
            )}
          </div>
          <Link to="/projects">
            <Button variant="primary" size="sm" icon={Plus}>Nouveau projet</Button>
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi) => (
          <Card key={kpi.label} className={`bg-gradient-to-br ${kpi.color} border`}>
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{kpi.label}</p>
                <p className="text-2xl font-bold text-slate-100">{kpi.value}</p>
                <p className="text-xs text-slate-500">{kpi.change}</p>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-800/50">
                <kpi.icon className="h-5 w-5 text-slate-400" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Projects + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Projects */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-100">Projets récents</h2>
            <Link to="/projects" className="text-sm text-violet-400 hover:text-violet-300 flex items-center gap-1">
              Voir tout <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {recentProjects.map((project) => (
              <Link key={project.id} to={`/projects/${project.id}/editor`}>
                <Card hoverable>
                  <div className="flex items-start justify-between mb-3">
                    <Badge variant={project.status === 'active' ? 'success' : 'default'}>
                      {project.status === 'active' ? 'Actif' : 'Archivé'}
                    </Badge>
                    <span className="text-[11px] text-slate-600">{project.framework}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-200 mb-1">{project.name}</h3>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" /> {project.collaborators}
                    </span>
                    <span>{project.updatedAt}</span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-100">Activité récente</h2>
          <div className="space-y-0">
            {activities.map((activity, idx) => {
              const Icon = activityIcons[activity.type];
              return (
                <div key={activity.id} className="relative flex gap-3 pb-5 last:pb-0">
                  {idx < activities.length - 1 && (
                    <div className="absolute left-[17px] top-8 bottom-0 w-px bg-slate-800" />
                  )}
                  <div className={`p-2 rounded-lg ${activityColors[activity.type]}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-300">{activity.message}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* AI Suggestions */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-violet-400" />
          <h2 className="text-lg font-semibold text-slate-100">Suggestions IA</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {aiTips.map((tip) => (
            <Card key={tip.id} className="bg-slate-900/50 border-slate-700/50">
              <div className="flex gap-3">
                <div className={`mt-1 ${tip.color}`}>
                  <tip.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-200 mb-1">{tip.title}</h3>
                  <p className="text-xs text-slate-500">{tip.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* AI Quota Bar */}
      <Card className="bg-slate-800/50 border-slate-700/50">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Brain className="h-4 w-4 text-violet-400" />
            <span className="text-sm font-medium text-slate-200">Quota IA</span>
          </div>
          <span className="text-xs text-slate-500">45 230 / 100 000 tokens utilisés</span>
        </div>
        <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-violet-600 to-violet-400 rounded-full" style={{ width: '45%' }} />
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-slate-600">Réinitialisation dans 12 jours</span>
          <span className="text-xs text-violet-400">45% utilisé</span>
        </div>
      </Card>
    </div>
  );
}
