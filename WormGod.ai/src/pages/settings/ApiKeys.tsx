import React, { useState } from 'react';
import { Key, Copy, Check, Eye, EyeOff, Trash2, Plus, X, AlertTriangle, Clock } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';

interface ApiKey {
  id: string;
  name: string;
  scope: 'read' | 'read-write' | 'deploy';
  keyPreview: string;
  createdAt: string;
  expiresAt: string | null;
  lastUsed: string;
}

const mockKeys: ApiKey[] = [
  { id: 'k1', name: 'Production API', scope: 'read-write', keyPreview: 'wrm_pd_8f3a...b2e1', createdAt: '2025-01-15', expiresAt: '2026-01-15', lastUsed: '2025-05-21 14:32' },
  { id: 'k2', name: 'CI/CD Pipeline', scope: 'deploy', keyPreview: 'wrm_cd_4c7b...9f3d', createdAt: '2025-03-01', expiresAt: null, lastUsed: '2025-05-20 09:15' },
  { id: 'k3', name: 'Read-only Analytics', scope: 'read', keyPreview: 'wrm_ro_a1b2...c3d4', createdAt: '2025-04-10', expiresAt: '2025-07-10', lastUsed: '2025-05-19 22:40' },
];

const scopeLabels: Record<string, string> = {
  read: 'Lecture seule',
  'read-write': 'Lecture/Écriture',
  deploy: 'Déploiement',
};

const scopeColors: Record<string, 'default' | 'info' | 'success'> = {
  read: 'default',
  'read-write': 'info',
  deploy: 'success',
};

export function ApiKeys() {
  const [keys, setKeys] = useState(mockKeys);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newKeyName, setNewKeyName] = useState('');
  const [newKeyScope, setNewKeyScope] = useState<'read' | 'read-write' | 'deploy'>('read');
  const [newKeyExpiry, setNewKeyExpiry] = useState('');
  const [generatedKey, setGeneratedKey] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const generateKey = () => {
    const key = `wrm_${Math.random().toString(36).substring(2, 10)}_${Math.random().toString(36).substring(2, 10)}`;
    setGeneratedKey(key);
    const newKey: ApiKey = {
      id: `k${Date.now()}`,
      name: newKeyName,
      scope: newKeyScope,
      keyPreview: key.substring(0, 12) + '...',
      createdAt: new Date().toISOString().slice(0, 10),
      expiresAt: newKeyExpiry || null,
      lastUsed: 'Jamais',
    };
    setKeys(prev => [newKey, ...prev]);
  };

  const revokeKey = (id: string) => {
    setKeys(prev => prev.filter(k => k.id !== id));
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Clés API</h1>
          <p className="text-sm text-slate-500 mt-1">Gérez vos clés d'accès à l'API WormGod.ai</p>
        </div>
        <Button icon={Plus} onClick={() => { setShowCreateModal(true); setGeneratedKey(null); }}>
          Générer une clé
        </Button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-widest text-slate-500 border-b border-slate-800">
                <th className="text-left font-medium px-4 py-3">Nom</th>
                <th className="text-left font-medium px-4 py-3">Portée</th>
                <th className="text-left font-medium px-4 py-3">Clé</th>
                <th className="text-left font-medium px-4 py-3">Expiration</th>
                <th className="text-left font-medium px-4 py-3">Dernière utilisation</th>
                <th className="text-right font-medium px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {keys.map((key) => (
                <tr key={key.id} className="hover:bg-slate-800/50 transition-colors">
                  <td className="px-4 py-3 text-slate-200 font-medium">{key.name}</td>
                  <td className="px-4 py-3">
                    <Badge variant={scopeColors[key.scope]}>{scopeLabels[key.scope]}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <code className="text-xs font-mono text-slate-400 bg-slate-800 px-2 py-1 rounded">{key.keyPreview}</code>
                  </td>
                  <td className="px-4 py-3 text-slate-400 text-xs">
                    {key.expiresAt || <span className="text-slate-600">Jamais</span>}
                  </td>
                  <td className="px-4 py-3 text-slate-400 text-xs">{key.lastUsed}</td>
                  <td className="px-4 py-3 text-right">
                    <Button variant="ghost" size="sm" icon={Trash2} className="text-red-400 hover:text-red-300" onClick={() => revokeKey(key.id)}>
                      Révoquer
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal open={showCreateModal} onClose={() => { setShowCreateModal(false); setNewKeyName(''); setGeneratedKey(null); }} title="Générer une nouvelle clé API" size="md">
        <div className="space-y-4">
          {!generatedKey ? (
            <>
              <Input label="Nom de la clé" value={newKeyName} onChange={(e) => setNewKeyName(e.target.value)} placeholder="Ex: Production API" />
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Portée</label>
                <div className="flex gap-3">
                  {(['read', 'read-write', 'deploy'] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setNewKeyScope(s)}
                      className={`px-4 py-2 rounded-lg text-sm border transition-all ${
                        newKeyScope === s
                          ? 'border-violet-500 bg-violet-500/10 text-violet-300'
                          : 'border-slate-700 bg-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {scopeLabels[s]}
                    </button>
                  ))}
                </div>
              </div>
              <Input label="Expiration (optionnelle)" type="date" value={newKeyExpiry} onChange={(e) => setNewKeyExpiry(e.target.value)} />
              <Button onClick={generateKey} disabled={!newKeyName} className="w-full">
                Générer la clé
              </Button>
            </>
          ) : (
            <div className="space-y-4">
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 text-sm text-emerald-400 flex items-center gap-3">
                <Check className="h-5 w-5 flex-shrink-0" />
                <span>Clé générée avec succès !</span>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Votre clé API</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    readOnly
                    value={generatedKey}
                    className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm font-mono text-slate-100"
                  />
                  <Button
                    variant="secondary"
                    icon={copied ? Check : Copy}
                    onClick={() => { navigator.clipboard.writeText(generatedKey); setCopied(true); setTimeout(() => setCopied(false), 3000); }}
                  />
                </div>
              </div>
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 text-sm text-amber-400 flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">Important :</p>
                  <p className="text-xs mt-1">Cette clé ne sera plus jamais affichée. Copiez-la et stockez-la dans un endroit sécurisé. Si vous perdez cette clé, vous devrez en générer une nouvelle.</p>
                </div>
              </div>
            </div>
          )}
        </div>
        {generatedKey && (
          <div className="flex justify-end gap-3 mt-4">
            <Button variant="primary" onClick={() => { setShowCreateModal(false); setNewKeyName(''); setGeneratedKey(null); }}>
              Terminé
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
