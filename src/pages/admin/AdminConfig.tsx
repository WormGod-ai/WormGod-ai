import React, { useState } from 'react';
import {
  Cpu, Key, Gauge, Shield, Bell, Lock, Clock, Smartphone,
  Mail, Eye, EyeOff, Save, AlertTriangle, ToggleLeft, ToggleRight
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

const models = ['GPT-4o', 'Claude 3.5 Sonnet', 'Gemini Pro'] as const;

export function AdminConfig() {
  const [aiModel, setAiModel] = useState<string>(models[0]);
  const [apiKey, setApiKey] = useState('sk-••••••••••••••••••••••••');
  const [showKey, setShowKey] = useState(false);
  const [tokensPerMin, setTokensPerMin] = useState('500000');
  const [reqPerMin, setReqPerMin] = useState('1000');
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [maintenanceMsg, setMaintenanceMsg] = useState('Maintenance en cours. Revenez dans quelques instants.');
  const [bannerText, setBannerText] = useState('');
  const [bannerColor, setBannerColor] = useState('#f59e0b');
  const [bannerEnabled, setBannerEnabled] = useState(false);
  const [pwMinLength, setPwMinLength] = useState('8');
  const [pwComplexity, setPwComplexity] = useState(true);
  const [pwExpiry, setPwExpiry] = useState('90');
  const [sessionDuration, setSessionDuration] = useState('24');
  const [twoFAEnforced, setTwoFAEnforced] = useState(false);
  const [smtpHost, setSmtpHost] = useState('smtp.wormgod.ai');
  const [smtpPort, setSmtpPort] = useState('587');
  const [smtpUser, setSmtpUser] = useState('noreply@wormgod.ai');
  const [smtpPass, setSmtpPass] = useState('');

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Configuration système</h1>
        <p className="text-sm text-slate-500 mt-1">Super Admin - Paramètres globaux de la plateforme</p>
      </div>

      <Card title="Fournisseur IA" subtitle="Modèle par défaut et clé API" icon={<Cpu />}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Modèle par défaut</label>
            <div className="flex gap-3">
              {models.map((m) => (
                <button
                  key={m}
                  onClick={() => setAiModel(m)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                    aiModel === m
                      ? 'border-violet-500 bg-violet-500/10 text-violet-300'
                      : 'border-slate-700 bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
          <div className="relative">
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Clé API</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type={showKey ? 'text' : 'password'}
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 pr-10 text-sm text-slate-100 focus:outline-none focus:border-violet-500 font-mono"
                />
                <button
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                >
                  {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <Card title="Limites de débit" subtitle="Rate limiting global de l'API" icon={<Gauge />}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Tokens / minute" type="number" value={tokensPerMin} onChange={(e) => setTokensPerMin(e.target.value)} />
          <Input label="Requêtes / minute" type="number" value={reqPerMin} onChange={(e) => setReqPerMin(e.target.value)} />
        </div>
      </Card>

      <Card title="Mode maintenance" subtitle="Désactiver l'accès à la plateforme" icon={<Shield />}>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50">
            <div>
              <p className="text-sm font-medium text-slate-200">Mode maintenance</p>
              <p className="text-xs text-slate-500">Les utilisateurs verront un écran de maintenance</p>
            </div>
            <button
              onClick={() => setMaintenanceMode(!maintenanceMode)}
              className={`p-1.5 rounded-lg transition-colors ${maintenanceMode ? 'text-amber-400' : 'text-slate-600'}`}
            >
              {maintenanceMode ? <ToggleRight className="h-6 w-6" /> : <ToggleLeft className="h-6 w-6" />}
            </button>
          </div>
          {maintenanceMode && (
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Message personnalisé</label>
              <textarea
                value={maintenanceMsg}
                onChange={(e) => setMaintenanceMsg(e.target.value)}
                rows={2}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-violet-500 resize-none"
              />
            </div>
          )}
        </div>
      </Card>

      <Card title="Bannière globale" subtitle="Message affiché sur toute la plateforme" icon={<Bell />}>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50">
            <div>
              <p className="text-sm font-medium text-slate-200">Activer la bannière</p>
              <p className="text-xs text-slate-500">Visible par tous les utilisateurs</p>
            </div>
            <button
              onClick={() => setBannerEnabled(!bannerEnabled)}
              className={`p-1.5 rounded-lg transition-colors ${bannerEnabled ? 'text-emerald-400' : 'text-slate-600'}`}
            >
              {bannerEnabled ? <ToggleRight className="h-6 w-6" /> : <ToggleLeft className="h-6 w-6" />}
            </button>
          </div>
          {bannerEnabled && (
            <>
              <Input label="Texte de la bannière" value={bannerText} onChange={(e) => setBannerText(e.target.value)} placeholder="Ex: Nouvelle version disponible !" />
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Couleur</label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={bannerColor}
                    onChange={(e) => setBannerColor(e.target.value)}
                    className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
                  />
                  <span className="text-sm text-slate-400 font-mono">{bannerColor}</span>
                </div>
              </div>
            </>
          )}
        </div>
      </Card>

      <Card title="Politique de mot de passe" subtitle="Exigences de sécurité des comptes" icon={<Lock />}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input label="Longueur minimale" type="number" value={pwMinLength} onChange={(e) => setPwMinLength(e.target.value)} />
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Complexité</label>
            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50">
              <span className="text-sm text-slate-400">{pwComplexity ? 'Activée' : 'Désactivée'}</span>
              <button
                onClick={() => setPwComplexity(!pwComplexity)}
                className={`p-1.5 rounded-lg ${pwComplexity ? 'text-emerald-400' : 'text-slate-600'}`}
              >
                {pwComplexity ? <ToggleRight className="h-5 w-5" /> : <ToggleLeft className="h-5 w-5" />}
              </button>
            </div>
          </div>
          <Input label="Expiration (jours)" type="number" value={pwExpiry} onChange={(e) => setPwExpiry(e.target.value)} hint="0 = jamais" />
        </div>
      </Card>

      <Card title="Session & Authentification" subtitle="Durée de session et 2FA" icon={<Clock />}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Durée de session (heures)</label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="1"
                max="168"
                value={sessionDuration}
                onChange={(e) => setSessionDuration(e.target.value)}
                className="flex-1 accent-violet-500"
              />
              <span className="text-sm font-mono text-slate-200 w-12 text-right">{sessionDuration}h</span>
            </div>
            <div className="flex justify-between text-xs text-slate-600 mt-1">
              <span>1h</span>
              <span>7j (168h)</span>
            </div>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50">
            <div className="flex items-center gap-3">
              <Smartphone className="h-5 w-5 text-slate-500" />
              <div>
                <p className="text-sm font-medium text-slate-200">2FA obligatoire</p>
                <p className="text-xs text-slate-500">Imposer l'authentification à deux facteurs pour tous les utilisateurs</p>
              </div>
            </div>
            <button
              onClick={() => setTwoFAEnforced(!twoFAEnforced)}
              className={`p-1.5 rounded-lg ${twoFAEnforced ? 'text-emerald-400' : 'text-slate-600'}`}
            >
              {twoFAEnforced ? <ToggleRight className="h-6 w-6" /> : <ToggleLeft className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </Card>

      <Card title="Configuration SMTP" subtitle="Serveur de messagerie sortante" icon={<Mail />}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Hôte" value={smtpHost} onChange={(e) => setSmtpHost(e.target.value)} />
          <Input label="Port" type="number" value={smtpPort} onChange={(e) => setSmtpPort(e.target.value)} />
          <Input label="Identifiant" value={smtpUser} onChange={(e) => setSmtpUser(e.target.value)} />
          <Input label="Mot de passe" type="password" value={smtpPass} onChange={(e) => setSmtpPass(e.target.value)} placeholder="••••••••" />
        </div>
      </Card>

      <div className="flex justify-end">
        <Button icon={Save} size="lg" onClick={() => {}}>
          Enregistrer la configuration
        </Button>
      </div>
    </div>
  );
}
