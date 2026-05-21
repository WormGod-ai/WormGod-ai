import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Save, Image as ImageIcon, Globe, Link,
  Shield, Sliders, AlertTriangle, LogOut, Trash2,
  Github, Gitlab, Slack, Figma, Webhook, Check,
  X, ChevronRight
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { useToast } from '../../components/ui/Toast';

const settingsTabs = [
  { id: 'general', label: 'Général', icon: Sliders },
  { id: 'integrations', label: 'Intégrations', icon: Link },
  { id: 'permissions', label: 'Permissions', icon: Shield },
  { id: 'danger', label: 'Danger Zone', icon: AlertTriangle },
];

const integrations = [
  { name: 'GitHub', icon: Github, connected: true, desc: 'Dépôts et CI/CD' },
  { name: 'GitLab', icon: Gitlab, connected: false, desc: 'Self-hosted repos' },
  { name: 'Slack', icon: Slack, connected: true, desc: 'Notifications' },
  { name: 'Figma', icon: Figma, connected: false, desc: 'Design imports' },
  { name: 'Webhooks', icon: Webhook, connected: true, desc: 'API endpoints' },
];

export const TeamSettings: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState('general');
  const [teamName, setTeamName] = useState('Nebula Core');
  const [teamDesc, setTeamDesc] = useState('Équipe principale infrastructure et backend.');
  const [publicUrl, setPublicUrl] = useState('nebula-core');

  const [confirmLeave, setConfirmLeave] = useState(false);
  const [confirmDissolve, setConfirmDissolve] = useState(false);
  const [dissolveInput, setDissolveInput] = useState('');

  const handleSave = () => {
    addToast('Paramètres sauvegardés avec succès', 'success');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-5xl mx-auto px-6 py-8">
        <button
          onClick={() => navigate(`/teams/${id}`)}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-300 mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à l'équipe
        </button>

        <h1 className="text-2xl font-bold text-slate-100 mb-6">Paramètres de l'équipe</h1>

        <div className="flex border-b border-slate-800 mb-6">
          {settingsTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'text-violet-400 border-violet-500'
                  : 'text-slate-500 border-transparent hover:text-slate-300 hover:border-slate-600'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'general' && (
          <div className="space-y-6">
            <Card title="Informations générales">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg flex-shrink-0">
                    {teamName.charAt(0)}
                  </div>
                  <div>
                    <Button variant="secondary" size="sm" icon={ImageIcon}>
                      Changer le logo
                    </Button>
                    <p className="text-xs text-slate-500 mt-1">PNG, JPG ou SVG. 256x256px max.</p>
                  </div>
                </div>

                <Input
                  label="Nom de l'équipe"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                />

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-slate-300">Description</label>
                  <textarea
                    value={teamDesc}
                    onChange={(e) => setTeamDesc(e.target.value)}
                    rows={3}
                    className="w-full bg-slate-800 text-slate-100 placeholder-slate-500 rounded-lg px-3 py-2 text-sm border border-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 transition-colors resize-none"
                  />
                </div>

                <Input
                  label="URL publique"
                  icon={Globe}
                  value={publicUrl}
                  onChange={(e) => setPublicUrl(e.target.value)}
                  hint="wormgod.ai/team/"
                />
              </div>
            </Card>

            <div className="flex justify-end">
              <Button icon={Save} onClick={handleSave}>Sauvegarder</Button>
            </div>
          </div>
        )}

        {activeTab === 'integrations' && (
          <div className="space-y-4">
            {integrations.map((int) => {
              const Icon = int.icon;
              return (
                <Card key={int.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      int.connected ? 'bg-emerald-500/15' : 'bg-slate-800'
                    }`}>
                      <Icon className={`h-5 w-5 ${int.connected ? 'text-emerald-400' : 'text-slate-500'}`} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-200">{int.name}</p>
                      <p className="text-xs text-slate-500">{int.desc}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={int.connected ? 'success' : 'default'}>
                      {int.connected ? 'Connecté' : 'Déconnecté'}
                    </Badge>
                    <Button variant="secondary" size="sm">
                      {int.connected ? 'Configurer' : 'Connecter'}
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {activeTab === 'permissions' && (
          <Card>
            <p className="text-sm text-slate-400 mb-4">
              Gérez les permissions granulaires de votre équipe via la matrice de permissions.
            </p>
            <Button
              icon={ChevronRight}
              onClick={() => navigate(`/teams/${id}/roles`)}
            >
              Ouvrir la matrice de permissions
            </Button>
          </Card>
        )}

        {activeTab === 'danger' && (
          <div className="space-y-6">
            <Card className="border-red-800/50">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-red-500/15 flex items-center justify-center flex-shrink-0">
                  <LogOut className="h-5 w-5 text-red-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-semibold text-slate-100">Quitter l'équipe</h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Vous perdrez l'accès à tous les projets et ressources de cette équipe.
                  </p>
                  <Button
                    variant="danger"
                    size="sm"
                    className="mt-3"
                    icon={LogOut}
                    onClick={() => setConfirmLeave(true)}
                  >
                    Quitter l'équipe
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="border-red-800/50">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-red-500/15 flex items-center justify-center flex-shrink-0">
                  <Trash2 className="h-5 w-5 text-red-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-semibold text-slate-100">Dissoudre l'équipe</h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Cette action est irréversible. Tous les projets, données et membres seront définitivement supprimés.
                  </p>
                  <Button
                    variant="danger"
                    size="sm"
                    className="mt-3"
                    icon={Trash2}
                    onClick={() => setConfirmDissolve(true)}
                  >
                    Dissoudre l'équipe
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>

      <Modal
        open={confirmLeave}
        onClose={() => setConfirmLeave(false)}
        title="Quitter l'équipe"
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmLeave(false)}>Annuler</Button>
            <Button variant="danger" onClick={() => { addToast('Vous avez quitté l\'équipe', 'success'); setConfirmLeave(false); }}>
              Confirmer
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-400">
          Êtes-vous sûr de vouloir quitter <span className="font-medium text-slate-200">{teamName}</span> ?
          Cette action est irréversible.
        </p>
      </Modal>

      <Modal
        open={confirmDissolve}
        onClose={() => { setConfirmDissolve(false); setDissolveInput(''); }}
        title="Dissoudre l'équipe"
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={() => { setConfirmDissolve(false); setDissolveInput(''); }}>Annuler</Button>
            <Button
              variant="danger"
              disabled={dissolveInput !== teamName}
              onClick={() => { addToast('Équipe dissoute', 'success'); setConfirmDissolve(false); setDissolveInput(''); }}
            >
              Dissoudre définitivement
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          <p className="text-sm text-slate-400">
            Cette action est <span className="font-bold text-red-400">irréversible</span>. Tous les projets, données,
            déploiements et membres seront perdus.
          </p>
          <p className="text-sm text-slate-400">
            Tapez <span className="font-mono font-bold text-slate-200">{teamName}</span> pour confirmer :
          </p>
          <Input
            placeholder={teamName}
            value={dissolveInput}
            onChange={(e) => setDissolveInput(e.target.value)}
          />
        </div>
      </Modal>
    </div>
  );
};
