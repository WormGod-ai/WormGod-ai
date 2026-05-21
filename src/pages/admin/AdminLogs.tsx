import React, { useState } from 'react';
import {
  Search, Download, Filter, X, AlertTriangle, Info, AlertCircle,
  Skull, ChevronRight, Clock, Activity
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

type LogLevel = 'Info' | 'Warning' | 'Error' | 'Critical';
type LogService = 'auth' | 'api' | 'ai' | 'deploy';

interface LogEntry {
  id: string;
  timestamp: string;
  level: LogLevel;
  service: LogService;
  message: string;
  trace: string;
  user?: string;
  ip?: string;
  duration?: string;
}

const mockLogs: LogEntry[] = [
  { id: 'l1', timestamp: '2025-05-21 14:32:18', level: 'Error', service: 'api', message: 'Timeout sur la requête /v1/deployments (5000ms)', trace: 'at DeployService.create (deploy.ts:142)\nat ApiGateway.handle (gateway.ts:89)\nRequest ID: req_8f3a2b...', user: 'alex@example.com', ip: '192.168.1.42', duration: '5023ms' },
  { id: 'l2', timestamp: '2025-05-21 14:28:03', level: 'Warning', service: 'ai', message: 'Quota utilisateur dépassé à 85% pour le plan Starter', trace: 'at QuotaChecker.check (quota.ts:56)\nUser ID: user_3b7e...', user: 'lucas@example.com' },
  { id: 'l3', timestamp: '2025-05-21 14:25:44', level: 'Info', service: 'auth', message: 'Nouvelle connexion depuis un appareil inconnu', trace: 'at AuthService.login (auth.ts:210)\nDevice: Chrome 125 / Windows', user: 'marie@example.com', ip: '10.0.0.85' },
  { id: 'l4', timestamp: '2025-05-21 14:20:11', level: 'Critical', service: 'deploy', message: 'Échec du déploiement production - build interrompu', trace: 'at DeployPipeline.run (pipeline.ts:334)\nat Builder.compile (builder.ts:89)\nExit code: 1\nLogs: npm ERR! code ELIFECYCLE', user: 'sophie@techcorp.com', duration: '124s' },
  { id: 'l5', timestamp: '2025-05-21 14:15:30', level: 'Warning', service: 'api', message: 'Taux de requêtes élevé (980 req/min) pour le projet "api-gateway"', trace: 'at RateLimiter.check (rate.ts:78)\nProject: api-gateway (proj_9f2d...)' },
  { id: 'l6', timestamp: '2025-05-21 14:10:22', level: 'Error', service: 'auth', message: 'Tentative de connexion invalide - token JWT expiré', trace: 'at JwtMiddleware.verify (jwt.ts:45)\nat AuthService.refresh (auth.ts:178)', user: 'thomas@example.com', ip: '203.0.113.42' },
  { id: 'l7', timestamp: '2025-05-21 14:05:55', level: 'Info', service: 'ai', message: 'Modèle GPT-4o chargé avec succès (cache hit)', trace: 'at AIModel.load (model.ts:102)\nModel: gpt-4o\nCache duration: 340ms', duration: '340ms' },
  { id: 'l8', timestamp: '2025-05-21 14:00:00', level: 'Info', service: 'deploy', message: 'Déploiement v3.2.1 démarré sur 3 instances', trace: 'at DeployService.start (deploy.ts:67)\nVersion: v3.2.1\nInstances: 3', user: 'admin@wormgod.ai' },
];

const levelConfig: Record<LogLevel, { color: string; bg: string; icon: React.ElementType }> = {
  Info: { color: 'text-blue-400', bg: 'bg-blue-500/10', icon: Info },
  Warning: { color: 'text-amber-400', bg: 'bg-amber-500/10', icon: AlertTriangle },
  Error: { color: 'text-red-400', bg: 'bg-red-500/10', icon: AlertCircle },
  Critical: { color: 'text-rose-400', bg: 'bg-rose-500/10', icon: Skull },
};

const serviceLabels: Record<LogService, string> = {
  auth: 'Auth',
  api: 'API',
  ai: 'IA',
  deploy: 'Déploiement',
};

const serviceColors: Record<LogService, string> = {
  auth: 'text-violet-400',
  api: 'text-cyan-400',
  ai: 'text-emerald-400',
  deploy: 'text-amber-400',
};

export function AdminLogs() {
  const [levelFilter, setLevelFilter] = useState<LogLevel | 'All'>('All');
  const [serviceFilter, setServiceFilter] = useState<LogService | 'All'>('All');
  const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);

  const filtered = mockLogs.filter(l => {
    return (levelFilter === 'All' || l.level === levelFilter) &&
           (serviceFilter === 'All' || l.service === serviceFilter);
  });

  const exportCSV = () => {
    const headers = ['Timestamp', 'Level', 'Service', 'Message', 'Utilisateur', 'IP'];
    const rows = filtered.map(l => [l.timestamp, l.level, serviceLabels[l.service], `"${l.message}"`, l.user || '', l.ip || '']);
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `logs-wormgod-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Journaux système</h1>
          <p className="text-sm text-slate-500 mt-1">Historique des événements et erreurs de la plateforme</p>
        </div>
        <Button variant="secondary" icon={Download} onClick={exportCSV}>
          Exporter CSV
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex gap-2">
          {(['All', 'Info', 'Warning', 'Error', 'Critical'] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLevelFilter(l)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors capitalize ${
                levelFilter === l ? 'bg-violet-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {l === 'All' ? 'Tous' : l}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          {(['All', 'auth', 'api', 'ai', 'deploy'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setServiceFilter(s)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                serviceFilter === s ? 'bg-violet-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {s === 'All' ? 'Tous services' : serviceLabels[s]}
            </button>
          ))}
        </div>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-widest text-slate-500 border-b border-slate-800">
                <th className="text-left font-medium px-4 py-3 w-20">Niveau</th>
                <th className="text-left font-medium px-4 py-3 w-24">Service</th>
                <th className="text-left font-medium px-4 py-3">Message</th>
                <th className="text-left font-medium px-4 py-3 w-36">Horodatage</th>
                <th className="text-right font-medium px-4 py-3 w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filtered.map((log) => {
                const lvl = levelConfig[log.level];
                const Icon = lvl.icon;
                return (
                  <tr
                    key={log.id}
                    onClick={() => setSelectedLog(log)}
                    className={`hover:bg-slate-800/50 transition-colors cursor-pointer ${
                      log.level === 'Error' ? 'bg-red-500/5' :
                      log.level === 'Critical' ? 'bg-rose-500/5' :
                      log.level === 'Warning' ? 'bg-amber-500/5' : ''
                    }`}
                  >
                    <td className="px-4 py-3">
                      <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium ${lvl.bg} ${lvl.color}`}>
                        <Icon className="h-3.5 w-3.5" />
                        {log.level}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-medium ${serviceColors[log.service]}`}>
                        {serviceLabels[log.service]}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-slate-300 truncate max-w-md">{log.message}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-500 text-xs">{log.timestamp}</td>
                    <td className="px-4 py-3 text-slate-600">
                      <ChevronRight className="h-4 w-4 ml-auto" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {selectedLog && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSelectedLog(null)} />
          <div className="relative w-full max-w-lg bg-slate-900 border-l border-slate-800 overflow-y-auto animate-slide-in">
            <div className="sticky top-0 bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-100">Détail du journal</h2>
              <button onClick={() => setSelectedLog(null)} className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-slate-300">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-2">
                {(() => { const Ic = levelConfig[selectedLog.level].icon; return <Ic className={`h-5 w-5 ${levelConfig[selectedLog.level].color}`} />; })()}
                <span className={`text-sm font-semibold ${levelConfig[selectedLog.level].color}`}>{selectedLog.level}</span>
                <span className="px-2 py-0.5 rounded text-xs font-medium" style={{ color: serviceColors[selectedLog.service].replace('text-', ''), backgroundColor: `${serviceColors[selectedLog.service].replace('text-', 'bg-')}/10` || 'bg-slate-700/50' }}>
                  {serviceLabels[selectedLog.service]}
                </span>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Message</h4>
                <p className="text-sm text-slate-200">{selectedLog.message}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Horodatage</h4>
                  <p className="text-sm text-slate-300 flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-slate-500" /> {selectedLog.timestamp}
                  </p>
                </div>
                {selectedLog.duration && (
                  <div>
                    <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Durée</h4>
                    <p className="text-sm text-slate-300 flex items-center gap-1.5">
                      <Activity className="h-3.5 w-3.5 text-slate-500" /> {selectedLog.duration}
                    </p>
                  </div>
                )}
              </div>

              {selectedLog.user && (
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Utilisateur</h4>
                  <p className="text-sm text-slate-300">{selectedLog.user}</p>
                </div>
              )}

              {selectedLog.ip && (
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Adresse IP</h4>
                  <p className="text-sm text-slate-300 font-mono">{selectedLog.ip}</p>
                </div>
              )}

              <div>
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Trace complète</h4>
                <pre className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs text-slate-400 font-mono leading-relaxed overflow-x-auto whitespace-pre-wrap">
                  {selectedLog.trace}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in { animation: slideIn 0.2s ease-out; }
      `}</style>
    </div>
  );
}
