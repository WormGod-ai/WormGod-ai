import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2, Users, FolderKanban, Zap, Plus, MoreVertical,
  Settings, ArrowUpRight, Trash2, Search, Shield
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { Dropdown } from '../../components/ui/Dropdown';
import { useToast } from '../../components/ui/Toast';

interface EnterpriseTeam {
  id: string; name: string; owner: string; members: number;
  projects: number; tokens: number; status: 'active' | 'suspended' | 'archived';
  createdAt: string;
}

const mockTeams: EnterpriseTeam[] = [
  { id: 'et-1', name: 'Nebula Core', owner: 'Alexandre Martin', members: 8, projects: 12, tokens: 145890, status: 'active', createdAt: '2025-11-01' },
  { id: 'et-2', name: 'Frontend Guild', owner: 'Sophie Lambert', members: 5, projects: 7, tokens: 89200, status: 'active', createdAt: '2025-12-15' },
  { id: 'et-3', name: 'Data Squad', owner: 'Lucas Bernard', members: 4, projects: 3, tokens: 45600, status: 'active', createdAt: '2026-01-10' },
  { id: 'et-4', name: 'DevOps Crew', owner: 'Emma Dubois', members: 3, projects: 9, tokens: 23400, status: 'active', createdAt: '2026-02-20' },
  { id: 'et-5', name: 'Security Team', owner: 'Hugo Petit', members: 6, projects: 2, tokens: 12800, status: 'suspended', createdAt: '2026-03-05' },
  { id: 'et-6', name: 'Legacy Squad', owner: 'Julie Moreau', members: 2, projects: 1, tokens: 5600, status: 'archived', createdAt: '2025-06-01' },
];

const statusBadge: Record<string, 'success' | 'error' | 'warning'> = {
  active: 'success',
  suspended: 'error',
  archived: 'warning',
};

export const EnterpriseTeams: React.FC = () => {
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [search, setSearch] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [dissolveTarget, setDissolveTarget] = useState<EnterpriseTeam | null>(null);
  const [createForm, setCreateForm] = useState({ name: '', description: '' });

  const filtered = mockTeams.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.owner.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-100">Équipes Enterprise</h1>
            <p className="text-sm text-slate-500 mt-1">{mockTeams.length} équipes dans l'organisation</p>
          </div>
          <Button icon={Plus} onClick={() => setShowCreateModal(true)}>Nouvelle équipe</Button>
        </div>

        <div className="relative max-w-md mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Rechercher une équipe..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 text-slate-100 placeholder-slate-500 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 transition-colors"
          />
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-800">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-900 uppercase tracking-widest text-xs text-slate-400">
                <th className="px-4 py-3 text-left font-medium">Équipe</th>
                <th className="px-4 py-3 text-left font-medium">Team Owner</th>
                <th className="px-4 py-3 text-center font-medium">Membres</th>
                <th className="px-4 py-3 text-center font-medium">Projets</th>
                <th className="px-4 py-3 text-right font-medium">Tokens</th>
                <th className="px-4 py-3 text-center font-medium">Statut</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filtered.map((t) => (
                <tr key={t.id} className="hover:bg-slate-800/50 transition-colors">
                  <td className="px-4 py-3">
                    <button
                      onClick={() => navigate(`/teams/${t.id}`)}
                      className="flex items-center gap-3 text-left group"
                    >
                      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-200 group-hover:text-violet-400 transition-colors">{t.name}</p>
                        <p className="text-xs text-slate-500">Créée le {new Date(t.createdAt).toLocaleDateString('fr-FR')}</p>
                      </div>
                    </button>
                  </td>
                  <td className="px-4 py-3 text-slate-300">{t.owner}</td>
                  <td className="px-4 py-3 text-center text-slate-400">{t.members}</td>
                  <td className="px-4 py-3 text-center text-slate-400">{t.projects}</td>
                  <td className="px-4 py-3 text-right text-slate-400">{t.tokens.toLocaleString()}</td>
                  <td className="px-4 py-3 text-center">
                    <Badge variant={statusBadge[t.status]}>
                      {t.status === 'active' ? 'Actif' : t.status === 'suspended' ? 'Suspendu' : 'Archivé'}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Dropdown
                      align="right"
                      trigger={
                        <button className="p-1.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-colors">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      }
                      items={[
                        { label: 'Gérer', icon: Settings, onClick: () => navigate(`/teams/${t.id}`) },
                        { label: 'Transférer propriété', icon: ArrowUpRight, onClick: () => addToast('Fonctionnalité bientôt disponible', 'info') },
                        { label: 'Dissoudre', icon: Trash2, danger: true, onClick: () => setDissolveTarget(t) },
                      ]}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Nouvelle équipe"
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowCreateModal(false)}>Annuler</Button>
            <Button onClick={() => { addToast('Équipe créée avec succès', 'success'); setShowCreateModal(false); }} disabled={!createForm.name.trim()}>
              Créer
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Nom de l'équipe"
            placeholder="Ex: Data Squad"
            value={createForm.name}
            onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })}
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-slate-300">Description</label>
            <textarea
              placeholder="Description de l'équipe..."
              value={createForm.description}
              onChange={(e) => setCreateForm({ ...createForm, description: e.target.value })}
              rows={3}
              className="w-full bg-slate-800 text-slate-100 placeholder-slate-500 rounded-lg px-3 py-2 text-sm border border-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 transition-colors resize-none"
            />
          </div>
        </div>
      </Modal>

      <Modal
        open={!!dissolveTarget}
        onClose={() => setDissolveTarget(null)}
        title="Dissoudre une équipe"
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setDissolveTarget(null)}>Annuler</Button>
            <Button variant="danger" icon={Trash2} onClick={() => { addToast(`${dissolveTarget?.name} dissoute`, 'success'); setDissolveTarget(null); }}>
              Confirmer la dissolution
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-400">
          Êtes-vous sûr de vouloir dissoudre <span className="font-medium text-slate-200">{dissolveTarget?.name}</span> ?
          Tous les projets, données et membres seront perdus.
        </p>
      </Modal>
    </div>
  );
};
