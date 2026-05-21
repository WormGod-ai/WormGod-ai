import React, { useState } from 'react';
import {
  Lock, Shield, Smartphone, Monitor, Globe, Clock,
  Eye, EyeOff, Key, Copy, Check, AlertTriangle, LogOut
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';

interface Session {
  id: string;
  device: string;
  browser: string;
  ip: string;
  location: string;
  date: string;
  current: boolean;
}

const mockSessions: Session[] = [
  { id: 's1', device: 'MacBook Pro 16"', browser: 'Chrome 125', ip: '192.168.1.42', location: 'Paris, France', date: '2025-05-21 14:32', current: true },
  { id: 's2', device: 'iPhone 15 Pro', browser: 'Safari 18', ip: '10.0.0.85', location: 'Lyon, France', date: '2025-05-20 09:15', current: false },
  { id: 's3', device: 'Windows Desktop', browser: 'Firefox 126', ip: '203.0.113.42', location: 'Bordeaux, France', date: '2025-05-18 22:40', current: false },
];

const passwordStrength = (pw: string): { score: number; label: string; color: string } => {
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 1) return { score, label: 'Faible', color: 'bg-red-500' };
  if (score <= 2) return { score, label: 'Moyen', color: 'bg-amber-500' };
  if (score <= 4) return { score, label: 'Bon', color: 'bg-blue-500' };
  return { score, label: 'Fort', color: 'bg-emerald-500' };
};

export function Security() {
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [twoFA, setTwoFA] = useState(false);
  const [showBackupCodes, setShowBackupCodes] = useState(false);
  const [sessions] = useState(mockSessions);
  const [copied, setCopied] = useState(false);

  const strength = newPw ? passwordStrength(newPw) : null;
  const backupCodes = ['ABCD-1234-EFGH', 'IJKL-5678-MNOP', 'QRST-9012-UVWX', 'YZAB-3456-CDEF', 'GHIJ-7890-KLMN'];

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Sécurité</h1>
        <p className="text-sm text-slate-500 mt-1">Gérez votre mot de passe et la sécurité de votre compte</p>
      </div>

      <Card title="Changer le mot de passe" icon={<Lock />}>
        <div className="space-y-4">
          <Input
            label="Mot de passe actuel"
            type={showPw ? 'text' : 'password'}
            value={currentPw}
            onChange={(e) => setCurrentPw(e.target.value)}
            icon={showPw ? EyeOff : Eye}
          />
          <Input
            label="Nouveau mot de passe"
            type={showPw ? 'text' : 'password'}
            value={newPw}
            onChange={(e) => setNewPw(e.target.value)}
            icon={showPw ? EyeOff : Eye}
          />
          {strength && (
            <div className="space-y-1.5">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 rounded-full ${i <= strength.score ? strength.color : 'bg-slate-700'}`}
                  />
                ))}
              </div>
              <p className="text-xs" style={{ color: strength.color.replace('bg-', 'text-') }}>
                Force : {strength.label}
              </p>
            </div>
          )}
          <Input
            label="Confirmer le nouveau mot de passe"
            type={showPw ? 'text' : 'password'}
            value={confirmPw}
            onChange={(e) => setConfirmPw(e.target.value)}
            icon={showPw ? EyeOff : Eye}
            success={confirmPw && newPw === confirmPw ? true : undefined}
            error={confirmPw && newPw !== confirmPw ? 'Les mots de passe ne correspondent pas' : undefined}
          />
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowPw(!showPw)}
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              {showPw ? 'Masquer' : 'Afficher'} les mots de passe
            </button>
          </div>
          <Button
            disabled={!currentPw || !newPw || newPw !== confirmPw}
            onClick={() => {}}
          >
            Mettre à jour le mot de passe
          </Button>
        </div>
      </Card>

      <Card title="Authentification à deux facteurs (2FA)" icon={<Shield />}>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-800/50">
            <div className="flex items-center gap-3">
              <Smartphone className="h-5 w-5 text-slate-400" />
              <div>
                <p className="text-sm font-medium text-slate-200">Application d'authentification</p>
                <p className="text-xs text-slate-500">
                  {twoFA ? 'Activée depuis le 15 mars 2025' : 'Utilisez une application comme Google Authenticator ou Authy'}
                </p>
              </div>
            </div>
            <Button
              variant={twoFA ? 'danger' : 'primary'}
              size="sm"
              onClick={() => twoFA ? setTwoFA(false) : setTwoFA(true)}
            >
              {twoFA ? 'Désactiver' : 'Activer'}
            </Button>
          </div>

          {!twoFA && (
            <div className="p-6 rounded-xl bg-slate-800/30 border border-slate-700/50 text-center space-y-4">
              <div className="w-40 h-40 mx-auto bg-slate-800 rounded-xl border border-slate-700 flex items-center justify-center">
                <div className="text-center">
                  <Smartphone className="h-10 w-10 text-slate-600 mx-auto mb-2" />
                  <p className="text-[10px] text-slate-600">QR Code placeholder</p>
                  <p className="text-[8px] text-slate-700">Scannez avec votre app 2FA</p>
                </div>
              </div>
              <p className="text-xs text-slate-500">
                Scannez le QR code avec votre application d'authentification, puis saisissez le code à 6 chiffres généré.
              </p>
              <div className="flex gap-2 max-w-xs mx-auto">
                <Input placeholder="Code à 6 chiffres" className="text-center font-mono" />
                <Button size="sm">Vérifier</Button>
              </div>
            </div>
          )}

          {twoFA && (
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50">
                <span className="text-sm text-slate-300">Codes de récupération</span>
                <Button
                  variant="ghost"
                  size="sm"
                  icon={showBackupCodes ? EyeOff : Eye}
                  onClick={() => setShowBackupCodes(!showBackupCodes)}
                />
              </div>
              {showBackupCodes && (
                <div className="space-y-2">
                  <div className="grid grid-cols-1 gap-1.5">
                    {backupCodes.map((code, i) => (
                      <div key={i} className="font-mono text-sm text-slate-300 bg-slate-800/50 rounded-lg px-3 py-2 border border-slate-700/50">
                        {code}
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => { navigator.clipboard.writeText(backupCodes.join('\n')); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
                    className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1"
                  >
                    {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copied ? 'Copié !' : 'Copier tous les codes'}
                  </button>
                  <p className="text-xs text-amber-400 flex items-center gap-1">
                    <AlertTriangle className="h-3 w-3" />
                    Conservez ces codes en lieu sûr. Ils permettent de récupérer l'accès à votre compte.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </Card>

      <Card title="Sessions actives" subtitle="Appareils connectés à votre compte" icon={<Monitor />}>
        <div className="space-y-3">
          {sessions.map((session) => (
            <div
              key={session.id}
              className="flex items-start justify-between p-3 rounded-lg bg-slate-800/50 border border-slate-800"
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${session.current ? 'bg-violet-500/10 text-violet-400' : 'bg-slate-800 text-slate-500'}`}>
                  <Monitor className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-slate-200">{session.device}</p>
                    {session.current && <Badge variant="success">Actuelle</Badge>}
                  </div>
                  <p className="text-xs text-slate-500">
                    {session.browser} · {session.ip}
                  </p>
                  <div className="flex items-center gap-2 mt-1 text-xs text-slate-600">
                    <Globe className="h-3 w-3" />
                    {session.location}
                    <Clock className="h-3 w-3 ml-1" />
                    {session.date}
                  </div>
                </div>
              </div>
              {!session.current && (
                <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300" onClick={() => {}}>
                  Révoquer
                </Button>
              )}
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-slate-800">
          <Button variant="ghost" icon={LogOut} className="text-amber-400 hover:text-amber-300">
            Révoquer toutes les autres sessions
          </Button>
        </div>
      </Card>
    </div>
  );
}
