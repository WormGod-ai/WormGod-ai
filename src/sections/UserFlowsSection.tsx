import { useState } from 'react';
import { ArrowRight, User, LogIn, FolderPlus, Cpu, Code2, Eye, Share2, Users, UserPlus, Tag, Building2, ShieldCheck, BarChart3, Key, AlertTriangle, RefreshCw, Rocket } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

interface FlowStep {
  label: string;
  detail: string;
  route?: string;
  action?: string;
  condition?: string;
}

interface Flow {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  color: string;
  category: string;
  steps: FlowStep[];
}

const flows: Flow[] = [
  // ─── AUTHENTIFICATION ────────────────────────────────────────────
  {
    id: 'register',
    icon: User,
    title: 'Inscription d\'un nouvel utilisateur',
    color: 'text-violet-400',
    category: 'Authentification',
    steps: [
      { label: 'Visite la page d\'accueil', detail: 'L\'utilisateur arrive sur /, le header affiche "Connexion" et "Démarrer gratuitement"', route: '/' },
      { label: 'Clique sur "Démarrer gratuitement"', detail: 'Bouton primaire violet dans le header ou la section Hero', action: 'Redirection vers /register' },
      { label: 'Remplit le formulaire d\'inscription', detail: 'Nom complet, email, mot de passe (indicateur de force), confirmation, case CGU obligatoire. Option : code d\'invitation.', route: '/register' },
      { label: 'Soumet le formulaire', detail: 'Validation côté client (email format, password ≥8 car., mots de passe identiques, CGU cochées)', action: 'POST /auth/register via Supabase Auth' },
      { label: 'Compte créé avec succès', detail: 'Toast succès : "Compte créé !". Si confirmation email activée : message d\'information affiché.' },
      { label: 'Redirection vers l\'onboarding', detail: 'Accès automatique à l\'espace de configuration initiale', route: '/onboarding' },
      { label: 'Étape 1 — Profil', detail: 'Upload avatar optionnel, bio courte, pseudo public. Bouton "Continuer" ou "Passer".' },
      { label: 'Étape 2 — Préférences', detail: 'Framework préféré (React, Vue, Next.js…), thème (Sombre/Clair), langue interface.' },
      { label: 'Étape 3 — Premier projet', detail: 'Option : créer un projet maintenant ou passer. Si créé : modale de création.', action: 'Optionnel : POST /projects' },
      { label: 'Étape 4 — Tour interactif', detail: 'Tooltips guidés sur les éléments clés de l\'interface (sidebar, éditeur, chat IA). Bouton "Ignorer le tour" disponible.' },
      { label: 'Fin de l\'onboarding → Dashboard', detail: 'L\'utilisateur arrive sur son tableau de bord personnel, prêt à travailler.', route: '/dashboard' },
    ],
  },
  {
    id: 'login',
    icon: LogIn,
    title: 'Connexion et accès à l\'application',
    color: 'text-blue-400',
    category: 'Authentification',
    steps: [
      { label: 'Accède à la page de connexion', detail: 'Via le bouton "Se connecter" du header, ou redirection automatique depuis une URL protégée', route: '/login' },
      { label: 'Saisit ses identifiants', detail: 'Email + mot de passe. Toggle visibilité du mot de passe disponible.' },
      { label: 'Clique sur "Se connecter"', detail: 'Validation client, puis requête Supabase Auth.', action: 'POST /auth/token via Supabase' },
      { label: 'Si 2FA activé', detail: 'Une étape supplémentaire apparaît : saisie du code TOTP depuis l\'app authenticator.', condition: 'Seulement si 2FA activé dans les paramètres' },
      { label: 'Connexion réussie', detail: 'Session créée, JWT stocké. Toast "Connexion réussie."' },
      { label: 'Redirection intelligente', detail: 'Si l\'utilisateur tentait d\'accéder à une URL protégée, il y est redirigé. Sinon → /dashboard', route: '/dashboard' },
    ],
  },
  {
    id: 'forgot-password',
    icon: Key,
    title: 'Réinitialisation du mot de passe',
    color: 'text-amber-400',
    category: 'Authentification',
    steps: [
      { label: 'Clique sur "Mot de passe oublié ?"', detail: 'Lien sous le formulaire de connexion', route: '/forgot-password' },
      { label: 'Saisit son adresse email', detail: 'Champ email simple. Le message de confirmation est identique que l\'email existe ou non (sécurité anti-énumération).' },
      { label: 'Reçoit l\'email de réinitialisation', detail: 'Email contient un lien unique avec token, valable 1 heure. Expéditeur : no-reply@wormgod.ai' },
      { label: 'Ouvre le lien dans l\'email', detail: 'Le lien contient un token dans l\'URL. Si expiré → message d\'erreur + lien pour faire une nouvelle demande.', route: '/reset-password?token=…' },
      { label: 'Saisit son nouveau mot de passe', detail: 'Champ nouveau mot de passe + indicateur de force + champ confirmation.' },
      { label: 'Valide la réinitialisation', detail: 'Le token est vérifié, le mot de passe mis à jour, toutes les autres sessions sont invalidées.', action: 'PATCH /auth/user via Supabase' },
      { label: 'Redirection vers la connexion', detail: 'Toast "Mot de passe mis à jour. Vous pouvez vous connecter."', route: '/login' },
    ],
  },

  // ─── PROJETS ────────────────────────────────────────────────────
  {
    id: 'create-project',
    icon: FolderPlus,
    title: 'Création d\'un premier projet',
    color: 'text-emerald-400',
    category: 'Projets',
    steps: [
      { label: 'Sur le dashboard, clique "Nouveau projet"', detail: 'Bouton primaire en haut à droite du dashboard', route: '/dashboard' },
      { label: 'Modale de création s\'ouvre', detail: 'Champs : Nom du projet (requis, max 80 car.), Description (optionnel), Framework (select), Template (grille visuelle), Visibilité (Privé / Équipe / Public).' },
      { label: 'Sélectionne un framework', detail: 'Dropdown : React 18, Vue 3, Next.js 14, Node.js 20, Python FastAPI, SvelteKit, Remix, Astro. L\'icône du framework s\'affiche.', action: 'Mise à jour des templates disponibles selon le framework' },
      { label: 'Sélectionne un template', detail: 'Cartes visuelles : Vide, Starter (hello world), Full-stack (frontend + API + DB), Dashboard (charts + tables). Chaque carte montre les dépendances incluses.' },
      { label: 'Valide la création', detail: 'Vérification du quota (plan Starter : 3 projets max). Si quota atteint : message d\'upgrade.', action: 'POST /api/projects' },
      { label: 'Redirection vers l\'éditeur', detail: 'Le projet est créé, l\'éditeur s\'ouvre avec la structure initiale du template.', route: '/projects/:id/editor' },
      { label: 'L\'IA propose une structure', detail: 'Message automatique dans le chat IA : "Voici la structure de votre projet. Que souhaitez-vous construire ?" avec suggestions contextuelles.' },
    ],
  },
  {
    id: 'ai-code',
    icon: Cpu,
    title: 'Génération de code par IA',
    color: 'text-violet-400',
    category: 'Projets',
    steps: [
      { label: 'Ouvre le panneau de chat IA', detail: 'Le panneau est à droite de l\'éditeur (360px). Si fermé, bouton "Chat IA" dans la barre supérieure.', route: '/projects/:id/editor' },
      { label: 'Tape un prompt en langage naturel', detail: 'Exemple : "Crée un composant de carte produit avec image, titre, prix et bouton d\'ajout au panier en TypeScript et Tailwind CSS"' },
      { label: 'Envoie le prompt (Cmd+Enter ou bouton)', detail: 'L\'IA reçoit le contexte complet : fichiers ouverts, framework détecté, erreurs actives, historique de la conversation.', action: 'POST /api/ai/chat avec le contexte projet' },
      { label: 'Réponse IA en streaming', detail: 'Les tokens apparaissent progressivement. L\'indicateur de frappe (3 dots) est remplacé par le texte au fur et à mesure.' },
      { label: 'Diff coloré affiché', detail: 'Lignes ajoutées : fond vert clair #00ff88/8%. Lignes supprimées : fond rouge #ff4444/8% + texte barré. Lignes modifiées : fond bleu #4488ff/8%.' },
      { label: 'Inspecte les modifications', detail: 'L\'utilisateur peut naviguer dans les fichiers affectés. La zone de diff est scrollable.' },
      { label: 'Choisit une action', detail: 'Bouton "Appliquer tout" (vert) ou "Appliquer hunk par hunk" (bleu) ou "Refuser" (rouge discret).', condition: 'Si hunk par hunk : chaque bloc de diff a ses propres boutons Accepter/Refuser' },
      { label: 'Code appliqué dans l\'éditeur', detail: 'Les fichiers sont mis à jour, les onglets affectés montrent un point orange (non sauvegardé).', action: 'Mise à jour du state de l\'éditeur' },
      { label: 'Sauvegarde avec Cmd/Ctrl+S', detail: 'Toast "Projet sauvegardé". Le point orange disparaît des onglets.' },
    ],
  },
  {
    id: 'manual-edit',
    icon: Code2,
    title: 'Édition manuelle dans l\'éditeur',
    color: 'text-cyan-400',
    category: 'Projets',
    steps: [
      { label: 'Navigue dans l\'arborescence', detail: 'Clic sur un dossier pour l\'expandre. Clic sur un fichier pour l\'ouvrir dans un onglet.', route: '/projects/:id/editor' },
      { label: 'Ouvre un fichier', detail: 'Le fichier s\'ouvre dans un nouvel onglet. S\'il était déjà ouvert, l\'onglet existant prend le focus.' },
      { label: 'Modifie le code manuellement', detail: 'Frappe dans l\'éditeur Monaco. IntelliSense propose des autocompletions. Les erreurs TypeScript apparaissent en rouge inline.' },
      { label: 'Crée un nouveau fichier', detail: 'Clic sur l\'icône "+" dans l\'arborescence ou clic droit → "Nouveau fichier". Saisie du nom inline, Enter pour valider.', action: 'Création dans le state local du projet' },
      { label: 'Sauvegarde', detail: 'Cmd/Ctrl+S ou clic sur "Sauvegarder" dans la barre. Toast de confirmation.', action: 'PATCH /api/projects/:id/files' },
      { label: 'Vérification d\'erreurs en temps réel', detail: 'Le terminal (onglet "Problèmes") liste les erreurs TypeScript et ESLint avec fichier + numéro de ligne.' },
    ],
  },
  {
    id: 'preview',
    icon: Eye,
    title: 'Prévisualisation et test du rendu',
    color: 'text-amber-400',
    category: 'Projets',
    steps: [
      { label: 'Clique "Prévisualiser" dans la barre', detail: 'Bouton dans la barre supérieure de l\'éditeur', route: '/projects/:id/editor' },
      { label: 'Redirection ou panneau', detail: 'Selon la configuration : s\'ouvre dans un panneau à droite (split view) ou dans une page dédiée.', route: '/projects/:id/preview' },
      { label: 'Build en cours', detail: 'Indicateur de chargement "Compilation en cours…" dans l\'iframe. Le terminal affiche le log de build.' },
      { label: 'Rendu affiché', detail: 'L\'application est rendue dans une iframe sandbox isolée. Hot-reload actif : chaque sauvegarde déclenche une mise à jour.' },
      { label: 'Teste en mode responsive', detail: 'Boutons de résolution : Mobile (375px) / Tablette (768px) / Desktop (1280px). Animation de redimensionnement.' },
      { label: 'Navigue dans l\'application', detail: 'La barre d\'URL interne permet de naviguer entre les pages du projet.' },
      { label: 'Partage le lien de prévisualisation', detail: 'Bouton "Partager l\'aperçu" → génère un lien HTTPS public valable 7 jours → copié automatiquement dans le presse-papier → Toast "Lien copié !"' },
    ],
  },
  {
    id: 'deploy',
    icon: Rocket,
    title: 'Déploiement d\'un projet',
    color: 'text-blue-400',
    category: 'Projets',
    steps: [
      { label: 'Clique "Déployer" dans la barre de l\'éditeur', detail: 'Bouton secondaire dans la barre supérieure', route: '/projects/:id/editor' },
      { label: 'Panneau de déploiement s\'ouvre', detail: 'Sélection de la plateforme : Vercel / Netlify / Supabase Edge Functions. Si aucune plateforme connectée : bouton "Connecter Vercel" lance le flux OAuth.' },
      { label: 'Configure le déploiement', detail: 'Branche sélectionnée, variables d\'environnement vérifiées, domaine personnalisé optionnel.' },
      { label: 'Lance le déploiement', detail: 'Bouton "Déployer maintenant". Le build est lancé.', action: 'POST /api/deployments via Edge Function → plateforme cible' },
      { label: 'Logs en temps réel', detail: 'Le panneau affiche le log de build en streaming : install → build → upload → propagation DNS.' },
      { label: 'Déploiement réussi', detail: 'URL du déploiement affichée. Boutons "Ouvrir" et "Copier le lien".', condition: 'Si erreur : message d\'erreur lisible + lien vers les logs complets' },
      { label: 'Historique mis à jour', detail: 'Le déploiement apparaît dans /projects/:id/settings onglet "Déploiement" avec date, durée, statut et lien.', route: '/projects/:id/settings' },
    ],
  },

  // ─── PARTAGE & COLLABORATION ────────────────────────────────────
  {
    id: 'share',
    icon: Share2,
    title: 'Partage d\'un projet avec un collaborateur',
    color: 'text-rose-400',
    category: 'Collaboration',
    steps: [
      { label: 'Clique "Partager" dans l\'éditeur ou les paramètres', detail: 'Bouton dans la barre supérieure de l\'éditeur, ou onglet "Membres" dans /projects/:id/settings', route: '/projects/:id/editor' },
      { label: 'Modal de partage s\'ouvre', detail: 'Affiche les membres actuels avec leurs rôles. Champ email pour inviter un nouveau membre.' },
      { label: 'Saisit l\'email du destinataire', detail: 'Validation format email. Si l\'adresse n\'est pas encore un compte WormGod.ai : invitation à créer un compte envoyée.' },
      { label: 'Choisit le rôle de partage', detail: 'Dropdown : Project Owner / Project Editor / Project Viewer. Description de chaque rôle affichée.', action: 'Choix persisté dans le formulaire' },
      { label: 'Ajoute un message optionnel', detail: 'Zone de texte optionnelle (max 200 car.) incluse dans l\'email d\'invitation.' },
      { label: 'Clique "Inviter"', detail: 'Envoi de l\'email d\'invitation avec lien sécurisé.', action: 'POST /api/projects/:id/invitations' },
      { label: 'Destinataire reçoit l\'email', detail: 'Email contient : nom du projet, rôle attribué, message, bouton "Accepter l\'invitation" (lien valable 7 jours).' },
      { label: 'Destinataire accepte', detail: 'Il clique le lien → si non connecté, redirigé vers /login ou /register → puis acceptation automatique.', route: '/invitations' },
      { label: 'Accès accordé', detail: 'Le membre apparaît dans la liste des membres du projet. Il peut accéder au projet selon son rôle.', route: '/projects/:id/editor' },
    ],
  },
  {
    id: 'create-team',
    icon: Users,
    title: 'Création d\'une équipe',
    color: 'text-emerald-400',
    category: 'Collaboration',
    steps: [
      { label: 'Va dans la sidebar → "Équipes"', detail: 'Lien dans la sidebar principale', route: '/teams' },
      { label: 'Clique "Créer une équipe"', detail: 'Bouton primaire en haut de la page /teams' },
      { label: 'Modale de création', detail: 'Champs : Nom de l\'équipe (requis), Logo (upload), Description (optionnel), URL publique (optionnel, auto-générée depuis le nom).' },
      { label: 'Valide la création', detail: 'L\'équipe est créée. L\'utilisateur devient automatiquement Team Owner.', action: 'POST /api/teams' },
      { label: 'Redirection vers le dashboard équipe', detail: 'Tableau de bord de la nouvelle équipe, encore vide avec CTA "Inviter des membres" et "Créer un projet".', route: '/teams/:id' },
    ],
  },
  {
    id: 'invite-member',
    icon: UserPlus,
    title: 'Invitation et onboarding d\'un membre',
    color: 'text-blue-400',
    category: 'Collaboration',
    steps: [
      { label: 'Va dans la gestion des membres', detail: 'Dans /teams/:id, onglet "Membres" ou bouton "Inviter un membre"', route: '/teams/:id/members' },
      { label: 'Clique "Inviter un membre"', detail: 'Bouton primaire en haut du tableau de membres' },
      { label: 'Modale d\'invitation', detail: 'Champs : Email (requis), Rôle (Developer / Team Manager — Team Owner ne peut être attribué que par Enterprise Owner), Message optionnel.' },
      { label: 'Envoie l\'invitation', detail: 'Email envoyé. La ligne apparaît dans "Invitations en attente" avec statut "En attente" et date d\'expiration (7 jours).', action: 'POST /api/teams/:id/invitations' },
      { label: 'Membre reçoit l\'email', detail: 'Email avec nom de l\'équipe, invitant, rôle proposé, bouton "Rejoindre l\'équipe".' },
      { label: 'Membre clique le lien', detail: 'Si non connecté → /login ou /register. Si déjà connecté → /invitations.', route: '/invitations' },
      { label: 'Membre accepte ou refuse', detail: 'Bouton "Accepter" (rejoint l\'équipe → /teams/:id) ou "Refuser" (invitation supprimée).' },
      { label: 'Membre visible dans l\'équipe', detail: 'La ligne "En attente" devient une ligne active. Le membre voit l\'équipe dans /teams.', route: '/teams/:id/members' },
    ],
  },
  {
    id: 'assign-role',
    icon: Tag,
    title: 'Attribution et modification d\'un rôle',
    color: 'text-cyan-400',
    category: 'Collaboration',
    steps: [
      { label: 'Dans la liste des membres, localise le membre', detail: 'Tableau de /teams/:id/members avec recherche et filtres', route: '/teams/:id/members' },
      { label: 'Clique sur le badge de rôle actuel', detail: 'Le badge (ex : "Developer") devient un dropdown inline.' },
      { label: 'Sélectionne le nouveau rôle', detail: 'Seuls les rôles accessibles selon son propre niveau sont affichés. Un Team Manager ne peut pas attribuer Team Owner.', action: 'Les rôles disponibles sont filtrés selon le rôle de l\'utilisateur connecté' },
      { label: 'Confirmation automatique', detail: 'Toast "Rôle mis à jour". Le badge change immédiatement dans l\'interface.', action: 'PATCH /api/teams/:id/members/:userId' },
      { label: 'Permissions mises à jour en temps réel', detail: 'Le membre concerné voit ses droits changer immédiatement sans avoir besoin de se reconnecter.' },
    ],
  },

  // ─── ENTERPRISE & ADMIN ─────────────────────────────────────────
  {
    id: 'enterprise',
    icon: Building2,
    title: 'Passage vers une offre Enterprise',
    color: 'text-amber-400',
    category: 'Enterprise',
    steps: [
      { label: 'Va dans la facturation', detail: 'Via /settings → Facturation, ou bannière d\'upsell dans le dashboard', route: '/billing' },
      { label: 'Clique "Mettre à niveau" → Enterprise', detail: 'Comparatif des plans affiché. Bouton "Nous contacter" pour Enterprise.' },
      { label: 'Modale de contact commercial', detail: 'Formulaire : Nom, email, taille de l\'entreprise, nb de sièges souhaités, message. Soumission → email à l\'équipe commerciale.', action: 'POST /api/contact/enterprise' },
      { label: 'Suivi par l\'équipe commerciale', detail: 'Email de confirmation automatique. L\'équipe WormGod.ai contacte le prospect sous 24h ouvrées.' },
      { label: 'Activation du plan Enterprise', detail: 'Une fois le contrat signé, le Super Admin active manuellement le plan Enterprise via /admin/users → modifier le plan.', condition: 'Action Super Admin' },
      { label: 'Accès à /enterprise débloqué', detail: 'L\'utilisateur devient Enterprise Owner. Le menu "Entreprise" apparaît dans la sidebar.', route: '/enterprise' },
    ],
  },
  {
    id: 'admin-suspend',
    icon: ShieldCheck,
    title: 'Administration — Suspension d\'un compte',
    color: 'text-red-400',
    category: 'Administration',
    steps: [
      { label: 'Admin accède au panel', detail: 'Via la sidebar → "Administration" (visible uniquement pour Admin et Super Admin)', route: '/admin' },
      { label: 'Va dans la gestion des utilisateurs', detail: 'Onglet /admin/users. Barre de recherche par email, nom ou ID.', route: '/admin/users' },
      { label: 'Localise l\'utilisateur', detail: 'Recherche dans la barre, filtres par statut/plan appliqués.' },
      { label: 'Clique sur l\'utilisateur', detail: 'Panneau latéral s\'ouvre : profil complet, historique d\'activité (dernières connexions, projets créés, tokens consommés), équipes.', action: 'Panneau slide-in depuis la droite' },
      { label: 'Clique "Suspendre"', detail: 'Modale de confirmation s\'ouvre. Champ optionnel "Raison de la suspension" (visible par l\'utilisateur dans l\'email de notification).', action: 'PATCH /api/admin/users/:id { status: "suspended" }' },
      { label: 'Confirmation de la suspension', detail: 'Le statut change immédiatement. Le badge de la ligne passe à "Suspendu" (rouge). Le compte est désactivé : l\'utilisateur reçoit un email de notification et ne peut plus se connecter.' },
      { label: 'Action enregistrée dans l\'audit log', detail: 'Entrée automatique dans /admin/logs : Admin [nom], Action "Suspension compte", Cible [email utilisateur], Date/heure, IP.', route: '/admin/logs' },
    ],
  },
  {
    id: 'analytics',
    icon: BarChart3,
    title: 'Consultation des statistiques personnelles',
    color: 'text-violet-400',
    category: 'Analytique',
    steps: [
      { label: 'Va dans "Analytique" via la sidebar', detail: 'Icône BarChart dans la sidebar', route: '/analytics' },
      { label: 'Sélectionne une période', detail: 'Boutons : 7j / 30j / 90j / Personnalisé. Le date-range picker s\'ouvre pour la période personnalisée.' },
      { label: 'Lit les KPIs', detail: '4 cartes : Tokens IA utilisés, Projets créés, Déploiements effectués, Temps de build moyen.' },
      { label: 'Analyse les graphiques', detail: 'Graphique tokens dans le temps (courbe lissée). Graphique projets actifs (barres). Tableau projets les plus actifs.' },
      { label: 'Si Team Manager ou +', detail: 'Onglet "Équipe" disponible : contributions par membre, tokens par développeur, projets les plus actifs de l\'équipe.', condition: 'Affiché uniquement pour Team Manager, Team Owner, Enterprise Owner' },
      { label: 'Exporte les données', detail: 'Bouton "Exporter CSV" → télécharge un fichier CSV avec toutes les métriques de la période sélectionnée.', action: 'GET /api/analytics/export?from=…&to=…' },
    ],
  },
  {
    id: 'change-password',
    icon: RefreshCw,
    title: 'Changement de mot de passe (compte actif)',
    color: 'text-slate-400',
    category: 'Sécurité',
    steps: [
      { label: 'Va dans les paramètres', detail: 'Via l\'avatar → "Paramètres" ou lien direct /settings', route: '/settings' },
      { label: 'Onglet "Sécurité"', detail: 'Clic sur l\'onglet "Sécurité" dans la navigation des paramètres' },
      { label: 'Section "Modifier le mot de passe"', detail: 'Champs : Mot de passe actuel (requis pour vérification), Nouveau mot de passe (+ indicateur de force), Confirmation.' },
      { label: 'Soumet le formulaire', detail: 'Validation côté client, puis vérification du mot de passe actuel côté serveur.', action: 'POST /auth/update-password via Supabase' },
      { label: 'Mot de passe mis à jour', detail: 'Toast "Mot de passe modifié avec succès". Toutes les autres sessions actives sont invalidées (sécurité).', condition: 'Si mot de passe actuel incorrect : message d\'erreur "Mot de passe actuel incorrect"' },
    ],
  },
  {
    id: 'quota-exceeded',
    icon: AlertTriangle,
    title: 'Gestion du dépassement de quota IA',
    color: 'text-orange-400',
    category: 'Analytique',
    steps: [
      { label: 'Quota à 80% : première alerte', detail: 'Notification in-app + email (si activé). Bannière orange discrète sous le chat IA : "Vous avez utilisé 80% de vos tokens ce mois."', condition: 'Déclenché à 80% du quota mensuel' },
      { label: 'Quota à 100% : blocage', detail: 'Le champ de saisie du chat IA est désactivé. Message "Quota mensuel atteint. Vos tokens se renouvellent le JJ/MM." Le bouton "Mettre à niveau" est mis en avant.' },
      { label: 'Utilisateur consulte les options', detail: 'Clic sur "Mettre à niveau" → /billing avec comparatif des plans. Ou attend le renouvellement mensuel automatique.', route: '/billing' },
      { label: 'Upgrade vers Pro', detail: 'Sélection du plan Pro, paiement via Stripe Elements, confirmation. Le quota est mis à jour immédiatement.', action: 'POST /api/billing/subscribe' },
      { label: 'Chat IA de nouveau disponible', detail: 'La bannière d\'avertissement disparaît. Le compteur de tokens est réinitialisé.' },
    ],
  },
];

const categories = ['Authentification', 'Projets', 'Collaboration', 'Enterprise', 'Administration', 'Analytique', 'Sécurité'] as const;

export default function UserFlowsSection() {
  const [selectedCat, setSelectedCat] = useState<string>('Projets');
  const [selected, setSelected] = useState('create-project');

  const catFlows = flows.filter(f => f.category === selectedCat);
  const flow = flows.find(f => f.id === selected) ?? catFlows[0];

  return (
    <div>
      <SectionHeader
        number="9"
        title="Parcours utilisateurs"
        description={`${flows.length} parcours utilisateurs complets — chaque étape avec son détail, son action technique et ses conditions.`}
      />

      {/* Category tabs */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCat(cat);
              const first = flows.find(f => f.category === cat);
              if (first) setSelected(first.id);
            }}
            className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${
              selectedCat === cat
                ? 'border-violet-700/50 bg-violet-700/20 text-white'
                : 'border-slate-800 text-slate-500 hover:text-slate-300 hover:border-slate-700'
            }`}
          >
            {cat}
            <span className="ml-1 text-slate-600">({flows.filter(f => f.category === cat).length})</span>
          </button>
        ))}
      </div>

      {/* Flow selector */}
      <div className="flex flex-wrap gap-1.5 mb-6">
        {catFlows.map((f) => (
          <button
            key={f.id}
            onClick={() => setSelected(f.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${
              selected === f.id
                ? 'border-violet-700/40 bg-violet-700/20 text-white'
                : 'border-slate-800 text-slate-500 hover:text-slate-300 hover:border-slate-700'
            }`}
          >
            <f.icon className={`w-3 h-3 ${selected === f.id ? f.color : ''}`} />
            {f.title.length > 35 ? f.title.slice(0, 35) + '…' : f.title}
          </button>
        ))}
      </div>

      {/* Flow detail */}
      {flow && (
        <div className="rounded-xl border border-violet-700/30 bg-slate-900 p-6">
          <div className="flex items-center gap-3 mb-6">
            <flow.icon className={`w-5 h-5 ${flow.color}`} />
            <div>
              <h3 className="text-white font-semibold text-base">{flow.title}</h3>
              <span className="text-slate-500 text-xs">{flow.steps.length} étapes</span>
            </div>
          </div>

          <div className="space-y-0">
            {flow.steps.map((step, i) => (
              <div key={i} className="flex items-start gap-4">
                {/* Step number + connector */}
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                    flow.color.replace('text', 'border').replace('-400', '-700/50')
                  } bg-slate-800 flex-shrink-0`}>
                    <span className={`${flow.color} text-xs font-bold`}>{i + 1}</span>
                  </div>
                  {i < flow.steps.length - 1 && (
                    <div className="w-px flex-1 min-h-[28px] bg-slate-800 mt-1" />
                  )}
                </div>

                {/* Step content */}
                <div className="flex-1 min-w-0 pb-4">
                  <div className="flex items-start gap-2 flex-wrap mb-1">
                    <span className="text-white text-sm font-medium">{step.label}</span>
                    {step.route && (
                      <div className="flex items-center gap-1">
                        <ArrowRight className="w-3 h-3 text-slate-600 flex-shrink-0" />
                        <code className={`text-xs px-1.5 py-0.5 rounded font-mono border ${
                          flow.color === 'text-violet-400' ? 'text-violet-300 bg-violet-900/20 border-violet-700/20'
                          : flow.color === 'text-emerald-400' ? 'text-emerald-300 bg-emerald-900/20 border-emerald-700/20'
                          : flow.color === 'text-blue-400' ? 'text-blue-300 bg-blue-900/20 border-blue-700/20'
                          : 'text-slate-300 bg-slate-800 border-slate-700'
                        }`}>{step.route}</code>
                      </div>
                    )}
                  </div>
                  <p className="text-slate-400 text-xs leading-relaxed">{step.detail}</p>
                  {step.action && (
                    <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-amber-300 bg-amber-900/20 border border-amber-700/20 px-2 py-1 rounded">
                      <span className="text-amber-500">▶</span>
                      {step.action}
                    </div>
                  )}
                  {step.condition && (
                    <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-slate-400 bg-slate-800/60 border border-slate-700/40 px-2 py-1 rounded">
                      <span className="text-slate-500">◆</span>
                      {step.condition}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
