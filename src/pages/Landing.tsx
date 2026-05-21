import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Cpu, ChevronRight, Star, MessageSquare, Code2, Eye, Rocket, Users, Shield,
  BarChart3, Building2, Menu, X, ChevronDown, Check, ExternalLink
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { features } from '../data/features';

const frameworks = [
  'React', 'Vue', 'Next.js', 'Nuxt', 'Node.js', 'Python', 'SvelteKit', 'Remix', 'Astro'
];

const testimonials = [
  { name: 'Sophie Laurent', role: 'CTO, TechStart', text: 'WormGod.ai a révolutionné notre workflow de développement. L\'IA comprend le contexte de notre projet.' },
  { name: 'Marc Dubois', role: 'Développeur Fullstack', text: 'La génération de code est impressionnante de précision. Je gagne 4h par jour.' },
  { name: 'Émilie Roussel', role: 'Chef de Projet', text: 'Parfait pour la collaboration en équipe. Les rôles et permissions sont très bien pensés.' },
];

export default function Landing() {
  const navigate = useNavigate();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [activePlan, setActivePlan] = useState<'monthly' | 'annual'>('monthly');

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-sm border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-violet-700 flex items-center justify-center">
                <Cpu className="w-4 h-4 text-white" />
              </div>
              <span className="text-white font-bold text-lg">WormGod<span className="text-violet-400">.ai</span></span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link to="/features" className="text-slate-400 hover:text-slate-200 text-sm transition-colors">Fonctionnalités</Link>
              <Link to="/pricing" className="text-slate-400 hover:text-slate-200 text-sm transition-colors">Tarifs</Link>
              <Link to="/docs" className="text-slate-400 hover:text-slate-200 text-sm transition-colors">Docs</Link>
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <Link to="/login"><Button variant="ghost">Connexion</Button></Link>
              <Link to="/register"><Button>Démarrer gratuitement</Button></Link>
            </div>

            <button className="md:hidden w-9 h-9 flex items-center justify-center" onClick={() => setMobileMenu(!mobileMenu)}>
              {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {mobileMenu && (
          <div className="md:hidden border-t border-slate-800 bg-slate-950 px-4 py-4 space-y-3">
            <Link to="/features" className="block text-slate-400 py-2" onClick={() => setMobileMenu(false)}>Fonctionnalités</Link>
            <Link to="/pricing" className="block text-slate-400 py-2" onClick={() => setMobileMenu(false)}>Tarifs</Link>
            <Link to="/docs" className="block text-slate-400 py-2" onClick={() => setMobileMenu(false)}>Docs</Link>
            <div className="flex gap-3 pt-2">
              <Link to="/login" className="flex-1"><Button variant="secondary" className="w-full">Connexion</Button></Link>
              <Link to="/register" className="flex-1"><Button className="w-full">S'inscrire</Button></Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 gradient-hero overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-900/30 border border-violet-700/30 text-violet-300 text-xs font-medium mb-6">
            <Star className="w-3 h-3" />
            Plateforme de développement assisté par IA
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6">
            Créez des applications web<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">avec la puissance de l'IA</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            WormGod.ai est une plateforme SaaS qui permet aux développeurs de créer, modifier et déployer des applications web
            grâce à un assistant IA conversationnel intégré directement dans l'éditeur de code.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register"><Button size="lg" className="text-base px-8 py-3">Démarrer gratuitement <ChevronRight className="w-4 h-4" /></Button></Link>
            <Link to="/login"><Button variant="secondary" size="lg" className="text-base px-8 py-3">Voir la démo</Button></Link>
          </div>
          <div className="mt-8 flex items-center justify-center gap-6 text-sm text-slate-500">
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" /> Aucune carte bancaire</span>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" /> 5 000 tokens offerts</span>
            <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-400" /> 3 projets gratuits</span>
          </div>
        </div>
      </section>

      {/* Frameworks */}
      <section className="py-12 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center gap-8 sm:gap-12 flex-wrap opacity-60">
            {frameworks.map((fw) => (
              <span key={fw} className="text-slate-400 text-sm font-medium">{fw}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-4">Fonctionnalités principales</h2>
            <p className="text-slate-400 max-w-xl mx-auto">Tout ce dont vous avez besoin pour développer plus vite, de l'idée au déploiement.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.id} className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-slate-600 transition-all duration-200 hover:translate-y-[-2px] hover:shadow-lg">
                <div className="w-10 h-10 rounded-lg bg-violet-700/20 flex items-center justify-center mb-4">
                  <Cpu className="w-5 h-5 text-violet-400" />
                </div>
                <h3 className="text-white font-semibold text-sm mb-2">{f.name}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="pricing" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4">Tarifs simples et transparents</h2>
            <p className="text-slate-400">Commencez gratuitement, passez à Pro quand vous êtes prêt.</p>
            <div className="inline-flex items-center gap-2 mt-4 bg-slate-800 rounded-lg p-1">
              <button onClick={() => setActivePlan('monthly')} className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activePlan === 'monthly' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-200'}`}>Mensuel</button>
              <button onClick={() => setActivePlan('annual')} className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activePlan === 'annual' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-200'}`}>Annuel <span className="text-emerald-400 text-xs">-20%</span></button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Starter', price: 0, desc: 'Pour découvrir la plateforme', features: ['3 projets', '5 000 tokens/mois', 'Éditeur Monaco', 'Chat IA', 'Prévisualisation live'] },
              { name: 'Pro', price: activePlan === 'annual' ? 24 : 29, desc: 'Pour les développeurs actifs', features: ['50 projets', '50 000 tokens/mois', 'Déploiement illimité', 'Collaboration équipe', 'Analytics avancés', 'Export PDF/CSV'], popular: true },
              { name: 'Enterprise', price: 0, desc: 'Pour les organisations', features: ['Projets illimités', '500 000 tokens/mois', 'SSO (SAML/OIDC)', 'Audit log', 'Support prioritaire', 'White-label'], custom: true },
            ].map((plan) => (
              <div key={plan.name} className={`relative bg-slate-900 border rounded-xl p-6 ${plan.popular ? 'border-violet-500 ring-1 ring-violet-500/30' : 'border-slate-700'}`}>
                {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-violet-700 text-white text-xs font-medium px-3 py-1 rounded-full">Populaire</div>}
                <h3 className="text-lg font-bold mb-1">{plan.name}</h3>
                <p className="text-slate-400 text-xs mb-4">{plan.desc}</p>
                <div className="mb-6">
                  {plan.custom ? (
                    <span className="text-2xl font-bold">Sur devis</span>
                  ) : (
                    <><span className="text-3xl font-bold">{plan.price}€</span><span className="text-slate-400 text-sm">/mois</span></>
                  )}
                </div>
                <ul className="space-y-2.5 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-300"><Check className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />{f}</li>
                  ))}
                </ul>
                <Link to={plan.name === 'Enterprise' ? '/contact' : '/register' + (plan.name !== 'Starter' ? `?plan=${plan.name.toLowerCase()}` : '')}>
                  <Button variant={plan.popular ? 'primary' : 'secondary'} className="w-full">
                    {plan.name === 'Enterprise' ? 'Nous contacter' : plan.name === 'Starter' ? 'Commencer' : 'Choisir ce plan'}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10">Ce qu'ils disent</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-left">
                <div className="flex items-center gap-1 mb-3">{[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}</div>
                <p className="text-slate-300 text-sm mb-4 italic">"{t.text}"</p>
                <div className="text-sm"><div className="text-white font-medium">{t.name}</div><div className="text-slate-500 text-xs">{t.role}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">Questions fréquentes</h2>
          {[
            { q: 'Qu\'est-ce que WormGod.ai ?', r: 'WormGod.ai est une plateforme SaaS de développement assisté par IA avec éditeur de code intégré, chat IA contextuel et déploiement en un clic.' },
            { q: 'Puis-je commencer gratuitement ?', r: 'Oui ! Le plan Starter est gratuit avec 3 projets et 5 000 tokens IA par mois. Aucune carte bancaire requise.' },
            { q: 'Quels frameworks sont supportés ?', r: 'React 18, Vue 3, Next.js 14, Node.js 20, Python FastAPI, SvelteKit, Remix et Astro.' },
            { q: 'Comment fonctionne le chat IA ?', r: 'L\'IA analyse le contexte complet de votre projet (fichiers ouverts, framework, erreurs) et génère ou modifie le code en langage naturel avec un diff coloré.' },
          ].map((faq, i) => (
            <div key={i} className="border-b border-slate-800">
              <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} className="w-full flex items-center justify-between py-4 text-left">
                <span className="text-sm font-medium">{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${faqOpen === i ? 'rotate-180' : ''}`} />
              </button>
              {faqOpen === i && <p className="text-slate-400 text-sm pb-4">{faq.r}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Prêt à transformer votre développement ?</h2>
          <p className="text-slate-400 mb-8">Rejoignez les développeurs qui utilisent WormGod.ai pour coder plus vite.</p>
          <Link to="/register"><Button size="lg" className="text-base px-8 py-3">Démarrer gratuitement <ChevronRight className="w-4 h-4" /></Button></Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12 px-4">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-violet-700 flex items-center justify-center"><Cpu className="w-3.5 h-3.5 text-white" /></div>
              <span className="text-white font-bold">WormGod<span className="text-violet-400">.ai</span></span>
            </div>
            <p className="text-slate-500 text-xs">Plateforme de développement assisté par IA. Projet de fin d'étude 2026.</p>
          </div>
          <div><h4 className="text-white text-sm font-semibold mb-3">Produit</h4><div className="space-y-2 text-slate-400 text-xs"><p>Fonctionnalités</p><p>Tarifs</p><p>API</p></div></div>
          <div><h4 className="text-white text-sm font-semibold mb-3">Entreprise</h4><div className="space-y-2 text-slate-400 text-xs"><p>Blog</p><p>Documentation</p><p>Nous contacter</p></div></div>
          <div><h4 className="text-white text-sm font-semibold mb-3">Légal</h4><div className="space-y-2 text-slate-400 text-xs"><p>CGU</p><p>Confidentialité</p><p>Mentions légales</p></div></div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-slate-800 text-center text-slate-600 text-xs">
          &copy; 2026 WormGod.ai — Projet académique
        </div>
      </footer>
    </div>
  );
}
