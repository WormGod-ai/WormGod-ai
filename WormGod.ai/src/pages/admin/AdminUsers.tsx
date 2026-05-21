import React, { useState } from 'react';
import {
  Search, MoreVertical, Mail, Calendar, Shield, Clock, UserCheck, UserX,
  Key, Trash2, X, Activity, FolderOpen, Users, ChevronRight
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { Dropdown } from '../../components/ui/Dropdown';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  plan: 'starter' | 'pro' | 'enterprise';
  planLabel: string;
  role: string;
  registeredAt: string;
  lastLogin: string;
  status: 'active' | 'suspended' | 'deleted';
  projects: number;
  teams: number;
}

const mockUsers: AdminUser[] = [
  { id: 'u1', name: 'Alexandre Martin', email: 'alex@example.com', plan: 'pro', planLabel: 'Pro', role: 'Développeur', registeredAt: '2024-03-15', lastLogin: '2025-05-20', status: 'active', projects: 12, teams: 3 },
  { id: 'u2', name: 'Sophie Bernard', email: 'sophie@example.com', plan: 'enterprise', planLabel: 'Enterprise', role: 'Team Owner', registeredAt: '2023-11-02', lastLogin: '2025-05-21', status: 'active', projects: 28, teams: 7 },
  { id: 'u3', name: 'Lucas Dubois', email: 'lucas@example.com', plan: 'starter', planLabel: 'Starter', role: 'Développeur', registeredAt: '2025-01-20', lastLogin: '2025-04-15', status: 'suspended', projects: 3, teams: 1 },
  { id: 'u4', name: 'Emma Petit', email: 'emma@example.com', plan: 'pro', planLabel: 'Pro', role: 'Team Manager', registeredAt: '2024-06-10', lastLogin: '2025-05-19', status: 'active', projects: 9, teams: 2 },
  { id: 'u5', name: 'Thomas Leroy', email: 'thomas@example.com', plan: 'starter', planLabel: 'Starter', role: 'Viewer', registeredAt: '2024-09-05', lastLogin: '2025-03-28', status: 'deleted', projects: 0, teams: 0 },
  { id: 'u6', name: 'Marie Lambert', email: 'marie@example.com', plan: 'enterprise', planLabel: 'Enterprise', role: 'Admin', registeredAt: '2023-06-01', lastLogin: '2025-05-21', status: 'active', projects: 45, teams: 12 },
  { id: 'u7', name: 'Nicolas Moreau', email: 'nicolas@example.com', plan: 'pro', planLabel: 'Pro', role: 'Développeur', registeredAt: '2024-12-18', lastLogin: '2025-05-18', status: 'active', projects: 15, teams: 4 },
  { id: 'u8', name: 'Julie Rousseau', email: 'julie@example.com', plan: 'starter', planLabel: 'Starter', role: 'Développeur', registeredAt: '2025-02-14', lastLogin: '2025-05-10', status: 'suspended', projects: 5, teams: 1 },
];

const filterOptions = ['Tous', 'Actifs', 'Suspendus', 'Supprimés'] as const;
const planColors: Record<string, 'default' | 'success' | 'info'> = {
  Starter: 'default',
  Pro: 'info',
  Enterprise: 'success',
};

const statusColors: Record<string, 'success' | 'warning' | 'error'> = {
  active: 'success',
  suspended: 'warning',
  deleted: 'error',
};

export function AdminUsers() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string>('Tous');
  const [planFilter, setPlanFilter] = useState<string>('');
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
  const [suspendModal, setSuspendModal] = useState<AdminUser | null>(null);
  const [suspendReason, setSuspendReason] = useState('');
  const [deleteModal, setDeleteModal] = useState<AdminUser | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState('');

  const filtered = mockUsers.filter(u => {
    const matchSearch = !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()) || u.id.includes(search);
    const matchFilter = filter === 'Tous' || (filter === 'Actifs' && u.status === 'active') || (filter === 'Suspendus' && u.status === 'suspended') || (filter === 'Supprimés' && u.status === 'deleted');
    const matchPlan = !planFilter || u.planLabel === planFilter;
    return matchSearch && matchFilter && matchPlan;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Utilisateurs</h1>
        <p className="text-sm text-slate-500 mt-1">{mockUsers.length} utilisateurs enregistrés</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Rechercher par email, nom ou ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-colors"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {filterOptions.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                filter === f ? 'bg-violet-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {f}
            </button>
          ))}
          <select
            value={planFilter}
            onChange={(e) => setPlanFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-violet-500"
          >
            <option value="">Tous les plans</option>
            <option value="Starter">Starter</option>
            <option value="Pro">Pro</option>
            <option value="Enterprise">Enterprise</option>
          </select>
        </div>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-widest text-slate-500 border-b border-slate-800">
                <th className="text-left font-medium px-4 py-3">Utilisateur</th>
                <th className="text-left font-medium px-4 py-3">Plan</th>
                <th className="text-left font-medium px-4 py-3">Inscription</th>
                <th className="text-left font-medium px-4 py-3">Dernière connexion</th>
                <th className="text-left font-medium px-4 py-3">Statut</th>
                <th className="text-right font-medium px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filtered.map((user) => (
                <tr
                  key={user.id}
                  onClick={() => setSelectedUser(user)}
                  className="hover:bg-slate-800/50 transition-colors cursor-pointer"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                        {user.name.charAt(0)}{user.name.split(' ')[1]?.charAt(0) || ''}
                      </div>
                      <div>
                        <p className="text-slate-200 font-medium">{user.name}</p>
                        <p className="text-xs text-slate-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={planColors[user.planLabel] || 'default'}>{user.planLabel}</Badge>
                  </td>
                  <td className="px-4 py-3 text-slate-400 text-xs">{user.registeredAt}</td>
                  <td className="px-4 py-3 text-slate-400 text-xs">{user.lastLogin}</td>
                  <td className="px-4 py-3">
                    <Badge variant={statusColors[user.status]}>{user.status === 'active' ? 'Actif' : user.status === 'suspended' ? 'Suspendu' : 'Supprimé'}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Dropdown
                      align="right"
                      trigger={<button className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-500 hover:text-slate-200 transition-colors"><MoreVertical className="h-4 w-4" /></button>}
                      items={[
                        { label: 'Voir le profil', icon: Shield, onClick: () => setSelectedUser(user) },
                        { label: 'Modifier le plan', icon: Calendar, onClick: () => {} },
                        {
                          label: user.status === 'suspended' ? 'Réactiver' : 'Suspendre',
                          icon: user.status === 'suspended' ? UserCheck : UserX,
                          danger: user.status !== 'suspended',
                          onClick: () => user.status === 'suspended' ? () => {} : setSuspendModal(user),
                        },
                        { label: 'Réinitialiser MDP', icon: Key, onClick: () => {} },
                        { label: 'Supprimer', icon: Trash2, danger: true, onClick: () => setDeleteModal(user) },
                      ]}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {selectedUser && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSelectedUser(null)} />
          <div className="relative w-full max-w-lg bg-slate-900 border-l border-slate-800 overflow-y-auto animate-slide-in">
            <div className="sticky top-0 bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between z-10">
              <h2 className="text-lg font-semibold text-slate-100">Profil utilisateur</h2>
              <button onClick={() => setSelectedUser(null)} className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-slate-300">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-xl font-bold text-white">
                  {selectedUser.name.charAt(0)}{selectedUser.name.split(' ')[1]?.charAt(0) || ''}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-100">{selectedUser.name}</h3>
                  <p className="text-sm text-slate-500">{selectedUser.email}</p>
                  <div className="flex gap-2 mt-1">
                    <Badge variant={statusColors[selectedUser.status]}>{selectedUser.status === 'active' ? 'Actif' : 'Suspendu'}</Badge>
                    <Badge variant={planColors[selectedUser.planLabel]}>{selectedUser.planLabel}</Badge>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800/50 rounded-xl p-4">
                  <p className="text-xs text-slate-500 uppercase tracking-wider">Projets</p>
                  <p className="text-2xl font-bold text-slate-100 mt-1">{selectedUser.projects}</p>
                </div>
                <div className="bg-slate-800/50 rounded-xl p-4">
                  <p className="text-xs text-slate-500 uppercase tracking-wider">Équipes</p>
                  <p className="text-2xl font-bold text-slate-100 mt-1">{selectedUser.teams}</p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2"><Activity className="h-4 w-4" /> Activité récente</h4>
                <div className="space-y-2">
                  {[
                    { action: 'Déploiement du projet "Portfolio"', date: '20 mai 2025' },
                    { action: 'Modification des variables d\'environnement', date: '19 mai 2025' },
                    { action: 'Invitation de Thomas Leroy', date: '18 mai 2025' },
                  ].map((a, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-slate-800 last:border-0">
                      <span className="text-sm text-slate-300">{a.action}</span>
                      <span className="text-xs text-slate-600">{a.date}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2"><FolderOpen className="h-4 w-4" /> Projets</h4>
                {['WormGod API', 'Dashboard Admin', 'Landing Page'].map((p, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-slate-800 last:border-0">
                    <span className="text-sm text-slate-300">{p}</span>
                    <ChevronRight className="h-4 w-4 text-slate-600" />
                  </div>
                ))}
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2"><Users className="h-4 w-4" /> Équipes</h4>
                {['Frontend', 'Backend', 'DevOps'].map((t, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-slate-800 last:border-0">
                    <span className="text-sm text-slate-300">{t}</span>
                    <ChevronRight className="h-4 w-4 text-slate-600" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <Modal open={!!suspendModal} onClose={() => { setSuspendModal(null); setSuspendReason(''); }} title="Suspendre l'utilisateur" size="md">
        {suspendModal && (
          <div className="space-y-4">
            <p className="text-sm text-slate-400">
              Vous êtes sur le point de suspendre <span className="font-semibold text-slate-200">{suspendModal.name}</span> ({suspendModal.email}).
            </p>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Raison de la suspension</label>
              <textarea
                value={suspendReason}
                onChange={(e) => setSuspendReason(e.target.value)}
                placeholder="Indiquez la raison..."
                rows={3}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-violet-500 resize-none"
              />
            </div>
          </div>
        )}
        <div className="flex justify-end gap-3 mt-4">
          <Button variant="secondary" onClick={() => { setSuspendModal(null); setSuspendReason(''); }}>Annuler</Button>
          <Button variant="danger" disabled={!suspendReason.trim()} onClick={() => { setSuspendModal(null); setSuspendReason(''); }}>Suspendre</Button>
        </div>
      </Modal>

      <Modal open={!!deleteModal} onClose={() => { setDeleteModal(null); setDeleteConfirm(''); }} title="Supprimer l'utilisateur" size="md">
        {deleteModal && (
          <div className="space-y-4">
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-sm text-red-400">
              Cette action est irréversible. Toutes les données de l'utilisateur seront définitivement supprimées.
            </div>
            <p className="text-sm text-slate-400">
              Pour confirmer, veuillez saisir l'email de l'utilisateur : <span className="font-semibold text-slate-200">{deleteModal.email}</span>
            </p>
            <Input
              value={deleteConfirm}
              onChange={(e) => setDeleteConfirm(e.target.value)}
              placeholder="Saisir l'email pour confirmer..."
            />
            {deleteConfirm === deleteModal.email && (
              <p className="text-xs text-emerald-400">Email confirmé. Vous pouvez procéder à la suppression.</p>
            )}
          </div>
        )}
        <div className="flex justify-end gap-3 mt-4">
          <Button variant="secondary" onClick={() => { setDeleteModal(null); setDeleteConfirm(''); }}>Annuler</Button>
          <Button variant="danger" disabled={deleteConfirm !== deleteModal?.email} onClick={() => { setDeleteModal(null); setDeleteConfirm(''); }}>Supprimer définitivement</Button>
        </div>
      </Modal>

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
