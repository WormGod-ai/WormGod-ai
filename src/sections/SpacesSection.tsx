import { useState } from 'react';
import { Globe, Lock, User, Users, Building2, UserCog, ShieldAlert, ChevronDown, ChevronRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

const spaces = [
  {
    icon: Globe,
    name: 'Landing Page',
    routes: ['/', '/features', '/pricing', '/blog', '/docs'],
    color: 'text-sky-400',
    bg: 'bg-sky-900/20 border-sky-700/30',
    activeBg: 'bg-sky-900/30 border-sky-600/40',
    audience: 'Tous les visiteurs (non connectés)',
    description: 'Vitrine publique de WormGod.ai. Accessible sans authentification. Objectif : convaincre le visiteur de s\'inscrire.',
    sections: [
      { title: 'Header de navigation', detail: 'Logo WormGod.ai (cliquable → /), liens : Fonctionnalités / Tarifs / Entreprise / Blog / Docs, boutons : "Connexion" (secondaire → /login) et "Démarrer gratuitement" (primaire violet → /register). Sticky, fond transparent devenant bg-slate-950 au scroll.' },
      { title: 'Section Hero', detail: 'Headline principal H1 (48px font-black). Sous-titre H2 descriptif (20px). Champ de prompt de démonstration rapide (placeholder "Décris ton application…"). Bouton "Générer avec l\'IA". CTA secondaire "Voir la démo". Fond : dégradé sombre avec particules ou grille subtile.' },
      { title: 'Section Démonstration', detail: 'Vidéo ou animation interactive de l\'éditeur IA en action. Montre le flux : prompt → diff → application. Bouton "Voir la démo complète" ouvrant une modale vidéo.' },
      { title: 'Section Fonctionnalités', detail: '6 blocs illustrés avec icône Lucide, titre et description courte : IA Conversationnelle / Éditeur Monaco / Collaboration temps réel / Déploiement intégré / Gestion des rôles / Analytics.' },
      { title: 'Section Frameworks', detail: 'Logos animés en défilement horizontal (carousel infini) : React, Vue, Next.js, Nuxt, Node.js, Python, SvelteKit, Remix, Astro.' },
      { title: 'Section Tarifs', detail: '3 cartes de plans : Starter (gratuit), Pro (payant), Enterprise (sur devis). Toggle mensuel/annuel avec réduction affichée. Bouton CTA par plan. Tableau comparatif déroulant.' },
      { title: 'Section Témoignages', detail: 'Carousel de citations avec avatar, nom, titre et entreprise. Navigation par points.' },
      { title: 'Section FAQ', detail: 'Accordéon de 8 questions fréquentes. Première ouverte par défaut.' },
      { title: 'Footer', detail: 'Logo + baseline. Colonnes : Produit / Développeurs / Entreprise / Légal. Réseaux sociaux. Formulaire newsletter. Sélecteur de langue. Copyright.' },
    ],
    buttons: [
      { label: 'Démarrer gratuitement', target: '/register' },
      { label: 'Se connecter', target: '/login' },
      { label: 'Voir la démo', target: 'Modale vidéo' },
      { label: 'Choisir ce plan [Starter]', target: '/register?plan=starter' },
      { label: 'Commencer [Pro]', target: '/register?plan=pro' },
      { label: 'Nous contacter [Enterprise]', target: 'Modale formulaire commercial' },
    ],
  },
  {
    icon: Lock,
    name: 'Authentification',
    routes: ['/login', '/register', '/forgot-password', '/reset-password', '/onboarding'],
    color: 'text-amber-400',
    bg: 'bg-amber-900/20 border-amber-700/30',
    activeBg: 'bg-amber-900/30 border-amber-600/40',
    audience: 'Visiteurs non authentifiés',
    description: 'Ensemble des flux d\'accès sécurisé. Gère toute l\'identité utilisateur avant l\'accès à l\'application.',
    sections: [
      { title: '/login — Connexion', detail: 'Fond : bg-slate-950. Carte centrée max-w-md. Logo WormGod.ai (48px). Titre "Bon retour". Champ Email (type=email, validation RFC5322). Champ Mot de passe (type=password, toggle visibilité). Lien "Mot de passe oublié ?" → /forgot-password. Bouton "Se connecter" (primaire, pleine largeur). Séparateur "ou". Boutons OAuth Google + GitHub. Lien "Pas encore de compte ? S\'inscrire" → /register.' },
      { title: '/register — Inscription', detail: 'Champ Nom complet. Champ Email. Champ Mot de passe + indicateur de force (4 niveaux colorés : rouge/orange/jaune/vert). Champ Confirmation. Case CGU (obligatoire, liens vers modale CGU). Case optionnelle "J\'ai un code d\'invitation" avec champ conditionnel. Bouton "Créer mon compte". Même options OAuth. Lien vers /login.' },
      { title: '/forgot-password — Réinitialisation', detail: 'Champ email seul. Description explicative. Bouton "Envoyer le lien de réinitialisation". Message de confirmation affiché même si l\'email n\'existe pas (sécurité anti-énumération). Lien retour vers /login.' },
      { title: '/reset-password — Nouveau mot de passe', detail: 'Token de réinitialisation lu dans l\'URL. Champ Nouveau mot de passe + indicateur de force. Champ Confirmation. Bouton "Réinitialiser". Si le token est expiré : message d\'erreur + lien vers /forgot-password.' },
      { title: '/onboarding — Accueil du nouveau compte', detail: 'Stepper 4 étapes : (1) Profil : upload avatar + bio + pseudo. (2) Préférences : framework préféré + thème + langue. (3) Premier projet : créer ou passer. (4) Tour interactif (tooltips sur les éléments clés). Boutons Continuer / Passer / Retour à chaque étape. Bouton "Ignorer le tour" disponible à l\'étape 4. Fin → /dashboard.' },
    ],
    buttons: [
      { label: 'Se connecter', target: 'Auth Supabase → /dashboard' },
      { label: 'Continuer avec Google', target: 'OAuth Google → /dashboard' },
      { label: 'Continuer avec GitHub', target: 'OAuth GitHub → /dashboard' },
      { label: 'Créer mon compte', target: 'Création compte → /onboarding' },
      { label: 'Envoyer le lien', target: 'Email réinitialisation' },
      { label: 'Réinitialiser', target: 'MàJ password → /login' },
    ],
  },
  {
    icon: User,
    name: 'Espace Personnel',
    routes: ['/dashboard', '/projects', '/projects/:id/editor', '/projects/:id/preview', '/projects/:id/settings', '/projects/:id/history', '/settings', '/notifications', '/analytics'],
    color: 'text-violet-400',
    bg: 'bg-violet-900/20 border-violet-700/30',
    activeBg: 'bg-violet-900/30 border-violet-600/40',
    audience: 'Tout utilisateur connecté (Developer et +)',
    description: 'Environnement de travail individuel. Cœur de l\'expérience WormGod.ai. Projets, éditeur IA, statistiques personnelles et gestion du compte.',
    sections: [
      { title: '/dashboard — Tableau de bord', detail: '4 KPI cards : Projets actifs, Tokens IA utilisés ce mois, Collaborateurs, Déploiements. Section "Projets récents" (6 cartes). Section "Activité récente" (fil d\'événements). Section "Suggestions IA" (actions recommandées). Barre de quota IA. Badge notifications non lues.' },
      { title: '/projects — Liste des projets', detail: 'Barre d\'outils : recherche, filtres (Tous/Personnels/Partagés/Archivés), tri (Date/Nom/Activité), toggle grille/liste. Grille de cartes projet (aperçu, nom, framework, date, collaborateurs, statut). Menu contextuel par carte. État vide avec CTA de création.' },
      { title: '/projects/:id/editor — Éditeur IA', detail: 'Interface complète : sidebar arborescence (gauche) + éditeur Monaco (centre) + chat IA (droite) + terminal/logs (bas). Barre supérieure : nom projet éditable, Sauvegarder/Déployer/Partager/Paramètres. Diff IA coloré. Indicateurs de présence des collaborateurs.' },
      { title: '/projects/:id/preview — Prévisualisation', detail: 'Iframe sandbox. Barre de contrôle (résolution, reload, plein écran). Lien de partage temporaire. Retour éditeur.' },
      { title: '/projects/:id/settings — Paramètres projet', detail: 'Onglets : Général / Membres / Intégrations / Variables d\'env / Déploiement / Danger Zone. Gestion des rôles de partage. Connexion GitHub/Vercel/Netlify/Supabase.' },
      { title: '/projects/:id/history — Historique IA', detail: 'Liste paginée des sessions IA. Détail de chaque session avec diff. Recherche full-text. Export MD/JSON.' },
      { title: '/settings — Paramètres compte', detail: 'Onglets : Profil / Sécurité (2FA, sessions) / Notifications / Apparence (thème, langue) / Clés API / Danger Zone.' },
      { title: '/analytics — Statistiques', detail: 'Graphiques tokens IA, activité code, déploiements. Sélecteur de période. Export CSV. Onglet Équipe si Team Manager+.' },
    ],
    buttons: [
      { label: 'Nouveau projet', target: 'Modale création → /projects/:id/editor' },
      { label: 'Envoyer (chat IA)', target: 'Requête IA streaming' },
      { label: 'Appliquer', target: 'Application du diff IA' },
      { label: 'Déployer', target: 'Panneau déploiement' },
      { label: 'Partager', target: 'Modale de partage' },
    ],
  },
  {
    icon: Users,
    name: 'Espace Équipe',
    routes: ['/teams', '/teams/:id', '/teams/:id/members', '/teams/:id/settings', '/teams/:id/roles', '/invitations'],
    color: 'text-emerald-400',
    bg: 'bg-emerald-900/20 border-emerald-700/30',
    activeBg: 'bg-emerald-900/30 border-emerald-600/40',
    audience: 'Developer, Team Manager, Team Owner, Enterprise Owner, Admin, Super Admin',
    description: 'Espace collaboratif pour groupes de développeurs. Gestion des membres, des projets partagés et des rôles d\'équipe.',
    sections: [
      { title: '/teams — Liste des équipes', detail: 'Cartes équipes : logo, nom, nb membres, nb projets, rôle de l\'utilisateur. Bouton "Créer une équipe". Lien "Mes invitations en attente" avec badge.' },
      { title: '/teams/:id — Tableau de bord équipe', detail: 'En-tête : logo, nom, description, badges stats. Onglets : Vue d\'ensemble / Membres / Projets / Activité / Paramètres. KPIs : tokens consommés, projets actifs, déploiements. Membres récents (5). Projets récents (5).' },
      { title: '/teams/:id/members — Gestion des membres', detail: 'Tableau : avatar, nom, email, rôle (badge coloré), date d\'ajout, dernière activité. Filtres : Tous/Actifs/En attente. Recherche. Section invitations en attente. Actions par ligne : modifier rôle (dropdown), retirer (modale de confirmation).' },
      { title: '/teams/:id/settings — Paramètres équipe', detail: 'Onglets : Général (nom, logo, description, URL publique) / Intégrations (GitHub org, Vercel team, Slack) / Permissions (qui peut inviter, créer, déployer) / Danger Zone (quitter, dissoudre).' },
      { title: '/teams/:id/roles — Matrice de permissions', detail: 'Tableau croisé : actions en lignes, rôles en colonnes. Cases cochées/décochées personnalisables par le Team Owner. Bouton "Réinitialiser aux valeurs par défaut".' },
      { title: '/invitations — Gestion des invitations', detail: 'Section "Reçues" : nom équipe, invitant, rôle proposé, expiration, boutons Accepter/Refuser. Section "Envoyées" : destinataire, statut, bouton Annuler.' },
    ],
    buttons: [
      { label: 'Créer une équipe', target: 'Modale création équipe' },
      { label: 'Inviter un membre', target: 'Modale : email + rôle + message' },
      { label: 'Modifier le rôle', target: 'Dropdown inline de changement de rôle' },
      { label: 'Retirer [membre]', target: 'Modale de confirmation' },
      { label: 'Accepter [invitation]', target: 'Rejoint l\'équipe → /teams/:id' },
    ],
  },
  {
    icon: Building2,
    name: 'Espace Enterprise',
    routes: ['/enterprise', '/enterprise/teams', '/enterprise/billing', '/enterprise/sso', '/enterprise/audit'],
    color: 'text-blue-400',
    bg: 'bg-blue-900/20 border-blue-700/30',
    activeBg: 'bg-blue-900/30 border-blue-600/40',
    audience: 'Enterprise Owner, Super Admin',
    description: 'Organisation multi-équipes. Facturation centralisée, SSO entreprise, audit log complet et gouvernance avancée.',
    sections: [
      { title: '/enterprise — Vue d\'ensemble organisation', detail: 'KPIs globaux : membres totaux, équipes, tokens consommés ce mois, projets actifs, revenus MRR. Graphiques d\'usage. Alertes de conformité. Liens rapides : Facturation / SSO / Audit.' },
      { title: '/enterprise/teams — Gestion des équipes', detail: 'Tableau : nom, Team Owner, nb membres, nb projets, tokens, statut. Bouton "Nouvelle équipe". Actions : Gérer → /teams/:id, Transférer la propriété, Dissoudre.' },
      { title: '/enterprise/billing — Facturation', detail: 'Plan Enterprise actuel : date renouvellement, sièges utilisés/total. Graphique consommation. Historique factures (date, montant, PDF). Méthodes de paiement. Boutons modifier/annuler l\'abonnement.' },
      { title: '/enterprise/sso — Single Sign-On', detail: 'Protocole : SAML 2.0 ou OIDC. Champs : IdP URL, Entity ID, Certificate, Attribute mapping. Bouton "Tester la connexion". Toggle Activer/Désactiver. Option "Forcer SSO pour tous les membres".' },
      { title: '/enterprise/audit — Journal d\'audit', detail: 'Filtres : Période, Utilisateur, Type d\'action (connexion, création, modification, suppression, déploiement, changement de rôle…), Équipe. Tableau : Date/heure, Utilisateur, Action, Ressource, IP. Export CSV/PDF. Détail par ligne dans panneau latéral.' },
    ],
    buttons: [
      { label: 'Créer une équipe Enterprise', target: 'Modale création avec org pré-sélectionnée' },
      { label: 'Gérer la facturation', target: '/enterprise/billing' },
      { label: 'Configurer le SSO', target: '/enterprise/sso' },
      { label: 'Tester la connexion SSO', target: 'Test live avec l\'IdP configuré' },
      { label: 'Exporter l\'audit', target: 'Téléchargement CSV ou PDF filtré' },
    ],
  },
  {
    icon: UserCog,
    name: 'Espace Utilisateur (Settings)',
    routes: ['/settings', '/billing', '/analytics', '/notifications'],
    color: 'text-rose-400',
    bg: 'bg-rose-900/20 border-rose-700/30',
    activeBg: 'bg-rose-900/30 border-rose-600/40',
    audience: 'Tout utilisateur connecté',
    description: 'Gestion complète du compte individuel : identité, sécurité, facturation personnelle, notifications et préférences.',
    sections: [
      { title: '/settings#profile — Profil', detail: 'Upload avatar (recadrage circulaire intégré). Nom complet, pseudo, email (re-vérification si modifié), bio (max 160 car.), liens GitHub/Twitter/LinkedIn. Bouton "Sauvegarder".' },
      { title: '/settings#security — Sécurité', detail: 'Modification mot de passe (actuel requis). 2FA : bouton Activer → QR code TOTP → saisie code de vérification → codes de secours à télécharger. Liste des sessions actives avec IP, navigateur, localisation approximative, date. Bouton "Révoquer" par session. Bouton "Révoquer toutes les autres sessions".' },
      { title: '/settings#notifications — Notifications', detail: 'Toggles par type d\'événement (in-app / email). Types : Invitations reçues, Commentaires sur mes projets, Déploiements terminés, Quota IA à 80%, Quota IA à 100%, Modifications par collaborateur, Changements de rôle.' },
      { title: '/settings#appearance — Apparence', detail: 'Thème : Sombre / Clair / Système (3 cards avec aperçu). Langue : FR / EN / AR / ES / DE (dropdown). Police éditeur : JetBrains Mono / Fira Code / Cascadia Code. Taille police éditeur : 12px/13px/14px/15px (slider). Densité d\'affichage : Compacte / Normale / Spacieuse.' },
      { title: '/settings#api — Clés API', detail: 'Tableau des tokens avec nom, portée, expiration, dernière utilisation. Bouton "Générer un nouveau token" → modale avec nom + portée + expiration → affichage unique du token.' },
      { title: '/billing — Facturation personnelle', detail: 'Plan actuel (Starter/Pro). Quota tokens utilisé. Bouton upgrade. Historique des paiements. Méthodes de paiement enregistrées.' },
    ],
    buttons: [
      { label: 'Sauvegarder', target: 'PATCH /api/user/profile → toast succès' },
      { label: 'Activer le 2FA', target: 'Modale QR code TOTP' },
      { label: 'Révoquer la session', target: 'Invalidation immédiate de la session' },
      { label: 'Générer une clé API', target: 'Modale affichage unique du token' },
      { label: 'Supprimer mon compte', target: 'Modale 2 étapes : password + texte "SUPPRIMER"' },
    ],
  },
  {
    icon: ShieldAlert,
    name: 'Espace Administrateur',
    routes: ['/admin', '/admin/users', '/admin/organizations', '/admin/logs', '/admin/plans', '/admin/config'],
    color: 'text-red-400',
    bg: 'bg-red-900/20 border-red-700/30',
    activeBg: 'bg-red-900/30 border-red-600/40',
    audience: 'Super Admin · Admin',
    description: 'Interface de supervision globale de la plateforme. Gestion de tous les utilisateurs, organisations, logs et configuration système.',
    sections: [
      { title: '/admin — Vue d\'ensemble', detail: 'KPIs globaux : utilisateurs totaux (inscrits ce mois), organisations actives, MRR, tokens consommés, uptime. Graphiques : inscriptions dans le temps, revenus, usage IA. Alertes système actives. Liens rapides vers les sous-sections.' },
      { title: '/admin/users — Gestion utilisateurs', detail: 'Barre de recherche (email, nom, ID). Filtres : Tous/Actifs/Suspendus/Supprimés/Plan. Tableau : avatar, nom, email, plan (badge), inscrit le, dernière connexion, statut, actions. Panneau latéral au clic sur une ligne : profil complet, historique activité, projets, équipes. Actions : voir, modifier plan (dropdown), suspendre (modale+raison), réactiver, envoyer reset password, supprimer (modale+saisie email).' },
      { title: '/admin/organizations — Organisations', detail: 'Tableau : nom, owner, nb équipes, nb membres, plan, revenus, date création, statut. Clic → panneau détail. Actions : suspendre, modifier le plan, voir les équipes.' },
      { title: '/admin/logs — Logs système', detail: 'Filtres : Niveau (Info/Warning/Error/Critical), Service (auth/api/ai/deploy), Période. Tableau avec coloration par niveau. Panneau détail avec trace complète. Export CSV.' },
      { title: '/admin/plans — Plans tarifaires', detail: 'Liste des plans avec : prix mensuel/annuel, quota tokens, nb projets max, nb membres max, fonctionnalités incluses (checkboxes). Formulaire d\'édition. Historique des modifications. Bouton "Désactiver" (n\'affecte pas les abonnés actuels).' },
      { title: '/admin/config — Configuration système (Super Admin only)', detail: 'Provider IA : sélection du modèle LLM par défaut (GPT-4o / Claude 3.5 / Gemini Pro) + clés API. Rate limits globaux. Mode maintenance (toggle + message personnalisé). Bannière de notification globale. Politique de mots de passe. Durée de session. 2FA obligatoire (toggle). Configuration SMTP.' },
    ],
    buttons: [
      { label: 'Voir [utilisateur]', target: 'Panneau latéral profil complet' },
      { label: 'Suspendre [utilisateur]', target: 'Modale confirmation + raison' },
      { label: 'Supprimer [utilisateur]', target: 'Modale saisie email + suppression définitive' },
      { label: 'Modifier le plan', target: 'Dropdown sans paiement (action admin)' },
      { label: 'Activer la maintenance', target: 'Modale confirmation → page indisponibilité' },
    ],
  },
];

export default function SpacesSection() {
  const [openSpace, setOpenSpace] = useState<string>('Espace Personnel');

  return (
    <div>
      <SectionHeader
        number="1"
        title="Espaces de l'application"
        description="WormGod.ai est structuré en 7 espaces distincts. Chaque espace correspond à une audience, un ensemble de routes et un niveau d'accès spécifique."
      />

      <div className="space-y-2">
        {spaces.map((space) => {
          const isOpen = openSpace === space.name;
          return (
            <div key={space.name} className={`rounded-xl border transition-colors ${isOpen ? space.activeBg : space.bg}`}>
              <button
                onClick={() => setOpenSpace(isOpen ? '' : space.name)}
                className="w-full flex items-center gap-3 px-5 py-4 text-left"
              >
                {isOpen
                  ? <ChevronDown className={`w-4 h-4 ${space.color} flex-shrink-0`} />
                  : <ChevronRight className="w-4 h-4 text-slate-500 flex-shrink-0" />
                }
                <space.icon className={`w-4 h-4 ${space.color} flex-shrink-0`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-white font-semibold text-sm">{space.name}</span>
                    <span className={`text-xs ${space.color}`}>{space.routes.length} routes</span>
                  </div>
                  <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">{space.description}</p>
                </div>
              </button>

              {isOpen && (
                <div className="px-5 pb-6 space-y-5">
                  {/* Audience */}
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500 text-xs">Audience :</span>
                    <span className={`text-xs font-medium ${space.color}`}>{space.audience}</span>
                  </div>

                  {/* Routes */}
                  <div>
                    <h4 className="text-slate-400 text-xs uppercase tracking-widest mb-2">Routes de cet espace</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {space.routes.map((r) => (
                        <code key={r} className="text-xs text-slate-300 bg-slate-800/80 border border-slate-700 px-2.5 py-1 rounded font-mono">{r}</code>
                      ))}
                    </div>
                  </div>

                  {/* Sections detail */}
                  <div>
                    <h4 className="text-slate-400 text-xs uppercase tracking-widest mb-2">Détail de chaque page</h4>
                    <div className="space-y-2">
                      {space.sections.map((s, i) => (
                        <div key={i} className="rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-3">
                          <div className={`text-xs font-semibold mb-1 ${space.color}`}>{s.title}</div>
                          <p className="text-slate-300 text-xs leading-relaxed">{s.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Key buttons */}
                  <div>
                    <h4 className="text-slate-400 text-xs uppercase tracking-widest mb-2">Boutons clés</h4>
                    <div className="space-y-1.5">
                      {space.buttons.map((b, i) => (
                        <div key={i} className="flex items-center gap-3 bg-slate-800/40 rounded-lg px-3 py-2">
                          <span className={`text-xs font-medium px-2 py-0.5 rounded border bg-slate-800 border-slate-700 text-slate-200 flex-shrink-0`}>{b.label}</span>
                          <span className="text-slate-400 text-xs">→ {b.target}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
