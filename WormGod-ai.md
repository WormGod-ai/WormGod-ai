# WormGod.ai — Cahier des Charges

## Plateforme de Développement Assisté par Intelligence Artificielle

**Projet de Fin d'Étude — Soutenance Académique 2026**

| | |
|---|---|
| **Version du document** | 1.0 |
| **Statut** | Usage académique · Non commercialisé |
| **Stack principale** | React 18 · TypeScript · Vite · Tailwind CSS · Supabase |
| **Équipe** | Projet individuel / Groupe — [Votre nom] |

---

## Table des Matières

| # | Section | Page |
|---|---------|------|
| 0 | [Vue d'ensemble](#0--vue-densemble) | 3 |
| 1 | [Espaces de l'application](#1--espaces-de-lapplication) | 4 |
| 2 | [Navigation & Routes](#2--navigation--routes) | 12 |
| 3 | [Fonctionnalités principales](#3--fonctionnalites-principales) | 16 |
| 4 | [Système de rôles (7 niveaux)](#4--systeme-de-roles-7-niveaux) | 22 |
| 5 | [Rôles de partage de projet](#5--roles-de-partage-de-projet) | 27 |
| 6 | [Matrice des permissions](#6--matrice-des-permissions) | 29 |
| 7 | [Composants UI](#7--composants-ui) | 31 |
| 8 | [Charte graphique](#8--charte-graphique) | 36 |
| 9 | [Parcours utilisateurs](#9--parcours-utilisateurs) | 38 |
| 10 | [Exigences techniques](#10--exigences-techniques) | 46 |
| 11 | [Fonctionnalités innovantes](#11--fonctionnalites-innovantes) | 48 |
| 12 | [Roadmap & Vision long terme](#12--roadmap--vision-long-terme) | 50 |

---

## 0 — Vue d'ensemble

### 0.1 Présentation du projet

WormGod.ai est une **plateforme SaaS** permettant à des développeurs individuels, des équipes et des entreprises de **créer, modifier et déployer des applications web** grâce à un assistant IA conversationnel intégré directement dans l'éditeur de code.

### 0.2 Piliers de la plateforme

| Pilier | Description |
|---|---|
| **Plateforme SaaS** | Application web full-stack accessible depuis n'importe quel navigateur |
| **Génération IA** | Chat IA contextuel pour générer, modifier et déboguer du code en langage naturel |
| **Collaboration** | Édition multi-utilisateurs en temps réel, gestion d'équipes et d'organisations |
| **Multi-framework** | Support React 18, Vue 3, Next.js 14, Node.js 20, Python FastAPI, SvelteKit, Remix, Astro |
| **Sécurité & Rôles** | 7 niveaux de rôles, Row-Level Security (RLS), SSO entreprise et audit log complet |
| **Déploiement intégré** | Publication vers Vercel, Netlify ou Supabase Edge Functions en un clic |

### 0.3 Stack technique

| Couche | Technologie | Rôle |
|---|---|---|
| Frontend | React 18 + TypeScript + Vite | UI, routage, état |
| Styling | Tailwind CSS | Design system utilitaire |
| Backend/DB | Supabase (PostgreSQL + Edge Functions) | API, données, serverless |
| Auth | Supabase Auth | Email/password, OAuth Google/GitHub, JWT, 2FA TOTP |
| Temps réel | Supabase Realtime + CRDT | Websockets, collaboration |
| IA | API LLM (OpenAI GPT-4o / Anthropic Claude 3.5) | Génération de code, streaming |
| Déploiement | Vercel / Netlify / Supabase Edge | Hosting, preview deploys |

### 0.4 Identité visuelle du projet

- **Typographie** : Inter (UI) + JetBrains Mono (Code)
- **Palette** : Violet (#6B21A8 → #d8b4fe) + Slate (#020617 → #f8fafc)
- **Thème** : Sombre par défaut (bg-slate-950), clair disponible

---

## 1 — Espaces de l'application

WormGod.ai est structuré en **7 espaces distincts**. Chaque espace correspond à une audience, un ensemble de routes, une description fonctionnelle et des boutons clés.

### 1.0 Synthèse des espaces

| # | Espace | Routes | Audience |
|---|--------|--------|----------|
| 1.1 | Landing Page | 5 | Tous les visiteurs |
| 1.2 | Authentification | 5 | Visiteurs non authentifiés |
| 1.3 | Espace Personnel | 9 | Tout utilisateur connecté |
| 1.4 | Espace Équipe | 6 | Membres d'équipe |
| 1.5 | Espace Enterprise | 5 | Enterprise Owner, Super Admin |
| 1.6 | Espace Utilisateur | 4 | Tout utilisateur connecté |
| 1.7 | Espace Administrateur | 6 | Super Admin, Admin |

### 1.1 Landing Page

**Audience** : Tous les visiteurs (non connectés)

**Routes** : `/` , `/features` , `/pricing` , `/blog` , `/docs`

**Description** : Vitrine publique de WormGod.ai. Accessible sans authentification. Objectif : convaincre le visiteur de s'inscrire.

**Structure de la page** :

| Section | Description |
|---|---|
| **Header de navigation** | Logo WormGod.ai (cliquable → /). Liens : Fonctionnalités, Tarifs, Entreprise, Blog, Docs. Boutons : "Connexion" (secondaire → /login), "Démarrer gratuitement" (primaire violet → /register). Sticky, fond transparent devenant bg-slate-950 au scroll. |
| **Section Hero** | Headline H1 (48px font-black), sous-titre H2 (20px), champ de prompt démo (placeholder "Décris ton application…"), bouton "Générer avec l'IA", CTA secondaire "Voir la démo". Fond : dégradé sombre avec particules/grille. |
| **Section Démonstration** | Vidéo/animation interactive de l'éditeur IA. Flux : prompt → diff → application. Bouton "Voir la démo complète" (modale vidéo). |
| **Section Fonctionnalités** | 6 blocs illustrés (Lucide icons) : IA Conversationnelle, Éditeur Monaco, Collaboration temps réel, Déploiement intégré, Gestion des rôles, Analytics. |
| **Section Frameworks** | Carousel infini horizontal : React, Vue, Next.js, Nuxt, Node.js, Python, SvelteKit, Remix, Astro. |
| **Section Tarifs** | 3 cartes : Starter (gratuit), Pro (payant), Enterprise (sur devis). Toggle mensuel/annuel. Tableau comparatif. |
| **Section Témoignages** | Carousel de citations (avatar, nom, titre, entreprise). Navigation par points. |
| **Section FAQ** | Accordéon de 8 questions. Première ouverte par défaut. |
| **Footer** | Logo + baseline. Colonnes : Produit, Développeurs, Entreprise, Légal. Réseaux sociaux, newsletter, sélecteur de langue, copyright. |

**Boutons clés** :

| Bouton | Cible |
|---|---|
| Démarrer gratuitement | `/register` |
| Se connecter | `/login` |
| Voir la démo | Modale vidéo |
| Choisir ce plan [Starter] | `/register?plan=starter` |
| Commencer [Pro] | `/register?plan=pro` |
| Nous contacter [Enterprise] | Modale formulaire commercial |

### 1.2 Authentification

**Audience** : Visiteurs non authentifiés

**Routes** : `/login` , `/register` , `/forgot-password` , `/reset-password` , `/onboarding`

**Description** : Ensemble des flux d'accès sécurisé. Gère toute l'identité utilisateur avant l'accès à l'application.

**Détail des pages** :

| Page | Éléments clés |
|---|---|
| **/login** | Carte centrée max-w-md, logo (48px), titre "Bon retour", email (RFC5322), mot de passe (toggle visibilité), lien MDP oublié → /forgot-password, bouton "Se connecter" (primaire pleine largeur), séparateur "ou", OAuth Google+GitHub, lien inscription → /register |
| **/register** | Nom complet, email, MDP + indicateur de force (4 niveaux : rouge/orange/jaune/vert), confirmation, CGU obligatoire (modale), code invitation optionnel. Bouton "Créer mon compte" |
| **/forgot-password** | Champ email, description, bouton "Envoyer le lien". **Sécurité anti-énumération** : message identique si email existe ou non. Lien retour → /login |
| **/reset-password?token=...** | Token depuis URL, nouveau MDP + force + confirmation. Gestion d'expiration (1h). Lien vers /forgot-password si expiré |
| **/onboarding** | Stepper 4 étapes : (1) Profil (avatar, bio, pseudo) / (2) Préférences (framework, thème, langue) / (3) Premier projet (créer ou passer) / (4) Tour interactif (tooltips). Boutons : Continuer/Passer/Retour. "Ignorer le tour" à l'étape 4 |

**Boutons clés** :

| Bouton | Action technique |
|---|---|
| Se connecter | POST /auth/token → Supabase Auth → /dashboard |
| Continuer avec Google | OAuth Google → /dashboard |
| Continuer avec GitHub | OAuth GitHub → /dashboard |
| Créer mon compte | POST /auth/register → /onboarding |
| Envoyer le lien | POST /auth/forgot-password → email avec token (1h) |
| Réinitialiser | PATCH /auth/user → /login |

### 1.3 Espace Personnel

**Audience** : Tout utilisateur connecté (Developer et +)

**Routes** : `/dashboard` , `/projects` , `/projects/:id/editor` , `/projects/:id/preview` , `/projects/:id/settings` , `/projects/:id/history` , `/settings` , `/notifications` , `/analytics`

**Description** : Environnement de travail individuel. Cœur de l'expérience WormGod.ai.

**Détail des pages** :

| Page | Contenu |
|---|---|
| **/dashboard** | 4 KPI cards (Projets actifs, Tokens IA utilisés, Collaborateurs, Déploiements), 6 cartes projets récents, fil d'activité, suggestions IA, barre quota IA, badge notifications |
| **/projects** | Barre d'outils (recherche, filtres Tous/Personnels/Partagés/Archivés, tri Date/Nom/Activité, toggle grille/liste). Cartes projet (aperçu, nom, framework, date, collaborateurs, statut). Menu contextuel (···). État vide avec CTA |
| **/projects/:id/editor** | Interface complète : arborescence (gauche) + Monaco (centre) + chat IA (droite) + terminal (bas). Barre supérieure : nom projet éditable, Sauvegarder/Déployer/Partager/Paramètres. Diff IA coloré. Indicateurs présence collaborateurs |
| **/projects/:id/preview** | Iframe sandbox avec hot-reload. Contrôle résolution (375px/768px/1280px). URL interne. Lien partage temporaire (7 jours) |
| **/projects/:id/settings** | Onglets : Général, Membres, Intégrations, Variables d'env, Déploiement, Danger Zone |
| **/projects/:id/history** | Sessions IA paginées (date, prompts, tokens, durée). Détail avec diff. Recherche full-text. Export MD/JSON |
| **/settings** | Onglets : Profil, Sécurité (2FA, sessions), Notifications, Apparence (thème, langue, police), Clés API, Danger Zone |
| **/analytics** | Graphiques tokens IA, activité code, déploiements. Sélecteur période (7j/30j/90j/perso). Export CSV. Onglet Équipe (Manager+) |

**Boutons clés** :

| Bouton | Action |
|---|---|
| Nouveau projet | Modale création → /projects/:id/editor |
| Envoyer (chat IA) | POST /api/ai/chat (streaming) |
| Appliquer | Application diff IA dans l'éditeur |
| Déployer | Panneau → sélection plateforme → POST /api/deployments |
| Partager | POST /api/projects/:id/invitations |

### 1.4 Espace Équipe

**Audience** : Developer, Team Manager, Team Owner, Enterprise Owner, Admin, Super Admin

**Routes** : `/teams` , `/teams/:id` , `/teams/:id/members` , `/teams/:id/settings` , `/teams/:id/roles` , `/invitations`

**Description** : Espace collaboratif pour groupes de développeurs. Gestion des membres, projets partagés et rôles.

**Détail des pages** :

| Page | Contenu |
|---|---|
| **/teams** | Cartes équipes (logo, nom, nb membres, nb projets, rôle utilisateur). Bouton "Créer une équipe". Lien invitations en attente |
| **/teams/:id** | En-tête (logo, nom, description, badges stats). KPIs (tokens, projets, déploiements). Onglets : Vue d'ensemble, Membres, Projets, Activité, Paramètres |
| **/teams/:id/members** | Tableau (avatar, nom, email, rôle coloré, date ajout, dernière activité). Filtres (Tous/Actifs/En attente). Recherche. Actions : modifier rôle (dropdown), retirer (modale) |
| **/teams/:id/settings** | Onglets : Général (nom, logo, description, URL publique), Intégrations (GitHub, Vercel, Slack), Permissions, Danger Zone (quitter, dissoudre) |
| **/teams/:id/roles** | Tableau croisé actions × rôles, personnalisable par Team Owner. Bouton "Réinitialiser aux valeurs par défaut" |
| **/invitations** | Section Reçues (nom équipe, invitant, rôle, expiration, Accepter/Refuser), Section Envoyées (destinataire, statut, Annuler) |

**Boutons clés** :

| Bouton | Action |
|---|---|
| Créer une équipe | POST /api/teams → /teams/:id |
| Inviter un membre | POST /api/teams/:id/invitations |
| Modifier le rôle | PATCH /api/teams/:id/members/:userId |
| Accepter invitation | PUT /api/invitations/:id/accept |
| Refuser invitation | DELETE /api/invitations/:id |

### 1.5 Espace Enterprise

**Audience** : Enterprise Owner, Super Admin

**Routes** : `/enterprise` , `/enterprise/teams` , `/enterprise/billing` , `/enterprise/sso` , `/enterprise/audit`

**Description** : Organisation multi-équipes. Facturation centralisée, SSO, audit log complet.

**Détail des pages** :

| Page | Contenu |
|---|---|
| **/enterprise** | KPIs globaux (membres, équipes, tokens, projets, MRR). Graphiques d'usage. Alertes conformité. Liens rapides |
| **/enterprise/teams** | Tableau (nom, Team Owner, nb membres, nb projets, tokens, statut). Actions : Gérer, Transférer propriété, Dissoudre |
| **/enterprise/billing** | Plan Enterprise (date renouvellement, sièges utilisés/total). Graphique consommation. Historique factures PDF. Méthodes paiement |
| **/enterprise/sso** | SAML 2.0 / OIDC. Champs : IdP URL, Entity ID, Certificate, Attribute mapping. Test connexion. Toggle Activer/Désactiver. Forcer SSO |
| **/enterprise/audit** | Filtres (période, utilisateur, type action, équipe). Tableau (date, utilisateur, action, ressource, IP). Export CSV/PDF |

**Boutons clés** :

| Bouton | Action |
|---|---|
| Créer une équipe Enterprise | POST /api/enterprise/teams |
| Configurer SSO | PUT /api/enterprise/sso |
| Tester connexion SSO | POST /api/enterprise/sso/test |
| Exporter audit | GET /api/enterprise/audit/export |

### 1.6 Espace Utilisateur (Settings)

**Audience** : Tout utilisateur connecté

**Routes** : `/settings` , `/billing` , `/analytics` , `/notifications`

**Description** : Gestion complète du compte individuel.

**Détail des pages** :

| Page | Contenu |
|---|---|
| **/settings#profile** | Upload avatar (JPG/PNG/WebP max 2MB, recadrage circulaire). Nom complet, pseudo, email (re-vérification), bio (max 160 car.), liens GitHub/Twitter/LinkedIn |
| **/settings#security** | Changement MDP (actuel requis). 2FA : QR code TOTP → vérification → codes secours. Sessions actives (IP, navigateur, localisation, date). Révoquer par session |
| **/settings#notifications** | Toggles par type : Invitations, Commentaires, Déploiements, Quota IA (80%, 100%), Modifications collaborateur, Changements rôle. Options : in-app / email |
| **/settings#appearance** | Thème (Sombre/Clair/Système avec aperçu). Langue (FR/EN/AR/ES/DE). Police éditeur (JetBrains Mono/Fira Code/Cascadia Code). Taille (12-15px slider). Densité (Compacte/Normale/Spacieuse) |
| **/settings#api** | Tableau tokens (nom, portée, expiration, dernière utilisation). Générer (affichage unique). Révoquer |
| **/billing** | Plan actuel (Starter/Pro). Quota tokens. Upgrade. Historique paiements. Méthodes paiement |

### 1.7 Espace Administrateur

**Audience** : Super Admin, Admin

**Routes** : `/admin` , `/admin/users` , `/admin/organizations` , `/admin/logs` , `/admin/plans` , `/admin/config`

**Description** : Supervision globale de la plateforme.

**Détail des pages** :

| Page | Contenu |
|---|---|
| **/admin** | KPIs (utilisateurs/inscrits ce mois, organisations, MRR, tokens, uptime). Graphiques (inscriptions, revenus, usage IA). Alertes. Liens rapides |
| **/admin/users** | Recherche (email, nom, ID). Filtres (Tous/Actifs/Suspendus/Supprimés/Plan). Tableau (avatar, nom, email, plan, date, dernière connexion, statut). Panneau latéral au clic. Actions : Voir, Modifier plan, Suspendre (modale+raison), Réactiver, Reset MDP, Supprimer |
| **/admin/organizations** | Tableau (nom, owner, équipes, membres, plan, revenus, création, statut). Panneau détail. Actions : Suspendre, Modifier plan, Voir équipes |
| **/admin/logs** | Filtres (Info/Warning/Error/Critical, auth/api/ai/deploy, période). Tableau coloré. Panneau détail. Export CSV |
| **/admin/plans** | Plans (prix mensuel/annuel, quotas tokens/projets/membres, features). Formulaire édition. Historique modifications. Désactiver |
| **/admin/config** (Super Admin only) | Provider IA (GPT-4o/Claude 3.5/Gemini Pro + clés). Rate limits. Mode maintenance (toggle + message). Bannière globale. Politique MDP. Durée session. 2FA obligatoire. SMTP |

---

## 2 — Navigation & Routes

**18 routes principales** documentées avec objectif, éléments affichés, boutons, messages et redirections.

### 2.1 Page d'accueil — /

**Objectif** : Présenter WormGod.ai, convaincre le visiteur de s'inscrire, mettre en avant les fonctionnalités clés et les offres tarifaires.

**Éléments affichés** : Hero + CTA, démo animée, fonctionnalités, témoignages, plans (Free/Pro/Enterprise), FAQ, footer.

**Boutons** : "Commencer gratuitement" → /register, "Se connecter" → /login, "Voir la démo" (modale vidéo), "Choisir ce plan" → /register?plan=...

**Messages** : Offre limitée : 3 mois Pro offerts pour toute inscription avant le 31/07.

**Redirections** : /register, /login, /pricing

### 2.2 Connexion — /login

**Objectif** : Authentifier un utilisateur existant.

**Éléments affichés** : Logo, email + MDP, lien MDP oublié, lien inscription, SSO (Google, GitHub).

**Messages** : "Email ou mot de passe incorrect", "Compte désactivé", "Connexion réussie".

**Redirections** : /dashboard, /forgot-password, /register

### 2.3 Inscription — /register

**Objectif** : Créer un nouveau compte.

**Éléments affichés** : Logo, formulaire (nom, email, MDP, confirmation), CGU, code invitation.

**Messages** : "Cet email est déjà utilisé", "Mot de passe ≥ 8 caractères", "Compte créé avec succès !".

**Redirections** : /onboarding, /login

### 2.4 Mot de passe oublié — /forgot-password

**Objectif** : Réinitialiser le MDP par email.

**Éléments affichés** : Champ email, instruction.

**Messages** : Message identique (anti-énumération), "Adresse email invalide".

**Redirections** : /login, /reset-password

### 2.5 Réinitialisation MDP — /reset-password?token=...

**Objectif** : Définir un nouveau mot de passe.

**Éléments affichés** : Nouveau MDP + force + confirmation.

**Messages** : "Le lien a expiré", "Mot de passe mis à jour".

**Redirections** : /login

### 2.6 Onboarding — /onboarding

**Objectif** : Guider le nouvel utilisateur (Profil → Préférences → Projet → Tour).

**Boutons** : Continuer, Passer, Terminer → /dashboard.

### 2.7 Tableau de bord — /dashboard

**Objectif** : Vue centrale de l'activité.

**Boutons** : "Nouveau projet" (modale), "Voir tout" → /projects, "Mettre à niveau" → /billing.

### 2.8 Liste des projets — /projects

**Objectif** : Afficher tous les projets (filtrage, tri, recherche).

**Boutons** : "Nouveau projet", "Ouvrir" → /projects/:id/editor, "Archiver", "Supprimer".

### 2.9 Éditeur de code IA — /projects/:id/editor

**Objectif** : Interface principale (arborescence + Monaco + chat IA + terminal).

**Boutons** : "Envoyer" (prompt IA), "Appliquer", "Refuser", "Sauvegarder", "Déployer", "Prévisualiser".

**Modales** : Déploiement, Partager, Raccourcis clavier, Paramètres éditeur.

### 2.10 Prévisualisation — /projects/:id/preview

**Objectif** : Rendu en direct (iframe sandbox, responsive).

**Boutons** : "Retour à l'éditeur", "Partager l'aperçu" (lien HTTPS 7 jours).

### 2.11 Paramètres utilisateur — /settings

**Objectif** : Profil, sécurité, préférences.

**Messages** : "Profil mis à jour avec succès", "Mot de passe actuel incorrect".

### 2.12 Gestion d'équipe — /team/:id

**Objectif** : Membres, rôles, projets d'équipe.

**Boutons** : "Inviter un membre", "Modifier le rôle" (dropdown), "Retirer" (modale).

### 2.13 Invitations — /invitations

**Objectif** : Gérer invitations reçues et envoyées.

**Boutons** : "Accepter" → /team/:id, "Refuser", "Annuler".

### 2.14 Rôles et permissions — /team/:id/roles

**Objectif** : Configurer les permissions par rôle.

**Bouton** : "Sauvegarder les permissions".

### 2.15 Espace entreprise — /enterprise

**Objectif** : Organisation (équipes, facturation, SSO, conformité).

**Boutons** : "Créer une équipe", "Configurer SSO", "Télécharger audit".

### 2.16 Facturation — /billing

**Objectif** : Abonnement, factures, paiement.

**Boutons** : "Mettre à niveau", "Annuler l'abonnement", "Télécharger" (PDF).

### 2.17 Statistiques — /analytics

**Objectif** : Tableau de bord analytique.

**Boutons** : "Exporter CSV", "Période personnalisée" (date picker).

### 2.18 Administration globale — /admin

**Objectif** : Supervision (utilisateurs, organisations, logs, plans, config).

**Boutons** : "Suspendre", "Voir les logs" → /admin/logs, "Gérer les plans" → /admin/plans.

---

## 3 — Fonctionnalités principales

**17 fonctionnalités clés** détaillées avec spécifications techniques.

### 3.1 Création de projet

**Description** : Créer un projet depuis zéro, un template ou un import. L'IA analyse et propose une architecture.

**Spécifications** :
- Modal : Nom (requis, max 80 car.), Description (optionnel), Framework (React 18, Vue 3, Next.js 14, Node.js 20, Python FastAPI, SvelteKit, Remix, Astro)
- Templates : Vide, Starter, Full-stack, API REST, Dashboard (avec aperçu + dépendances)
- Visibilité : Privé / Équipe / Public (lecture seule)
- Intégrations initiales : Supabase (DB+Auth), Vercel, GitHub
- IA génère structure initiale automatiquement
- Quota : Starter max 3 projets, message d'upgrade si dépassé
- Redirection : /projects/:id/editor

### 3.2 Import de projet

**Description** : Importer depuis GitHub, GitLab ou archive ZIP.

**Spécifications** :
- GitHub : OAuth, liste dépôts, sélection branche
- GitLab : même flux OAuth
- ZIP : drag & drop, max 50 MB
- URL dépôt public Git (clonage direct)
- Analyse post-import : framework, dépendances, structure
- IA propose configuration automatique (variables d'env, scripts)
- Rapport d'erreurs (fichiers manquants/corrompus)

### 3.3 Génération de code par IA

**Description** : Générer, modifier et déboguer du code via prompt en langage naturel.

**Spécifications** :
- **Contexte** : fichiers ouverts, historique, framework détecté, erreurs terminal
- **Types** : composants UI, pages, hooks, APIs REST, schémas DB, migrations SQL, utilitaires, tests
- **Diff coloré** : ajout vert (#00ff88/10%), suppression rouge (#ff4444/10%), modification bleu (#4488ff/10%)
- **Actions** : Appliquer tout / Hunk par hunk / Refuser / Modifier
- **Multi-fichiers** : jusqu'à 20 fichiers simultanément
- **Streaming** : tokens progressifs en temps réel
- **Modes spécialisés** : React Expert, CSS Wizard, SQL Generator, Test Writer (/mode)
- **Raccourcis** : /fix, /explain, /optimize, /document
- **Quota** : tokens utilisés/disponibles affichés dans la barre du chat

### 3.4 Éditeur de code Monaco

**Description** : Éditeur professionnel (moteur VS Code).

**Spécifications** :
- 50+ langages (JS, TS, TSX, JSX, CSS, SCSS, HTML, JSON, YAML, Python, SQL, Markdown...)
- IntelliSense : autocomplétion, signatures, documentation inline
- Arborescence cliquable, drag & drop, menu contextuel
- Onglets multiples avec indicateur non sauvegardé (point orange)
- Recherche/remplacement global (Cmd/Ctrl+Shift+F) avec regex
- Minimap optionnelle (80px, toggle)
- Split view horizontal/vertical
- Bracket matching, indent guides, fold/unfold
- Barre de statut : fichier, langage, curseur (ligne:col), indentation, UTF-8
- Raccourcis VS Code

### 3.5 Terminal intégré

**Description** : Terminal dans l'éditeur (scripts + logs).

**Spécifications** :
- Onglet "Terminal" dans barre inférieure
- npm/yarn/pnpm : dev, build, test...
- Coloration outputs (rouge/warnings/vert)
- Historique commandes (flèches haut/bas)
- Multiples onglets simultanés
- Build en temps réel avec bouton d'arrêt
- Logs application centralisés (console.log)

### 3.6 Prévisualisation live

**Description** : Rendu temps réel (sandbox, hot-reload).

**Spécifications** :
- Iframe sandbox, rechargement automatique
- Hot Module Replacement (HMR)
- Responsive : Mobile 375px / Tablette 768px / Desktop 1280px (animation)
- Barre d'URL interne
- Boutons : Recharger, Ouvrir nouvel onglet
- Indicateur build ("Compilation en cours…")
- Erreur build lisible + lien logs
- Partager : lien HTTPS public 7 jours (copie auto)

### 3.7 Déploiement en un clic

**Description** : Déployer sur Vercel, Netlify, Supabase Edge.

**Spécifications** :
- Plateformes : Vercel (frontend/fullstack), Netlify (frontend/fonctions), Supabase Edge Functions
- Panneau : plateforme, branche, variables d'env, domaine
- Logs streaming
- URL finale + boutons Ouvrir/Copier
- Historique (date, durée, statut)
- Rollback un clic
- Variables d'env par déploiement (sensibles masquées)

### 3.8 Gestion des fichiers

**Description** : Arborescence complète.

**Spécifications** :
- Expand/collapse, icônes par type
- Création inline (+ → nom → Enter)
- Renommage inline (double-clic ou F2)
- Suppression (Delete → modale)
- Drag & drop
- Upload (OS drag & drop ou sélecteur)
- Prévisualisation (PNG, JPG, SVG, WebP, JSON, Markdown)
- Point orange non sauvegardé
- Recherche arborescence (Cmd+P)

### 3.9 Collaboration temps réel

**Description** : Travailler simultanément.

**Spécifications** :
- Avatars présence dans barre supérieure
- Couleur unique par collaborateur (persistée)
- Curseurs colorés dans l'éditeur
- Nom au-dessus du curseur
- Notification discrète (ouverture/modification fichier)
- Historique modifications (auteur + timestamp)
- Résolution conflits assistée par IA

### 3.10 Historique des conversations IA

**Description** : Tous les échanges IA par projet.

**Spécifications** :
- Sessions paginées (date, prompts, tokens, durée)
- Détail : messages alternés + diff
- Recherche full-text
- "Réutiliser ce prompt" (copie dans chat actif)
- Statistiques : total tokens, prompt le plus utilisé, distribution temporelle
- Export Markdown, Export JSON

### 3.11 Partage de projet

**Description** : Partager avec utilisateurs ou lien public.

**Spécifications** :
- Modal "Partager" (éditeur ou paramètres)
- Invitation email + rôle (Owner/Editor/Viewer) + message optionnel
- Liste membres (modifier rôle, révoquer)
- Lien lecture seule (auto-Viewer)
- Lien preview public HTTPS (7 jours)
- Révocation instantanée
- Journal des accès (qui, quand)

### 3.12 Centre de notifications

**Description** : Notifications in-app et email.

**Spécifications** :
- Badge rouge (max "99+") sur icône Bell
- Panneau slide-over (non lues en tête)
- Événements : invitation, commentaire, déploiement, quota IA (80%, 100%), modification, changement rôle
- Clic → redirection
- "Tout marquer comme lu" + suppression individuelle
- Page /notifications (historique paginé, filtres par type)
- Préférences par type (email/in-app/les deux/aucun)

### 3.13 Recherche globale

**Description** : Barre omnisciente (Cmd/Ctrl+K).

**Spécifications** :
- Palette de commande (style VS Code/Linear)
- Recherche : Projets, Membres, Équipes, Fichiers, Historique IA, Actions rapides
- Résultats groupés (icône + description)
- Navigation clavier (flèches, Enter, Escape)
- Recherche code : Cmd/Ctrl+Shift+F (regex + extension)
- Historique 10 dernières recherches

### 3.14 Tableau de bord analytique

**Description** : Statistiques personnelles et d'équipe.

**Spécifications** :
- Période : 7j / 30j / 90j / personnalisé
- Graphique tokens IA (courbe lissée)
- Graphique projets (barres)
- Tableau projets les plus actifs
- Statistiques déploiement (total, succès, temps build)
- Onglet "Équipe" pour managers (contributions par membre)
- Barre quota mensuel (utilisés/disponibles + date saturation estimée)
- Export CSV

### 3.15 Paramètres du compte

**Description** : Profil, sécurité, préférences.

**Spécifications** :
- **Profil** : Avatar (JPG/PNG/WebP max 2MB, recadrage circulaire), Nom complet, Pseudo, Email (re-vérification), Bio (max 160 car.), Liens sociaux
- **Sécurité** : Changement MDP (vérification actuel obligatoire), 2FA (QR code TOTP + codes secours), Sessions actives (géolocalisation, révocation)
- **Notifications** : Toggles par type
- **Apparence** : Thème (Sombre/Clair/Système), Langue (FR/EN/AR/ES/DE), Police (JetBrains Mono/Fira Code/Cascadia Code), Taille police (12-15px slider), Densité (Compacte/Normale/Spacieuse)
- **Clés API** : Liste tokens (nom, portée, expiration, dernière utilisation), Génération (affichage unique), Révocation
- **Danger Zone** : Suppression compte en 2 étapes (MDP + "SUPPRIMER")

### 3.16 Facturation et plans

**Description** : Abonnement, paiements, historique.

**Spécifications** :
- Plan actuel (limites : tokens/mois, projets max, membres max)
- Comparatif 3 plans (toggle mensuel/annuel, réduction annuelle)
- Historique factures (date, montant, statut Payé/En retard, PDF)
- Méthodes paiement (derniers 4 chiffres, expiration, badge "Principale")
- Ajout carte (Stripe Elements, PCI DSS)
- Annulation (sondage sortie → confirmation → fin période)
- Enterprise : sièges (actifs/total), répartition tokens

### 3.17 Clés API personnelles

**Description** : Tokens d'accès (scripts, CI/CD).

**Spécifications** :
- Page : /settings > "Clés API"
- Token : nom descriptif, portée (lecture seule/lecture-écriture/déploiement), expiration optionnelle
- Affichage unique ("Copiez-le maintenant, il ne sera plus visible")
- Bouton Copier
- Liste : nom, portée, création, expiration, dernière utilisation, Révoquer
- Révocation immédiate (requêtes en cours rejetées)

---

## 4 — Système de rôles (7 niveaux)

Hiérarchie complète du Viewer (niveau 1) au Super Admin (niveau 7).

### 4.0 Synthèse des rôles

| Niveau | Rôle | Couleur | Accès |
|--------|------|---------|-------|
| 7 | Super Admin | Violet | Illimité |
| 6 | Admin | Orange | /admin (sauf config/plans) |
| 5 | Enterprise Owner | Ambre | /enterprise complet |
| 4 | Team Owner | Émeraude | /teams/:id complet |
| 3 | Team Manager | Cyan | Équipe (gestion limitée) |
| 2 | Developer | Bleu | Éditeur IA, projets personnels |
| 1 | Viewer | Slate | Lecture seule |

### 4.1 Super Admin — Niveau 7

**Description** : Accès absolu et illimité. Modifie la configuration système, les plans tarifaires, suspend tout compte.

**Responsabilités** (8) :
1. Superviser tous les comptes, organisations et équipes
2. Configurer plans, quotas et limites
3. Gérer incidents de sécurité et violations
4. Accéder aux logs système et métriques d'infrastructure
5. Modifier, suspendre ou supprimer tout compte
6. Activer/désactiver le mode maintenance
7. Configurer paramètres globaux (IA, SMTP, sécurité, sessions)
8. Envoyer notifications/bannières globales

**Permissions** (10) :
- Toutes les routes, y compris /admin/config
- Lecture/écriture tous les projets
- CRUD plans tarifaires
- SSO global + politiques sécurité
- Export toutes données (utilisateurs, projets, logs)
- Suspension/suppression définitive
- Modification tout rôle
- Audit logs
- Mode maintenance
- Gestion clés API plateforme

**Actions interdites** : Aucune.

### 4.2 Admin — Niveau 6

**Description** : Droits étendus (support, modération). Pas d'accès aux paramètres système.

**Responsabilités** (6) : Gestion utilisateurs, modération, stats globales, organisations Enterprise, notifications ciblées, logs d'audit.

**Permissions** (8) : /admin sauf config/plans, gestion utilisateurs, reset MDP, audit logs, organisations, notifications globales, stats globales, lecture projets (modération).

**Actions interdites** (6) : Modifier plans/quotas, /admin/config, suppression sans validation, SSO global, code source (hors modération), modifier son rôle.

### 4.3 Enterprise Owner — Niveau 5

**Description** : Propriétaire d'organisation Enterprise. Facturation, équipes, SSO, sécurité.

**Responsabilités** (7) : Facturation, création/suppression équipes, SSO (SAML/OIDC), politiques sécurité, stats consolidées, audit log, sièges/tokens.

**Permissions** (9) : /enterprise complet, facturation, équipes CRUD, Team Owner assignation, SSO config, audit log, sécurité, invitations org, transfert propriété.

**Actions interdites** (5) : Autres organisations, plans globaux, /admin, promotion Admin, config système.

### 4.4 Team Owner — Niveau 4

**Description** : Propriétaire d'équipe. Membres, rôles, projets, intégrations.

**Responsabilités** (6) : Gestion membres, matrice permissions, projets CRUD, intégrations (GitHub, Vercel, Slack), invitations (jusqu'à Manager), dissolution.

**Permissions** (9) : /teams/:id complet, invitation/retrait, rôles, projets équipe, paramètres, déploiement, matrice perms, stats, transfert propriété.

**Actions interdites** (5) : Autres équipes, facturation Enterprise, promotion au-delà, /admin, config globale.

### 4.5 Team Manager — Niveau 3

**Description** : Gestionnaire d'équipe. Coordination, invitations (Developer/Viewer), projets.

**Responsabilités** (6) : Coordination, invitations, création/assignation projets, suivi activité, gestion membres (sauf Team Owner), déploiement.

**Permissions** (7) : Invitation Developer/Viewer, projets équipe, rôles Developer/Viewer, stats équipe, déploiement, éditeur IA, annulation invitations.

**Actions interdites** (7) : Retirer Team Owner/Manager, paramètres globaux, facturation, dissolution, promotion, matrice perms, /admin.

### 4.6 Developer — Niveau 2

**Description** : Développeur standard. Projets personnels, IA, déploiement.

**Responsabilités** (6) : Projets personnels (quota), chat IA, collaboration, déploiement, clés API, préférences.

**Permissions** (7) : Création projets (3 Starter, illimité Pro/Enterprise), éditeur IA (quota), modification projets partagés (si Editor/Owner), déploiement, export, stats personnelles, 2FA, participation équipes.

**Actions interdites** (7) : Projets non partagés, paramètres équipe, invitations, facturation org, stats équipe, /admin, matrice perms.

### 4.7 Viewer — Niveau 1

**Description** : Lecture seule. Clients, jury, partenaires non-techniques.

**Responsabilités** (4) : Consultation projets partagés, prévisualisations, commentaires (si activé), téléchargement exports.

**Permissions** (5) : Lecture code source, prévisualisation, commentaires, téléchargement exports, profil/notifications.

**Actions interdites** (8) : Modifier code, chat IA, déploiement, invitations, paramètres, projets non partagés, création projets, stats/logs.

---

## 5 — Rôles de partage de projet

3 rôles appliqués **par projet**, indépendamment du rôle système.

### 5.1 Project Owner

**Label** : Propriétaire du projet

**Description** : Contrôle total. Créateur ou responsable principal.

| Lecture | Écriture | Modification | Suppression | Invitation | Déploiement | Paramètres | Transfert |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

**Permissions** (10) : Lecture/écriture/modification fichiers, chat IA illimité, inviter/définir rôles, modifier paramètres (nom, visibilité, intégrations, variables d'env), déployer, archiver/supprimer, transférer propriété, gérer intégrations (GitHub/Vercel/Netlify), gérer liens publics.

**Interdictions** : Aucune.

**Cas d'usage** : Développeur créant son projet. Team Owner créant un projet d'équipe.

### 5.2 Project Editor

**Label** : Éditeur du projet

**Description** : Collaboration active (lecture + écriture). Peut coder et déployer.

| Lecture | Écriture | Modification | Suppression | Invitation | Déploiement | Paramètres | Transfert |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| ✓ | ✓ | ✓ | ✗ | ✗ | ✓ | ✗ | ✗ |

**Permissions** (7) : Lecture/écriture/modification fichiers, CRUD fichiers, chat IA (quota partagé), sauvegarde/déploiement, historique IA, paramètres (lecture).

**Interdictions** (6) : Inviter/modifier rôles, supprimer/archiver, modifier paramètres, transfert, variables d'env, intégrations.

**Cas d'usage** : Développeur collaborant sur projet d'équipe. Sous-traitant contributeur.

### 5.3 Project Viewer

**Label** : Lecteur du projet

**Description** : Accès lecture seule. Idéal pour clients, jurys, partenaires.

| Lecture | Écriture | Modification | Suppression | Invitation | Déploiement | Paramètres | Transfert |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |

**Permissions** (5) : Lecture code source, prévisualisation, historique activité, commentaires (si activé), téléchargement exports.

**Interdictions** (6) : Modifier/créer/supprimer fichiers, chat IA, déploiement, invitations/accès, paramètres, variables d'env sensibles.

**Cas d'usage** : Client suivant l'avancement. Membre du jury de soutenance. Responsable non-technique.

---

## 6 — Matrice des permissions

**42 actions** organisées en 5 catégories, pour 7 rôles système.

**Légende** : SA = Super Admin | A = Admin | EO = Enterprise Owner | TO = Team Owner | TM = Team Manager | D = Developer | V = Viewer

### 6.1 Projets (14 actions)

| Action | SA | A | EO | TO | TM | D | V |
|---|---|---|---|---|---|---|---|
| Créer un projet personnel | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ |
| Créer un projet d'équipe | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ |
| Modifier le code (éditeur) | ✓ | ✗ | ✓ | ✓ | ✓ | ✓ | ✗ |
| Utiliser le chat IA | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ |
| Prévisualiser un projet | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Déployer un projet | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ |
| Archiver un projet | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ |
| Supprimer un projet | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ |
| Dupliquer un projet | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ |
| Exporter le code source | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ |
| Partager un projet (inviter) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ |
| Voir l'historique IA | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ |
| Gérer variables d'environnement | ✓ | ✗ | ✓ | ✓ | ✗ | ✗ | ✗ |
| Connecter une intégration | ✓ | ✗ | ✓ | ✓ | ✗ | ✗ | ✗ |

### 6.2 Équipes (11 actions)

| Action | SA | A | EO | TO | TM | D | V |
|---|---|---|---|---|---|---|---|
| Créer une équipe | ✓ | ✓ | ✓ | ✗ | ✗ | ✓ | ✗ |
| Inviter un membre (Developer) | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ |
| Inviter un membre (Team Manager) | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ |
| Inviter un membre (Team Owner) | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ |
| Retirer un membre | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ |
| Modifier le rôle d'un membre | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ |
| Voir les membres de l'équipe | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ |
| Modifier paramètres équipe | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ |
| Personnaliser matrice permissions | ✓ | ✗ | ✓ | ✓ | ✗ | ✗ | ✗ |
| Dissoudre une équipe | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ |
| Transférer propriété équipe | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ |

### 6.3 Organisation (5 actions)

| Action | SA | A | EO | TO | TM | D | V |
|---|---|---|---|---|---|---|---|
| Accéder espace Enterprise | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ |
| Gérer la facturation | ✓ | ✗ | ✓ | ✗ | ✗ | ✗ | ✗ |
| Configurer le SSO | ✓ | ✗ | ✓ | ✗ | ✗ | ✗ | ✗ |
| Consulter audit log organisation | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ |
| Créer équipes Enterprise | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ |

### 6.4 Administration (7 actions)

| Action | SA | A | EO | TO | TM | D | V |
|---|---|---|---|---|---|---|---|
| Accéder panel /admin | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ |
| Gérer tous les utilisateurs | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ |
| Modifier plans tarifaires | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| Configurer paramètres système | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| Activer mode maintenance | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ | ✗ |
| Consulter logs système | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ |
| Suspendre un compte | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ |

### 6.5 Compte personnel (5 actions)

| Action | SA | A | EO | TO | TM | D | V |
|---|---|---|---|---|---|---|---|
| Modifier son profil | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Activer le 2FA | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Générer des clés API | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ |
| Consulter ses statistiques | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ |
| Supprimer son compte | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

---

## 7 — Composants UI

**15 composants principaux** avec spécifications précises (couleurs, dimensions, animations, états).

### 7.1 Header global

**Barre de navigation supérieure** (persistante, pages authentifiées)

| Propriété | Valeur |
|---|---|
| Hauteur | 56px |
| Fond | `bg-slate-950` |
| Bordure inférieure | `border-b border-slate-800` |
| Logo gauche | SVG 28px + texte 16px font-bold → /dashboard |
| Recherche centre | 400px max, `bg-slate-800`, `border-slate-700`, border-radius 8px, placeholder `text-slate-500`, Cmd+K |
| Droite | Bell 20px + badge rouge 10px / HelpCircle 20px / Avatar 32px |
| Gap icônes | 8px |
| Z-index | 30 |

### 7.2 Sidebar principale

**Menu latéral gauche**

| Propriété | Valeur |
|---|---|
| Largeur expandée | 240px |
| Largeur réduite | 64px (icônes) |
| Transition | 200ms ease-in-out |
| Fond | `bg-slate-900` |
| Bordure droite | `border-r border-slate-800` |
| Items | icône 16px + label 13px, px-3 py-2.5, border-radius 8px |
| Inactif | `text-slate-400`, hover `text-slate-200 bg-slate-800/60` |
| Actif | `text-white bg-violet-700/20 border-violet-700/40`, trait gauche 2px violet |
| Bas | Avatar + nom + version, `text-slate-600 text-xs` |
| Mobile | Hamburger (z-50) + overlay black/60 + slide-in |

### 7.3 Bouton Primaire

**Enregistrer, Créer, Déployer, Confirmer**

| Propriété | Valeur |
|---|---|
| Fond | `bg-violet-700` (#6B21A8) |
| Hover | `bg-violet-600` (#7C3AED) |
| Active | `bg-violet-800` (#5B21B6) |
| Texte | `text-white font-medium text-sm` |
| Padding | px-4 py-2 / Large : px-6 py-3 |
| Border-radius | 8px |
| Icône optionnelle | 16px, gauche, gap-2 |
| Disabled | `opacity-50 cursor-not-allowed` |
| Loading | Spinner 16px |
| Focus ring | `ring-2 ring-violet-500 ring-offset-2 ring-offset-slate-950` |

### 7.4 Bouton Secondaire

**Annuler, Voir plus, Export**

| Propriété | Valeur |
|---|---|
| Fond | Transparent |
| Bordure | `border border-slate-600` |
| Hover | `bg-slate-800 border-slate-500` |
| Ghost | `text-slate-400 hover:text-slate-200 hover:bg-slate-800/60` |
| Danger | `border-red-800 text-red-400 hover:bg-red-900/20 hover:border-red-600` |

### 7.5 Input

**Texte, email, password, search**

| Propriété | Valeur |
|---|---|
| Label | `text-slate-300 text-xs font-medium mb-1` |
| Fond | `bg-slate-800` |
| Bordure | `border border-slate-700` |
| Focus | `border-violet-500 ring-1 ring-violet-500/30` |
| Padding | px-3 py-2 (~38px) |
| Border-radius | 8px |
| Erreur | `border-red-500` + message `text-red-400 text-xs mt-1` |
| Succès | `border-emerald-500` + message `text-emerald-400 text-xs mt-1` |
| Hint | `text-slate-500 text-xs mt-1` |
| Disabled | `opacity-50 bg-slate-900 cursor-not-allowed` |

### 7.6 Select / Dropdown

| Propriété | Valeur |
|---|---|
| Menu | `bg-slate-800`, `border-slate-700`, border-radius 8px, `shadow-lg shadow-black/40` |
| Options | px-3 py-2 text-sm, hover `bg-slate-700 text-white` |
| Sélectionné | `text-white bg-violet-700/20` + Check |
| Animation | fade-in + translateY(-4px→0) 120ms |
| Z-index | 20 |

### 7.7 Modal

| Propriété | Valeur |
|---|---|
| Overlay | `bg-black/60 backdrop-blur-sm`, z-index 50 |
| Fenêtre | `bg-slate-900`, `border-slate-700/50`, border-radius 16px, `shadow-2xl` |
| Largeurs | sm 400px / md 520px / lg 680px, max-h 90vh |
| Animation | Opacity 0→1 + scale 95%→100% (150ms out / 100ms in) |
| Fermeture | Overlay, Escape, X (désactivé pour confirmation critique) |

### 7.8 Toast / Notification

| Propriété | Valeur |
|---|---|
| Position | bottom-4 right-4, z-index 60, 320px max |
| Durée | 4s (6s au survol) |
| Succès | `bg-emerald-900/90 border-emerald-700/50` + CheckCircle |
| Erreur | `bg-red-900/90 border-red-700/50` + XCircle |
| Warning | `bg-amber-900/90 border-amber-700/50` + AlertTriangle |
| Info | `bg-blue-900/90 border-blue-700/50` + Info |
| Border-radius | 12px |
| Stacking | 3 toasts max |
| Animation | slide-in droite + fade-in 200ms |

### 7.9 Badge

| Propriété | Valeur |
|---|---|
| Forme | Pill (border-radius 9999px), px-2 py-0.5 |
| Texte | 11px, font-medium |
| Actif/Déployé | `bg-emerald-900/50 text-emerald-300 border-emerald-700/40` |
| Archivé | `bg-slate-700/50 text-slate-400 border-slate-600/40` |
| En attente | `bg-amber-900/50 text-amber-300 border-amber-700/40` |
| Erreur | `bg-red-900/50 text-red-300 border-red-700/40` |
| Info/Nouveau | `bg-blue-900/50 text-blue-300 border-blue-700/40` |
| Rôles | Couleurs par hiérarchie (violet=Super Admin, orange=Admin...) |

### 7.10 Table de données

| Propriété | Valeur |
|---|---|
| En-tête | `bg-slate-900`, `text-slate-500 text-xs uppercase tracking-widest`, px-4 py-3 |
| Tri | ChevronUp/Down 12px, violet-400 actif |
| Lignes | `bg-slate-900/40`, hover `bg-slate-800/40` |
| Pagination | Précédent/Suivant + pages, "X–Y sur Z résultats" |
| État vide | Illustration + "Aucun résultat" + CTA |
| Chargement | Skeleton shimmer |

### 7.11 Carte de projet

| Propriété | Valeur |
|---|---|
| Fond | `bg-slate-900 border-slate-800`, border-radius 12px |
| Hover | `border-slate-600`, translateY(-2px), `shadow-lg` |
| Aperçu | 120px, dégradé/screenshot |
| Nom | `text-white font-semibold text-sm`, ellipsis |
| Framework badge | 11px, couleur par framework |
| Date | Relative ("il y a X heures") |
| Avatars | 20px, overlap -6px, max 3 + "+N" |
| Menu | (···) top-right au hover |
| Dropdown | Ouvrir, Paramètres, Partager, Dupliquer, Archiver, Supprimer |

### 7.12 Éditeur de code (Monaco)

| Propriété | Valeur |
|---|---|
| Fond | `#0f1117` |
| Police | JetBrains Mono 13px, line-height 20px |
| Ligne courante | `bg-slate-800/40` |
| Keywords | `#C792EA` (violet clair) |
| Strings | `#C3E88D` (vert) |
| Numbers | `#F78C6C` (orange) |
| Functions | `#82AAFF` (bleu) |
| Comments | `#546E7A` (gris bleuté) |
| Operators | `#89DDFF` (cyan) |
| Diff ajout | `rgba(0,255,136,0.08)` + bordure 2px `#00ff88` |
| Diff suppression | `rgba(255,68,68,0.08)` + bordure 2px `#ff4444` + barré |
| Diff modification | `rgba(68,136,255,0.08)` + bordure 2px `#4488ff` |
| Minimap | Activée, 80px, masquable |
| Barre onglets | `bg-slate-900`, actif `bg-slate-800 text-white` |
| Barre statut | `bg-slate-900 border-t border-slate-800`, `text-slate-500 text-xs` |

### 7.13 Chat IA

| Propriété | Valeur |
|---|---|
| Largeur | 360px (redimensionnable) |
| Fond | `bg-slate-900 border-l border-slate-800` |
| Message User | `bg-violet-900/25 border-violet-700/30`, border-radius 12px, droite |
| Message IA | `bg-slate-800/60`, border-radius 12px, gauche |
| Code blocks | `bg-slate-950`, font-mono text-xs, bouton Copier |
| Typing indicator | 3 points animés |
| Input | `bg-slate-800 border-slate-700`, border-radius 12px, multi-lignes |
| Send | `bg-violet-700`, rounded-lg, Cmd+Enter |
| Token counter | Sous input |

### 7.14 Stepper d'onboarding

| Propriété | Valeur |
|---|---|
| Barre progression | 4px, `bg-slate-800`, remplissage `bg-violet-600`, 300ms |
| Étapes | Cercles 32px : actif (violet), fait (violet+Check), à venir (slate) |
| Connecteur | 1px `bg-slate-700` / fait `bg-violet-700` |
| Label | `text-slate-400 text-xs`, actif `text-white` |
| Contenu | Centré, max 480px, py-12 |
| Boutons | Retour (gauche) / Passer (centre) / Continuer (droite) |

### 7.15 Indicateur de quota IA

| Propriété | Valeur |
|---|---|
| Barre | 6px, `bg-slate-800` |
| < 70% | `bg-violet-600` |
| 70–89% | `bg-amber-500` |
| ≥ 90% | `bg-red-500` + pulse |
| Texte | "X,XXX / Y,000 tokens utilisés ce mois" |
| Upgrade | Si > 80% et non Enterprise |
| Tooltip | "Renouvellement le JJ/MM/AAAA" |

---

## 8 — Charte graphique

Système de design complet.

### 8.1 Palette Primaire (Violet)

| Niveau | Hex | Usage |
|---|---|---|
| 950 | `#2e1065` | Fond profond |
| 900 | `#4a044e` | — |
| 800 | `#6b21a8` | Principale |
| 700 | `#7c3aed` | Boutons primaires |
| 600 | `#9333ea` | Hover |
| 500 | `#a855f7` | Focus ring |
| 400 | `#c084fc` | Accents |
| 300 | `#d8b4fe` | Texte accentué |

### 8.2 Palette Neutre (Slate)

| Niveau | Hex | Usage |
|---|---|---|
| 950 | `#020617` | Fond global |
| 900 | `#0f172a` | Panneaux |
| 800 | `#1e293b` | Cards |
| 700 | `#334155` | Bordures |
| 600 | `#475569` | Icônes inactives |
| 400 | `#94a3b8` | Texte secondaire |
| 200 | `#e2e8f0` | Texte clair |
| 50 | `#f8fafc` | Texte sur fond sombre |

### 8.3 Couleurs d'état

| État | Fond | Texte | Bordure |
|---|---|---|---|
| Succès | `#064e3b` | `#6ee7b7` | `#065f46` |
| Erreur | `#450a0a` | `#fca5a5` | `#7f1d1d` |
| Avertissement | `#451a03` | `#fcd34d` | `#78350f` |
| Information | `#0c1a4e` | `#93c5fd` | `#1d4ed8` |

### 8.4 Typographie

| Rôle | Taille | Graisse | Police |
|---|---|---|---|
| Display H1 | 48px / 3rem | 800 | Inter |
| Titre H2 | 32px / 2rem | 700 | Inter |
| Titre H3 | 20px / 1.25rem | 600 | Inter |
| Body large | 16px / 1rem | 400 | Inter |
| Body | 14px / 0.875rem | 400 | Inter |
| Small / label | 12px / 0.75rem | 500 | Inter |
| Code / mono | 13px / 0.8125rem | 400 | JetBrains Mono |

### 8.5 Espacement (base 8px)

| Token | Valeur | Usage |
|---|---|---|
| xs | 4px | Intérieur compact |
| sm | 8px | Padding boutons |
| md | 16px | Padding cards/inputs |
| lg | 24px | Entre sections |
| xl | 32px | Marges layout |
| 2xl | 48px | Grandes sections |
| 3xl | 64px | Hero padding |

### 8.6 Border-radius

| Token | Valeur | Usage |
|---|---|---|
| sm | 4px | Badges, tags |
| md | 8px | Boutons, inputs |
| lg | 12px | Cartes, modals |
| xl | 16px | Panneaux |
| 2xl | 24px | Hero cards |
| full | 9999px | Pills, avatars |

---

## 9 — Parcours utilisateurs

**17 parcours** détaillés en 7 catégories, avec étapes, actions techniques et conditions.

### 9.1 Authentification

#### 9.1.1 Inscription

| # | Étape | Détail | Action |
|---|-------|--------|--------|
| 1 | Page d'accueil | Header : Connexion / Démarrer gratuitement | — |
| 2 | Clic "Démarrer gratuitement" | Bouton primaire violet | → /register |
| 3 | Formulaire | Nom, email, MDP+force, confirmation, CGU, code invitation | — |
| 4 | Soumission | Validation client (email, ≥8 car., identiques, CGU) | POST /auth/register |
| 5 | Compte créé | Toast succès | — |
| 6 | Onboarding | 4 étapes | → /onboarding |
| 7 | Étape 1 : Profil | Avatar optionnel, bio, pseudo | Continuer/Passer |
| 8 | Étape 2 : Préférences | Framework, thème, langue | Continuer/Passer |
| 9 | Étape 3 : Premier projet | Créer ou passer | POST /projects (opt.) |
| 10 | Étape 4 : Tour | Tooltips guidés | Ignorer disponible |
| 11 | Dashboard | Prêt à travailler | → /dashboard |

#### 9.1.2 Connexion

| # | Étape | Détail | Action |
|---|-------|--------|--------|
| 1 | /login | Bouton header ou redirection URL protégée | — |
| 2 | Identifiants | Email + MDP (toggle visibilité) | — |
| 3 | Connexion | Validation client | POST /auth/token |
| 4 | 2FA (si activé) | Code TOTP | Conditionnel |
| 5 | Session créée | JWT stocké, toast | — |
| 6 | Redirection | /dashboard ou URL originale | Router |

#### 9.1.3 Réinitialisation MDP

| # | Étape | Détail | Action |
|---|-------|--------|--------|
| 1 | /forgot-password | Lien sous formulaire login | — |
| 2 | Email | Anti-énumération | — |
| 3 | Email reçu | Token 1h, no-reply@wormgod.ai | POST /auth/forgot-password |
| 4 | Lien cliqué | /reset-password?token=... | Vérification expiration |
| 5 | Nouveau MDP | Force + confirmation | — |
| 6 | Validation | Token vérifié, sessions invalidées | PATCH /auth/user |
| 7 | Redirection | Toast → /login | — |

### 9.2 Projets

#### 9.2.1 Création de projet

| # | Étape | Détail | Action |
|---|-------|--------|--------|
| 1 | Dashboard → Nouveau projet | Bouton primaire haut-droit | — |
| 2 | Modale | Nom, description, framework, template, visibilité | — |
| 3 | Framework | React/Vue/Next.js/Node/Python/SvelteKit/Remix/Astro | Templates mis à jour |
| 4 | Template | Vide/Starter/Full-stack/Dashboard | Visuel + dépendances |
| 5 | Validation | Quota Starter : 3 max | POST /api/projects |
| 6 | Éditeur | Structure initiale | → /projects/:id/editor |
| 7 | IA propose | Message auto dans chat | "Que souhaitez-vous construire ?" |

#### 9.2.2 Génération IA

| # | Étape | Détail | Action |
|---|-------|--------|--------|
| 1 | Chat IA | Panneau droit 360px | — |
| 2 | Prompt | Langage naturel | — |
| 3 | Envoi | Cmd+Enter | POST /api/ai/chat |
| 4 | Streaming | Tokens progressifs | SSE |
| 5 | Diff coloré | Vert/rouge/bleu | Rendu visuel |
| 6 | Inspection | Navigation fichiers affectés | — |
| 7 | Action | Appliquer tout/hunk/refuser | Conditionnel |
| 8 | Code appliqué | Point orange (non sauvegardé) | State éditeur |
| 9 | Sauvegarde | Cmd+S | Toast |

#### 9.2.3 Édition manuelle

| # | Étape | Détail | Action |
|---|-------|--------|--------|
| 1 | Arborescence | Clic dossier/fichier | — |
| 2 | Onglet fichier | Focus si déjà ouvert | — |
| 3 | Édition Monaco | IntelliSense, erreurs inline | — |
| 4 | Nouveau fichier | + → nom → Enter | State local |
| 5 | Sauvegarde | Cmd+S | PATCH /api/projects/:id/files |
| 6 | Erreurs | Terminal onglet "Problèmes" | ESLint + TS |

#### 9.2.4 Prévisualisation

| # | Étape | Détail | Action |
|---|-------|--------|--------|
| 1 | Bouton Prévisualiser | Barre supérieure éditeur | — |
| 2 | Vue | Panneau split ou page dédiée | → /projects/:id/preview |
| 3 | Build | "Compilation en cours…" | Log terminal |
| 4 | Rendu | Iframe sandbox, hot-reload | — |
| 5 | Responsive | 375px / 768px / 1280px | Animation |
| 6 | Navigation | Barre URL interne | — |
| 7 | Partage | Lien HTTPS 7 jours → copié | Toast "Lien copié !" |

#### 9.2.5 Déploiement

| # | Étape | Détail | Action |
|---|-------|--------|--------|
| 1 | Bouton Déployer | Barre supérieure | — |
| 2 | Panneau | Vercel/Netlify/Supabase | OAuth si non connecté |
| 3 | Configuration | Branche, variables d'env, domaine | — |
| 4 | Lancement | "Déployer maintenant" | POST /api/deployments |
| 5 | Logs | Streaming : install → build → upload → DNS | — |
| 6 | Résultat | URL + Ouvrir/Copier | Condition : erreur → log |
| 7 | Historique | Date, durée, statut | → /projects/:id/settings |

### 9.3 Collaboration

#### 9.3.1 Partage de projet

| # | Étape | Détail | Action |
|---|-------|--------|--------|
| 1 | Bouton Partager | Éditeur ou paramètres | — |
| 2 | Modale | Membres actuels + champ email | — |
| 3 | Email | Validation + compte inexistant → invitation | — |
| 4 | Rôle | Owner/Editor/Viewer | Formulaire |
| 5 | Message | 200 car. max | — |
| 6 | Inviter | Email sécurisé | POST /api/projects/:id/invitations |
| 7 | Email reçu | Projet, rôle, message, lien 7 jours | — |
| 8 | Acceptation | → /login ou /register → /invitations | — |
| 9 | Accès | Membre liste, droits selon rôle | → /projects/:id/editor |

#### 9.3.2 Création d'équipe

| # | Étape | Détail | Action |
|---|-------|--------|--------|
| 1 | Sidebar → Équipes | /teams | — |
| 2 | Créer une équipe | Bouton primaire | — |
| 3 | Modale | Nom, logo, description, URL publique | — |
| 4 | Validation | Team Owner auto | POST /api/teams |
| 5 | Dashboard équipe | Vide, CTA inviter/créer | → /teams/:id |

#### 9.3.3 Invitation membre

| # | Étape | Détail | Action |
|---|-------|--------|--------|
| 1 | /teams/:id/members | Inviter un membre | — |
| 2 | Modale | Email, rôle (Developer/Manager), message | — |
| 3 | Envoi | Statut "En attente", expire 7 jours | POST /api/teams/:id/invitations |
| 4 | Email reçu | Équipe, invitant, rôle, bouton | — |
| 5 | Clic lien | → /login ou /register → /invitations | — |
| 6 | Accepter/Refuser | → /teams/:id ou suppression | — |
| 7 | Membre actif | Ligne "En attente" → active | Tableau mis à jour |

#### 9.3.4 Attribution de rôle

| # | Étape | Détail | Action |
|---|-------|--------|--------|
| 1 | Tableau membres | Recherche | — |
| 2 | Badge rôle | Dropdown inline | — |
| 3 | Nouveau rôle | Filtré par niveau connecté | Condition |
| 4 | Confirmation | Toast | PATCH /api/teams/:id/members/:userId |
| 5 | Temps réel | Droits changés immédiatement | — |

### 9.4 Enterprise

#### 9.4.1 Passage Enterprise

| # | Étape | Détail | Action |
|---|-------|--------|--------|
| 1 | Facturation | /billing | — |
| 2 | Enterprise | Comparatif plans | — |
| 3 | Contact | Nom, email, taille, sièges, message | POST /api/contact/enterprise |
| 4 | Suivi | Email confirmation, contact 24h | — |
| 5 | Activation | Super Admin → /admin/users | Condition : Super Admin |
| 6 | Accès | Menu "Entreprise" sidebar | → /enterprise |

### 9.5 Administration

#### 9.5.1 Suspension de compte

| # | Étape | Détail | Action |
|---|-------|--------|--------|
| 1 | /admin | Sidebar → Administration | — |
| 2 | /admin/users | Recherche email/nom/ID | — |
| 3 | Localisation | Filtres statut/plan | — |
| 4 | Clic utilisateur | Panneau latéral (profil, historique, équipes) | Slide-in |
| 5 | Suspendre | Modale + raison | PATCH /api/admin/users/:id |
| 6 | Confirmé | Badge "Suspendu" (rouge), compte désactivé | Email notification |
| 7 | Audit log | Date, Admin, action, cible, IP | → /admin/logs |

### 9.6 Analytique

#### 9.6.1 Statistiques personnelles

| # | Étape | Détail | Action |
|---|-------|--------|--------|
| 1 | Sidebar → Analytique | /analytics | — |
| 2 | Période | 7j/30j/90j/personnalisé | Date picker |
| 3 | KPIs | Tokens, projets, déploiements, temps build | 4 cartes |
| 4 | Graphiques | Courbe tokens, barres projets, tableau actifs | — |
| 5 | Équipe (Manager+) | Contributions, tokens, projets | Condition |
| 6 | Export CSV | Toutes métriques période | GET /api/analytics/export |

#### 9.6.2 Dépassement quota IA

| # | Étape | Détail | Condition |
|---|-------|--------|-----------|
| 1 | 80% : alerte | Notification in-app + email. Bannière orange | 80% quota |
| 2 | 100% : blocage | Chat désactivé, message renouvellement, bouton upgrade | 100% quota |
| 3 | Options | /billing comparatif plans | — |
| 4 | Upgrade Pro | Stripe Elements, confirmation | POST /api/billing/subscribe |
| 5 | Réactivation | Bannière disparue, compteur reset | — |

### 9.7 Sécurité

#### 9.7.1 Changement MDP

| # | Étape | Détail | Action |
|---|-------|--------|--------|
| 1 | Paramètres | Avatar → "Paramètres" ou /settings | — |
| 2 | Onglet Sécurité | Navigation paramètres | — |
| 3 | Formulaire | Actuel + nouveau + force + confirmation | — |
| 4 | Soumission | Validation client, vérification serveur | POST /auth/update-password |
| 5 | Mis à jour | Toast, autres sessions invalidées | Condition : erreur si MDP incorrect |

---

## 10 — Exigences techniques

Stack technique complète en 6 catégories.

### 10.1 Frontend

| Technologie | Rôle |
|---|---|
| React 18 | Framework UI (hooks, Suspense, concurrent) |
| TypeScript | Typage statique |
| Vite | Build tool |
| Tailwind CSS | Styling utilitaire |
| Monaco Editor | Éditeur de code (moteur VS Code) |
| Lucide React | Icônes SVG |

### 10.2 Backend & Base de données

| Technologie | Rôle |
|---|---|
| Supabase | BaaS : PostgreSQL, Auth, Storage, Realtime, Edge Functions |
| PostgreSQL | Base de données relationnelle + RLS |
| Supabase Edge Functions | Serverless Deno (logique backend, appels IA) |
| Supabase Realtime | Websockets collaboration |
| Supabase Storage | Assets, avatars, exports |

### 10.3 Authentification & Sécurité

| Technologie | Rôle |
|---|---|
| Supabase Auth | Email/password + OAuth Google/GitHub |
| Row Level Security (RLS) | Sécurité niveau données PostgreSQL |
| JWT | Tokens accès + rafraîchissement |
| HTTPS / TLS | Communications chiffrées |
| CSRF protection | Anti cross-site |
| 2FA (TOTP) | Double facteur optionnelle |

### 10.4 Intégration IA

| Technologie | Rôle |
|---|---|
| OpenAI GPT-4o / Claude 3.5 | LLM génération code |
| Supabase Edge Functions | Proxy sécurisé (clés non exposées) |
| Streaming responses | SSE pour UX fluide |
| Context window management | Fichiers pertinents → IA |
| Embeddings vectoriels | Pgvector recherche sémantique |

### 10.5 Performance & Déploiement

| Technologie | Rôle |
|---|---|
| Code splitting | Bundle minimal |
| React Query / SWR | Cache + synchronisation |
| CDN (Vercel Edge) | Assets globaux |
| Lighthouse score > 90 | Performance, accessibilité, SEO |
| Preview environments | Déploiements preview par branche |

### 10.6 Accessibilité & Responsive

| Technologie | Rôle |
|---|---|
| WCAG 2.1 AA | Standards accessibilité |
| ARIA labels | Lecteurs d'écran |
| Keyboard navigation | Navigation complète clavier |
| Responsive design | Breakpoints : 375/768/1024/1280/1536px |
| Dark mode natif | Sombre par défaut, clair disponible |

---

## 11 — Fonctionnalités innovantes

**10 fonctionnalités différenciantes** au-delà des standards du marché.

### 11.1 Assistant IA spécialisé par framework

**Tagline** : Expert contextualisé

L'IA charge un système prompt spécialisé selon le framework choisi (React, Vue, Next.js, Node, Python...), connaissant ses conventions, patterns, pièges et meilleures pratiques.

> **Différenciateur** : Une IA généraliste ne connaît pas les subtilités de chaque framework. WormGod.ai offre une expertise ciblée.

### 11.2 Génération automatique de documentation

**Tagline** : Doc toujours à jour

Génération de documentation complète (README, composants, API, guide de déploiement) en Markdown, exportable PDF.

> **Différenciateur** : Élimine la corvée de documentation manuelle — critique pour un projet académique présenté devant jury.

### 11.3 Analyse de qualité du code

**Tagline** : Score de qualité instantané

Rapport : complexité cyclomatique, dette technique, code dupliqué, bonnes pratiques, lisibilité. Chaque problème avec suggestion.

> **Différenciateur** : Feedback pédagogique et formatif, idéal pour contexte universitaire.

### 11.4 Suggestion d'architecture

**Tagline** : Architectural advisor

Analyse du brief → architecture optimale : structure dossiers, patterns (MVC, hexagonale, feature-based), services.

> **Différenciateur** : Guide les juniors dans les décisions d'architecture.

### 11.5 Score de sécurité

**Tagline** : Security posture indicator

Analyse OWASP Top 10 : injections SQL, XSS, secrets, CORS, dépendances. Score 0–100 + recommandations.

> **Différenciateur** : Sensibilise à la sécurité dès le développement.

### 11.6 Historique intelligent des prompts

**Tagline** : Prompt memory & learning

Analyse des prompts récurrents → reformulations efficaces, patterns de travail, raccourcis, bibliothèque réutilisable.

> **Différenciateur** : Améliore l'efficacité avec l'IA au fil du temps.

### 11.7 Mode présentation pour jury

**Tagline** : Jury-ready mode

Vue épurée, optimisée projection grand écran. Points clés, captures, démo live, statistiques IA en tableau narratif.

> **Différenciateur** : Fonctionnalité unique adaptée au contexte académique et soutenance.

### 11.8 Comparaison avant/après du code

**Tagline** : Visual diff viewer

Diff côte à côte : original (gauche) vs suggéré (droite). Coloration ajouts/suppressions. Navigation hunk par hunk.

> **Différenciateur** : Transparence totale, renforce confiance et apprentissage.

### 11.9 Export du rapport technique

**Tagline** : Technical report generator

Rapport PDF : architecture, dépendances, documentation, historique IA, statistiques, scores. Format professionnel.

> **Différenciateur** : Livrable académique directement exploitable.

### 11.10 Tableau de bord pédagogique

**Tagline** : Learning progress tracker

Compétences par domaine (frontend, backend, sécurité, architecture), niveau estimé, jalons, comparaison objectifs.

> **Différenciateur** : Transforme WormGod.ai en outil d'apprentissage actif.

---

## 12 — Roadmap & Vision long terme

### 12.1 Phase 1 — Fondations (Version 1.0)

**Période** : Projet académique — **Statut : En cours**

| # | Fonctionnalité | Catégorie |
|---|---------------|-----------|
| 1 | Éditeur Monaco multi-fichiers | Éditeur |
| 2 | Chat IA contextuel | IA |
| 3 | Prévisualisation live (responsive) | Éditeur |
| 4 | Authentification (email + OAuth + 2FA) | Auth |
| 5 | Système de 7 rôles | Sécurité |
| 6 | 3 rôles de partage par projet | Collaboration |
| 7 | Gestion d'équipes | Collaboration |
| 8 | Espace Enterprise (SSO, audit) | Enterprise |
| 9 | Tableau de bord analytique | Analytics |
| 10 | Déploiement intégré (Vercel, Netlify, Supabase) | DevOps |

### 12.2 Phase 2 — Intelligence augmentée (Version 2.0)

**Période** : À venir — **Statut : Planifié**

| # | Fonctionnalité | Catégorie |
|---|---------------|-----------|
| 1 | Deep Search IA (recherche sémantique multi-sources) | IA |
| 2 | Analyse sectorielle (agriculture, finance, santé, énergie) | IA |
| 3 | Assistant IA multi-modèles (GPT-4o, Claude, Gemini, Mistral, Llama) | IA |
| 4 | Génération documentation automatique | IA |
| 5 | Analyse qualité code (score, dette, complexité) | IA |
| 6 | Score sécurité automatique (OWASP Top 10, CVE) | Sécurité |
| 7 | Bibliothèque de prompts personnelle + partage | IA |
| 8 | Collaboration temps réel CRDT (multi-curseurs sans conflit) | Collaboration |

### 12.3 Phase 3 — Avatars IA & Création de contenu (Version 3.0)

**Période** : Future — **Statut : Vision**

| # | Fonctionnalité | Catégorie |
|---|---------------|-----------|
| 1 | Avatars IA personnalisés (apparence, voix, style, comportement) | IA Créative |
| 2 | Générateur vidéos publicitaires (script, voix off, sous-titres) | IA Créative |
| 3 | Studio voix synthétiques (clonage vocal, multilingue) | IA Créative |
| 4 | Éditeur contenu IA (textes marketing, articles, SEO) | IA Créative |
| 5 | Bibliothèque assets IA (Stable Diffusion / DALL-E 3) | IA Créative |

### 12.4 Phase 4 — Plateforme tout-en-un (Version 4.0)

**Période** : Future — **Statut : Vision**

| # | Fonctionnalité | Catégorie |
|---|---------------|-----------|
| 1 | Analyse agricole avancée (rendements 10 ans, météo IA) | Sectoriel |
| 2 | Analyse financière (rentabilité, trésorerie, scoring risque) | Sectoriel |
| 3 | Marketplace de plugins communautaires | Plateforme |
| 4 | API publique WormGod.ai (REST + SDK JS/Python) | Plateforme |
| 5 | Mode présentation jury (narratif, démo live, export PDF) | Académique |
| 6 | Tableau de bord pédagogique (compétences, jalons, progression) | Académique |
| 7 | White-label Enterprise (marque, domaine, fonctionnalités) | Enterprise |

### 12.5 Vision technique

| Domaine | Objectifs |
|---------|-----------|
| **IA** | Orchestration multi-agents, mémoire persistante, fine-tuning style utilisateur, génération tests auto |
| **Infrastructure** | Microservices, CDN <50ms, sandboxes WebAssembly, versioning natif Git-like |
| **Sécurité** | Chiffrement bout-en-bout, RGPD + SOC 2 Type II, pentesting auto, audit dépendances CVE |

---

## Annexe — Fiche récapitulative

| Attribut | Valeur |
|---|---|
| **Nom du projet** | WormGod.ai |
| **Type** | Plateforme SaaS — Développement assisté par IA |
| **Contexte** | Projet de fin d'étude — Soutenance 2026 |
| **Usage** | Académique · Non commercialisé |
| **Version** | 1.0 |
| **Stack** | React 18 · TypeScript · Vite · Tailwind · Supabase |
| **Rôles système** | 7 (Viewer N1 → Super Admin N7) |
| **Rôles partage** | 3 par projet (Viewer → Editor → Owner) |
| **Espaces** | 7 |
| **Routes** | 18 documentées |
| **Fonctionnalités** | 17 principales + 10 innovantes |
| **Composants UI** | 15 détaillés |
| **Permissions** | 42 actions en 5 catégories |
| **Parcours** | 17 en 7 catégories |
| **Roadmap** | 4 phases |

---

*Document généré le 21 mai 2026 — WormGod.ai v1.0 — Cahier des charges complet destiné à la soutenance d'étude.*
