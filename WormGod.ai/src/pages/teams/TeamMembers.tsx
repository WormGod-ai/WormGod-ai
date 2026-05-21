import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Search, UserPlus, ArrowLeft, MoreVertical, Check, X,
  Shield, Mail, Calendar, Clock, Trash2, ChevronDown
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Dropdown } from '../../components/ui/Dropdown';
import { useToast } from '../../components/ui/Toast';
import { roleInfo } from '../../data/permissions';

interface Member {
  id: string; name: string; email: string; avatar?: string;
  role: string; joinedAt: string; lastActivity: string; status: 'active' | 'pending' | 'inactive';
}

const mockMembers: Member[] = [
  { id: 'u1', name: 'Alexandre Martin', email: 'alexandre@example.com', role: 'Team Owner', joinedAt: '2025-11-01', lastActivity: '2026-05-21T10:30:00', status: 'active' },
  { id: 'u2', name: 'Sophie Lambert', email: 'sophie@example.com', role: 'Team Manager', joinedAt: '2025-11-15', lastActivity: '2026-05-20T14:00:00', status: 'active' },
  { id: 'u3', name: 'Lucas Bernard', email: 'lucas@example.com', role: 'Developer', joinedAt: '2025-12-01', lastActivity: '2026-05-19T09:00:00', status: 'active' },
  { id: 'u4', name: 'Emma Dubois', email: 'emma@example.com', role: 'Developer', joinedAt: '2026-01-10', lastActivity: '2026-05-18T16:00:00', status: 'active' },
  { id: 'u5', name: 'Hugo Petit', email: 'hugo@example.com', role: 'Developer', joinedAt: '2026-02-20', lastActivity: '2026-05-17T11:00:00', status: 'pending' },
  { id: 'u6', name: 'Julie Moreau', email: 'julie@example.com', role: 'Viewer', joinedAt: '2026-03-05', lastActivity: '2026-05-10T08:00:00', status: 'active' },
  { id: 'u7', name: 'Thomas Robert', email: 'thomas@example.com', role: 'Developer', joinedAt: '2026-04-01', lastActivity: '2026-04-28T12:00:00', status: 'inactive' },
];

const roleBadgeColor: Record<string, 'success' | 'info' | 'warning' | 'error' | 'default'> = {
  'Team Owner': 'success',
  'Team Manager': 'info',
  'Developer': 'warning',
  'Viewer': 'default',
  'Admin': 'error',
};

const filterTabs = ['Tous', 'Actifs', 'En attente'];

export const TeamMembers: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState(0);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [removeTarget, setRemoveTarget] = useState<Member | null>(null);
  const [inviteForm, setInviteForm] = useState({ email: '', role: 'Developer', message: '' });

  const filtered = mockMembers.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.email.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 0 ? true : filter === 1 ? m.status === 'active' : m.status === 'pending';
    return matchesSearch && matchesFilter;
  });

  const handleInvite = () => {
    if (!inviteForm.email.trim()) return;
    addToast(`Invitation envoyée à ${inviteForm.email}`, 'success');
    setShowInviteModal(false);
    setInviteForm({ email: '', role: 'Developer', message: '' });
  };

  const handleRemoveMember = () => {
    if (!removeTarget) return;
    addToast(`${removeTarget.name} a été retiré de l'équipe`, 'success');
    setRemoveTarget(null);
  };

  const handleRoleChange = (memberId: string, newRole: string) => {
    addToast(`Rôle modifié avec succès`, 'success');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <button
          onClick={() => navigate(`/teams/${id}`)}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-300 mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à l'équipe
        </button>

        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-100">Membres</h1>
            <p className="text-sm text-slate-500 mt-1">{mockMembers.length} membre{mockMembers.length > 1 ? 's' : ''}</p>
          </div>
          <Button icon={UserPlus} onClick={() => setShowInviteModal(true)}>
            Inviter un membre
          </Button>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Rechercher par nom ou email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 text-slate-100 placeholder-slate-500 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 transition-colors"
            />
          </div>
          <div className="flex border border-slate-800 rounded-lg overflow-hidden">
            {filterTabs.map((tab, idx) => (
              <button
                key={tab}
                onClick={() => setFilter(idx)}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  filter === idx ? 'bg-violet-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-slate-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-800">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-900 uppercase tracking-widest text-xs text-slate-400">
                <th className="px-4 py-3 text-left font-medium">Membre</th>
                <th className="px-4 py-3 text-left font-medium">Rôle</th>
                <th className="px-4 py-3 text-left font-medium">Statut</th>
                <th className="px-4 py-3 text-left font-medium">Date d'arrivée</th>
                <th className="px-4 py-3 text-left font-medium">Dernière activité</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filtered.map((m) => (
                <tr key={m.id} className="hover:bg-slate-800/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-300 flex-shrink-0">
                        {m.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-200">{m.name}</p>
                        <p className="text-xs text-slate-500">{m.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="relative inline-block">
                      <select
                        value={m.role}
                        onChange={(e) => handleRoleChange(m.id, e.target.value)}
                        className="appearance-none bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-3 py-1.5 pr-8 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-violet-500/30 cursor-pointer"
                      >
                        {roleInfo.map((r) => (
                          <option key={r.id} value={r.name}>{r.name}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-3 w-3 text-slate-500 pointer-events-none" />
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {m.status === 'active' && <Badge variant="success">Actif</Badge>}
                    {m.status === 'pending' && <Badge variant="warning">En attente</Badge>}
                    {m.status === 'inactive' && <Badge variant="error">Inactif</Badge>}
                  </td>
                  <td className="px-4 py-3 text-slate-400 text-xs">
                    {new Date(m.joinedAt).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-4 py-3 text-slate-400 text-xs">
                    {new Date(m.lastActivity).toLocaleDateString('fr-FR')}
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
                        { label: 'Voir le profil', onClick: () => {} },
                        { label: 'Transférer la propriété', onClick: () => addToast('Fonctionnalité bientôt disponible', 'info') },
                        { label: 'Retirer de l\'équipe', onClick: () => setRemoveTarget(m), danger: true },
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
        open={showInviteModal}
        onClose={() => setShowInviteModal(false)}
        title="Inviter un membre"
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowInviteModal(false)}>Annuler</Button>
            <Button onClick={handleInvite} disabled={!inviteForm.email.trim()}>Envoyer l'invitation</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Adresse email"
            type="email"
            placeholder="email@example.com"
            icon={Mail}
            value={inviteForm.email}
            onChange={(e) => setInviteForm({ ...inviteForm, email: e.target.value })}
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-slate-300">Rôle</label>
            <select
              value={inviteForm.role}
              onChange={(e) => setInviteForm({ ...inviteForm, role: e.target.value })}
              className="w-full bg-slate-800 text-slate-100 rounded-lg px-3 py-2 text-sm border border-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500"
            >
              {roleInfo.map((r) => (
                <option key={r.id} value={r.name}>{r.name} — {r.description}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-slate-300">Message optionnel</label>
            <textarea
              placeholder="Ajoutez un message personnel à l'invitation..."
              value={inviteForm.message}
              onChange={(e) => setInviteForm({ ...inviteForm, message: e.target.value })}
              rows={3}
              className="w-full bg-slate-800 text-slate-100 placeholder-slate-500 rounded-lg px-3 py-2 text-sm border border-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 transition-colors resize-none"
            />
          </div>
        </div>
      </Modal>

      <Modal
        open={!!removeTarget}
        onClose={() => setRemoveTarget(null)}
        title="Confirmer le retrait"
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setRemoveTarget(null)}>Annuler</Button>
            <Button variant="danger" icon={Trash2} onClick={handleRemoveMember}>Retirer définitivement</Button>
          </>
        }
      >
        <p className="text-sm text-slate-400">
          Êtes-vous sûr de vouloir retirer <span className="font-medium text-slate-200">{removeTarget?.name}</span> de l'équipe ?
          Cette action est irréversible.
        </p>
      </Modal>
    </div>
  );
};
