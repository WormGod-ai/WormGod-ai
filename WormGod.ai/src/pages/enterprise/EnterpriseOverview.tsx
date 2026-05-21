import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users, Building2, Zap, FolderKanban, DollarSign,
  AlertTriangle, TrendingUp, TrendingDown, ChevronRight,
  Shield, CreditCard, FileText, Activity, BarChart3,
  ArrowUpRight
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';

const kpis = [
  { label: 'Membres', value: '128', icon: Users, change: '+12', positive: true, color: 'text-blue-400 bg-blue-500/15' },
  { label: 'Équipes', value: '14', icon: Building2, change: '+3', positive: true, color: 'text-violet-400 bg-violet-500/15' },
  { label: 'Tokens consommés', value: '2.4M', icon: Zap, change: '+18%', positive: true, color: 'text-amber-400 bg-amber-500/15' },
  { label: 'Projets', value: '87', icon: FolderKanban, change: '+7', positive: true, color: 'text-emerald-400 bg-emerald-500/15' },
  { label: 'MRR', value: '€4,280', icon: DollarSign, change: '+€320', positive: true, color: 'text-green-400 bg-green-500/15' },
];

const monthlyUsage = [
  { month: 'Jan', tokens: 1800000, projects: 72 },
  { month: 'Fév', tokens: 1950000, projects: 75 },
  { month: 'Mar', tokens: 2100000, projects: 80 },
  { month: 'Avr', tokens: 2250000, projects: 84 },
  { month: 'Mai', tokens: 2400000, projects: 87 },
];

const alerts = [
  { id: 'a1', type: 'warning', message: '3 équipes approchent de leur limite de tokens', time: 'Il y a 2h' },
  { id: 'a2', type: 'error', message: 'Échec de connexion SSO pour 2 utilisateurs', time: 'Il y a 6h' },
  { id: 'a3', type: 'info', message: 'Mise à jour des CGV disponible', time: 'Il y a 1j' },
];

const quickLinks = [
  { label: 'Gérer les équipes', path: '/enterprise/teams', icon: Building2 },
  { label: 'Facturation', path: '/enterprise/billing', icon: CreditCard },
  { label: 'Configuration SSO', path: '/enterprise/sso', icon: Shield },
  { label: 'Journal d\'audit', path: '/enterprise/audit', icon: FileText },
];

export const EnterpriseOverview: React.FC = () => {
  const navigate = useNavigate();
  const [selectedMetric, setSelectedMetric] = useState<'tokens' | 'projects'>('tokens');

  const maxTokens = Math.max(...monthlyUsage.map((m) => m.tokens));
  const maxProjects = Math.max(...monthlyUsage.map((m) => m.projects));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-100">Espace Enterprise</h1>
            <p className="text-sm text-slate-500 mt-1">Administration et supervision de votre organisation</p>
          </div>
          <Badge variant="info" className="text-xs">
            Plan Enterprise
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {kpis.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <Card key={kpi.label} className="relative overflow-hidden">
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${kpi.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className={`flex items-center gap-0.5 text-xs font-medium ${kpi.positive ? 'text-emerald-400' : 'text-red-400'}`}>
                    {kpi.positive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {kpi.change}
                  </span>
                </div>
                <p className="text-2xl font-bold text-slate-100">{kpi.value}</p>
                <p className="text-xs text-slate-500 mt-0.5">{kpi.label}</p>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card title="Utilisation" subtitle="Tokens et projets (5 mois)" className="lg:col-span-2">
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setSelectedMetric('tokens')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  selectedMetric === 'tokens'
                    ? 'bg-violet-600 text-white'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-300'
                }`}
              >
                Tokens
              </button>
              <button
                onClick={() => setSelectedMetric('projects')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  selectedMetric === 'projects'
                    ? 'bg-violet-600 text-white'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-300'
                }`}
              >
                Projets
              </button>
            </div>
            <div className="flex items-end gap-3 h-40">
              {monthlyUsage.map((m) => {
                const max = selectedMetric === 'tokens' ? maxTokens : maxProjects;
                const val = selectedMetric === 'tokens' ? m.tokens : m.projects;
                const height = (val / max) * 100;
                return (
                  <div key={m.month} className="flex-1 flex flex-col items-center gap-2">
                    <span className="text-[10px] text-slate-500 font-medium">
                      {selectedMetric === 'tokens' ? `${(m.tokens / 1000000).toFixed(1)}M` : m.projects}
                    </span>
                    <div className="w-full bg-slate-800 rounded-md overflow-hidden flex-1 self-end relative" style={{ height: '100%' }}>
                      <div
                        className="absolute bottom-0 w-full bg-gradient-to-t from-violet-600 to-violet-400 rounded-t-md transition-all duration-500"
                        style={{ height: `${height}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-slate-600">{m.month}</span>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card title="Alertes de conformité">
            <div className="space-y-3">
              {alerts.map((a) => {
                const colorMap: Record<string, string> = {
                  warning: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
                  error: 'bg-red-500/15 text-red-400 border-red-500/25',
                  info: 'bg-blue-500/15 text-blue-400 border-blue-500/25',
                };
                return (
                  <div
                    key={a.id}
                    className={`flex items-start gap-3 p-3 rounded-lg border ${colorMap[a.type] || colorMap.info}`}
                  >
                    <AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium">{a.message}</p>
                      <p className="text-[10px] opacity-60 mt-0.5">{a.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <button
                key={link.label}
                onClick={() => navigate(link.path)}
                className="flex items-center gap-3 p-4 bg-slate-900 border border-slate-800 rounded-xl hover:border-slate-700 hover:bg-slate-800/50 transition-all group text-left"
              >
                <div className="w-10 h-10 rounded-lg bg-violet-500/15 flex items-center justify-center group-hover:bg-violet-500/25 transition-colors">
                  <Icon className="h-5 w-5 text-violet-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-200 group-hover:text-violet-400 transition-colors">{link.label}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-600 group-hover:text-violet-400 transition-colors" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
