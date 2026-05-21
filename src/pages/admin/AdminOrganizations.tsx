import React, { useState } from 'react';
import {
  Search, MoreVertical, Building2, Users, DollarSign, Calendar,
  X, ChevronRight, Shield, AlertTriangle, Eye, Edit3
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Dropdown } from '../../components/ui/Dropdown';

interface Organization {
  id: string;
  name: string;
  owner: string;
  ownerEmail: string;
  teams: number;
  members: number;
  plan: string;
  revenue: string;
  createdAt: string;
  status: 'active' | 'suspended';
}

const mockOrgs: Organization[] = [
  { id: 'o1', name: 'TechCorp', owner: 'Sophie Bernard', ownerEmail: 'sophie@techcorp.com', teams: 7, members: 42, plan: 'Enterprise', revenue: '€12,400', createdAt: '2023-06-01', status: 'active' },
  { id: 'o2', name: 'DevStudio', owner: 'Alexandre Martin', ownerEmail: 'alex@devstudio.io', teams: 3, members: 18, plan: 'Pro', revenue: '€4,800', createdAt: '2024-03-15', status: 'active' },
  { id: 'o3', name: 'CloudScale', owner: 'Marie Lambert', ownerEmail: 'marie@cloudscale.fr', teams: 12, members: 84, plan: 'Enterprise', revenue: '€28,300', createdAt: '2023-01-10', status: 'active' },
  { id: 'o4', name: 'WebForge', owner: 'Lucas Dubois', ownerEmail: 'lucas@webforge.com', teams: 2, members: 9, plan: 'Starter', revenue: '€1,200', createdAt: '2025-01-20', status: 'suspended' },
  { id: 'o5', name: 'DataFlow', owner: 'Emma Petit', ownerEmail: 'emma@dataflow.io', teams: 4, members: 25, plan: 'Pro', revenue: '€5,600', createdAt: '2024-06-10', status: 'active' },
  { id: 'o6', name: 'AI Labs', owner: 'Nicolas Moreau', ownerEmail: 'nicolas@ailabs.com', teams: 5, members: 31, plan: 'Enterprise', revenue: '€15,900', createdAt: '2023-09-05', status: 'active' },
];

const statusColors: Record<string, 'success' | 'warning'> = {
  active: 'success',
  suspended: 'warning',
};

const planBadge: Record<string, 'default' | 'info' | 'success'> = {
  Starter: 'default',
  Pro: 'info',
  Enterprise: 'success',
};

export function AdminOrganizations() {
  const [search, setSearch] = useState('');
  const [selectedOrg, setSelectedOrg] = useState<Organization | null>(null);
  const [suspendModal, setSuspendModal] = useState<Organization | null>(null);
  const [planModal, setPlanModal] = useState<Organization | null>(null);
  const [newPlan, setNewPlan] = useState('');

  const filtered = mockOrgs.filter(o =>
    !search || o.name.toLowerCase().includes(search.toLowerCase()) || o.owner.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Organisations</h1>
        <p className="text-sm text-slate-500 mt-1">{mockOrgs.length} organisations enregistrées</p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
        <input
          type="text"
          placeholder="Rechercher par nom d'organisation ou propriétaire..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-colors"
        />
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-widest text-slate-500 border-b border-slate-800">
                <th className="text-left font-medium px-4 py-3">Organisation</th>
                <th className="text-left font-medium px-4 py-3">Propriétaire</th>
                <th className="text-center font-medium px-4 py-3">Équipes</th>
                <th className="text-center font-medium px-4 py-3">Membres</th>
                <th className="text-left font-medium px-4 py-3">Plan</th>
                <th className="text-left font-medium px-4 py-3">Revenu</th>
                <th className="text-left font-medium px-4 py-3">Date</th>
                <th className="text-left font-medium px-4 py-3">Statut</th>
                <th className="text-right font-medium px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filtered.map((org) => (
                <tr
                  key={org.id}
                  onClick={() => setSelectedOrg(org)}
                  className="hover:bg-slate-800/50 transition-colors cursor-pointer"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-600/20 border border-slate-700 flex items-center justify-center">
                        <Building2 className="h-4 w-4 text-blue-400" />
                      </div>
                      <span className="text-slate-200 font-medium">{org.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-400">{org.owner}</td>
                  <td className="px-4 py-3 text-center text-slate-400">{org.teams}</td>
                  <td className="px-4 py-3 text-center text-slate-400">{org.members}</td>
                  <td className="px-4 py-3">
                    <Badge variant={planBadge[org.plan]}>{org.plan}</Badge>
                  </td>
                  <td className="px-4 py-3 text-slate-300 font-medium">{org.revenue}</td>
                  <td className="px-4 py-3 text-slate-500 text-xs">{org.createdAt}</td>
                  <td className="px-4 py-3">
                    <Badge variant={statusColors[org.status]}>{org.status === 'active' ? 'Actif' : 'Suspendu'}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                    <Dropdown
                      align="right"
                      trigger={<button className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-500 hover:text-slate-200 transition-colors"><MoreVertical className="h-4 w-4" /></button>}
                      items={[
                        { label: 'Voir détails', icon: Eye, onClick: () => setSelectedOrg(org) },
                        { label: 'Modifier le plan', icon: Edit3, onClick: () => { setPlanModal(org); setNewPlan(org.plan); } },
                        { label: 'Voir équipes', icon: Shield, onClick: () => {} },
                        {
                          label: org.status === 'suspended' ? 'Réactiver' : 'Suspendre',
                          icon: AlertTriangle,
                          danger: org.status !== 'suspended',
                          onClick: () => org.status === 'suspended' ? () => {} : setSuspendModal(org),
                        },
                      ]}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {selectedOrg && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSelectedOrg(null)} />
          <div className="relative w-full max-w-lg bg-slate-900 border-l border-slate-800 overflow-y-auto animate-slide-in">
            <div className="sticky top-0 bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-100">{selectedOrg.name}</h2>
              <button onClick={() => setSelectedOrg(null)} className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-slate-300">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-600/20 border border-slate-700 flex items-center justify-center">
                  <Building2 className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <div className="flex gap-2 mb-1">
                    <Badge variant={statusColors[selectedOrg.status]}>{selectedOrg.status === 'active' ? 'Actif' : 'Suspendu'}</Badge>
                    <Badge variant={planBadge[selectedOrg.plan]}>{selectedOrg.plan}</Badge>
                  </div>
                  <p className="text-sm text-slate-400">
                    Propriétaire : <span className="text-slate-300">{selectedOrg.owner}</span>
                  </p>
                  <p className="text-xs text-slate-500">{selectedOrg.ownerEmail}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-slate-800/50 rounded-xl p-4 text-center">
                  <Users className="h-5 w-5 text-slate-500 mx-auto mb-1" />
                  <p className="text-xl font-bold text-slate-100">{selectedOrg.members}</p>
                  <p className="text-xs text-slate-500">Membres</p>
                </div>
                <div className="bg-slate-800/50 rounded-xl p-4 text-center">
                  <Shield className="h-5 w-5 text-slate-500 mx-auto mb-1" />
                  <p className="text-xl font-bold text-slate-100">{selectedOrg.teams}</p>
                  <p className="text-xs text-slate-500">Équipes</p>
                </div>
                <div className="bg-slate-800/50 rounded-xl p-4 text-center">
                  <DollarSign className="h-5 w-5 text-slate-500 mx-auto mb-1" />
                  <p className="text-xl font-bold text-slate-100">{selectedOrg.revenue}</p>
                  <p className="text-xs text-slate-500">Revenu</p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-300 mb-3">Équipes</h4>
                {['Frontend', 'Backend', 'DevOps', 'Data Science'].map((t, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-slate-800 last:border-0">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-slate-500" />
                      <span className="text-sm text-slate-300">{t}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-3 w-3 text-slate-600" />
                      <span className="text-xs text-slate-500">{Math.floor(Math.random() * 15) + 3}</span>
                      <ChevronRight className="h-4 w-4 text-slate-600" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <Modal open={!!suspendModal} onClose={() => setSuspendModal(null)} title="Suspendre l'organisation" size="sm">
        {suspendModal && (
          <div className="space-y-4">
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 text-sm text-amber-400 flex items-center gap-3">
              <AlertTriangle className="h-5 w-5 flex-shrink-0" />
              <span>La suspension de <strong>{suspendModal.name}</strong> bloquera l'accès à tous ses membres et projets.</span>
            </div>
          </div>
        )}
        <div className="flex justify-end gap-3 mt-4">
          <Button variant="secondary" onClick={() => setSuspendModal(null)}>Annuler</Button>
          <Button variant="danger" onClick={() => setSuspendModal(null)}>Suspendre</Button>
        </div>
      </Modal>

      <Modal open={!!planModal} onClose={() => setPlanModal(null)} title="Modifier le plan" size="sm">
        {planModal && (
          <div className="space-y-4">
            <p className="text-sm text-slate-400">
              Modifier le plan de <span className="font-semibold text-slate-200">{planModal.name}</span>
            </p>
            <select
              value={newPlan}
              onChange={(e) => setNewPlan(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-violet-500"
            >
              <option value="Starter">Starter</option>
              <option value="Pro">Pro</option>
              <option value="Enterprise">Enterprise</option>
            </select>
          </div>
        )}
        <div className="flex justify-end gap-3 mt-4">
          <Button variant="secondary" onClick={() => setPlanModal(null)}>Annuler</Button>
          <Button variant="primary" onClick={() => setPlanModal(null)}>Enregistrer</Button>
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
