import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users, FolderKanban, Plus, Mail, UserPlus, X,
  Image as ImageIcon, ChevronRight, Clock, Shield
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { useToast } from '../../components/ui/Toast';

interface TeamCardData {
  id: string;
  name: string;
  description: string;
  logo?: string;
  memberCount: number;
  projectCount: number;
  role: string;
  createdAt: string;
}

const mockTeams: TeamCardData[] = [
  { id: 'team-1', name: 'Nebula Core', description: 'Équipe principale infrastructure et backend', memberCount: 8, projectCount: 12, role: 'Team Owner', createdAt: '2025-11-01' },
  { id: 'team-2', name: 'Frontend Guild', description: 'Design system et composants React', memberCount: 5, projectCount: 7, role: 'Team Manager', createdAt: '2025-12-15' },
  { id: 'team-3', name: 'Data Squad', description: 'ML pipelines et analyse de données', memberCount: 4, projectCount: 3, role: 'Developer', createdAt: '2026-01-10' },
  { id: 'team-4', name: 'DevOps Crew', description: 'CI/CD et infrastructure cloud', memberCount: 3, projectCount: 9, role: 'Developer', createdAt: '2026-02-20' },
  { id: 'team-5', name: 'Security Team', description: 'Sécurité et conformité', memberCount: 6, projectCount: 2, role: 'Viewer', createdAt: '2026-03-05' },
];

const roleBadgeVariant: Record<string, 'success' | 'info' | 'warning' | 'default'> = {
  'Team Owner': 'success',
  'Team Manager': 'info',
  'Developer': 'warning',
  'Viewer': 'default',
};

const logoColors = [
  'from-violet-600 to-indigo-600',
  'from-emerald-600 to-teal-600',
  'from-amber-600 to-orange-600',
  'from-rose-600 to-pink-600',
  'from-cyan-600 to-blue-600',
];

export const TeamList: React.FC = () => {
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [pendingCount] = useState(3);
  const [form, setForm] = useState({ name: '', description: '' });

  const handleCreate = () => {
    if (!form.name.trim()) return;
    addToast(`Équipe "${form.name}" créée avec succès`, 'success');
    setShowCreateModal(false);
    setForm({ name: '', description: '' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-100">Mes Équipes</h1>
            <p className="text-sm text-slate-500 mt-1">Gérez vos équipes et collaborateurs</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/teams/invitations')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-slate-300 hover:text-slate-100 bg-slate-900 border border-slate-700 rounded-lg hover:bg-slate-800 transition-colors relative"
            >
              <Mail className="h-4 w-4" />
              Invitations en attente
              {pendingCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-violet-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {pendingCount}
                </span>
              )}
            </button>
            <Button icon={Plus} onClick={() => setShowCreateModal(true)}>
              Créer une équipe
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {mockTeams.map((team, idx) => (
            <Card
              key={team.id}
              hoverable
              onClick={() => navigate(`/teams/${team.id}`)}
              className="group relative overflow-hidden"
            >
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${logoColors[idx % logoColors.length]} flex items-center justify-center text-white font-bold text-lg flex-shrink-0 shadow-lg`}>
                  {team.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-100 truncate group-hover:text-violet-400 transition-colors">
                    {team.name}
                  </h3>
                  <p className="text-sm text-slate-500 mt-0.5 line-clamp-2">{team.description}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-600 group-hover:text-slate-400 mt-1 transition-colors flex-shrink-0" />
              </div>

              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-800">
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Users className="h-3.5 w-3.5" />
                  {team.memberCount} membres
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <FolderKanban className="h-3.5 w-3.5" />
                  {team.projectCount} projets
                </div>
              </div>

              <div className="absolute top-3 right-3">
                <Badge variant={roleBadgeVariant[team.role] || 'default'}>
                  <Shield className="h-3 w-3 mr-1" />
                  {team.role}
                </Badge>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Modal
        open={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Créer une équipe"
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowCreateModal(false)}>Annuler</Button>
            <Button onClick={handleCreate} disabled={!form.name.trim()}>Créer l'équipe</Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-slate-800 border-2 border-dashed border-slate-600 flex items-center justify-center text-slate-500 hover:border-violet-500 hover:text-violet-400 transition-colors cursor-pointer">
              <ImageIcon className="h-6 w-6" />
            </div>
            <div className="text-sm text-slate-500">
              <p className="font-medium text-slate-300">Logo de l'équipe</p>
              <p>PNG, JPG ou SVG. 256x256px max.</p>
            </div>
          </div>

          <Input
            label="Nom de l'équipe"
            placeholder="Ex: Nebula Core"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-slate-300">Description</label>
            <textarea
              placeholder="Description de l'équipe..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
              className="w-full bg-slate-800 text-slate-100 placeholder-slate-500 rounded-lg px-3 py-2 text-sm border border-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 transition-colors resize-none"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};
