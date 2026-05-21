import React, { useState } from 'react';
import {
  Check, X, Edit3, Clock, History, AlertTriangle, Power, Cpu,
  Users, FolderOpen, Shield, Cloud, Server, Globe
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';

interface Plan {
  id: string;
  name: string;
  price: number;
  priceAnnual: number;
  tokens: string;
  projects: number;
  teamMembers: number;
  features: string[];
  color: string;
  popular?: boolean;
}

const plans: Plan[] = [
  {
    id: 'starter', name: 'Starter', price: 9, priceAnnual: 90,
    tokens: '10 000', projects: 3, teamMembers: 0,
    features: ['Déploiements Vercel', 'Support community', 'Analytics de base', 'Modèle GPT-4o Mini'],
    color: 'from-slate-500/20 to-slate-600/10',
  },
  {
    id: 'pro', name: 'Pro', price: 39, priceAnnual: 390,
    tokens: '100 000', projects: 15, teamMembers: 5,
    features: ['Déploiements illimités', 'Support prioritaire', 'Analytics avancé', 'Modèles GPT-4o & Claude 3.5', 'Domaines personnalisés', 'Audit logs'],
    color: 'from-violet-500/20 to-purple-600/10', popular: true,
  },
  {
    id: 'enterprise', name: 'Enterprise', price: 99, priceAnnual: 990,
    tokens: '1 000 000', projects: -1, teamMembers: -1,
    features: ['Tout ce qui est dans Pro', 'SSO / SAML', 'SLA 99.95%', 'Support dédié 24/7', 'On-premise possible', 'Audit de sécurité', 'API rate limits personnalisés', 'Centre de données dédié'],
    color: 'from-amber-500/20 to-orange-600/10',
  },
];

const history = [
  { action: 'Prix Pro : 34€ → 39€/mois', date: '2025-04-01', user: 'Admin' },
  { action: 'Ajout fonctionnalité "Audit logs" au plan Pro', date: '2025-03-15', user: 'Admin' },
  { action: 'Création du plan Enterprise', date: '2024-11-01', user: 'Super Admin' },
  { action: 'Tokens Starter : 5 000 → 10 000', date: '2024-09-20', user: 'Admin' },
  { action: 'Prix Starter : 14€ → 9€/mois', date: '2024-06-01', user: 'Super Admin' },
];

export function AdminPlans() {
  const [editPlan, setEditPlan] = useState<Plan | null>(null);
  const [editPrice, setEditPrice] = useState(0);
  const [showHistory, setShowHistory] = useState(false);
  const [deactivatePlan, setDeactivatePlan] = useState<Plan | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Plans tarifaires</h1>
          <p className="text-sm text-slate-500 mt-1">Gérez les abonnements et fonctionnalités</p>
        </div>
        <Button variant="ghost" icon={History} onClick={() => setShowHistory(true)}>
          Historique
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <Card key={plan.id} className={`relative ${plan.popular ? 'ring-2 ring-violet-500' : ''}`}>
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-violet-600 text-white text-xs font-bold px-4 py-1 rounded-full">
                Populaire
              </div>
            )}
            <div className={`absolute inset-0 bg-gradient-to-br ${plan.color} opacity-30 rounded-xl`} />
            <div className="relative z-10">
              <h3 className="text-lg font-bold text-slate-100">{plan.name}</h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-3xl font-bold text-slate-100">{plan.price}€</span>
                <span className="text-sm text-slate-500">/ mois</span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">Soit {plan.priceAnnual}€ / an</p>

              <div className="grid grid-cols-3 gap-2 my-4">
                <div className="bg-slate-800/50 rounded-lg p-2.5 text-center">
                  <Cpu className="h-4 w-4 text-slate-500 mx-auto mb-1" />
                  <p className="text-xs font-semibold text-slate-200">{plan.tokens}</p>
                  <p className="text-[10px] text-slate-600">tokens/mois</p>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-2.5 text-center">
                  <FolderOpen className="h-4 w-4 text-slate-500 mx-auto mb-1" />
                  <p className="text-xs font-semibold text-slate-200">{plan.projects === -1 ? '∞' : plan.projects}</p>
                  <p className="text-[10px] text-slate-600">projets</p>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-2.5 text-center">
                  <Users className="h-4 w-4 text-slate-500 mx-auto mb-1" />
                  <p className="text-xs font-semibold text-slate-200">{plan.teamMembers === -1 ? '∞' : plan.teamMembers}</p>
                  <p className="text-[10px] text-slate-600">membres</p>
                </div>
              </div>

              <ul className="space-y-2 mb-4">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                    <Check className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  icon={Edit3}
                  className="flex-1"
                  onClick={() => { setEditPlan(plan); setEditPrice(plan.price); }}
                >
                  Modifier
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  icon={Power}
                  onClick={() => setDeactivatePlan(plan)}
                  className="text-red-400 hover:text-red-300"
                />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={!!editPlan} onClose={() => setEditPlan(null)} title={`Modifier - ${editPlan?.name}`} size="md">
        {editPlan && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Prix mensuel (€)</label>
              <input
                type="number"
                value={editPrice}
                onChange={(e) => setEditPrice(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-violet-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Tokens mensuels</label>
              <input
                type="text"
                defaultValue={editPlan.tokens}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-violet-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Fonctionnalités</label>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {editPlan.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input
                      type="text"
                      defaultValue={f}
                      className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-slate-100 focus:outline-none focus:border-violet-500"
                    />
                    <button className="p-1 rounded hover:bg-slate-700 text-slate-500 hover:text-red-400">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
              <button className="mt-2 text-xs text-violet-400 hover:text-violet-300">+ Ajouter une fonctionnalité</button>
            </div>
          </div>
        )}
        <div className="flex justify-end gap-3 mt-4">
          <Button variant="secondary" onClick={() => setEditPlan(null)}>Annuler</Button>
          <Button variant="primary" onClick={() => setEditPlan(null)}>Enregistrer</Button>
        </div>
      </Modal>

      <Modal open={deactivatePlan !== null} onClose={() => setDeactivatePlan(null)} title="Désactiver le plan" size="sm">
        {deactivatePlan && (
          <div className="space-y-4">
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 text-sm text-amber-400 flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5" />
              <span>
                <strong>Attention :</strong> {deactivatePlan.name} compte actuellement <strong>142 abonnés actifs</strong>. La désactivation bloquera les nouveaux abonnements mais les abonnés existants conserveront leur accès jusqu'à la fin de leur cycle de facturation.
              </span>
            </div>
          </div>
        )}
        <div className="flex justify-end gap-3 mt-4">
          <Button variant="secondary" onClick={() => setDeactivatePlan(null)}>Annuler</Button>
          <Button variant="danger" onClick={() => setDeactivatePlan(null)}>Désactiver le plan</Button>
        </div>
      </Modal>

      <Modal open={showHistory} onClose={() => setShowHistory(false)} title="Historique des modifications" size="lg">
        <div className="space-y-0">
          {history.map((h, i) => (
            <div key={i} className="flex items-start gap-3 py-3 border-b border-slate-800 last:border-0">
              <div className="p-1.5 rounded-lg bg-slate-800 text-slate-400">
                <Clock className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-300">{h.action}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-slate-600">{h.date}</span>
                  <span className="text-xs text-slate-700">·</span>
                  <span className="text-xs text-slate-600">par {h.user}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
