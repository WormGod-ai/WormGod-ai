import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Users, FolderKanban, Rocket, Activity, Settings,
  Mail, Calendar, Clock, ArrowLeft, Code, Shield,
  Zap, GitCommit, CheckCircle, XCircle, AlertCircle
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';

interface TeamData {
  id: string; name: string; description: string; logo?: string;
  memberCount: number; projectCount: number; tokensConsumed: number;
  activeProjects: number; deployments: number; createdAt: string;
}

interface Member {
  id: string; name: string; avatar?: string; role: string; joinedAt: string;
}

interface ProjectSummary {
  id: string; name: string; status: string; updatedAt: string;
}

interface ActivityItem {
  id: string; user: string; action: string; target: string; time: string; type: 'create' | 'update' | 'delete' | 'deploy';
}

const mockTeam: TeamData = {
  id: 'team-1', name: 'Nebula Core', description: 'Équipe principale infrastructure et backend. Responsable de l\'architecture, du déploiement et de la maintenance des services critiques.',
  memberCount: 8, projectCount: 12, tokensConsumed: 145890,
  activeProjects: 5, deployments: 234, createdAt: '2025-11-01',
};

const mockMembers: Member[] = [
  { id: 'u1', name: 'Alexandre Martin', role: 'Team Owner', joinedAt: '2025-11-01' },
  { id: 'u2', name: 'Sophie Lambert', role: 'Team Manager', joinedAt: '2025-11-15' },
  { id: 'u3', name: 'Lucas Bernard', role: 'Developer', joinedAt: '2025-12-01' },
  { id: 'u4', name: 'Emma Dubois', role: 'Developer', joinedAt: '2026-01-10' },
  { id: 'u5', name: 'Hugo Petit', role: 'Developer', joinedAt: '2026-02-20' },
];

const mockProjects: ProjectSummary[] = [
  { id: 'p1', name: 'API Gateway', status: 'active', updatedAt: '2026-05-20' },
  { id: 'p2', name: 'Auth Service', status: 'active', updatedAt: '2026-05-19' },
  { id: 'p3', name: 'Dashboard UI', status: 'active', updatedAt: '2026-05-18' },
  { id: 'p4', name: 'Legacy Migrator', status: 'archived', updatedAt: '2026-04-30' },
  { id: 'p5', name: 'CLI Tool', status: 'active', updatedAt: '2026-05-17' },
];

const mockActivities: ActivityItem[] = [
  { id: 'a1', user: 'Alexandre M.', action: 'a déployé', target: 'API Gateway v2.4.1', time: 'Il y a 2h', type: 'deploy' },
  { id: 'a2', user: 'Sophie L.', action: 'a modifié', target: 'Auth Service', time: 'Il y a 4h', type: 'update' },
  { id: 'a3', user: 'Lucas B.', action: 'a créé', target: 'Rate Limiter module', time: 'Il y a 6h', type: 'create' },
  { id: 'a4', user: 'Emma D.', action: 'a déployé', target: 'Dashboard UI v1.8.0', time: 'Il y a 1j', type: 'deploy' },
  { id: 'a5', user: 'Hugo P.', action: 'a archivé', target: 'Legacy Migrator', time: 'Il y a 2j', type: 'delete' },
];

const tabs = ['Vue d\'ensemble', 'Membres', 'Projets', 'Activité', 'Paramètres'];

export const TeamDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <button
          onClick={() => navigate('/teams')}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-300 mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour aux équipes
        </button>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
          <div className="flex items-start gap-5">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg flex-shrink-0">
              {mockTeam.name.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-slate-100">{mockTeam.name}</h1>
                  <p className="text-sm text-slate-500 mt-1 max-w-2xl">{mockTeam.description}</p>
                </div>
                <Button variant="secondary" size="sm" icon={Settings} onClick={() => setActiveTab(4)}>
                  Paramètres
                </Button>
              </div>
              <div className="flex items-center gap-4 mt-4">
                <Badge variant="info">
                  <Users className="h-3 w-3 mr-1" />
                  {mockTeam.memberCount} membres
                </Badge>
                <Badge variant="success">
                  <FolderKanban className="h-3 w-3 mr-1" />
                  {mockTeam.projectCount} projets
                </Badge>
                <Badge variant="default">
                  <Calendar className="h-3 w-3 mr-1" />
                  Créée le {new Date(mockTeam.createdAt).toLocaleDateString('fr-FR')}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-violet-500/15 flex items-center justify-center">
              <Zap className="h-5 w-5 text-violet-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-100">{mockTeam.tokensConsumed.toLocaleString()}</p>
              <p className="text-xs text-slate-500">Tokens consommés</p>
            </div>
          </Card>
          <Card className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/15 flex items-center justify-center">
              <Activity className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-100">{mockTeam.activeProjects}</p>
              <p className="text-xs text-slate-500">Projets actifs</p>
            </div>
          </Card>
          <Card className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-blue-500/15 flex items-center justify-center">
              <Rocket className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-100">{mockTeam.deployments}</p>
              <p className="text-xs text-slate-500">Déploiements</p>
            </div>
          </Card>
        </div>

        <div className="flex border-b border-slate-800 mb-6">
          {tabs.map((tab, idx) => (
            <button
              key={tab}
              onClick={() => setActiveTab(idx)}
              className={`px-5 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === idx
                  ? 'text-violet-400 border-violet-500'
                  : 'text-slate-500 border-transparent hover:text-slate-300 hover:border-slate-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card title="Membres récents" className="lg:col-span-1">
              <div className="space-y-3">
                {mockMembers.map((m) => (
                  <div key={m.id} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-300 flex-shrink-0">
                      {m.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-200 truncate">{m.name}</p>
                      <p className="text-xs text-slate-500">{m.role}</p>
                    </div>
                    <Badge variant="default">{m.joinedAt}</Badge>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setActiveTab(1)}
                className="w-full mt-3 text-xs text-violet-400 hover:text-violet-300 transition-colors"
              >
                Voir tous les membres →
              </button>
            </Card>

            <Card title="Projets récents" className="lg:col-span-1">
              <div className="space-y-3">
                {mockProjects.map((p) => (
                  <div key={p.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-2 min-w-0">
                      <FolderKanban className="h-4 w-4 text-slate-500 flex-shrink-0" />
                      <span className="text-sm text-slate-200 truncate">{p.name}</span>
                    </div>
                    <Badge variant={p.status === 'active' ? 'success' : 'warning'}>
                      {p.status === 'active' ? 'Actif' : 'Archivé'}
                    </Badge>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setActiveTab(2)}
                className="w-full mt-3 text-xs text-violet-400 hover:text-violet-300 transition-colors"
              >
                Voir tous les projets →
              </button>
            </Card>

            <Card title="Activité récente" className="lg:col-span-1">
              <div className="space-y-3">
                {mockActivities.map((a) => {
                  const Icon = a.type === 'deploy' ? Rocket : a.type === 'create' ? CheckCircle : a.type === 'delete' ? XCircle : GitCommit;
                  const colors: Record<string, string> = {
                    deploy: 'text-blue-400 bg-blue-500/15',
                    create: 'text-emerald-400 bg-emerald-500/15',
                    update: 'text-amber-400 bg-amber-500/15',
                    delete: 'text-red-400 bg-red-500/15',
                  };
                  return (
                    <div key={a.id} className="flex items-start gap-3">
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${colors[a.type] || 'bg-slate-800 text-slate-500'}`}>
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-200">
                          <span className="font-medium">{a.user}</span>{' '}{a.action}{' '}
                          <span className="text-violet-400">{a.target}</span>
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">{a.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <button
                onClick={() => setActiveTab(3)}
                className="w-full mt-3 text-xs text-violet-400 hover:text-violet-300 transition-colors"
              >
                Voir toute l'activité →
              </button>
            </Card>
          </div>
        )}

        {activeTab === 1 && <TeamMembersSummary />}
        {activeTab === 2 && <TeamProjectsSummary />}
        {activeTab === 3 && <TeamActivityFull />}
        {activeTab === 4 && <TeamSettingsSummary />}
      </div>
    </div>
  );
};

const TeamMembersSummary: React.FC = () => (
  <Card>
    <p className="text-slate-500">Page complète des membres disponible dans l'onglet Membres dédié.</p>
  </Card>
);

const TeamProjectsSummary: React.FC = () => (
  <Card>
    <p className="text-slate-500">Page complète des projets disponible dans l'onglet Projets dédié.</p>
  </Card>
);

const TeamActivityFull: React.FC = () => (
  <Card>
    <p className="text-slate-500">Fil d'activité complet disponible dans l'onglet Activité dédié.</p>
  </Card>
);

const TeamSettingsSummary: React.FC = () => (
  <div className="flex items-center justify-center h-32 text-slate-500">
    <Button icon={Settings} onClick={() => window.location.href = `/teams/${window.location.pathname.split('/')[2]}/settings`}>
      Ouvrir les paramètres
    </Button>
  </div>
);
