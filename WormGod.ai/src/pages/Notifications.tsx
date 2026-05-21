import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bell, BellOff, CheckCheck, X, Mail, UserPlus, Rocket,
  AlertTriangle, MessageSquare, Edit3, UserMinus
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import type { Notification, NotificationType } from '../types';

const iconMap: Record<NotificationType, React.ElementType> = {
  invitation: UserPlus,
  comment: MessageSquare,
  deployment: Rocket,
  quota: AlertTriangle,
  modification: Edit3,
  role_change: UserMinus,
};

const colorMap: Record<NotificationType, string> = {
  invitation: 'bg-blue-500/10 text-blue-400',
  comment: 'bg-violet-500/10 text-violet-400',
  deployment: 'bg-emerald-500/10 text-emerald-400',
  quota: 'bg-amber-500/10 text-amber-400',
  modification: 'bg-cyan-500/10 text-cyan-400',
  role_change: 'bg-rose-500/10 text-rose-400',
};

const mockNotifications: Notification[] = [
  { id: '1', type: 'invitation', title: 'Invitation à un projet', description: 'Thomas vous a invité à rejoindre le projet "API Gateway Service"', read: false, createdAt: '2025-05-21T10:30:00Z', link: '/invitations' },
  { id: '2', type: 'comment', title: 'Nouveau commentaire', description: 'Sophie a commenté sur la PR #42: "Belle optimisation !"', read: false, createdAt: '2025-05-21T09:15:00Z', link: '/projects/1/editor' },
  { id: '3', type: 'deployment', title: 'Déploiement réussi', description: 'E-commerce Dashboard a été déployé avec succès sur Vercel', read: false, createdAt: '2025-05-21T08:00:00Z', link: '/projects/1/preview' },
  { id: '4', type: 'quota', title: 'Quota IA bientôt atteint', description: 'Vous avez utilisé 80% de votre quota mensuel de tokens IA', read: true, createdAt: '2025-05-20T16:00:00Z' },
  { id: '5', type: 'modification', title: 'Modification suggérée', description: "L'IA propose une optimisation des performances sur app/page.tsx", read: true, createdAt: '2025-05-20T14:30:00Z', link: '/projects/1/editor' },
  { id: '6', type: 'role_change', title: 'Rôle mis à jour', description: 'Vous êtes maintenant éditeur sur le projet "Mobile App Landing"', read: true, createdAt: '2025-05-19T11:00:00Z' },
  { id: '7', type: 'invitation', title: 'Demande de collaboration', description: 'Marie souhaite collaborer sur "Analytics Platform"', read: false, createdAt: '2025-05-19T09:00:00Z' },
  { id: '8', type: 'deployment', title: 'Échec de déploiement', description: 'Le déploiement de Mobile App Landing a échoué', read: true, createdAt: '2025-05-18T22:00:00Z', link: '/projects/3/preview' },
];

function formatNotifDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  if (hours < 1) return 'Il y a quelques minutes';
  if (hours < 24) return `Il y a ${hours}h`;
  return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
}

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const filtered = filter === 'all'
    ? notifications
    : notifications.filter((n) => !n.read);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const dismiss = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const toggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Notifications</h1>
          <p className="text-sm text-slate-500 mt-1">
            {unreadCount > 0 ? `${unreadCount} notification${unreadCount > 1 ? 's' : ''} non lue${unreadCount > 1 ? 's' : ''}` : 'Aucune notification non lue'}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="secondary" size="sm" icon={CheckCheck} onClick={markAllRead}>
            Tout marquer comme lu
          </Button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex bg-slate-800 rounded-lg p-0.5 border border-slate-700 w-fit">
        {[
          { id: 'all' as const, label: 'Toutes', count: notifications.length },
          { id: 'unread' as const, label: 'Non lues', count: unreadCount },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`flex items-center gap-2 px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
              filter === tab.id ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab.label}
            <span className={`text-xs px-1.5 py-0.5 rounded-full ${
              filter === tab.id ? 'bg-violet-500 text-white' : 'bg-slate-700 text-slate-400'
            }`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Notifications List */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <BellOff className="h-12 w-12 text-slate-700 mb-4" />
          <p className="text-slate-500 font-medium">Aucune notification</p>
          <p className="text-sm text-slate-600 mt-1">
            {filter === 'unread' ? 'Vous avez lu toutes vos notifications' : 'Vous n\'avez pas encore de notifications'}
          </p>
        </div>
      ) : (
        <div className="space-y-1">
          {filtered.map((notif) => {
            const Icon = iconMap[notif.type];
            return (
              <div
                key={notif.id}
                className={`relative flex items-start gap-4 p-4 rounded-xl transition-colors group ${
                  notif.read
                    ? 'bg-transparent hover:bg-slate-900/50'
                    : 'bg-violet-500/5 border border-violet-500/10'
                }`}
              >
                {/* Unread Dot */}
                {!notif.read && (
                  <span className="absolute top-4 left-4 w-2 h-2 bg-violet-400 rounded-full" />
                )}

                {/* Icon */}
                <div className={`p-2 rounded-lg flex-shrink-0 ml-4 ${colorMap[notif.type]}`}>
                  <Icon className="h-4 w-4" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      {notif.link ? (
                        <Link to={notif.link} className="text-sm font-semibold text-slate-200 hover:text-violet-400 transition-colors">
                          {notif.title}
                        </Link>
                      ) : (
                        <span className="text-sm font-semibold text-slate-200">{notif.title}</span>
                      )}
                      <p className="text-xs text-slate-500 mt-0.5">{notif.description}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-[11px] text-slate-600 whitespace-nowrap">
                        {formatNotifDate(notif.createdAt)}
                      </span>
                      <button
                        onClick={() => toggleRead(notif.id)}
                        className="p-1 rounded text-slate-600 hover:text-slate-400 opacity-0 group-hover:opacity-100 transition-all"
                        title={notif.read ? 'Marquer comme non lu' : 'Marquer comme lu'}
                      >
                        <Mail className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => dismiss(notif.id)}
                        className="p-1 rounded text-slate-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
                        title="Supprimer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {notifications.length > 0 && (
        <div className="text-center">
          <button
            onClick={() => setNotifications([])}
            className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
          >
            Effacer toutes les notifications
          </button>
        </div>
      )}
    </div>
  );
}
