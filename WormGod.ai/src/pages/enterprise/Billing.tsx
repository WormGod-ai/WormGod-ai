import React, { useState } from 'react';
import {
  CreditCard, DollarSign, ArrowLeft, Check, X,
  Calendar, Download, FileText, Ban, TrendingUp,
  ChevronDown
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { useToast } from '../../components/ui/Toast';

const plans = [
  {
    id: 'starter', name: 'Starter', price: 0, priceAnnual: 0, tokens: '5K', projects: 3, teamMembers: 0,
    features: ['Éditeur de code Monaco', 'Chat IA (5K tokens/mois)', 'Prévisualisation live', 'Déploiement (1 projet)', 'Projets personnels uniquement'],
    limitations: ['Pas de collaboration', 'Pas de SSO', 'Pas d\'audit log'],
  },
  {
    id: 'pro', name: 'Pro', price: 29, priceAnnual: 290, tokens: '50K', projects: 50, teamMembers: 10,
    features: ['Tout Starter +', 'Chat IA (50K tokens/mois)', 'Déploiement illimité', 'Collaboration en équipe', 'Historique IA illimité', 'Export PDF/CSV', 'Analytics avancés'],
    limitations: [],
  },
  {
    id: 'enterprise', name: 'Enterprise', price: 0, priceAnnual: 0, tokens: '500K', projects: 999, teamMembers: 999,
    features: ['Tout Pro +', 'Chat IA (500K tokens/mois)', 'SSO (SAML 2.0 / OIDC)', 'Audit log complet', 'Support prioritaire', 'SIEM personnalisé', 'White-label disponible'],
    limitations: [],
  },
];

const paymentHistory = [
  { date: '15/05/2026', amount: '€290,00', method: 'Visa **** 4242', status: 'success' as const, invoice: 'INV-2026-05' },
  { date: '15/04/2026', amount: '€290,00', method: 'Visa **** 4242', status: 'success' as const, invoice: 'INV-2026-04' },
  { date: '15/03/2026', amount: '€290,00', method: 'Visa **** 4242', status: 'success' as const, invoice: 'INV-2026-03' },
  { date: '15/02/2026', amount: '€0,00', method: 'Gratuit', status: 'pending' as const, invoice: '-' },
];

export const Billing: React.FC = () => {
  const { addToast } = useToast();

  const [annual, setAnnual] = useState(true);
  const [currentPlan] = useState('pro');
  const [showCancel, setShowCancel] = useState(false);
  const [showUpgrade, setShowUpgrade] = useState<string | null>(null);

  const current = plans.find((p) => p.id === currentPlan)!;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-100">Facturation</h1>
            <p className="text-sm text-slate-500 mt-1">Gérez votre abonnement et vos paiements</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card className="lg:col-span-2">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-100">Plan actuel</h3>
                <p className="text-sm text-slate-500">{current.name}</p>
              </div>
              <Badge variant="info">{current.name}</Badge>
            </div>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-4xl font-bold text-slate-100">
                {current.price === 0 ? 'Sur devis' : `€${annual ? current.priceAnnual : current.price}`}
              </span>
              {current.price > 0 && (
                <span className="text-sm text-slate-500">/{annual ? 'an' : 'mois'}</span>
              )}
            </div>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="bg-slate-800 rounded-lg p-3 text-center">
                <p className="text-lg font-bold text-slate-100">{current.tokens}</p>
                <p className="text-xs text-slate-500">Tokens/mois</p>
              </div>
              <div className="bg-slate-800 rounded-lg p-3 text-center">
                <p className="text-lg font-bold text-slate-100">{current.projects}</p>
                <p className="text-xs text-slate-500">Projets max</p>
              </div>
              <div className="bg-slate-800 rounded-lg p-3 text-center">
                <p className="text-lg font-bold text-slate-100">{current.teamMembers === 999 ? '∞' : current.teamMembers}</p>
                <p className="text-xs text-slate-500">Membres/équipe</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {currentPlan !== 'enterprise' && (
                <Button onClick={() => setShowUpgrade('enterprise')}>Mettre à niveau</Button>
              )}
              {currentPlan !== 'starter' && (
                <Button variant="danger" onClick={() => setShowCancel(true)}>Annuler</Button>
              )}
            </div>
          </Card>

          <Card title="Moyen de paiement">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-blue-500/15 flex items-center justify-center">
                <CreditCard className="h-5 w-5 text-blue-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-200">Visa **** 4242</p>
                <p className="text-xs text-slate-500">Expire 12/2028</p>
              </div>
            </div>
            <Button variant="secondary" size="sm">Changer</Button>
            <div className="mt-4 pt-4 border-t border-slate-800">
              <div className="w-full h-24 bg-slate-800/50 rounded-lg flex items-center justify-center border-2 border-dashed border-slate-700">
                <p className="text-xs text-slate-500">Intégration Stripe Elements</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-slate-100">Comparaison des plans</h2>
          <div className="flex items-center gap-3">
            <span className={`text-sm ${!annual ? 'text-slate-300 font-medium' : 'text-slate-500'}`}>Mensuel</span>
            <button
              onClick={() => setAnnual(!annual)}
              className={`relative w-12 h-6 rounded-full transition-colors ${annual ? 'bg-violet-600' : 'bg-slate-700'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${annual ? 'left-7' : 'left-1'}`} />
            </button>
            <span className={`text-sm ${annual ? 'text-slate-300 font-medium' : 'text-slate-500'}`}>Annuel</span>
            {annual && <Badge variant="success">Économisez 17%</Badge>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {plans.map((plan) => {
            const isCurrent = plan.id === currentPlan;
            const price = annual && plan.priceAnnual > 0 ? plan.priceAnnual : plan.price;
            return (
              <Card
                key={plan.id}
                className={`relative ${isCurrent ? 'ring-2 ring-violet-500' : ''}`}
              >
                {isCurrent && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="info">Plan actuel</Badge>
                  </div>
                )}
                <h3 className="text-lg font-semibold text-slate-100 mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-3xl font-bold text-slate-100">
                    {plan.price === 0 ? 'Sur devis' : `€${price}`}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-sm text-slate-500">/{annual ? 'an' : 'mois'}</span>
                  )}
                </div>
                <ul className="space-y-2 mb-4">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-400">
                      <Check className="h-3.5 w-3.5 text-emerald-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                {!isCurrent && plan.price > 0 && (
                  <Button
                    variant={plan.id === 'enterprise' ? 'primary' : 'secondary'}
                    className="w-full"
                    onClick={() => setShowUpgrade(plan.id)}
                  >
                    {plan.price === 0 ? 'Nous contacter' : 'Passer à ' + plan.name}
                  </Button>
                )}
              </Card>
            );
          })}
        </div>

        <Card title="Historique des paiements">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-xs text-slate-500 uppercase tracking-wider">
                  <th className="text-left pb-3 font-medium">Date</th>
                  <th className="text-left pb-3 font-medium">Montant</th>
                  <th className="text-left pb-3 font-medium">Méthode</th>
                  <th className="text-left pb-3 font-medium">Statut</th>
                  <th className="text-right pb-3 font-medium">Facture</th>
                </tr>
              </thead>
              <tbody>
                {paymentHistory.map((p, i) => (
                  <tr key={i} className="border-b border-slate-800/50 last:border-0">
                    <td className="py-3 text-slate-300">{p.date}</td>
                    <td className="py-3 text-slate-300">{p.amount}</td>
                    <td className="py-3 text-slate-400">{p.method}</td>
                    <td className="py-3">
                      <Badge variant={p.status === 'success' ? 'success' : 'warning'}>
                        {p.status === 'success' ? 'Payé' : 'En attente'}
                      </Badge>
                    </td>
                    <td className="py-3 text-right">
                      {p.invoice !== '-' ? (
                        <button className="text-violet-400 hover:text-violet-300 text-xs flex items-center gap-1 ml-auto">
                          <Download className="h-3 w-3" />
                          {p.invoice}
                        </button>
                      ) : (
                        <span className="text-slate-600 text-xs">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Modal
        open={showCancel}
        onClose={() => setShowCancel(false)}
        title="Annuler l'abonnement"
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowCancel(false)}>Conserver</Button>
            <Button variant="danger" onClick={() => { addToast('Abonnement annulé', 'success'); setShowCancel(false); }}>
              Confirmer l'annulation
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-400">
          Vous allez perdre l'accès aux fonctionnalités Pro à la fin de votre période de facturation.
          Cette action est irréversible.
        </p>
      </Modal>

      <Modal
        open={!!showUpgrade}
        onClose={() => setShowUpgrade(null)}
        title="Changer de plan"
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowUpgrade(null)}>Annuler</Button>
            <Button onClick={() => { addToast('Plan mis à jour avec succès', 'success'); setShowUpgrade(null); }}>
              Confirmer
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-400">
          Vous allez passer au plan {plans.find((p) => p.id === showUpgrade)?.name}.
          Le montant sera calculé au prorata.
        </p>
      </Modal>
    </div>
  );
};
