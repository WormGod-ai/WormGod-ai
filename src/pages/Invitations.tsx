import React, { useState } from 'react';
import {
  Mail, Check, X, Clock, UserPlus, Send, User,
  Shield, FolderKanban, Users, AlertCircle
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import type { Invitation } from '../types';

const mockReceived: Invitation[] = [
  { id: '1', type: 'project', targetId: 'proj-2', targetName: 'API Gateway Service', inviterName: 'Thomas Lefebvre', role: 'editor', expiresAt: '2025-06-01T00:00:00Z', status: 'pending' },
  { id: '2', type: 'project', targetId: 'proj-4', targetName: 'Admin Panel v2', inviterName: 'Sophie Martin', role: 'viewer', expiresAt: '2025-05-28T00:00:00Z', status: 'pending' },
  { id: '3', type: 'team', targetId: 'team-1', targetName: 'Design System Team', inviterName: 'Marc Dubois', role: 'team_manager', expiresAt: '2025-06-10T00:00:00Z', status: 'accepted' },
  { id: '4', type: 'project', targetId: 'proj-6', targetName: 'Analytics Platform', inviterName: 'Julie Bernard', role: 'editor', expiresAt: '2025-05-25T00:00:00Z', status: 'declined' },
];

const mockSent: Invitation[] = [
  { id: '5', type: 'project', targetId: 'proj-1', targetName: 'E-commerce Dashboard', inviterName: 'Alexandre Martin', role: 'owner', expiresAt: '2025-06-05T00:00:00Z', status: 'pending' },
  { id: '6', type: 'project', targetId: 'proj-3', targetName: 'Mobile App Landing', inviterName: 'Alexandre Martin', role: 'editor', expiresAt: '2025-05-30T00:00:00Z', status: 'accepted' },
];

function formatExpiry(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const days = Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  if (days < 0) return 'Expirée';
  if (days === 0) return 'Expire aujourd\'hui';
  if (days === 1) return 'Expire demain';
  return `Expire dans ${days} jours`;
}

const statusBadge: Record<string, { variant: 'success' | 'error' | 'warning'; label: string }> = {
  pending: { variant: 'warning', label: 'En attente' },
  accepted: { variant: 'success', label: 'Acceptée' },
  declined: { variant: 'error', label: 'Refusée' },
};

export default function Invitations() {
  const [received, setReceived] = useState<Invitation[]>(mockReceived);
  const [sent, setSent] = useState<Invitation[]>(mockSent);

  const handleAccept = (id: string) => {
    setReceived((prev) => prev.map((inv) => inv.id === id ? { ...inv, status: 'accepted' as const } : inv));
  };

  const handleDecline = (id: string) => {
    setReceived((prev) => prev.map((inv) => inv.id === id ? { ...inv, status: 'declined' as const } : inv));
  };

  const handleCancel = (id: string) => {
    setSent((prev) => prev.filter((inv) => inv.id !== id));
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Invitations</h1>
        <p className="text-sm text-slate-500 mt-1">
          {received.filter((r) => r.status === 'pending').length} invitation(s) en attente
        </p>
      </div>

      {/* Received */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Mail className="h-5 w-5 text-violet-400" />
          <h2 className="text-lg font-semibold text-slate-100">Reçues</h2>
          {received.filter((r) => r.status === 'pending').length > 0 && (
            <Badge variant="warning">{received.filter((r) => r.status === 'pending').length}</Badge>
          )}
        </div>

        {received.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <Mail className="h-10 w-10 text-slate-700 mb-3" />
            <p className="text-sm text-slate-500">Aucune invitation reçue</p>
          </div>
        ) : (
          <div className="space-y-3">
            {received.map((inv) => {
              const status = statusBadge[inv.status];
              const isPending = inv.status === 'pending';
              return (
                <div
                  key={inv.id}
                  className={`flex items-start gap-4 p-4 rounded-xl border transition-all ${
                    isPending
                      ? 'bg-slate-900 border-slate-700 hover:border-slate-600'
                      : 'bg-slate-900/50 border-slate-800 opacity-70'
                  }`}
                >
                  <div className={`p-2.5 rounded-lg ${
                    inv.type === 'team' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-blue-500/10 text-blue-400'
                  }`}>
                    {inv.type === 'team' ? <Users className="h-4 w-4" /> : <FolderKanban className="h-4 w-4" />}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-semibold text-slate-200">
                          {inv.type === 'team' ? 'Équipe' : 'Projet'} : {inv.targetName}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Par <span className="text-slate-400">{inv.inviterName}</span>
                        </p>
                      </div>
                      <Badge variant={status.variant}>{status.label}</Badge>
                    </div>

                    <div className="flex items-center gap-4 mt-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Shield className="h-3 w-3" />
                        Rôle : {inv.role === 'editor' ? 'Éditeur' : inv.role === 'viewer' ? 'Lecteur' : inv.role === 'owner' ? 'Propriétaire' : inv.role === 'team_manager' ? 'Manager' : inv.role}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatExpiry(inv.expiresAt)}
                      </span>
                    </div>

                    {isPending && (
                      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-800">
                        <Button size="sm" variant="primary" icon={Check} onClick={() => handleAccept(inv.id)}>
                          Accepter
                        </Button>
                        <Button size="sm" variant="secondary" icon={X} onClick={() => handleDecline(inv.id)}>
                          Refuser
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Sent */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Send className="h-5 w-5 text-cyan-400" />
          <h2 className="text-lg font-semibold text-slate-100">Envoyées</h2>
        </div>

        {sent.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <Send className="h-10 w-10 text-slate-700 mb-3" />
            <p className="text-sm text-slate-500">Aucune invitation envoyée</p>
          </div>
        ) : (
          <div className="space-y-3">
            {sent.map((inv) => {
              const status = statusBadge[inv.status];
              const isPending = inv.status === 'pending';
              return (
                <div
                  key={inv.id}
                  className={`flex items-start gap-4 p-4 rounded-xl border transition-all ${
                    isPending
                      ? 'bg-slate-900 border-slate-700'
                      : 'bg-slate-900/50 border-slate-800 opacity-70'
                  }`}
                >
                  <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                    <UserPlus className="h-4 w-4" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-semibold text-slate-200">
                          {inv.type === 'team' ? 'Équipe' : 'Projet'} : {inv.targetName}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Destinataire : <span className="text-slate-400">{inv.inviterName}</span>
                        </p>
                      </div>
                      <Badge variant={status.variant}>{status.label}</Badge>
                    </div>

                    <div className="flex items-center gap-4 mt-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Shield className="h-3 w-3" />
                        Rôle proposé : {inv.role === 'editor' ? 'Éditeur' : inv.role === 'viewer' ? 'Lecteur' : inv.role === 'owner' ? 'Propriétaire' : inv.role}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatExpiry(inv.expiresAt)}
                      </span>
                    </div>

                    {isPending && (
                      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-800">
                        <Button size="sm" variant="ghost" icon={X} onClick={() => handleCancel(inv.id)}>
                          Annuler
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Empty state */}
      {received.length === 0 && sent.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-4">
            <UserPlus className="h-8 w-8 text-slate-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-300 mb-1">Aucune invitation</h3>
          <p className="text-sm text-slate-500">Les invitations à des projets et équipes apparaîtront ici</p>
        </div>
      )}
    </div>
  );
}
