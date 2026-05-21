import React, { useState } from 'react';
import {
  Shield, ArrowLeft, Save, Play, RefreshCw,
  Check, X, Globe, Key, FileText, Users,
  ToggleLeft, ToggleRight
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { useToast } from '../../components/ui/Toast';

type SSOProtocol = 'saml' | 'oidc';

export const SSOConfig: React.FC = () => {
  const { addToast } = useToast();

  const [enabled, setEnabled] = useState(true);
  const [forceSSO, setForceSSO] = useState(false);
  const [protocol, setProtocol] = useState<SSOProtocol>('saml');
  const [testing, setTesting] = useState(false);

  const [config, setConfig] = useState({
    idpUrl: 'https://idp.example.com/saml2',
    entityId: 'https://wormgod.ai/saml/metadata',
    certificate: '-----BEGIN CERTIFICATE-----\nMIIDazCCAlMCFAj...',
    emailAttr: 'email',
    nameAttr: 'name',
    roleAttr: 'role',
    groupsAttr: 'groups',
  });

  const handleTest = () => {
    setTesting(true);
    setTimeout(() => {
      setTesting(false);
      addToast('Connexion SSO testée avec succès', 'success');
    }, 2000);
  };

  const handleSave = () => {
    addToast('Configuration SSO sauvegardée', 'success');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-100">Configuration SSO</h1>
            <p className="text-sm text-slate-500 mt-1">Authentification unique via SAML 2.0 ou OIDC</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="secondary" icon={Save} onClick={handleSave}>Sauvegarder</Button>
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-violet-400" />
                <h3 className="text-base font-semibold text-slate-100">État du SSO</h3>
              </div>
              <Badge variant={enabled ? 'success' : 'error'}>
                {enabled ? 'Activé' : 'Désactivé'}
              </Badge>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-slate-800">
              <div>
                <p className="text-sm font-medium text-slate-200">Authentification SSO</p>
                <p className="text-xs text-slate-500">
                  {enabled ? 'Les utilisateurs peuvent se connecter via SSO' : 'Seule la connexion par mot de passe est active'}
                </p>
              </div>
              <button
                onClick={() => setEnabled(!enabled)}
                className={`relative w-12 h-6 rounded-full transition-colors ${enabled ? 'bg-violet-600' : 'bg-slate-700'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${enabled ? 'left-7' : 'left-1'}`} />
              </button>
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-medium text-slate-200">Forcer SSO</p>
                <p className="text-xs text-slate-500">
                  {forceSSO ? 'Connexion par mot de passe désactivée pour tous' : 'Les deux méthodes sont autorisées'}
                </p>
              </div>
              <button
                onClick={() => setForceSSO(!forceSSO)}
                className={`relative w-12 h-6 rounded-full transition-colors ${forceSSO ? 'bg-violet-600' : 'bg-slate-700'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${forceSSO ? 'left-7' : 'left-1'}`} />
              </button>
            </div>
          </Card>

          <Card title="Protocole">
            <div className="flex gap-3">
              {(['saml', 'oidc'] as SSOProtocol[]).map((p) => (
                <button
                  key={p}
                  onClick={() => setProtocol(p)}
                  className={`flex-1 p-4 rounded-xl border-2 text-center transition-all ${
                    protocol === p
                      ? 'border-violet-500 bg-violet-500/10'
                      : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                  }`}
                >
                  <p className="text-sm font-semibold text-slate-200 uppercase">{p === 'saml' ? 'SAML 2.0' : 'OIDC'}</p>
                  <p className="text-xs text-slate-500 mt-1">
                    {p === 'saml' ? 'Security Assertion Markup Language' : 'OpenID Connect'}
                  </p>
                </button>
              ))}
            </div>
          </Card>

          <Card title="Configuration du fournisseur d'identité">
            <div className="space-y-4">
              <Input
                label="IdP URL"
                icon={Globe}
                placeholder="https://idp.example.com/saml2"
                value={config.idpUrl}
                onChange={(e) => setConfig({ ...config, idpUrl: e.target.value })}
                hint="URL du endpoint SSO de votre fournisseur"
              />
              <Input
                label="Entity ID"
                icon={Key}
                placeholder="https://wormgod.ai/saml/metadata"
                value={config.entityId}
                onChange={(e) => setConfig({ ...config, entityId: e.target.value })}
                hint="Identifiant unique de l'application"
              />
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-slate-300">Certificat X.509</label>
                <textarea
                  value={config.certificate}
                  onChange={(e) => setConfig({ ...config, certificate: e.target.value })}
                  rows={4}
                  className="w-full bg-slate-800 text-slate-100 placeholder-slate-500 rounded-lg px-3 py-2 text-sm font-mono border border-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 transition-colors resize-none"
                />
              </div>
            </div>
          </Card>

          <Card title="Mapping des attributs">
            <div className="space-y-4">
              <Input
                label="Attribut Email"
                value={config.emailAttr}
                onChange={(e) => setConfig({ ...config, emailAttr: e.target.value })}
              />
              <Input
                label="Attribut Nom"
                value={config.nameAttr}
                onChange={(e) => setConfig({ ...config, nameAttr: e.target.value })}
              />
              <Input
                label="Attribut Rôle"
                value={config.roleAttr}
                onChange={(e) => setConfig({ ...config, roleAttr: e.target.value })}
              />
              <Input
                label="Attribut Groupes"
                value={config.groupsAttr}
                onChange={(e) => setConfig({ ...config, groupsAttr: e.target.value })}
              />
            </div>
          </Card>

          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-500">
              Testez la connexion avant de sauvegarder pour valider la configuration.
            </p>
            <Button
              variant="secondary"
              icon={testing ? RefreshCw : Play}
              loading={testing}
              onClick={handleTest}
            >
              Tester la connexion
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
