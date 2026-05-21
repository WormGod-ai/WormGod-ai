import React, { useState } from 'react';
import {
  Bell, Mail, UserPlus, MessageSquare, Rocket, AlertTriangle,
  Edit3, Shield, Check, X, ToggleLeft, ToggleRight, Clock, Filter
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';

interface NotificationSetting {
  id: string;
  label: string;
  description: string;
  icon: React.ElementType;
  inApp: boolean;
  email: boolean;
}

const defaultSettings: NotificationSetting[] = [
  { id: 'invitations', label: 'Invitations', description: 'Nouvelle invitation à un projet ou une équipe', icon: UserPlus, inApp: true, email: true },
  { id: 'comments', label: 'Commentaires', description: 'Quelqu\'un commente votre projet', icon: MessageSquare, inApp: true, email: false },
  { id: 'deployments', label: 'Déploiements', description: 'Statut de vos déploiements', icon: Rocket, inApp: true, email: true },
  { id: 'quota80', label: 'Quota à 80%', description: 'Utilisation des tokens atteint 80%', icon: AlertTriangle, inApp: true, email: true },
  { id: 'quota100', label: 'Quota à 100%', description: 'Utilisation des tokens épuisée', icon: AlertTriangle, inApp: true, email: true },
  { id: 'modifications', label: 'Modifications', description: 'Changements dans vos projets', icon: Edit3, inApp: true, email: false },
  { id: 'roleChanges', label: 'Changements de rôle', description: 'Votre rôle a été modifié', icon: Shield, inApp: true, email: true },
];

interface Notification {
  id: string;
  type: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  { id: 'n1', type: 'invitation', title: 'Invitation à rejoindre "TechCorps"', description: 'Sophie Bernard vous invite à rejoindre l\'organisation TechCorp', time: 'Il y a 12 min', read: false },
  { id: 'n2', type: 'deployment', title: 'Déploiement réussi', description: 'Le déploiement de "api-gateway" vers production est terminé', time: 'Il y a 34 min', read: false },
  { id: 'n3', type: 'comment', title: 'Nouveau commentaire', description: 'Lucas a commenté votre PR sur "dashboard"', time: 'Il y a 2h', read: false },
  { id: 'n4', type: 'quota', title: 'Quota à 80%', description: 'Vous avez utilisé 80% de vos tokens mensuels', time: 'Il y a 5h', read: true },
  { id: 'n5', type: 'modification', title: 'Projet modifié', description: 'Les variables d\'environnement de "frontend" ont été mises à jour', time: 'Hier', read: true },
  { id: 'n6', type: 'role_change', title: 'Rôle mis à jour', description: 'Vous êtes maintenant "Team Manager" sur l\'équipe Backend', time: 'Hier', read: true },
];

export function Notifications() {
  const [settings, setSettings] = useState(defaultSettings);
  const [notifications] = useState(mockNotifications);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [view, setView] = useState<'settings' | 'history'>('settings');

  const toggleSetting = (id: string, channel: 'inApp' | 'email') => {
    setSettings(prev => prev.map(s => s.id === id ? { ...s, [channel]: !s[channel] } : s));
  };

  const filtered = filter === 'unread' ? notifications.filter(n => !n.read) : notifications;
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Notifications</h1>
        <p className="text-sm text-slate-500 mt-1">
          {view === 'settings' ? 'Configurez vos préférences de notification' : 'Historique de vos notifications'}
        </p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setView('settings')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
            view === 'settings' ? 'bg-violet-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          Préférences
        </button>
        <button
          onClick={() => setView('history')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors relative ${
            view === 'history' ? 'bg-violet-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          Historique
          {unreadCount > 0 && (
            <span className="ml-2 inline-flex items-center justify-center w-5 h-5 text-[10px] font-bold bg-red-500 text-white rounded-full">
              {unreadCount}
            </span>
          )}
        </button>
      </div>

      {view === 'settings' ? (
        <Card>
          <div className="space-y-0 divide-y divide-slate-800">
            <div className="grid grid-cols-[1fr_80px_80px] gap-4 px-4 py-3 text-xs uppercase tracking-wider text-slate-500 font-medium">
              <span>Événement</span>
              <span className="text-center">In-app</span>
              <span className="text-center">Email</span>
            </div>
            {settings.map((setting) => (
              <div key={setting.id} className="grid grid-cols-[1fr_80px_80px] gap-4 px-4 py-3 items-center hover:bg-slate-800/30 transition-colors rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 rounded-lg bg-slate-800 text-slate-500">
                    <setting.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-200">{setting.label}</p>
                    <p className="text-xs text-slate-500">{setting.description}</p>
                  </div>
                </div>
                <div className="flex justify-center">
                  <button
                    onClick={() => toggleSetting(setting.id, 'inApp')}
                    className={`transition-colors ${setting.inApp ? 'text-violet-400' : 'text-slate-600'}`}
                  >
                    {setting.inApp ? <ToggleRight className="h-5 w-5" /> : <ToggleLeft className="h-5 w-5" />}
                  </button>
                </div>
                <div className="flex justify-center">
                  <button
                    onClick={() => toggleSetting(setting.id, 'email')}
                    className={`transition-colors ${setting.email ? 'text-violet-400' : 'text-slate-600'}`}
                  >
                    {setting.email ? <ToggleRight className="h-5 w-5" /> : <ToggleLeft className="h-5 w-5" />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${filter === 'all' ? 'bg-violet-600 text-white' : 'bg-slate-800 text-slate-400'}`}
              >
                Toutes
              </button>
              <button
                onClick={() => setFilter('unread')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${filter === 'unread' ? 'bg-violet-600 text-white' : 'bg-slate-800 text-slate-400'}`}
              >
                Non lues
              </button>
            </div>
            <button className="text-xs text-violet-400 hover:text-violet-300">Tout marquer comme lu</button>
          </div>

          <Card>
            <div className="space-y-0">
              {filtered.map((n) => (
                <div
                  key={n.id}
                  className={`flex items-start gap-3 p-4 border-b border-slate-800 last:border-0 hover:bg-slate-800/30 transition-colors cursor-pointer ${
                    !n.read ? 'bg-violet-500/5' : ''
                  }`}
                >
                  <div className={`p-1.5 rounded-lg ${
                    n.type === 'invitation' ? 'bg-blue-500/10 text-blue-400' :
                    n.type === 'deployment' ? 'bg-emerald-500/10 text-emerald-400' :
                    n.type === 'comment' ? 'bg-amber-500/10 text-amber-400' :
                    n.type === 'quota' ? 'bg-red-500/10 text-red-400' :
                    n.type === 'role_change' ? 'bg-violet-500/10 text-violet-400' :
                    'bg-slate-800 text-slate-500'
                  }`}>
                    {n.type === 'invitation' ? <UserPlus className="h-4 w-4" /> :
                     n.type === 'deployment' ? <Rocket className="h-4 w-4" /> :
                     n.type === 'comment' ? <MessageSquare className="h-4 w-4" /> :
                     n.type === 'quota' ? <AlertTriangle className="h-4 w-4" /> :
                     n.type === 'role_change' ? <Shield className="h-4 w-4" /> :
                     <Bell className="h-4 w-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-slate-200">{n.title}</p>
                      {!n.read && <span className="w-2 h-2 rounded-full bg-violet-400 flex-shrink-0" />}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{n.description}</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <Clock className="h-3 w-3 text-slate-600" />
                      <span className="text-xs text-slate-600">{n.time}</span>
                    </div>
                  </div>
                </div>
              ))}
              {filtered.length === 0 && (
                <div className="text-center py-8 text-slate-500 text-sm">Aucune notification</div>
              )}
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
