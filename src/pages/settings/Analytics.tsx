import React, { useState } from 'react';
import {
  BarChart3, Cpu, FolderOpen, Rocket, Clock, Download,
  TrendingUp, Users, ChevronRight, Calendar
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Table } from '../../components/ui/Table';

const periods = ['7j', '30j', '90j', 'Perso'] as const;

const kpiCards = [
  { label: 'Tokens consommés', value: '847,231', change: '+12.3%', up: true, icon: Cpu, color: 'from-violet-500/20 to-purple-600/10' },
  { label: 'Projets actifs', value: '28', change: '+3', up: true, icon: FolderOpen, color: 'from-blue-500/20 to-cyan-600/10' },
  { label: 'Déploiements', value: '156', change: '+22.7%', up: true, icon: Rocket, color: 'from-emerald-500/20 to-green-600/10' },
  { label: 'Temps de build moyen', value: '2m 34s', change: '-18.2%', up: false, icon: Clock, color: 'from-amber-500/20 to-orange-600/10' },
];

const tokenData = [
  { day: 'Lun', value: 125000 }, { day: 'Mar', value: 98000 }, { day: 'Mer', value: 142000 },
  { day: 'Jeu', value: 110000 }, { day: 'Ven', value: 165000 }, { day: 'Sam', value: 72000 },
  { day: 'Dim', value: 89000 },
];

const projectActivity = [
  { project: 'api-gateway', deploys: 23, commits: 47, members: 4 },
  { project: 'dashboard', deploys: 18, commits: 35, members: 3 },
  { project: 'landing-page', deploys: 12, commits: 21, members: 2 },
  { project: 'mobile-app', deploys: 8, commits: 15, members: 5 },
  { project: 'cli-tool', deploys: 5, commits: 9, members: 2 },
];

const activeProjects = [
  { id: 'p1', name: 'api-gateway', framework: 'Next.js', status: 'active', collaborators: 4, deployments: 23, lastDeploy: '2025-05-21' },
  { id: 'p2', name: 'dashboard', framework: 'Next.js', status: 'active', collaborators: 3, deployments: 18, lastDeploy: '2025-05-20' },
  { id: 'p3', name: 'landing-page', framework: 'Astro', status: 'active', collaborators: 2, deployments: 12, lastDeploy: '2025-05-19' },
  { id: 'p4', name: 'mobile-app', framework: 'Expo', status: 'active', collaborators: 5, deployments: 8, lastDeploy: '2025-05-18' },
  { id: 'p5', name: 'cli-tool', framework: 'TypeScript', status: 'archived', collaborators: 2, deployments: 5, lastDeploy: '2025-04-30' },
];

const teamData = [
  { name: 'Frontend', members: 4, projects: 5, deploys: 42, tokens: '320K' },
  { name: 'Backend', members: 3, projects: 3, deploys: 38, tokens: '280K' },
  { name: 'DevOps', members: 2, projects: 6, deploys: 54, tokens: '150K' },
  { name: 'Data Science', members: 3, projects: 2, deploys: 12, tokens: '97K' },
];

const maxToken = Math.max(...tokenData.map(d => d.value));

export function Analytics() {
  const [period, setPeriod] = useState<string>('30j');
  const [tab, setTab] = useState<'overview' | 'team'>('overview');

  const exportCSV = () => {
    const headers = ['Projet', 'Framework', 'Statut', 'Collaborateurs', 'Déploiements', 'Dernier déploiement'];
    const rows = activeProjects.map(p => [p.name, p.framework, p.status, String(p.collaborators), String(p.deployments), p.lastDeploy]);
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analytics-wormgod-${period}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Analytiques</h1>
          <p className="text-sm text-slate-500 mt-1">Statistiques d'utilisation de votre plateforme</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex gap-1 bg-slate-800 rounded-lg p-1">
            {periods.map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  period === p ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
          <Button variant="secondary" size="sm" icon={Download} onClick={exportCSV}>
            Export CSV
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi) => (
          <Card key={kpi.label} className="relative overflow-hidden">
            <div className={`absolute inset-0 bg-gradient-to-br ${kpi.color} opacity-30`} />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2">
                <kpi.icon className="h-5 w-5 text-slate-500" />
                <span className={`text-xs font-medium ${kpi.up ? 'text-emerald-400' : 'text-red-400'}`}>
                  {kpi.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-slate-100">{kpi.value}</p>
              <p className="text-xs text-slate-500 mt-0.5">{kpi.label}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setTab('overview')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${tab === 'overview' ? 'bg-violet-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200'}`}
        >
          Vue d'ensemble
        </button>
        <button
          onClick={() => setTab('team')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${tab === 'team' ? 'bg-violet-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200'}`}
        >
          Équipes
        </button>
      </div>

      {tab === 'overview' ? (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card title="Utilisation des tokens" subtitle="Par jour">
              <div className="flex items-end gap-2 h-32">
                {tokenData.map((d, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1 group relative">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-slate-200 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {d.value.toLocaleString()}
                    </div>
                    <div
                      className="w-full rounded-t bg-gradient-to-t from-violet-600/80 to-violet-500/50 hover:from-violet-500 hover:to-violet-400 transition-all cursor-pointer"
                      style={{ height: `${(d.value / maxToken) * 100}%`, minHeight: '4px' }}
                    />
                    <span className="text-[10px] text-slate-600">{d.day}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card title="Activité des projets" subtitle="Déploiements et commits">
              <div className="space-y-3">
                {projectActivity.map((p, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-slate-800 last:border-0">
                    <span className="text-sm text-slate-300 font-medium">{p.project}</span>
                    <div className="flex items-center gap-4 text-xs">
                      <span className="text-slate-500">{p.deploys} déploiements</span>
                      <span className="text-slate-500">{p.commits} commits</span>
                      <span className="text-slate-500">{p.members} membres</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <Card title="Projets actifs">
            <Table
              columns={[
                { key: 'name', label: 'Projet' },
                { key: 'framework', label: 'Framework' },
                { key: 'status', label: 'Statut', render: (v) => <Badge variant={v === 'active' ? 'success' : 'default'}>{v === 'active' ? 'Actif' : 'Archivé'}</Badge> },
                { key: 'collaborators', label: 'Membres' },
                { key: 'deployments', label: 'Déploiements' },
                { key: 'lastDeploy', label: 'Dernier déploiement' },
              ]}
              data={activeProjects as any}
              page={1}
              pageSize={10}
              total={activeProjects.length}
              onPageChange={() => {}}
            />
          </Card>
        </>
      ) : (
        <Card title="Performance des équipes">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-widest text-slate-500 border-b border-slate-800">
                  <th className="text-left font-medium px-4 py-3">Équipe</th>
                  <th className="text-center font-medium px-4 py-3">Membres</th>
                  <th className="text-center font-medium px-4 py-3">Projets</th>
                  <th className="text-center font-medium px-4 py-3">Déploiements</th>
                  <th className="text-right font-medium px-4 py-3">Tokens</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {teamData.map((team, i) => (
                  <tr key={i} className="hover:bg-slate-800/50 transition-colors">
                    <td className="px-4 py-3 text-slate-200 font-medium">{team.name}</td>
                    <td className="px-4 py-3 text-center text-slate-400">{team.members}</td>
                    <td className="px-4 py-3 text-center text-slate-400">{team.projects}</td>
                    <td className="px-4 py-3 text-center text-slate-400">{team.deploys}</td>
                    <td className="px-4 py-3 text-right font-mono text-sm text-slate-300">{team.tokens}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
