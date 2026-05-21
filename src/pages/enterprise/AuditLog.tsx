import React, { useState } from 'react';
import {
  FileText, Download, Search, Filter, Calendar,
  User, Shield, Globe, X, ChevronDown, ChevronRight,
  AlertCircle, Info, AlertTriangle, CheckCircle,
  ArrowLeft, Clock
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { useToast } from '../../components/ui/Toast';

type LogLevel = 'info' | 'warning' | 'error' | 'success';

interface AuditEntry {
  id: string;
  date: string;
  user: string;
  userEmail: string;
  action: string;
  actionType: 'create' | 'update' | 'delete' | 'login' | 'config';
  resource: string;
  resourceType: string;
  ip: string;
  level: LogLevel;
  team?: string;
  details: string;
}

const mockLogs: AuditEntry[] = [
  { id: 'l1', date: '2026-05-21T10:30:00', user: 'Alexandre Martin', userEmail: 'alexandre@example.com', action: 'Déploiement déclenché', actionType: 'create', resource: 'API Gateway v2.4.1', resourceType: 'Deployment', ip: '192.168.1.42', level: 'info', team: 'Nebula Core', details: 'Déploiement vers production via GitHub Actions' },
  { id: 'l2', date: '2026-05-21T09:15:00', user: 'Sophie Lambert', userEmail: 'sophie@example.com', action: 'Membre invité', actionType: 'create', resource: 'julie@example.com', resourceType: 'Invitation', ip: '192.168.1.55', level: 'success', team: 'Frontend Guild', details: 'Invitation envoyée avec rôle Developer' },
  { id: 'l3', date: '2026-05-21T08:00:00', user: 'Lucas Bernard', userEmail: 'lucas@example.com', action: 'Projet créé', actionType: 'create', resource: 'Rate Limiter', resourceType: 'Project', ip: '10.0.0.12', level: 'info', team: 'Nebula Core', details: 'Nouveau projet créé dans équipe Nebula Core' },
  { id: 'l4', date: '2026-05-20T22:00:00', user: 'Système', userEmail: '', action: 'Tentative connexion échouée', actionType: 'login', resource: 'auth@external.com', resourceType: 'Authentication', ip: '203.0.113.45', level: 'error', team: undefined, details: 'Échec d\'authentification SSO - certificat invalide' },
  { id: 'l5', date: '2026-05-20T18:30:00', user: 'Emma Dubois', userEmail: 'emma@example.com', action: 'Variables d\'env modifiées', actionType: 'update', resource: 'API Gateway - PROD', resourceType: 'Environment Variable', ip: '192.168.1.100', level: 'warning', team: 'Nebula Core', details: 'Modification de DATABASE_URL et API_KEY' },
  { id: 'l6', date: '2026-05-20T16:45:00', user: 'Hugo Petit', userEmail: 'hugo@example.com', action: 'Rôle modifié', actionType: 'update', resource: 'Lucas Bernard → Team Manager', resourceType: 'Role', ip: '192.168.1.30', level: 'warning', team: 'Data Squad', details: 'Promotion de Developer à Team Manager' },
  { id: 'l7', date: '2026-05-20T14:00:00', user: 'Alexandre Martin', userEmail: 'alexandre@example.com', action: 'SSO configuré', actionType: 'config', resource: 'SAML 2.0 IdP', resourceType: 'SSO Configuration', ip: '192.168.1.42', level: 'success', team: undefined, details: 'Fournisseur d\'identité SAML mis à jour' },
  { id: 'l8', date: '2026-05-20T11:30:00', user: 'Sophie Lambert', userEmail: 'sophie@example.com', action: 'Projet supprimé', actionType: 'delete', resource: 'Legacy Dashboard', resourceType: 'Project', ip: '192.168.1.55', level: 'error', team: 'Frontend Guild', details: 'Suppression définitive du projet Legacy Dashboard' },
  { id: 'l9', date: '2026-05-20T09:00:00', user: 'Julie Moreau', userEmail: 'julie@example.com', action: 'Export de données', actionType: 'create', resource: 'Rapport mensuel Mai 2026', resourceType: 'Export', ip: '192.168.1.88', level: 'info', team: 'Security Team', details: 'Export CSV des statistiques d\'utilisation' },
  { id: 'l10', date: '2026-05-19T17:00:00', user: 'Système', userEmail: '', action: 'Backup terminé', actionType: 'create', resource: 'Base de données principale', resourceType: 'Backup', ip: '10.0.0.1', level: 'success', team: undefined, details: 'Backup automatique quotidien terminé avec succès (2.4 GB)' },
];

const logLevelIcon: Record<LogLevel, React.FC<{ className?: string }>> = {
  info: Info,
  warning: AlertTriangle,
  error: AlertCircle,
  success: CheckCircle,
};

const logLevelColor: Record<LogLevel, string> = {
  info: 'text-blue-400 bg-blue-500/15',
  warning: 'text-amber-400 bg-amber-500/15',
  error: 'text-red-400 bg-red-500/15',
  success: 'text-emerald-400 bg-emerald-500/15',
};

const actionTypes = ['Tous', 'create', 'update', 'delete', 'login', 'config'];
const teams = ['Toutes', 'Nebula Core', 'Frontend Guild', 'Data Squad', 'DevOps Crew', 'Security Team'];

export const AuditLog: React.FC = () => {
  const { addToast } = useToast();

  const [search, setSearch] = useState('');
  const [actionFilter, setActionFilter] = useState('Tous');
  const [teamFilter, setTeamFilter] = useState('Toutes');
  const [selectedEntry, setSelectedEntry] = useState<AuditEntry | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = mockLogs.filter((l) => {
    const matchesSearch = l.user.toLowerCase().includes(search.toLowerCase()) || l.action.toLowerCase().includes(search.toLowerCase()) || l.resource.toLowerCase().includes(search.toLowerCase());
    const matchesAction = actionFilter === 'Tous' || l.actionType === actionFilter;
    const matchesTeam = teamFilter === 'Toutes' || l.team === teamFilter;
    return matchesSearch && matchesAction && matchesTeam;
  });

  const handleExport = (format: 'csv' | 'pdf') => {
    addToast(`Export ${format.toUpperCase()} en cours...`, 'info');
    setTimeout(() => addToast(`Export ${format.toUpperCase()} terminé`, 'success'), 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-100">Journal d'audit</h1>
            <p className="text-sm text-slate-500 mt-1">Traçabilité complète des actions dans l'organisation</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" icon={Download} onClick={() => handleExport('csv')}>
              CSV
            </Button>
            <Button variant="ghost" size="sm" icon={FileText} onClick={() => handleExport('pdf')}>
              PDF
            </Button>
            <Button
              variant="secondary"
              size="sm"
              icon={Filter}
              onClick={() => setShowFilters(!showFilters)}
            >
              Filtres
            </Button>
          </div>
        </div>

        {showFilters && (
          <Card className="mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-400">Période</label>
                <div className="flex items-center gap-2">
                  <input
                    type="date"
                    defaultValue="2026-05-01"
                    className="flex-1 bg-slate-800 text-slate-100 text-xs rounded-lg px-3 py-2 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                  />
                  <span className="text-xs text-slate-600">→</span>
                  <input
                    type="date"
                    defaultValue="2026-05-21"
                    className="flex-1 bg-slate-800 text-slate-100 text-xs rounded-lg px-3 py-2 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-400">Utilisateur</label>
                <select className="w-full bg-slate-800 text-slate-100 text-xs rounded-lg px-3 py-2 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500/30">
                  <option value="">Tous les utilisateurs</option>
                  {[...new Set(mockLogs.map((l) => l.user))].map((u) => (
                    <option key={u} value={u}>{u}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-400">Type d'action</label>
                <div className="flex gap-1 flex-wrap">
                  {actionTypes.map((a) => (
                    <button
                      key={a}
                      onClick={() => setActionFilter(a)}
                      className={`px-2.5 py-1 text-[10px] rounded-md font-medium transition-colors ${
                        actionFilter === a ? 'bg-violet-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-300'
                      }`}
                    >
                      {a === 'Tous' ? 'Tous' : a.charAt(0).toUpperCase() + a.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-400">Équipe</label>
                <select
                  value={teamFilter}
                  onChange={(e) => setTeamFilter(e.target.value)}
                  className="w-full bg-slate-800 text-slate-100 text-xs rounded-lg px-3 py-2 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                >
                  {teams.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>
          </Card>
        )}

        <div className="relative max-w-md mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Rechercher dans les logs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 text-slate-100 placeholder-slate-500 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-xl border border-slate-800">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-900 uppercase tracking-widest text-xs text-slate-400">
                    <th className="px-4 py-3 text-left font-medium">Date</th>
                    <th className="px-4 py-3 text-left font-medium">Utilisateur</th>
                    <th className="px-4 py-3 text-left font-medium">Action</th>
                    <th className="px-4 py-3 text-left font-medium">Ressource</th>
                    <th className="px-4 py-3 text-left font-medium">IP</th>
                    <th className="px-4 py-3 text-center font-medium">Niveau</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filtered.map((entry) => {
                    const Icon = logLevelIcon[entry.level];
                    return (
                      <tr
                        key={entry.id}
                        onClick={() => setSelectedEntry(entry)}
                        className={`hover:bg-slate-800/50 transition-colors cursor-pointer ${
                          selectedEntry?.id === entry.id ? 'bg-slate-800/70' : ''
                        }`}
                      >
                        <td className="px-4 py-3 text-xs text-slate-400 whitespace-nowrap">
                          {new Date(entry.date).toLocaleDateString('fr-FR')}{' '}
                          <span className="text-slate-600">
                            {new Date(entry.date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-slate-700 flex items-center justify-center text-[10px] font-bold text-slate-300 flex-shrink-0">
                              {entry.user === 'Système' ? 'S' : entry.user.split(' ').map(n => n[0]).join('').slice(0, 2)}
                            </div>
                            <span className="text-sm text-slate-200">{entry.user}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-300">{entry.action}</td>
                        <td className="px-4 py-3 text-sm text-slate-400 max-w-[200px] truncate">{entry.resource}</td>
                        <td className="px-4 py-3 text-xs text-slate-500 font-mono">{entry.ip}</td>
                        <td className="px-4 py-3 text-center">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${logLevelColor[entry.level]}`}>
                            <Icon className="h-3 w-3" />
                            {entry.level === 'error' ? 'Erreur' : entry.level === 'warning' ? 'Avert' : entry.level === 'success' ? 'Succès' : 'Info'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-1">
            {selectedEntry ? (
              <Card title="Détails de l'événement">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${logLevelColor[selectedEntry.level]}`}>
                      {(() => { const Icon = logLevelIcon[selectedEntry.level]; return <Icon className="h-3.5 w-3.5" />; })()}
                      {selectedEntry.level === 'error' ? 'Erreur' : selectedEntry.level === 'warning' ? 'Avertissement' : selectedEntry.level === 'success' ? 'Succès' : 'Information'}
                    </span>
                    <button
                      onClick={() => setSelectedEntry(null)}
                      className="p-1 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider">Date & heure</p>
                      <p className="text-sm text-slate-200">
                        {new Date(selectedEntry.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                        <br />
                        {new Date(selectedEntry.date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider">Utilisateur</p>
                      <p className="text-sm text-slate-200">{selectedEntry.user}</p>
                      {selectedEntry.userEmail && <p className="text-xs text-slate-500">{selectedEntry.userEmail}</p>}
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider">Action</p>
                      <p className="text-sm text-slate-200">{selectedEntry.action}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider">Ressource</p>
                      <p className="text-sm text-slate-200">{selectedEntry.resource}</p>
                      <Badge variant="default" className="mt-1">{selectedEntry.resourceType}</Badge>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider">Adresse IP</p>
                      <p className="text-sm text-slate-200 font-mono">{selectedEntry.ip}</p>
                    </div>
                    {selectedEntry.team && (
                      <div>
                        <p className="text-[10px] text-slate-500 uppercase tracking-wider">Équipe</p>
                        <p className="text-sm text-slate-200">{selectedEntry.team}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider">Détails</p>
                      <p className="text-sm text-slate-400">{selectedEntry.details}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="flex items-center justify-center h-48">
                <div className="text-center">
                  <FileText className="h-8 w-8 text-slate-700 mx-auto mb-2" />
                  <p className="text-sm text-slate-500">Cliquez sur une ligne</p>
                  <p className="text-xs text-slate-600">pour voir les détails</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
