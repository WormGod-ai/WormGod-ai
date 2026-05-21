import React, { useState } from 'react';
import {
  Users, TrendingUp, Building2, DollarSign, Cpu, Activity,
  AlertTriangle, CheckCircle, XCircle, Clock, ArrowUp, ArrowDown,
  Settings, Shield, FileText, Globe, Server, BookOpen
} from 'lucide-react';
import { Card } from '../../components/ui/Card';

const kpiData = [
  { label: 'Utilisateurs total', value: '24,581', icon: Users, change: '+12%', up: true, color: 'from-blue-500/20 to-blue-600/10' },
  { label: 'Nouveaux ce mois', value: '1,842', icon: TrendingUp, change: '+8.3%', up: true, color: 'from-emerald-500/20 to-emerald-600/10' },
  { label: 'Organisations', value: '386', icon: Building2, change: '+5.1%', up: true, color: 'from-violet-500/20 to-violet-600/10' },
  { label: 'MRR', value: '€48,290', icon: DollarSign, change: '+15.3%', up: true, color: 'from-amber-500/20 to-amber-600/10' },
  { label: 'Tokens consommés', value: '8.4M', icon: Cpu, change: '+22%', up: true, color: 'from-rose-500/20 to-rose-600/10' },
  { label: 'Uptime (30j)', value: '99.97%', icon: Activity, change: '-0.01%', up: false, color: 'from-cyan-500/20 to-cyan-600/10' },
];

const registrations = [
  { month: 'Jan', value: 420 }, { month: 'Fév', value: 380 }, { month: 'Mar', value: 510 },
  { month: 'Avr', value: 470 }, { month: 'Mai', value: 620 }, { month: 'Juin', value: 580 },
  { month: 'Juil', value: 490 }, { month: 'Aoû', value: 530 }, { month: 'Sep', value: 670 },
  { month: 'Oct', value: 720 }, { month: 'Nov', value: 810 }, { month: 'Déc', value: 940 },
];

const revenue = [
  { month: 'Jan', value: 28000 }, { month: 'Fév', value: 29500 }, { month: 'Mar', value: 31200 },
  { month: 'Avr', value: 33800 }, { month: 'Mai', value: 35100 }, { month: 'Juin', value: 37400 },
  { month: 'Juil', value: 36200 }, { month: 'Aoû', value: 38900 }, { month: 'Sep', value: 41500 },
  { month: 'Oct', value: 43800 }, { month: 'Nov', value: 46200 }, { month: 'Déc', value: 48290 },
];

const iaUsage = [
  { month: 'Jan', tokens: 120000 }, { month: 'Fév', tokens: 150000 }, { month: 'Mar', tokens: 180000 },
  { month: 'Avr', tokens: 220000 }, { month: 'Mai', tokens: 280000 }, { month: 'Juin', tokens: 310000 },
  { month: 'Juil', tokens: 290000 }, { month: 'Aoû', tokens: 350000 }, { month: 'Sep', tokens: 420000 },
  { month: 'Oct', tokens: 510000 }, { month: 'Nov', tokens: 620000 }, { month: 'Déc', tokens: 780000 },
];

const alerts = [
  { type: 'error', message: 'Taux d\'erreur API supérieur à 5%', time: 'Il y a 12 min', icon: XCircle },
  { type: 'warning', message: 'Base de données secondaire à 78% de capacité', time: 'Il y a 34 min', icon: AlertTriangle },
  { type: 'success', message: 'Déploiement v3.2.1 terminé avec succès', time: 'Il y a 2h', icon: CheckCircle },
  { type: 'warning', message: 'Certificat SSL expire dans 14 jours', time: 'Il y a 4h', icon: Clock },
  { type: 'success', message: 'Sauvegarde hebdomadaire effectuée', time: 'Il y a 6h', icon: CheckCircle },
];

const quickLinks = [
  { label: 'Gestion des utilisateurs', icon: Users, color: 'text-blue-400', href: '/admin/users' },
  { label: 'Configuration système', icon: Settings, color: 'text-violet-400', href: '/admin/config' },
  { label: 'Journaux système', icon: FileText, color: 'text-amber-400', href: '/admin/logs' },
  { label: 'Plans tarifaires', icon: Shield, color: 'text-emerald-400', href: '/admin/plans' },
  { label: 'Monitoring serveur', icon: Server, color: 'text-cyan-400', href: '/admin/monitoring' },
  { label: 'Documentation API', icon: BookOpen, color: 'text-rose-400', href: '/docs/api' },
  { label: 'Statut des services', icon: Globe, color: 'text-indigo-400', href: '/status' },
  { label: 'Centres de données', icon: Globe, color: 'text-sky-400', href: '/admin/regions' },
];

export function AdminDashboard() {
  const [chartTab, setChartTab] = useState<'registrations' | 'revenue' | 'ia'>('registrations');
  const maxReg = Math.max(...registrations.map(r => r.value));
  const maxRev = Math.max(...revenue.map(r => r.value));
  const maxIA = Math.max(...iaUsage.map(r => r.tokens));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Tableau de bord</h1>
        <p className="text-sm text-slate-500 mt-1">Vue d'ensemble de la plateforme WormGod.ai</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpiData.map((kpi) => (
          <Card key={kpi.label} className="relative overflow-hidden">
            <div className={`absolute inset-0 bg-gradient-to-br ${kpi.color} opacity-50`} />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{kpi.label}</span>
                <kpi.icon className="h-5 w-5 text-slate-500" />
              </div>
              <div className="text-2xl font-bold text-slate-100">{kpi.value}</div>
              <div className={`flex items-center gap-1 mt-1 text-xs font-medium ${kpi.up ? 'text-emerald-400' : 'text-red-400'}`}>
                {kpi.up ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                {kpi.change} vs mois dernier
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-slate-100">Statistiques</h3>
              <p className="text-xs text-slate-500 mt-0.5">Évolution sur 12 mois</p>
            </div>
            <div className="flex gap-1 bg-slate-800 rounded-lg p-1">
              {(['registrations', 'revenue', 'ia'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setChartTab(tab)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    chartTab === tab ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tab === 'registrations' ? 'Inscriptions' : tab === 'revenue' ? 'Revenu' : 'IA'}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-end gap-1 h-40">
            {(chartTab === 'registrations' ? registrations : chartTab === 'revenue' ? revenue : iaUsage).map((item, i) => {
              const val = 'value' in item ? (item as any).value : (item as any).tokens;
              const max = chartTab === 'registrations' ? maxReg : chartTab === 'revenue' ? maxRev : maxIA;
              const height = (val / max) * 100;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1 group relative">
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-slate-200 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {chartTab === 'revenue' ? `€${val.toLocaleString()}` : val.toLocaleString()}
                  </div>
                  <div
                    className="w-full rounded-t bg-gradient-to-t from-violet-600/80 to-violet-500/50 hover:from-violet-500 hover:to-violet-400 transition-all cursor-pointer"
                    style={{ height: `${height}%`, minHeight: '4px' }}
                  />
                  <span className="text-[10px] text-slate-600">{item.month}</span>
                </div>
              );
            })}
          </div>
        </Card>

        <Card title="Alertes système" subtitle="Événements récents">
          <div className="space-y-3">
            {alerts.map((alert, i) => (
              <div key={i} className="flex items-start gap-3 pb-3 border-b border-slate-800 last:border-0 last:pb-0">
                <div className={`p-1.5 rounded-lg ${
                  alert.type === 'error' ? 'bg-red-500/10 text-red-400' :
                  alert.type === 'warning' ? 'bg-amber-500/10 text-amber-400' :
                  'bg-emerald-500/10 text-emerald-400'
                }`}>
                  <alert.icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-300 truncate">{alert.message}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card title="Accès rapides">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-all group"
            >
              <div className="p-2 rounded-lg bg-slate-800">
                <link.icon className={`h-4 w-4 ${link.color}`} />
              </div>
              <span className="text-sm text-slate-300 group-hover:text-slate-100 transition-colors">{link.label}</span>
            </a>
          ))}
        </div>
      </Card>
    </div>
  );
}
