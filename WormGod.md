# WormGod.ai — Cahier des charges

**Plateforme de développement assisté par intelligence artificielle**

---

> **Projet de fin d'étude — Version 1.0 — 2026**  
> Usage académique · Non commercialisé

---

## Table des matières

0. [Vue d'ensemble](#0--vue-densemble)
1. [Espaces de l'application](#1--espaces-de-lapplication)
2. [Navigation & Routes](#2--navigation--routes)
3. [Fonctionnalités principales](#3--fonctionnalités-principales)
4. [Système de rôles (7 niveaux)](#4--système-de-rôles-7-niveaux)
5. [Rôles de partage de projet](#5--rôles-de-partage-de-projet)
6. [Matrice des permissions](#6--matrice-des-permissions)
7. [Composants UI](#7--composants-ui)
8. [Charte graphique](#8--charte-graphique)
9. [Parcours utilisateurs](#9--parcours-utilisateurs)
10. [Exigences techniques](#10--exigences-techniques)
11. [Fonctionnalités innovantes](#11--fonctionnalités-innovantes)
12. [Roadmap & Vision long terme](#12--roadmap--vision-long-terme)

---
## 0 — Vue d'ensemble

WormGod.ai est une plateforme SaaS moderne permettant à des développeurs individuels, des équipes et des entreprises de **créer, modifier et déployer des applications web** grâce à un assistant IA conversationnel intégré directement dans l'éditeur de code.

**Statut** : Projet de fin d'étude · Usage académique · Non commercialisé · Version 1.0

### Piliers de la plateforme

| Pilier | Description |
|---|---|
| **Plateforme SaaS** | Application web full-stack accessible depuis n'importe quel navigateur |
| **Génération IA** | Chat IA contextuel pour générer, modifier et déboguer du code en langage naturel |
| **Collaboration** | Édition multi-utilisateurs en temps réel, gestion d'équipes et d'organisations |
| **Multi-framework** | Support React, Vue, Next.js, Node.js, Python, et plus selon les templates |
| **Sécurité & Rôles** | 7 niveaux de rôles, RLS, SSO entreprise et audit log complet |
| **Déploiement intégré** | Publication vers Vercel, Netlify ou Supabase en un clic depuis l'éditeur |

### Stack technique recommandée

| Catégorie | Technologie |
|---|---|
| Frontend | React 18 + TypeScript + Vite |
| Styling | Tailwind CSS |
| Backend | Supabase (PostgreSQL + Edge Functions) |
| Authentification | Supabase Auth (email/password + OAuth) |
| Temps réel | Supabase Realtime + CRDT |
| Intelligence Artificielle | API LLM (OpenAI / Anthropic) via Edge Functions |
| Déploiement | Vercel / Netlify / Supabase Edge |

---
## 1 — Espaces de l'application

WormGod.ai est structuré en **7 espaces distincts**. Chaque espace correspond à une audience, un ensemble de routes et un niveau d'accès spécifique.

### 1.1 Landing Page

**Description** : Vitrine publique de WormGod.ai. Accessible sans authentification. Objectif : convaincre le visiteur de s'inscrire.

**Audience** : Tous les visiteurs (non connectés)

**Routes de cet espace** (5) : `/` · `/features` · `/pricing` · `/blog` · `/docs`

**Détail de chaque page** :

- **Header de navigation** — Logo WormGod.ai (cliquable → /), liens : Fonctionnalités / Tarifs / Entreprise / Blog / Docs, boutons : "Connexion" (secondaire → /login) et "Démarrer gratuitement" (primaire violet → /register). Sticky, fond transparent devenant bg-slate-950 au scroll.
- **Section Hero** — Headline principal H1 (48px font-black). Sous-titre H2 descriptif (20px). Champ de prompt de démonstration rapide (placeholder "Décris ton application…"). Bouton "Générer avec l'IA". CTA secondaire "Voir la démo". Fond : dégradé sombre avec particules ou grille subtile.
- **Section Démonstration** — Vidéo ou animation interactive de l'éditeur IA en action. Montre le flux : prompt → diff → application. Bouton "Voir la démo complète" ouvrant une modale vidéo.
- **Section Fonctionnalités** — 6 blocs illustrés avec icône Lucide, titre et description courte : IA Conversationnelle / Éditeur Monaco / Collaboration temps réel / Déploiement intégré / Gestion des rôles / Analytics.
- **Section Frameworks** — Logos animés en défilement horizontal (carousel infini) : React, Vue, Next.js, Nuxt, Node.js, Python, SvelteKit, Remix, Astro.
- **Section Tarifs** — 3 cartes de plans : Starter (gratuit), Pro (payant), Enterprise (sur devis). Toggle mensuel/annuel avec réduction affichée. Bouton CTA par plan. Tableau comparatif déroulant.
- **Section Témoignages** — Carousel de citations avec avatar, nom, titre et entreprise. Navigation par points.
- **Section FAQ** — Accordéon de 8 questions fréquentes. Première ouverte par défaut.
- **Footer** — Logo + baseline. Colonnes : Produit / Développeurs / Entreprise / Légal. Réseaux sociaux. Formulaire newsletter. Sélecteur de langue. Copyright.

**Boutons clés** :

| Bouton | Action / Cible |
|---|---|
| Démarrer gratuitement | /register |
| Se connecter | /login |
| Voir la démo | Modale vidéo |
| Choisir ce plan [Starter] | /register?plan=starter |
| Commencer [Pro] | /register?plan=pro |
| Nous contacter [Enterprise] | Modale formulaire commercial |

### 1.2 Authentification

**Description** : Ensemble des flux d'accès sécurisé. Gère toute l'identité utilisateur avant l'accès à l'application.

**Audience** : Visiteurs non authentifiés

**Routes de cet espace** (5) : `/login` · `/register` · `/forgot-password` · `/reset-password` · `/onboarding`

**Détail de chaque page** :

- **/login — Connexion** — Fond : bg-slate-950. Carte centrée max-w-md. Logo WormGod.ai (48px). Titre "Bon retour". Champ Email (type=email, validation RFC5322). Champ Mot de passe (type=password, toggle visibilité). Lien "Mot de passe oublié ?" → /forgot-password. Bouton "Se connecter" (primaire, pleine largeur). Séparateur "ou". Boutons OAuth Google + GitHub. Lien "Pas encore de compte ? S'inscrire" → /register.
- **/register — Inscription** — Champ Nom complet. Champ Email. Champ Mot de passe + indicateur de force (4 niveaux colorés : rouge/orange/jaune/vert). Champ Confirmation. Case CGU (obligatoire, liens vers modale CGU). Case optionnelle "J'ai un code d'invitation" avec champ conditionnel. Bouton "Créer mon compte". Même options OAuth. Lien vers /login.
- **/forgot-password — Réinitialisation** — Champ email seul. Description explicative. Bouton "Envoyer le lien de réinitialisation". Message de confirmation affiché même si l'email n'existe pas (sécurité anti-énumération). Lien retour vers /login.
- **/reset-password — Nouveau mot de passe** — Token de réinitialisation lu dans l'URL. Champ Nouveau mot de passe + indicateur de force. Champ Confirmation. Bouton "Réinitialiser". Si le token est expiré : message d'erreur + lien vers /forgot-password.
- **/onboarding — Accueil du nouveau compte** — Stepper 4 étapes : (1) Profil : upload avatar + bio + pseudo. (2) Préférences : framework préféré + thème + langue. (3) Premier projet : créer ou passer. (4) Tour interactif (tooltips sur les éléments clés). Boutons Continuer / Passer / Retour à chaque étape. Bouton "Ignorer le tour" disponible à l'étape 4. Fin → /dashboard.

**Boutons clés** :

| Bouton | Action / Cible |
|---|---|
| Se connecter | Auth Supabase → /dashboard |
| Continuer avec Google | OAuth Google → /dashboard |
| Continuer avec GitHub | OAuth GitHub → /dashboard |
| Créer mon compte | Création compte → /onboarding |
| Envoyer le lien | Email réinitialisation |
| Réinitialiser | MàJ password → /login |

### 1.3 Espace Personnel

**Description** : Environnement de travail individuel. Cœur de l'expérience WormGod.ai. Projets, éditeur IA, statistiques personnelles et gestion du compte.

**Audience** : Tout utilisateur connecté (Developer et +)

**Routes de cet espace** (9) : `/dashboard` · `/projects` · `/projects/:id/editor` · `/projects/:id/preview` · `/projects/:id/settings` · `/projects/:id/history` · `/settings` · `/notifications` · `/analytics`

**Détail de chaque page** :

- **/dashboard — Tableau de bord** — 4 KPI cards : Projets actifs, Tokens IA utilisés ce mois, Collaborateurs, Déploiements. Section "Projets récents" (6 cartes). Section "Activité récente" (fil d'événements). Section "Suggestions IA" (actions recommandées). Barre de quota IA. Badge notifications non lues.
- **/projects — Liste des projets** — Barre d'outils : recherche, filtres (Tous/Personnels/Partagés/Archivés), tri (Date/Nom/Activité), toggle grille/liste. Grille de cartes projet (aperçu, nom, framework, date, collaborateurs, statut). Menu contextuel par carte. État vide avec CTA de création.
- **/projects/:id/editor — Éditeur IA** — Interface complète : sidebar arborescence (gauche) + éditeur Monaco (centre) + chat IA (droite) + terminal/logs (bas). Barre supérieure : nom projet éditable, Sauvegarder/Déployer/Partager/Paramètres. Diff IA coloré. Indicateurs de présence des collaborateurs.
- **/projects/:id/preview — Prévisualisation** — Iframe sandbox. Barre de contrôle (résolution, reload, plein écran). Lien de partage temporaire. Retour éditeur.
- **/projects/:id/settings — Paramètres projet** — Onglets : Général / Membres / Intégrations / Variables d'env / Déploiement / Danger Zone. Gestion des rôles de partage. Connexion GitHub/Vercel/Netlify/Supabase.
- **/projects/:id/history — Historique IA** — Liste paginée des sessions IA. Détail de chaque session avec diff. Recherche full-text. Export MD/JSON.
- **/settings — Paramètres compte** — Onglets : Profil / Sécurité (2FA, sessions) / Notifications / Apparence (thème, langue) / Clés API / Danger Zone.
- **/analytics — Statistiques** — Graphiques tokens IA, activité code, déploiements. Sélecteur de période. Export CSV. Onglet Équipe si Team Manager+.

**Boutons clés** :

| Bouton | Action / Cible |
|---|---|
| Nouveau projet | Modale création → /projects/:id/editor |
| Envoyer (chat IA) | Requête IA streaming |
| Appliquer | Application du diff IA |
| Déployer | Panneau déploiement |
| Partager | Modale de partage |

### 1.4 Espace Équipe

**Description** : Espace collaboratif pour groupes de développeurs. Gestion des membres, des projets partagés et des rôles d'équipe.

**Audience** : Developer, Team Manager, Team Owner, Enterprise Owner, Admin, Super Admin

**Routes de cet espace** (6) : `/teams` · `/teams/:id` · `/teams/:id/members` · `/teams/:id/settings` · `/teams/:id/roles` · `/invitations`

**Détail de chaque page** :

- **/teams — Liste des équipes** — Cartes équipes : logo, nom, nb membres, nb projets, rôle de l'utilisateur. Bouton "Créer une équipe". Lien "Mes invitations en attente" avec badge.
- **/teams/:id — Tableau de bord équipe** — En-tête : logo, nom, description, badges stats. Onglets : Vue d'ensemble / Membres / Projets / Activité / Paramètres. KPIs : tokens consommés, projets actifs, déploiements. Membres récents (5). Projets récents (5).
- **/teams/:id/members — Gestion des membres** — Tableau : avatar, nom, email, rôle (badge coloré), date d'ajout, dernière activité. Filtres : Tous/Actifs/En attente. Recherche. Section invitations en attente. Actions par ligne : modifier rôle (dropdown), retirer (modale de confirmation).
- **/teams/:id/settings — Paramètres équipe** — Onglets : Général (nom, logo, description, URL publique) / Intégrations (GitHub org, Vercel team, Slack) / Permissions (qui peut inviter, créer, déployer) / Danger Zone (quitter, dissoudre).
- **/teams/:id/roles — Matrice de permissions** — Tableau croisé : actions en lignes, rôles en colonnes. Cases cochées/décochées personnalisables par le Team Owner. Bouton "Réinitialiser aux valeurs par défaut".
- **/invitations — Gestion des invitations** — Section "Reçues" : nom équipe, invitant, rôle proposé, expiration, boutons Accepter/Refuser. Section "Envoyées" : destinataire, statut, bouton Annuler.

**Boutons clés** :

| Bouton | Action / Cible |
|---|---|
| Créer une équipe | Modale création équipe |
| Inviter un membre | Modale : email + rôle + message |
| Modifier le rôle | Dropdown inline de changement de rôle |
| Retirer [membre] | Modale de confirmation |
| Accepter [invitation] | Rejoint l'équipe → /teams/:id |

### 1.5 Espace Enterprise

**Description** : Organisation multi-équipes. Facturation centralisée, SSO entreprise, audit log complet et gouvernance avancée.

**Audience** : Enterprise Owner, Super Admin

**Routes de cet espace** (5) : `/enterprise` · `/enterprise/teams` · `/enterprise/billing` · `/enterprise/sso` · `/enterprise/audit`

**Détail de chaque page** :

- **/enterprise — Vue d'ensemble organisation** — KPIs globaux : membres totaux, équipes, tokens consommés ce mois, projets actifs, revenus MRR. Graphiques d'usage. Alertes de conformité. Liens rapides : Facturation / SSO / Audit.
- **/enterprise/teams — Gestion des équipes** — Tableau : nom, Team Owner, nb membres, nb projets, tokens, statut. Bouton "Nouvelle équipe". Actions : Gérer → /teams/:id, Transférer la propriété, Dissoudre.
- **/enterprise/billing — Facturation** — Plan Enterprise actuel : date renouvellement, sièges utilisés/total. Graphique consommation. Historique factures (date, montant, PDF). Méthodes de paiement. Boutons modifier/annuler l'abonnement.
- **/enterprise/sso — Single Sign-On** — Protocole : SAML 2.0 ou OIDC. Champs : IdP URL, Entity ID, Certificate, Attribute mapping. Bouton "Tester la connexion". Toggle Activer/Désactiver. Option "Forcer SSO pour tous les membres".
- **/enterprise/audit — Journal d'audit** — Filtres : Période, Utilisateur, Type d'action (connexion, création, modification, suppression, déploiement, changement de rôle…), Équipe. Tableau : Date/heure, Utilisateur, Action, Ressource, IP. Export CSV/PDF. Détail par ligne dans panneau latéral.

**Boutons clés** :

| Bouton | Action / Cible |
|---|---|
| Créer une équipe Enterprise | Modale création avec org pré-sélectionnée |
| Gérer la facturation | /enterprise/billing |
| Configurer le SSO | /enterprise/sso |
| Tester la connexion SSO | Test live avec l'IdP configuré |
| Exporter l'audit | Téléchargement CSV ou PDF filtré |

### 1.6 Espace Utilisateur (Settings)

**Description** : Gestion complète du compte individuel : identité, sécurité, facturation personnelle, notifications et préférences.

**Audience** : Tout utilisateur connecté

**Routes de cet espace** (4) : `/settings` · `/billing` · `/analytics` · `/notifications`

**Détail de chaque page** :

- **/settings#profile — Profil** — Upload avatar (recadrage circulaire intégré). Nom complet, pseudo, email (re-vérification si modifié), bio (max 160 car.), liens GitHub/Twitter/LinkedIn. Bouton "Sauvegarder".
- **/settings#security — Sécurité** — Modification mot de passe (actuel requis). 2FA : bouton Activer → QR code TOTP → saisie code de vérification → codes de secours à télécharger. Liste des sessions actives avec IP, navigateur, localisation approximative, date. Bouton "Révoquer" par session. Bouton "Révoquer toutes les autres sessions".
- **/settings#notifications — Notifications** — Toggles par type d'événement (in-app / email). Types : Invitations reçues, Commentaires sur mes projets, Déploiements terminés, Quota IA à 80%, Quota IA à 100%, Modifications par collaborateur, Changements de rôle.
- **/settings#appearance — Apparence** — Thème : Sombre / Clair / Système (3 cards avec aperçu). Langue : FR / EN / AR / ES / DE (dropdown). Police éditeur : JetBrains Mono / Fira Code / Cascadia Code. Taille police éditeur : 12px/13px/14px/15px (slider). Densité d'affichage : Compacte / Normale / Spacieuse.
- **/settings#api — Clés API** — Tableau des tokens avec nom, portée, expiration, dernière utilisation. Bouton "Générer un nouveau token" → modale avec nom + portée + expiration → affichage unique du token.
- **/billing — Facturation personnelle** — Plan actuel (Starter/Pro). Quota tokens utilisé. Bouton upgrade. Historique des paiements. Méthodes de paiement enregistrées.

**Boutons clés** :

| Bouton | Action / Cible |
|---|---|
| Sauvegarder | PATCH /api/user/profile → toast succès |
| Activer le 2FA | Modale QR code TOTP |
| Révoquer la session | Invalidation immédiate de la session |
| Générer une clé API | Modale affichage unique du token |
| Supprimer mon compte | Modale 2 étapes : password + texte "SUPPRIMER" |

### 1.7 Espace Administrateur

**Description** : Interface de supervision globale de la plateforme. Gestion de tous les utilisateurs, organisations, logs et configuration système.

**Audience** : Super Admin · Admin

**Routes de cet espace** (6) : `/admin` · `/admin/users` · `/admin/organizations` · `/admin/logs` · `/admin/plans` · `/admin/config`

**Détail de chaque page** :

- **/admin — Vue d'ensemble** — KPIs globaux : utilisateurs totaux (inscrits ce mois), organisations actives, MRR, tokens consommés, uptime. Graphiques : inscriptions dans le temps, revenus, usage IA. Alertes système actives. Liens rapides vers les sous-sections.
- **/admin/users — Gestion utilisateurs** — Barre de recherche (email, nom, ID). Filtres : Tous/Actifs/Suspendus/Supprimés/Plan. Tableau : avatar, nom, email, plan (badge), inscrit le, dernière connexion, statut, actions. Panneau latéral au clic sur une ligne : profil complet, historique activité, projets, équipes. Actions : voir, modifier plan (dropdown), suspendre (modale+raison), réactiver, envoyer reset password, supprimer (modale+saisie email).
- **/admin/organizations — Organisations** — Tableau : nom, owner, nb équipes, nb membres, plan, revenus, date création, statut. Clic → panneau détail. Actions : suspendre, modifier le plan, voir les équipes.
- **/admin/logs — Logs système** — Filtres : Niveau (Info/Warning/Error/Critical), Service (auth/api/ai/deploy), Période. Tableau avec coloration par niveau. Panneau détail avec trace complète. Export CSV.
- **/admin/plans — Plans tarifaires** — Liste des plans avec : prix mensuel/annuel, quota tokens, nb projets max, nb membres max, fonctionnalités incluses (checkboxes). Formulaire d'édition. Historique des modifications. Bouton "Désactiver" (n'affecte pas les abonnés actuels).
- **/admin/config — Configuration système (Super Admin only)** — Provider IA : sélection du modèle LLM par défaut (GPT-4o / Claude 3.5 / Gemini Pro) + clés API. Rate limits globaux. Mode maintenance (toggle + message personnalisé). Bannière de notification globale. Politique de mots de passe. Durée de session. 2FA obligatoire (toggle). Configuration SMTP.

**Boutons clés** :

| Bouton | Action / Cible |
|---|---|
| Voir [utilisateur] | Panneau latéral profil complet |
| Suspendre [utilisateur] | Modale confirmation + raison |
| Supprimer [utilisateur] | Modale saisie email + suppression définitive |
| Modifier le plan | Dropdown sans paiement (action admin) |
| Activer la maintenance | Modale confirmation → page indisponibilité |

---

## 2 — Navigation & Routes

Détail de chaque page : objectif, contenu affiché, actions disponibles, boutons, modals, messages et redirections.

### 2.1 Page d'accueil — `/`

**Objectif** : Présenter WormGod.ai, convaincre le visiteur de s'inscrire, mettre en avant les fonctionnalités clés et les offres tarifaires.

**Informations affichées** :

- Hero section avec headline accrocheur et CTA principal
- Démo animée ou vidéo de l'éditeur IA en action
- Section fonctionnalités (génération IA, collaboration, déploiement)
- Témoignages clients et logos d'entreprises partenaires
- Plans tarifaires (Free, Pro, Enterprise)
- FAQ
- Footer avec liens légaux, réseaux sociaux, documentation

**Actions disponibles** : Inscription · Connexion · Voir la démo · Choisir un plan · Contacter l'équipe.

### 2.2 Connexion — `/login`

**Objectif** : Permettre à un utilisateur existant de s'authentifier avec son email et mot de passe.

**Informations affichées** :

- Logo WormGod.ai
- Formulaire : champ email, champ mot de passe
- Lien "Mot de passe oublié ?"
- Lien "Pas encore de compte ? S'inscrire"
- Bouton de connexion
- Option SSO (Google, GitHub) si configurée

**Actions disponibles** : Soumettre le formulaire · Aller vers mot de passe oublié · Aller vers inscription.

### 2.3 Inscription — `/register`

**Objectif** : Permettre à un nouveau visiteur de créer un compte WormGod.ai.

**Informations affichées** :

- Logo et baseline
- Formulaire : nom complet, email, mot de passe, confirmation mot de passe
- Case à cocher CGU / Politique de confidentialité
- Option : rejoindre une équipe avec un code d'invitation

**Actions disponibles** : Créer un compte · Se connecter · Rejoindre avec un code d'invitation.

### 2.4 Mot de passe oublié — `/forgot-password`

**Objectif** : Permettre à un utilisateur de réinitialiser son mot de passe via son adresse email.

**Informations affichées** :

- Champ email
- Instruction explicative
- Bouton d'envoi

**Actions disponibles** : Envoyer le lien de réinitialisation · Retour à la connexion.

### 2.5 Réinitialisation du mot de passe — `/reset-password?token=…`

**Objectif** : Permettre à l'utilisateur de définir un nouveau mot de passe via le lien reçu par email.

**Informations affichées** :

- Champ nouveau mot de passe
- Champ confirmation
- Indicateur de force du mot de passe

**Actions disponibles** : Sauvegarder le nouveau mot de passe.

### 2.6 Onboarding — `/onboarding`

**Objectif** : Guider le nouvel utilisateur dans la configuration initiale de son espace et la découverte des fonctionnalités.

**Informations affichées** :

- Stepper multi-étapes (Profil → Préférences → Premier projet → Tour)
- Barre de progression
- Illustrations pédagogiques

**Actions disponibles** : Compléter le profil · Choisir son framework préféré · Créer un premier projet · Passer le tour.

### 2.7 Tableau de bord personnel — `/dashboard`

**Objectif** : Vue centrale de l'activité de l'utilisateur : projets récents, statistiques, notifications, accès rapides.

**Informations affichées** :

- Statistiques clés (projets actifs, tokens IA utilisés, collaborateurs)
- Projets récents (cartes avec aperçu, statut, date)
- Activité récente (historique des modifications)
- Suggestions IA (prochaines étapes recommandées)
- Notifications non lues
- Quota d'utilisation IA avec barre de progression

**Actions disponibles** : Créer un nouveau projet · Accéder à un projet · Voir toutes les notifications · Mettre à niveau l'abonnement.

### 2.8 Liste des projets — `/projects`

**Objectif** : Afficher tous les projets de l'utilisateur avec options de filtrage, tri et recherche.

**Informations affichées** :

- Grille ou liste de projets (toggle vue)
- Filtres : tous / personnels / partagés / archivés
- Tri : date, nom, activité
- Barre de recherche
- Badges de statut (actif, archivé, partagé)
- Indicateur de membres du projet

**Actions disponibles** : Créer un projet · Ouvrir un projet · Archiver · Supprimer · Dupliquer · Partager.

### 2.9 Éditeur de code IA — `/projects/:id/editor`

**Objectif** : Interface principale de travail : éditeur de code multi-fichiers avec chat IA intégré et prévisualisation en direct.

**Informations affichées** :

- Panneau gauche : arborescence des fichiers du projet
- Zone centrale : éditeur de code (Monaco / CodeMirror) multi-onglets
- Panneau droit : chat IA avec historique des échanges
- Barre inférieure : terminal intégré, logs, erreurs
- En-tête : nom du projet, boutons Sauvegarder / Déployer / Partager / Prévisualiser
- Indicateur de statut de connexion (collaborateurs en ligne)

**Actions disponibles** : Envoyer un prompt IA · Accepter/Refuser les modifications IA · Créer/Renommer/Supprimer des fichiers · Sauvegarder · Déployer · Ouvrir la prévisualisation · Voir l'historique Git léger.

### 2.10 Prévisualisation du projet — `/projects/:id/preview`

**Objectif** : Afficher le rendu en direct du projet dans un iframe ou environnement sandbox.

**Informations affichées** :

- Iframe de prévisualisation responsive
- Toggle : mobile / tablette / desktop
- Barre d'URL interne simulée
- Bouton "Ouvrir dans un nouvel onglet"

**Actions disponibles** : Changer la résolution · Recharger · Revenir à l'éditeur · Partager un lien de prévisualisation.

### 2.11 Paramètres utilisateur — `/settings`

**Objectif** : Permettre à l'utilisateur de gérer son profil, ses préférences, sa sécurité et ses notifications.

**Informations affichées** :

- Onglets : Profil / Sécurité / Notifications / Apparence / API Keys / Danger Zone
- Avatar, nom, email, bio
- Changement de mot de passe
- Tokens d'API personnels
- Préférences de notifications (email, in-app)
- Thème (sombre / clair)
- Suppression du compte

**Actions disponibles** : Modifier le profil · Changer le mot de passe · Générer une clé API · Supprimer le compte.

### 2.12 Gestion d'équipe — `/team/:id`

**Objectif** : Gérer les membres, les rôles et les projets d'une équipe.

**Informations affichées** :

- Nom de l'équipe, logo, description
- Membres : avatar, nom, rôle, date d'ajout
- Projets partagés dans l'équipe
- Historique d'activité de l'équipe
- Statistiques de l'équipe

**Actions disponibles** : Inviter un membre · Changer le rôle d'un membre · Retirer un membre · Modifier les infos de l'équipe.

### 2.13 Invitations — `/invitations`

**Objectif** : Gérer les invitations en attente reçues par l'utilisateur et les invitations envoyées.

**Informations affichées** :

- Invitations reçues (nom équipe, invitant, date expiration)
- Invitations envoyées (destinataire, statut, date)

**Actions disponibles** : Accepter une invitation · Refuser une invitation · Annuler une invitation envoyée.

### 2.14 Rôles et permissions — `/team/:id/roles`

**Objectif** : Configurer les permissions par rôle au sein de l'équipe.

**Informations affichées** :

- Tableau des rôles avec permissions détaillées
- Boutons de modification par permission
- Historique des changements de rôles

**Actions disponibles** : Modifier les permissions d'un rôle · Créer un rôle personnalisé.

### 2.15 Espace entreprise — `/enterprise`

**Objectif** : Gérer l'organisation entreprise : équipes, facturation centralisée, SSO, conformité.

**Informations affichées** :

- Vue d'ensemble de l'organisation (équipes, membres totaux, usage)
- Liste des équipes avec leurs statistiques
- Configuration SSO
- Paramètres de conformité et sécurité
- Audit log

**Actions disponibles** : Créer une équipe · Gérer les équipes · Configurer SSO · Télécharger le rapport d'audit.

### 2.16 Facturation — `/billing`

**Objectif** : Gérer l'abonnement, les factures et les informations de paiement.

**Informations affichées** :

- Plan actuel avec quota utilisé
- Bouton de mise à niveau / rétrogradation
- Historique des factures téléchargeables
- Méthodes de paiement enregistrées
- Date de prochain renouvellement

**Actions disponibles** : Mettre à niveau · Annuler l'abonnement · Ajouter une méthode de paiement · Télécharger une facture.

### 2.17 Statistiques — `/analytics`

**Objectif** : Tableau de bord analytique pour suivre l'utilisation de la plateforme et la progression du travail.

**Informations affichées** :

- Graphique d'utilisation des tokens IA (hebdo / mensuel)
- Nombre de projets créés dans le temps
- Activité de code (lignes générées, modifiées)
- Performance des déploiements
- Classement des projets les plus actifs

**Actions disponibles** : Filtrer par période · Exporter les données · Comparer avec la période précédente.

### 2.18 Administration globale — `/admin`

**Objectif** : Interface réservée aux Super Admins pour gérer l'ensemble de la plateforme.

**Informations affichées** :

- Statistiques globales (utilisateurs, projets, revenus, tokens)
- Liste des utilisateurs avec filtres
- Liste des organisations
- Gestion des plans et fonctionnalités
- Logs système
- Configuration de la plateforme

**Actions disponibles** : Suspendre un utilisateur · Réinitialiser un mot de passe · Gérer les plans · Consulter les logs.

---

## 3 — Fonctionnalités principales

Détail des **17 fonctionnalités clés** de la plateforme WormGod.ai. Chaque fonctionnalité est décrite avec ses spécifications techniques et ses détails d'implémentation.

### 3.1 Création de projet

Créer un nouveau projet depuis zéro, un template ou un import. L'IA analyse la description et propose une architecture adaptée.

**Spécifications détaillées** :

- Modal de création : Nom du projet (requis, max 80 car.), Description optionnelle, Framework (React 18, Vue 3, Next.js 14, Node.js 20, Python FastAPI, SvelteKit, Remix, Astro)
- Sélection de template : Vide / Starter / Full-stack / API REST / Dashboard — chaque template affiche un aperçu et la liste des dépendances incluses
- Visibilité : Privé (seul vous) / Équipe (partagé avec l'équipe sélectionnée) / Public (lien de lecture seule)
- Intégrations initiales optionnelles : Supabase (DB + Auth), Vercel (déploiement), GitHub (dépôt)
- L'IA génère automatiquement une structure de fichiers initiale basée sur le nom et la description fournis
- Quota vérifié avant création : si plan Starter et 3 projets atteints, message d'upgrade affiché
- Redirection automatique vers /projects/:id/editor à la création

### 3.2 Import de projet

Importer un projet existant depuis GitHub, GitLab ou une archive ZIP.

**Spécifications détaillées** :

- Import depuis GitHub : OAuth requis, liste des dépôts affichée, sélection de la branche
- Import depuis GitLab : même flux OAuth GitLab
- Import via archive ZIP : drag & drop ou sélecteur de fichier, max 50 MB
- Import par URL d'un dépôt public Git (clonage direct)
- Analyse automatique post-import : détection du framework, des dépendances, de la structure
- L'IA propose une configuration automatique (variables d'env à remplir, scripts détectés)
- Validation de l'import avec rapport d'erreurs si des fichiers sont manquants ou corrompus

### 3.3 Génération de code par IA

Générer, modifier et déboguer du code via un prompt en langage naturel. L'IA dispose du contexte complet du projet.

**Spécifications détaillées** :

- Chat IA contextuel : l'IA reçoit dans son contexte l'intégralité des fichiers ouverts, l'historique des échanges, le framework détecté et les erreurs actives du terminal
- Types de génération : composants UI, pages complètes, hooks, APIs REST, schémas de base de données, migrations SQL, fonctions utilitaires, tests unitaires
- Affichage du diff coloré avant application : lignes ajoutées en vert (#00ff88/10%), lignes supprimées en rouge (#ff4444/10%), lignes modifiées en bleu (#4488ff/10%)
- Boutons d'action sur chaque suggestion : "Appliquer tout" / "Appliquer hunk par hunk" / "Refuser" / "Modifier la suggestion"
- Support multi-fichiers : une instruction peut créer ou modifier jusqu'à 20 fichiers simultanément
- Streaming de la réponse en temps réel (les tokens apparaissent progressivement)
- Mode assistant spécialisé : React Expert, CSS Wizard, SQL Generator, Test Writer — sélectionnable via /mode dans le chat
- Raccourcis de prompts prédéfinis : /fix (corriger une erreur), /explain (expliquer le code), /optimize (optimiser), /document (générer la doc)
- Quota de tokens affiché en temps réel dans la barre du chat (utilisés / disponibles ce mois)

### 3.4 Éditeur de code Monaco

Éditeur professionnel basé sur Monaco Editor (le même moteur que VS Code) avec toutes les fonctionnalités modernes.

**Spécifications détaillées** :

- Monaco Editor avec coloration syntaxique pour 50+ langages (JS, TS, TSX, JSX, CSS, SCSS, HTML, JSON, YAML, Python, SQL, Markdown…)
- IntelliSense : autocomplétion des propriétés, signatures de fonctions, documentation inline au survol
- Arborescence de fichiers cliquable à gauche, drag & drop pour réorganiser, clic droit pour le menu contextuel
- Onglets multiples avec indicateur de modification non sauvegardée (point orange sur l'onglet du fichier)
- Recherche & remplacement global dans tout le projet (Cmd/Ctrl+Shift+F) avec support regex
- Minimap optionnelle à droite de l'éditeur (toggle dans les paramètres)
- Split view horizontal ou vertical : éditeur + prévisualisation, ou deux fichiers côte à côte
- Bracket matching, indentation guides, fold/unfold de blocs de code
- Barre de statut inférieure : nom du fichier, langage, position du curseur (ligne:col), indentation (espaces/tabs), encodage (UTF-8)
- Raccourcis clavier identiques à VS Code (liste accessible via bouton "Raccourcis" dans la barre)

### 3.5 Terminal intégré

Terminal de commandes accessible directement dans l'éditeur pour exécuter des scripts et voir les logs.

**Spécifications détaillées** :

- Terminal accessible via l'onglet "Terminal" dans la barre inférieure de l'éditeur
- Exécution des scripts npm/yarn/pnpm : npm run dev, npm run build, npm test…
- Coloration des outputs (erreurs en rouge, warnings en jaune, succès en vert)
- Historique des commandes navigable avec flèches haut/bas
- Multiple onglets de terminal simultanés
- Sortie du build en temps réel avec bouton d'arrêt du processus
- Logs de l'application (console.log) centralisés dans un onglet dédié

### 3.6 Prévisualisation live

Rendu en temps réel du projet dans un environnement sandbox isolé, avec hot-reload automatique.

**Spécifications détaillées** :

- Iframe sandbox isolée par projet avec rechargement automatique à chaque sauvegarde
- Hot Module Replacement (HMR) : mises à jour des composants sans rechargement complet
- Toggle responsive : Mobile 375px / Tablette 768px / Desktop 1280px — avec animation de redimensionnement
- Barre d'URL interne pour naviguer entre les pages du projet dans l'iframe
- Bouton "Recharger" pour forcer un rebuild complet
- Bouton "Ouvrir dans un nouvel onglet" pour afficher la prévisualisation en pleine page
- Indicateur de chargement pendant le build (spinner + "Compilation en cours…")
- Affichage d'erreur de build avec message lisible et lien vers les logs dans le terminal
- Bouton "Partager l'aperçu" : génère un lien HTTPS public valable 7 jours, copié automatiquement

### 3.7 Déploiement en un clic

Déployer le projet sur des plateformes cloud directement depuis l'éditeur.

**Spécifications détaillées** :

- Plateformes supportées : Vercel (frontend/fullstack), Netlify (frontend/fonctions), Supabase Edge Functions (backend serverless)
- Panneau de déploiement : sélection de la plateforme, branche, variables d'env, domaine personnalisé
- Logs de déploiement en temps réel dans le panneau (streaming)
- URL de déploiement affichée à la fin avec bouton "Ouvrir" et "Copier le lien"
- Historique des déploiements : date, durée, statut (succès/échec), lien vers le déploiement
- Rollback en un clic vers un déploiement précédent depuis l'historique
- Variables d'environnement configurables par déploiement (sensibles masquées à l'affichage)

### 3.8 Gestion des fichiers

Gérer l'arborescence complète des fichiers et dossiers du projet.

**Spécifications détaillées** :

- Arborescence interactive : expand/collapse des dossiers, icônes par type de fichier
- Création inline : clic sur "+" → saisie du nom directement dans l'arborescence → Enter pour valider
- Renommage inline : double-clic sur un fichier ou F2
- Suppression : touche Delete ou clic droit → Supprimer → modale de confirmation
- Drag & drop pour déplacer des fichiers entre dossiers
- Upload de fichiers : drag & drop depuis l'OS ou sélecteur de fichier (images, assets, CSV, JSON…)
- Prévisualisation intégrée des images (PNG, JPG, SVG, WebP) et des fichiers JSON/Markdown
- Indicateur de fichier non sauvegardé (point orange sur l'onglet)
- Recherche dans l'arborescence (Cmd+P style VS Code)

### 3.9 Collaboration temps réel

Travailler simultanément avec plusieurs développeurs sur le même projet.

**Spécifications détaillées** :

- Indicateurs de présence : avatar de chaque collaborateur connecté visible dans la barre supérieure de l'éditeur
- Couleur unique par collaborateur (générée automatiquement, persistée)
- Curseur coloré de chaque collaborateur visible dans l'éditeur sur les lignes qu'il édite
- Nom du collaborateur affiché au-dessus de son curseur
- Notification in-app discrète quand un collaborateur ouvre ou modifie un fichier
- Historique des modifications avec attribution par auteur et timestamp
- Résolution de conflits assistée par l'IA quand deux modifications simultanées entrent en conflit

### 3.10 Historique des conversations IA

Consulter et réutiliser l'intégralité des échanges avec l'IA pour chaque projet.

**Spécifications détaillées** :

- Liste paginée de toutes les sessions IA : date, nb de prompts, tokens consommés, durée
- Détail d'une session : messages alternés Utilisateur/IA avec diff de code appliqué
- Barre de recherche dans l'historique (recherche full-text dans les prompts et réponses)
- Bouton "Réutiliser ce prompt" : copie le prompt dans la zone de saisie du chat actif
- Statistiques globales du projet : total tokens, prompt le plus utilisé, distribution temporelle
- Export en Markdown : télécharge l'historique formaté (idéal pour rapport de projet)
- Export en JSON : format structuré pour analyse ou archivage

### 3.11 Partage de projet

Partager un projet avec d'autres utilisateurs ou via un lien public.

**Spécifications détaillées** :

- Modal de partage accessible depuis l'éditeur (bouton "Partager") ou les paramètres du projet
- Invitation par email : saisie de l'adresse, choix du rôle (Owner/Editor/Viewer), message optionnel
- Liste des membres actuels avec leur rôle et un bouton pour le modifier ou révoquer l'accès
- Génération d'un lien de lecture seule (Project Viewer automatique pour quiconque ouvre le lien)
- Lien de prévisualisation public : génère un lien HTTPS temporaire (7 jours) vers le rendu du projet
- Révocation instantanée de tout accès partagé depuis les paramètres
- Journal des accès : qui a accédé au projet et quand (visible par le Project Owner)

### 3.12 Centre de notifications

Système complet de notifications in-app et email pour tous les événements.

**Spécifications détaillées** :

- Badge counter sur l'icône de notification dans le header (rouge, max "99+")
- Panneau slide-over à droite au clic : liste des notifications non lues en tête
- Types d'événements notifiés : invitation reçue, commentaire, déploiement terminé, quota IA à 80% et 100%, modification de projet par un collaborateur, changement de rôle
- Notification cliquable : redirige vers la ressource concernée
- Bouton "Tout marquer comme lu" et suppression individuelle
- Page /notifications : historique complet paginé avec filtres par type
- Préférences par type : email uniquement / in-app uniquement / les deux / aucun (dans /settings)

### 3.13 Recherche globale

Barre de recherche omnisciente accessible de partout dans l'application.

**Spécifications détaillées** :

- Raccourci universel Cmd/Ctrl+K : ouvre la palette de commande (style VS Code / Linear)
- Recherche en temps réel sur : Projets (nom, framework), Membres (nom, email), Équipes, Fichiers du projet actif, Historique IA (prompts récents), Actions rapides
- Résultats groupés par catégorie avec icône et description courte
- Navigation au clavier dans les résultats (flèches, Enter pour sélectionner, Escape pour fermer)
- Recherche dans le code du projet actif : Cmd/Ctrl+Shift+F ouvre un panneau de recherche dédié avec support regex et filtre par extension
- Historique des 10 dernières recherches avec suppression individuelle

### 3.14 Tableau de bord analytique

Visualiser les statistiques d'utilisation personnelles et d'équipe.

**Spécifications détaillées** :

- Sélecteur de période : 7 jours / 30 jours / 90 jours / personnalisé (date-range picker)
- Graphique tokens IA consommés dans le temps (courbe lissée, groupé par jour ou semaine)
- Graphique projets créés et modifiés (barres)
- Tableau des projets les plus actifs : nom, nb de prompts IA, nb de sauvegardes, tokens, dernier déploiement
- Statistiques de déploiement : nombre total, taux de succès, temps moyen de build
- Pour les Team Owner/Manager : onglet "Équipe" avec contributions par membre
- Barre de progression du quota mensuel : tokens utilisés / disponibles avec estimation de la date de saturation
- Export CSV de toutes les métriques de la période sélectionnée

### 3.15 Paramètres du compte

Gestion complète du profil, de la sécurité et des préférences utilisateur.

**Spécifications détaillées** :

- Onglet Profil : upload avatar (JPG/PNG/WebP max 2 MB, recadrage circulaire intégré), Nom complet, Pseudo public, Email (modification avec re-vérification), Bio courte, Liens réseaux sociaux
- Onglet Sécurité : modification du mot de passe (vérification du mot de passe actuel obligatoire), activation/désactivation 2FA (QR code TOTP + codes de secours), liste des sessions actives avec géolocalisation approximative et révocation
- Onglet Notifications : toggles par type d'événement pour email et in-app
- Onglet Apparence : Thème (Sombre / Clair / Système), Langue (FR, EN, AR…), Police de l'éditeur (JetBrains Mono, Fira Code, Cascadia Code), Taille de police
- Onglet Clés API : liste des tokens personnels (nom, portée, date d'expiration, dernière utilisation), bouton "Générer un nouveau token" (affiché une seule fois), révocation individuelle
- Onglet Danger Zone : suppression du compte en 2 étapes (mot de passe + saisie du texte "SUPPRIMER")

### 3.16 Facturation et plans

Gérer l'abonnement, les méthodes de paiement et l'historique des factures.

**Spécifications détaillées** :

- Plan actuel affiché avec ses limites : tokens/mois, projets max, membres max, fonctionnalités incluses
- Tableau comparatif des 3 plans avec toggle mensuel/annuel (réduction annuelle affichée)
- Historique des factures : date, montant, statut (Payé / En retard), lien téléchargement PDF
- Méthodes de paiement : liste des cartes avec derniers 4 chiffres, expiration, badge "Principale"
- Ajout de carte via Stripe Elements (sécurisé, PCI DSS compliant)
- Annulation d'abonnement : sondage de sortie (raison de résiliation) puis confirmation, annulation effective à la fin de la période
- Pour Enterprise : gestion des sièges (nb d'utilisateurs actifs / total), répartition des tokens entre équipes

### 3.17 Clés API personnelles

Générer et gérer des tokens d'accès pour intégrer WormGod.ai dans des scripts ou CI/CD.

**Spécifications détaillées** :

- Page accessible depuis /settings > onglet "Clés API"
- Chaque token a : un nom descriptif, une portée (lecture seule / lecture-écriture / déploiement), une date d'expiration optionnelle
- Le token est affiché en clair une seule fois à la création (modale avec alerte "Copiez-le maintenant, il ne sera plus visible")
- Bouton "Copier" dans la modale de création
- Liste des tokens existants : nom, portée, date de création, date d'expiration, dernière utilisation, bouton "Révoquer"
- Révocation immédiate : toutes les requêtes en cours avec ce token sont rejetées

---

## 4 — Système de rôles (7 niveaux)

WormGod.ai implémente **7 niveaux de rôles hiérarchiques**, du Viewer (niveau 1) au Super Admin (niveau 7). Chaque rôle dispose de responsabilités, permissions, actions interdites et pages accessibles spécifiques.

### 4.1 Super Admin — Niveau 7

> Accès absolu et illimité à l'ensemble de la plateforme WormGod.ai. Seul rôle pouvant modifier la configuration système, les plans tarifaires et suspendre n'importe quel compte. Typiquement attribué aux fondateurs ou aux ingénieurs d'infrastructure.

**Responsabilités** :

- Superviser l'ensemble des comptes, organisations et équipes de la plateforme
- Configurer les plans tarifaires, quotas de tokens et limites de projets
- Gérer les incidents de sécurité et les violations de politiques
- Accéder aux logs système, erreurs critiques et métriques d'infrastructure
- Modifier, suspendre ou supprimer tout compte utilisateur sans restriction
- Activer ou désactiver le mode maintenance de la plateforme
- Configurer les paramètres globaux (provider IA, SMTP, sécurité, sessions)
- Envoyer des notifications ou bannières globales à tous les utilisateurs

**Permissions accordées** :

- Accès à toutes les routes sans exception, y compris /admin/config
- Lecture et écriture sur tous les projets de tous les utilisateurs
- Création, modification et suppression des plans tarifaires
- Configuration SSO globale et des politiques de sécurité
- Export de toutes les données de la plateforme (utilisateurs, projets, logs)
- Suspension et suppression définitive de tout compte ou organisation
- Modification du rôle de n'importe quel utilisateur vers n'importe quel niveau
- Consultation et export de tous les audit logs
- Activation du mode maintenance (bloque l'accès pour les non-admins)
- Gestion des clés API de la plateforme et des intégrations système

**Actions interdites** :

- Aucune restriction — accès illimité à la totalité de la plateforme

**Pages accessibles** : `/ (landing)`, `/login`, `/register`, `/dashboard`, `/projects`, `/projects/:id/editor`, `/projects/:id/preview`, `/projects/:id/settings`, `/projects/:id/history`, `/settings`, `/notifications`, `/analytics`, `/teams`, `/teams/:id`, `/teams/:id/members`, `/teams/:id/settings`, `/teams/:id/roles`, `/invitations`, `/enterprise`, `/enterprise/teams`, `/enterprise/billing`, `/enterprise/sso`, `/enterprise/audit`, `/admin`, `/admin/users`, `/admin/organizations`, `/admin/logs`, `/admin/plans`, `/admin/config`.

### 4.2 Admin — Niveau 6

> Administrateur de plateforme avec droits étendus sur la gestion des utilisateurs et des organisations. Ne peut pas accéder aux paramètres système critiques ni modifier les plans tarifaires. Rôle attribué aux équipes support et modération.

**Responsabilités** :

- Gérer les comptes utilisateurs (création, modification, suspension, réactivation)
- Modérer les contenus signalés et traiter les demandes de support
- Consulter les statistiques globales d'utilisation de la plateforme
- Gérer les organisations Enterprise et leurs équipes
- Envoyer des emails ou notifications ciblées à des segments d'utilisateurs
- Consulter les logs d'audit pour détecter des anomalies

**Permissions accordées** :

- Accès au panneau /admin sauf /admin/config et /admin/plans
- Gestion des utilisateurs : lecture, modification du plan, suspension, réactivation
- Envoi de liens de réinitialisation de mot de passe à tout utilisateur
- Consultation complète des logs d'audit
- Gestion des organisations : lecture, modification, suspension
- Envoi de notifications globales et bannières
- Consultation des statistiques globales de la plateforme
- Accès en lecture à tous les projets (pour modération uniquement)

**Actions interdites** :

- Modifier les plans tarifaires ou les quotas globaux
- Accéder à /admin/config (paramètres système critiques)
- Supprimer définitivement des données sans validation Super Admin
- Modifier la configuration SSO globale
- Accéder au code source des projets des utilisateurs (hors modération signalée)
- Modifier son propre rôle ou celui d'un Super Admin

**Pages accessibles** : `/admin`, `/admin/users`, `/admin/organizations`, `/admin/logs`, `/dashboard`, `/projects`, `/analytics`, `/settings`, `/notifications`.

### 4.3 Enterprise Owner — Niveau 5

> Propriétaire d'une organisation Enterprise. Gère la facturation centralisée, toutes les équipes de l'organisation, la configuration SSO et les politiques de sécurité internes. Ce rôle existe uniquement dans le contexte d'un abonnement Enterprise.

**Responsabilités** :

- Gérer la facturation, l'abonnement Enterprise et les méthodes de paiement
- Créer, renommer et dissoudre des équipes au sein de l'organisation
- Configurer le SSO (SAML 2.0 / OIDC) pour forcer l'authentification via IdP
- Définir les politiques de sécurité internes (durée de session, 2FA obligatoire)
- Consulter les statistiques consolidées de toutes les équipes
- Consulter l'audit log complet de l'organisation
- Gérer les sièges et la répartition des tokens entre équipes

**Permissions accordées** :

- Accès complet à /enterprise et toutes ses sous-routes
- Gestion de la facturation : voir, modifier le plan, télécharger les factures
- Création et suppression d'équipes dans l'organisation
- Attribution du rôle Team Owner aux membres de l'organisation
- Configuration et activation/désactivation du SSO de l'organisation
- Consultation de l'audit log de l'organisation (toutes les équipes)
- Modification des paramètres de sécurité de l'organisation
- Invitation de nouveaux membres au niveau organisation
- Transfert de propriété d'une équipe à un autre membre

**Actions interdites** :

- Accéder aux données ou projets d'autres organisations
- Modifier les plans tarifaires globaux de la plateforme
- Accéder au panel /admin (réservé Super Admin / Admin)
- Promouvoir un membre au rôle Admin ou Super Admin
- Modifier la configuration système globale de WormGod.ai

**Pages accessibles** : `/enterprise`, `/enterprise/teams`, `/enterprise/billing`, `/enterprise/sso`, `/enterprise/audit`, `/teams/:id`, `/teams/:id/members`, `/teams/:id/settings`, `/teams/:id/roles`, `/dashboard`, `/projects`, `/projects/:id/editor`, `/analytics`, `/settings`.

### 4.4 Team Owner — Niveau 4

> Propriétaire d'une ou plusieurs équipes. Gère tous les aspects de son équipe : membres, rôles, projets, intégrations. Peut inviter jusqu'au niveau Team Manager. Seul Team Owner peut dissoudre l'équipe.

**Responsabilités** :

- Gérer l'ensemble des membres de l'équipe et leurs rôles
- Définir et personnaliser la matrice de permissions de l'équipe
- Créer, modifier, archiver et supprimer des projets d'équipe
- Configurer les intégrations de l'équipe (GitHub, Vercel, Slack)
- Inviter des membres jusqu'au niveau Team Manager
- Transférer ou dissoudre l'équipe si nécessaire

**Permissions accordées** :

- Accès complet à /teams/:id et toutes ses sous-routes
- Invitation et retrait de membres (tous niveaux jusqu'à Team Manager)
- Attribution et modification des rôles dans l'équipe
- Création, modification, archivage et suppression de projets d'équipe
- Configuration des paramètres et intégrations de l'équipe
- Déploiement de tous les projets de l'équipe
- Personnalisation de la matrice de permissions (/teams/:id/roles)
- Consultation des statistiques complètes de l'équipe
- Transfert de la propriété de l'équipe à un autre membre

**Actions interdites** :

- Accéder aux équipes dont il n'est pas propriétaire ou membre
- Modifier la facturation de l'organisation Enterprise
- Promouvoir un membre au rôle Enterprise Owner ou au-delà
- Accéder au panel /admin
- Modifier la configuration globale de la plateforme

**Pages accessibles** : `/teams`, `/teams/:id`, `/teams/:id/members`, `/teams/:id/settings`, `/teams/:id/roles`, `/invitations`, `/projects`, `/projects/:id/editor`, `/projects/:id/preview`, `/projects/:id/settings`, `/projects/:id/history`, `/dashboard`, `/analytics`, `/settings`, `/notifications`.

### 4.5 Team Manager — Niveau 3

> Gestionnaire d'équipe pouvant coordonner le travail, inviter des développeurs et gérer les projets. Ne peut pas modifier la structure de l'équipe ni changer les rôles Team Owner. Rôle intermédiaire entre le propriétaire et les développeurs.

**Responsabilités** :

- Coordonner le travail quotidien de l'équipe
- Inviter de nouveaux membres (niveau Developer ou Viewer uniquement)
- Créer et assigner des projets aux membres
- Suivre l'activité et les statistiques de l'équipe
- Gérer les membres (sans pouvoir retirer un Team Owner)
- Déployer les projets de l'équipe

**Permissions accordées** :

- Invitation de membres (rôle Developer ou Viewer uniquement)
- Création et modification de projets d'équipe
- Attribution des rôles Developer et Viewer
- Consultation des statistiques de l'équipe
- Déploiement des projets de l'équipe
- Accès complet à l'éditeur IA pour les projets de l'équipe
- Annulation et relance d'invitations en attente

**Actions interdites** :

- Retirer un Team Owner ou un autre Team Manager
- Modifier les paramètres globaux de l'équipe
- Accéder à la facturation (personnelle ou organisation)
- Supprimer ou dissoudre l'équipe
- Promouvoir un membre au rôle Team Owner ou au-delà
- Personnaliser la matrice de permissions
- Accéder au panel /admin

**Pages accessibles** : `/teams/:id`, `/teams/:id/members`, `/invitations`, `/projects`, `/projects/:id/editor`, `/projects/:id/preview`, `/projects/:id/settings`, `/projects/:id/history`, `/dashboard`, `/analytics`, `/settings`, `/notifications`.

### 4.6 Developer — Niveau 2

> Développeur membre d'une équipe ou propriétaire de projets personnels. Accès complet à l'éditeur IA, à la création de projets et au déploiement de ses propres projets. Rôle standard pour tout développeur actif sur la plateforme.

**Responsabilités** :

- Créer et gérer ses projets personnels (selon les limites du plan)
- Utiliser le chat IA pour générer, modifier et déboguer du code
- Collaborer sur les projets partagés selon son rôle de partage
- Déployer ses projets vers les plateformes intégrées
- Gérer ses clés API personnelles
- Configurer ses préférences, thème et notifications

**Permissions accordées** :

- Création de projets personnels (quota selon plan : 3 Starter, illimité Pro/Enterprise)
- Accès complet à l'éditeur IA avec quota tokens selon plan
- Modification des projets partagés si rôle de partage Editor ou Owner
- Déploiement de ses propres projets vers Vercel, Netlify, Supabase
- Export du code source de ses projets
- Consultation de ses statistiques personnelles
- Gestion de son profil, sécurité, 2FA et clés API
- Participation à des équipes en tant que membre

**Actions interdites** :

- Accéder aux projets non partagés des autres membres
- Modifier les paramètres d'une équipe (sauf si Team Manager ou au-delà)
- Inviter des membres dans une équipe (sauf si Team Manager ou au-delà)
- Accéder à la facturation de l'organisation
- Consulter les statistiques globales de l'équipe (lecture seule des siennes)
- Accéder au panel /admin
- Modifier la matrice de permissions

**Pages accessibles** : `/dashboard`, `/projects`, `/projects/:id/editor`, `/projects/:id/preview`, `/projects/:id/settings`, `/projects/:id/history`, `/settings`, `/notifications`, `/analytics`, `/invitations`, `/teams/:id (lecture)`.

### 4.7 Viewer — Niveau 1

> Accès en lecture seule aux projets auxquels il a été explicitement invité. Idéal pour les clients, les membres de jury académique, les partenaires non-techniques ou les responsables qui souhaitent suivre l'avancement sans modifier le code.

**Responsabilités** :

- Consulter les projets partagés pour lesquels une invitation a été acceptée
- Visualiser les prévisualisations du rendu des projets
- Laisser des commentaires sur les projets si la fonctionnalité est activée
- Télécharger les exports mis à disposition par le propriétaire

**Permissions accordées** :

- Lecture du code source des projets auxquels il a accès (Viewer)
- Prévisualisation des projets en mode lecture seule
- Ajout de commentaires sur les fichiers (si activé par le propriétaire)
- Téléchargement des exports rendus disponibles explicitement
- Accès à son propre profil et ses paramètres personnels
- Réception et consultation des notifications le concernant

**Actions interdites** :

- Modifier le code source ou les fichiers d'un projet
- Utiliser le chat IA (aucune génération de code)
- Déployer un projet ou lancer un build
- Inviter des membres ou modifier les accès
- Accéder aux paramètres d'un projet ou d'une équipe
- Voir les projets qui ne lui ont pas été explicitement partagés
- Créer de nouveaux projets (sauf upgrade vers Developer)
- Consulter les statistiques d'usage ou les logs

**Pages accessibles** : `/projects/:id/preview (lecture seule)`, `/dashboard (projets partagés uniquement)`, `/settings (profil personnel uniquement)`, `/notifications`.

---

## 5 — Rôles de partage de projet

Les rôles de partage s'appliquent **par projet**, indépendamment du rôle système de l'utilisateur. Un Developer peut être Project Owner d'un projet et Project Viewer d'un autre.

### 5.1 Project Owner — Propriétaire du projet

> Créateur ou responsable principal du projet. Contrôle total sur le projet, ses membres et son cycle de vie. Il peut transférer la propriété à un autre membre.

**Cas d'usage** : Développeur qui crée son propre projet ou Team Owner qui crée un projet d'équipe.

| Lecture | Écriture | Modification | Suppression | Invitation | Déploiement | Paramètres | Transfert |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

**Permissions accordées** :

- Lire le code source complet
- Modifier tous les fichiers et l'arborescence
- Utiliser le chat IA sans restriction (quota du plan)
- Inviter des membres et définir leurs rôles de partage
- Modifier les paramètres du projet (nom, visibilité, intégrations, variables d'env)
- Déployer le projet vers les plateformes configurées
- Archiver ou supprimer définitivement le projet
- Transférer la propriété à un autre membre
- Connecter et déconnecter les intégrations (GitHub, Vercel, Netlify)
- Générer et révoquer les liens de partage public

**Actions interdites** :

- Aucune restriction sur ce projet

### 5.2 Project Editor — Éditeur du projet

> Collaborateur actif avec droits de lecture et d'écriture. Peut coder, utiliser l'IA et déployer, mais ne peut pas gérer les membres ni supprimer le projet.

**Cas d'usage** : Développeur collaborant sur un projet d'équipe, sous-traitant invité à contribuer.

| Lecture | Écriture | Modification | Suppression | Invitation | Déploiement | Paramètres | Transfert |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ | ❌ |

**Permissions accordées** :

- Lire le code source complet
- Modifier tous les fichiers et l'arborescence
- Créer, renommer et supprimer des fichiers/dossiers
- Utiliser le chat IA (quota du plan partagé)
- Sauvegarder et déployer le projet
- Consulter l'historique des modifications IA
- Consulter les paramètres du projet en lecture

**Actions interdites** :

- Inviter de nouveaux membres ou modifier les rôles existants
- Supprimer ou archiver le projet
- Modifier les paramètres du projet (nom, visibilité, intégrations)
- Transférer la propriété
- Ajouter ou modifier des variables d'environnement
- Connecter ou déconnecter des intégrations

### 5.3 Project Viewer — Lecteur du projet

> Accès en lecture seule. Peut voir le code et la prévisualisation mais n'interagit pas avec le projet. Idéal pour les clients, jurys ou partenaires voulant suivre l'avancement.

**Cas d'usage** : Client souhaitant suivre l'avancement, membre du jury de soutenance, responsable non-technique.

| Lecture | Écriture | Modification | Suppression | Invitation | Déploiement | Paramètres | Transfert |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |

**Permissions accordées** :

- Lire le code source (sans pouvoir le modifier)
- Visualiser la prévisualisation du projet
- Consulter l'historique de l'activité du projet
- Laisser des commentaires si activé par le Project Owner
- Télécharger les exports mis à disposition explicitement

**Actions interdites** :

- Modifier, créer ou supprimer des fichiers
- Utiliser le chat IA ou générer du code
- Déployer ou lancer un build
- Inviter des membres ou modifier les accès
- Modifier les paramètres du projet
- Voir les variables d'environnement sensibles

---

## 6 — Matrice des permissions

Matrice complète des **42 actions** par rôle système, organisée par catégories.

**Légende des colonnes** : S.Admin = Super Admin · Admin · E.Owner = Enterprise Owner · T.Owner = Team Owner · T.Mgr = Team Manager · Dev = Developer · Viewer

### 6.1 Projets

| Action | S.Admin | Admin | E.Owner | T.Owner | T.Mgr | Dev | Viewer |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Créer un projet personnel | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| Créer un projet d'équipe | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ |
| Modifier le code (éditeur) | ✅ | ❌ | ✅ | ✅ | ✅ | ✅ | ❌ |
| Utiliser le chat IA | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| Prévisualiser un projet | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Déployer un projet | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| Archiver un projet | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| Supprimer un projet | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| Dupliquer un projet | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| Exporter le code source | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| Partager un projet (inviter) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| Voir l'historique IA du projet | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| Gérer les variables d'env | ✅ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ |
| Connecter une intégration | ✅ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ |

### 6.2 Équipes

| Action | S.Admin | Admin | E.Owner | T.Owner | T.Mgr | Dev | Viewer |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Créer une équipe | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ |
| Inviter un membre (Developer) | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ |
| Inviter un membre (Team Manager) | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| Inviter un membre (Team Owner) | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Retirer un membre | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| Modifier le rôle d'un membre | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| Voir les membres de l'équipe | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| Modifier les paramètres équipe | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| Personnaliser la matrice perms | ✅ | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ |
| Dissoudre une équipe | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |
| Transférer la propriété équipe | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ |

### 6.3 Organisation

| Action | S.Admin | Admin | E.Owner | T.Owner | T.Mgr | Dev | Viewer |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Accéder à l'espace Enterprise | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Gérer la facturation | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Configurer le SSO | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Consulter l'audit log org | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Créer des équipes Enterprise | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |

### 6.4 Administration

| Action | S.Admin | Admin | E.Owner | T.Owner | T.Mgr | Dev | Viewer |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Accéder au panel /admin | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Gérer tous les utilisateurs | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Modifier les plans tarifaires | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Configurer les paramètres sys | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Activer le mode maintenance | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Consulter les logs système | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Suspendre un compte | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |

### 6.5 Compte

| Action | S.Admin | Admin | E.Owner | T.Owner | T.Mgr | Dev | Viewer |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Modifier son profil | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Activer le 2FA | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Générer des clés API | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| Consulter ses statistiques | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| Supprimer son compte | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

---

## 7 — Composants UI

Détail des **15 composants UI principaux** de l'interface, avec leurs spécifications techniques précises (couleurs, dimensions, animations, états).

### 7.1 Navigation — Header global

Barre de navigation supérieure persistante sur toutes les pages authentifiées.

**Spécifications** :

- Hauteur fixe : 56px
- Fond : bg-slate-950, bordure inférieure : border-b border-slate-800
- Gauche : Logo WormGod.ai (cliquable → /dashboard). Logo SVG custom, taille 28px + texte 16px font-bold
- Centre : Barre de recherche globale (largeur 400px max, raccourci Cmd+K affiché). Fond bg-slate-800, border-slate-700, border-radius 8px, placeholder text-slate-500
- Droite : Icône Notifications (Bell, 20px) avec badge rouge (10px, font-10px) | Icône Aide (HelpCircle, 20px) | Avatar utilisateur circulaire 32px (initiales ou photo)
- Espacement entre icônes de droite : 8px (gap-2)
- Z-index : 30 (passe au-dessus du contenu, sous les modals z-50)

### 7.2 Navigation — Sidebar principale

Menu latéral gauche de navigation entre les grandes sections de l'application.

**Spécifications** :

- Largeur expandée : 240px | Largeur réduite (icônes seules) : 64px | Transition : 200ms ease-in-out
- Fond : bg-slate-900, bordure droite : border-r border-slate-800
- Logo + nom de l'application en haut (56px, aligné avec le header)
- Items de navigation : icône 16px (Lucide React) + label 13px font-medium, padding px-3 py-2.5, border-radius 8px
- État inactif : text-slate-400, fond transparent, hover : text-slate-200 bg-slate-800/60
- État actif : text-white bg-violet-700/20 border border-violet-700/40, trait gauche 2px bg-violet-500
- Bas de sidebar : avatar + nom utilisateur + version, texte text-slate-600 text-xs
- Mobile : Hamburger menu (z-50) + overlay sombre (bg-black/60) + slide-in depuis la gauche

### 7.3 Bouton Primaire

Action principale. Utilisé pour : Enregistrer, Créer, Déployer, Confirmer.

**Spécifications** :

- Fond : bg-violet-700 (#6B21A8), hover : bg-violet-600 (#7C3AED), active : bg-violet-800 (#5B21B6)
- Texte : text-white font-medium text-sm (14px)
- Padding : px-4 py-2 (32px × hauteur auto) — Variante Large : px-6 py-3
- Border-radius : 8px
- Icône optionnelle : 16px, gap-2 avec le label, positionnée à gauche
- Disabled : opacity-50, cursor-not-allowed, interactivité désactivée
- Loading : spinner animé (16px) remplace l'icône, bouton désactivé pendant le chargement
- Transition : all 150ms ease-in-out
- Focus ring : ring-2 ring-violet-500 ring-offset-2 ring-offset-slate-950

### 7.4 Bouton Secondaire

Action secondaire ou alternative. Utilisé pour : Annuler, Voir plus, Export.

**Spécifications** :

- Fond : transparent, bordure : border border-slate-600, hover : bg-slate-800 border-slate-500
- Texte : text-slate-300, hover : text-white
- Mêmes dimensions et border-radius que le bouton primaire
- Variante Ghost (sans bordure) : text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 — pour actions tertiaires comme les menus
- Variante Danger : border-red-800 text-red-400 hover:bg-red-900/20 hover:border-red-600 — pour actions destructives

### 7.5 Champ de formulaire (Input)

Input texte, email, password, search. Standard de tous les formulaires.

**Spécifications** :

- Label au-dessus : text-slate-300 text-xs font-medium mb-1
- Fond : bg-slate-800, bordure : border border-slate-700, focus : border-violet-500 ring-1 ring-violet-500/30
- Texte saisi : text-white text-sm, placeholder : text-slate-500
- Padding : px-3 py-2 (hauteur effective ~38px)
- Border-radius : 8px
- Icône gauche optionnelle (ex : Search, Mail) : 16px text-slate-500, padding-left ajusté à pl-10
- Bouton droit optionnel (ex : eye pour password) : 16px text-slate-500, cursor-pointer
- État erreur : border-red-500, message d'erreur en dessous text-red-400 text-xs mt-1
- État succès : border-emerald-500, message optionnel text-emerald-400 text-xs mt-1
- Message d'aide (hint) : text-slate-500 text-xs mt-1
- Disabled : opacity-50, bg-slate-900, cursor-not-allowed

### 7.6 Select / Dropdown

Sélection d'une option parmi une liste. Utilisé pour : rôles, frameworks, périodes.

**Spécifications** :

- Apparence identique à l'input avec une icône ChevronDown à droite (16px text-slate-500)
- Menu déroulant : fond bg-slate-800, bordure border-slate-700, border-radius 8px, ombre shadow-lg shadow-black/40
- Options : px-3 py-2 text-sm text-slate-300, hover : bg-slate-700 text-white
- Option sélectionnée : text-white bg-violet-700/20 avec icône Check à droite
- Animation ouverture : fade-in + translateY(-4px → 0) en 120ms
- z-index : 20 (au-dessus du contenu normal, sous les modals)

### 7.7 Modal

Fenêtre contextuelle pour les actions importantes, formulaires et confirmations.

**Spécifications** :

- Overlay : bg-black/60 backdrop-blur-sm, couvre toute la fenêtre, z-index 50
- Fenêtre : fond bg-slate-900, bordure border-slate-700/50, border-radius 16px, ombre shadow-2xl
- Largeur : sm 400px / md 520px / lg 680px — hauteur max 90vh avec scroll interne
- En-tête : titre text-white font-semibold 16px + bouton X (20px text-slate-400 hover:text-white), padding px-6 py-4
- Corps : padding px-6 py-4, texte text-slate-300 text-sm, séparé de l'en-tête par border-b border-slate-800
- Pied : padding px-6 py-4, boutons alignés à droite (gap-3), séparé par border-t border-slate-800
- Animation ouverture : opacity 0→1 + scale 95%→100% en 150ms ease-out
- Animation fermeture : opacity 1→0 + scale 100%→95% en 100ms ease-in
- Fermeture : clic sur overlay, touche Escape, ou bouton X. Désactivée pour les modals de confirmation critique

### 7.8 Toast / Notification temporaire

Message d'état affiché temporairement en overlay pour confirmer ou alerter.

**Spécifications** :

- Position : coin inférieur droit (bottom-4 right-4), z-index 60
- Largeur : 320px max, hauteur auto
- Durée affichage : 4 secondes (auto-fermeture), prolongé à 6s si l'utilisateur survole
- Succès : fond bg-emerald-900/90 border-emerald-700/50, icône CheckCircle text-emerald-400
- Erreur : fond bg-red-900/90 border-red-700/50, icône XCircle text-red-400
- Avertissement : fond bg-amber-900/90 border-amber-700/50, icône AlertTriangle text-amber-400
- Info : fond bg-blue-900/90 border-blue-700/50, icône Info text-blue-400
- Structure : border-radius 12px, padding px-4 py-3, flex avec icône+texte+bouton fermeture
- Texte : title text-white text-sm font-medium, description text-slate-300 text-xs
- Bouton fermeture : X 14px text-slate-500 hover:text-white, à droite
- Empilement : max 3 toasts visibles simultanément, les anciens poussés vers le haut
- Animation entrée : slide-in depuis la droite + fade-in en 200ms

### 7.9 Badge de statut

Indicateur compact de statut, de type ou de rôle.

**Spécifications** :

- Forme pill : border-radius 9999px, padding px-2 py-0.5
- Taille texte : 11px, font-medium, uppercase optionnel selon le contexte
- Actif / Déployé : bg-emerald-900/50 text-emerald-300 border border-emerald-700/40
- Archivé : bg-slate-700/50 text-slate-400 border border-slate-600/40
- En attente : bg-amber-900/50 text-amber-300 border border-amber-700/40
- Erreur : bg-red-900/50 text-red-300 border border-red-700/40
- Info / Nouveau : bg-blue-900/50 text-blue-300 border border-blue-700/40
- Rôles : même système de couleurs que la hiérarchie des rôles (violet = Super Admin, orange = Admin…)

### 7.10 Table de données

Tableau pour l'affichage de listes d'entités (utilisateurs, membres, factures, logs).

**Spécifications** :

- En-tête : fond bg-slate-900, texte text-slate-500 text-xs font-medium uppercase tracking-widest, padding px-4 py-3
- Colonnes triables : icône ChevronUp/Down 12px à droite du label, couleur text-violet-400 quand actif
- Lignes : fond bg-slate-900/40 par défaut, hover bg-slate-800/40, transition 100ms
- Séparateurs horizontaux : border-b border-slate-800/50
- Cellule texte principal : text-slate-200 text-sm
- Cellule texte secondaire : text-slate-500 text-xs
- Cellule action : boutons ghost (Edit, Delete…) cachés par défaut, visibles au hover de la ligne
- Pagination : boutons Précédent/Suivant + numéros de page, texte "1–20 sur 156 résultats"
- État vide : illustration + texte centré "Aucun résultat pour ces filtres" + CTA si applicable
- État chargement : skeleton loader animé (shimmer effect) sur chaque cellule

### 7.11 Carte de projet

Représentation visuelle d'un projet dans la grille /projects.

**Spécifications** :

- Fond : bg-slate-900 border border-slate-800, border-radius 12px
- Hover : border-slate-600, translateY(-2px), shadow-lg — transition 150ms
- Zone d'aperçu : hauteur 120px, fond dégradé ou screenshot du projet, border-radius 8px en haut
- Corps : padding px-4 py-3
- Nom du projet : text-white font-semibold text-sm, une ligne avec text-ellipsis
- Framework badge : sous le nom, taille 11px, couleur selon framework (React=bleu, Vue=vert, Next=blanc…)
- Date : text-slate-500 text-xs "il y a X heures/jours" (date relative)
- Avatars collaborateurs : rangée de cercles 20px, chevauchement -6px, max 3 + "+N" si plus
- Menu contextuel (···) : top-right de la carte, visible au hover, 3 points verticaux, ouvre un dropdown
- Dropdown : Ouvrir, Paramètres, Partager, Dupliquer, Archiver, Supprimer (rouge)

### 7.12 Zone d'éditeur de code

Le composant central de l'application — Monaco Editor configuré.

**Spécifications** :

- Fond : #0f1117 (bg-slate-950 légèrement plus sombre que le fond global)
- Police : JetBrains Mono 13px, line-height 20px
- Numéros de ligne : text-slate-600 (non sélectionnable)
- Ligne courante : surlignage bg-slate-800/40
- Coloration syntaxique : thème personnalisé "WormGod Dark" (inspiré One Dark Pro)
- → Keywords : #C792EA (violet clair), Strings : #C3E88D (vert), Numbers : #F78C6C (orange)
- → Functions : #82AAFF (bleu), Comments : #546E7A (gris bleuté), Operators : #89DDFF (cyan)
- Diff IA — ajout : fond rgba(0,255,136,0.08) + bordure gauche 2px #00ff88
- Diff IA — suppression : fond rgba(255,68,68,0.08) + bordure gauche 2px #ff4444 + texte barré
- Diff IA — modification : fond rgba(68,136,255,0.08) + bordure gauche 2px #4488ff
- Minimap : activée par défaut, masquable, largeur 80px à droite
- Barre d'onglets fichiers : fond bg-slate-900, onglet actif bg-slate-800 text-white, inactif text-slate-500
- Barre de statut inférieure : fond bg-slate-900 border-t border-slate-800, text-slate-500 text-xs

### 7.13 Zone de chat IA

Panneau latéral droit de conversation avec l'assistant IA.

**Spécifications** :

- Largeur : 360px (redimensionnable par drag), fond bg-slate-900 border-l border-slate-800
- En-tête : "Assistant IA" + badge modèle actif + icône d'engrenage (paramètres IA)
- Messages Utilisateur : fond bg-violet-900/25 border border-violet-700/30, border-radius 12px, aligné à droite, padding px-4 py-3
- Messages IA : fond bg-slate-800/60, border-radius 12px, aligné à gauche, padding px-4 py-3
- Code blocks dans les réponses IA : fond bg-slate-950 font-mono text-xs, border-radius 6px, bouton "Copier" top-right
- Indicateur de frappe IA : 3 points animés (fade pulsant) dans une bulle bg-slate-800
- Zone de saisie : fond bg-slate-800 border border-slate-700, border-radius 12px, padding px-4 py-3, multi-lignes (auto-resize)
- Bouton Envoyer : bg-violet-700 rounded-lg, icône Send 16px, raccourci Cmd+Enter affiché en hint
- Compteur tokens : texte discret sous la zone de saisie "X tokens utilisés / Y disponibles ce mois"
- Boutons d'action sur suggestions : "Appliquer" (bg-emerald-700) et "Refuser" (bg-red-900 text-red-300)

### 7.14 Stepper d'onboarding

Indicateur de progression multi-étapes pour le flux d'onboarding.

**Spécifications** :

- Barre de progression supérieure : hauteur 4px bg-slate-800 avec remplissage bg-violet-600 (transition width 300ms)
- Étapes : cercles numérotés 32px, actif bg-violet-700 text-white, fait bg-violet-900/50 text-violet-400 avec icône Check, à venir bg-slate-800 text-slate-500
- Connecteur entre étapes : ligne 1px bg-slate-700 (fait : bg-violet-700)
- Label de l'étape : text-slate-400 text-xs en dessous du cercle, actif text-white
- Contenu de l'étape : centré, max-width 480px, padding vertical 48px
- Boutons navigation : "Retour" (secondaire, gauche) | "Passer" (ghost, centre) | "Continuer" (primaire, droite)

### 7.15 Indicateur de quota IA

Barre de progression affichant la consommation mensuelle de tokens IA.

**Spécifications** :

- Affiché dans le dashboard et dans la zone de chat IA
- Barre : hauteur 6px, fond bg-slate-800, remplissage coloré selon pourcentage
- Couleur barre : < 70% → bg-violet-600 | 70–89% → bg-amber-500 | ≥ 90% → bg-red-500 (avec animation pulse)
- Texte sous la barre : "X,XXX / Y,000 tokens utilisés ce mois"
- Bouton "Mettre à niveau" affiché si > 80% et plan non Enterprise
- Tooltip au survol : "Renouvellement le JJ/MM/AAAA"

---

## 8 — Charte graphique

Système de design complet pour WormGod.ai : palette violette, typographie, espacements, arrondis et états UI.

### 8.1 Palette de couleurs — Primaire (Violet)

| Niveau | Code Hex | Usage |
|---|---|---|
| 950 | `#2e1065` | Fond profond |
| 900 | `#4a044e` | — |
| 800 | `#6b21a8` | Couleur principale |
| 700 | `#7c3aed` | Boutons primaires |
| 600 | `#9333ea` | Hover |
| 500 | `#a855f7` | Focus ring |
| 400 | `#c084fc` | Accents |
| 300 | `#d8b4fe` | Texte accentué |

### 8.2 Palette de couleurs — Neutres (Slate)

| Niveau | Code Hex | Usage |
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

| État | Fond | Texte | Bordure | Usage |
|---|---|---|---|---|
| Succès | `#064e3b` | `#6ee7b7` | `#065f46` | Opération réussie |
| Erreur | `#450a0a` | `#fca5a5` | `#7f1d1d` | Problème détecté |
| Avertissement | `#451a03` | `#fcd34d` | `#78350f` | Attention requise |
| Information | `#0c1a4e` | `#93c5fd` | `#1d4ed8` | Notification neutre |

### 8.4 Typographie

| Rôle | Taille | Graisse | Police | Usage |
|---|---|---|---|---|
| Display H1 | 48px / 3rem | 800 | Inter | Hero landing page |
| Titre H2 | 32px / 2rem | 700 | Inter | Titres de section |
| Titre H3 | 20px / 1.25rem | 600 | Inter | Sous-titres, cartes |
| Body large | 16px / 1rem | 400 | Inter | Texte de description |
| Body | 14px / 0.875rem | 400 | Inter | Texte principal UI |
| Small / label | 12px / 0.75rem | 500 | Inter | Labels, badges, captions |
| Code / mono | 13px / 0.8125rem | 400 | JetBrains Mono | Éditeur, routes, tokens |

### 8.5 Système d'espacement (base 8px)

| Token | Valeur | Usage |
|---|---|---|
| `xs` | 4px | Espacement intérieur compact |
| `sm` | 8px | Padding boutons compacts |
| `md` | 16px | Padding standard cards/inputs |
| `lg` | 24px | Espacement entre sections |
| `xl` | 32px | Marges de layout |
| `2xl` | 48px | Espacement grandes sections |
| `3xl` | 64px | Hero padding vertical |

### 8.6 Arrondis (border-radius)

| Token | Valeur | Usage |
|---|---|---|
| `sm` | 4px | Badges, tags |
| `md` | 8px | Boutons, inputs, menus |
| `lg` | 12px | Cartes, modals |
| `xl` | 16px | Panneaux, sections |
| `2xl` | 24px | Hero cards, feature blocks |
| `full` | 9999px | Badges pill, avatars, toggles |

---

## 9 — Parcours utilisateurs

**17 parcours utilisateurs complets** détaillant chaque étape avec son détail technique, son action API et ses conditions, organisés en 7 catégories.

### 9.1 Catégorie : Authentification

#### 9.1.1 Inscription d'un nouvel utilisateur

**1. Visite la page d'accueil** → `/`
   - *Détail* : L'utilisateur arrive sur /, le header affiche "Connexion" et "Démarrer gratuitement"

**2. Clique sur "Démarrer gratuitement"**
   - *Détail* : Bouton primaire violet dans le header ou la section Hero
   - ▶ *Action technique* : `Redirection vers /register`

**3. Remplit le formulaire d'inscription** → `/register`
   - *Détail* : Nom complet, email, mot de passe (indicateur de force), confirmation, case CGU obligatoire. Option : code d'invitation.

**4. Soumet le formulaire**
   - *Détail* : Validation côté client (email format, password ≥8 car., mots de passe identiques, CGU cochées)
   - ▶ *Action technique* : `POST /auth/register via Supabase Auth`

**5. Compte créé avec succès**
   - *Détail* : Toast succès : "Compte créé !". Si confirmation email activée : message d'information affiché.

**6. Redirection vers l'onboarding** → `/onboarding`
   - *Détail* : Accès automatique à l'espace de configuration initiale

**7. Étape 1 — Profil**
   - *Détail* : Upload avatar optionnel, bio courte, pseudo public. Bouton "Continuer" ou "Passer".

**8. Étape 2 — Préférences**
   - *Détail* : Framework préféré (React, Vue, Next.js…), thème (Sombre/Clair), langue interface.

**9. Étape 3 — Premier projet**
   - *Détail* : Option : créer un projet maintenant ou passer. Si créé : modale de création.
   - ▶ *Action technique* : `Optionnel : POST /projects`

**10. Étape 4 — Tour interactif**
   - *Détail* : Tooltips guidés sur les éléments clés de l'interface (sidebar, éditeur, chat IA). Bouton "Ignorer le tour" disponible.

**11. Fin de l'onboarding → Dashboard** → `/dashboard`
   - *Détail* : L'utilisateur arrive sur son tableau de bord personnel, prêt à travailler.


#### 9.1.2 Connexion et accès à l'application

**1. Accède à la page de connexion** → `/login`
   - *Détail* : Via le bouton "Se connecter" du header, ou redirection automatique depuis une URL protégée

**2. Saisit ses identifiants**
   - *Détail* : Email + mot de passe. Toggle visibilité du mot de passe disponible.

**3. Clique sur "Se connecter"**
   - *Détail* : Validation client, puis requête Supabase Auth.
   - ▶ *Action technique* : `POST /auth/token via Supabase`

**4. Si 2FA activé**
   - *Détail* : Une étape supplémentaire apparaît : saisie du code TOTP depuis l'app authenticator.
   - ◆ *Condition* : Seulement si 2FA activé dans les paramètres

**5. Connexion réussie**
   - *Détail* : Session créée, JWT stocké. Toast "Connexion réussie."

**6. Redirection intelligente** → `/dashboard`
   - *Détail* : Si l'utilisateur tentait d'accéder à une URL protégée, il y est redirigé. Sinon → /dashboard


#### 9.1.3 Réinitialisation du mot de passe

**1. Clique sur "Mot de passe oublié ?"** → `/forgot-password`
   - *Détail* : Lien sous le formulaire de connexion

**2. Saisit son adresse email**
   - *Détail* : Champ email simple. Le message de confirmation est identique que l'email existe ou non (sécurité anti-énumération).

**3. Reçoit l'email de réinitialisation**
   - *Détail* : Email contient un lien unique avec token, valable 1 heure. Expéditeur : no-reply@wormgod.ai

**4. Ouvre le lien dans l'email** → `/reset-password?token=…`
   - *Détail* : Le lien contient un token dans l'URL. Si expiré → message d'erreur + lien pour faire une nouvelle demande.

**5. Saisit son nouveau mot de passe**
   - *Détail* : Champ nouveau mot de passe + indicateur de force + champ confirmation.

**6. Valide la réinitialisation**
   - *Détail* : Le token est vérifié, le mot de passe mis à jour, toutes les autres sessions sont invalidées.
   - ▶ *Action technique* : `PATCH /auth/user via Supabase`

**7. Redirection vers la connexion** → `/login`
   - *Détail* : Toast "Mot de passe mis à jour. Vous pouvez vous connecter."


### 9.2 Catégorie : Projets

#### 9.2.1 Création d'un premier projet

**1. Sur le dashboard, clique "Nouveau projet"** → `/dashboard`
   - *Détail* : Bouton primaire en haut à droite du dashboard

**2. Modale de création s'ouvre**
   - *Détail* : Champs : Nom du projet (requis, max 80 car.), Description (optionnel), Framework (select), Template (grille visuelle), Visibilité (Privé / Équipe / Public).

**3. Sélectionne un framework**
   - *Détail* : Dropdown : React 18, Vue 3, Next.js 14, Node.js 20, Python FastAPI, SvelteKit, Remix, Astro. L'icône du framework s'affiche.
   - ▶ *Action technique* : `Mise à jour des templates disponibles selon le framework`

**4. Sélectionne un template**
   - *Détail* : Cartes visuelles : Vide, Starter (hello world), Full-stack (frontend + API + DB), Dashboard (charts + tables). Chaque carte montre les dépendances incluses.

**5. Valide la création**
   - *Détail* : Vérification du quota (plan Starter : 3 projets max). Si quota atteint : message d'upgrade.
   - ▶ *Action technique* : `POST /api/projects`

**6. Redirection vers l'éditeur** → `/projects/:id/editor`
   - *Détail* : Le projet est créé, l'éditeur s'ouvre avec la structure initiale du template.

**7. L'IA propose une structure**
   - *Détail* : Message automatique dans le chat IA : "Voici la structure de votre projet. Que souhaitez-vous construire ?" avec suggestions contextuelles.


#### 9.2.2 Génération de code par IA

**1. Ouvre le panneau de chat IA** → `/projects/:id/editor`
   - *Détail* : Le panneau est à droite de l'éditeur (360px). Si fermé, bouton "Chat IA" dans la barre supérieure.

**2. Tape un prompt en langage naturel**
   - *Détail* : Exemple : "Crée un composant de carte produit avec image, titre, prix et bouton d'ajout au panier en TypeScript et Tailwind CSS"

**3. Envoie le prompt (Cmd+Enter ou bouton)**
   - *Détail* : L'IA reçoit le contexte complet : fichiers ouverts, framework détecté, erreurs actives, historique de la conversation.
   - ▶ *Action technique* : `POST /api/ai/chat avec le contexte projet`

**4. Réponse IA en streaming**
   - *Détail* : Les tokens apparaissent progressivement. L'indicateur de frappe (3 dots) est remplacé par le texte au fur et à mesure.

**5. Diff coloré affiché**
   - *Détail* : Lignes ajoutées : fond vert clair #00ff88/8%. Lignes supprimées : fond rouge #ff4444/8% + texte barré. Lignes modifiées : fond bleu #4488ff/8%.

**6. Inspecte les modifications**
   - *Détail* : L'utilisateur peut naviguer dans les fichiers affectés. La zone de diff est scrollable.

**7. Choisit une action**
   - *Détail* : Bouton "Appliquer tout" (vert) ou "Appliquer hunk par hunk" (bleu) ou "Refuser" (rouge discret).
   - ◆ *Condition* : Si hunk par hunk : chaque bloc de diff a ses propres boutons Accepter/Refuser

**8. Code appliqué dans l'éditeur**
   - *Détail* : Les fichiers sont mis à jour, les onglets affectés montrent un point orange (non sauvegardé).
   - ▶ *Action technique* : `Mise à jour du state de l'éditeur`

**9. Sauvegarde avec Cmd/Ctrl+S**
   - *Détail* : Toast "Projet sauvegardé". Le point orange disparaît des onglets.


#### 9.2.3 Édition manuelle dans l'éditeur

**1. Navigue dans l'arborescence** → `/projects/:id/editor`
   - *Détail* : Clic sur un dossier pour l'expandre. Clic sur un fichier pour l'ouvrir dans un onglet.

**2. Ouvre un fichier**
   - *Détail* : Le fichier s'ouvre dans un nouvel onglet. S'il était déjà ouvert, l'onglet existant prend le focus.

**3. Modifie le code manuellement**
   - *Détail* : Frappe dans l'éditeur Monaco. IntelliSense propose des autocompletions. Les erreurs TypeScript apparaissent en rouge inline.

**4. Crée un nouveau fichier**
   - *Détail* : Clic sur l'icône "+" dans l'arborescence ou clic droit → "Nouveau fichier". Saisie du nom inline, Enter pour valider.
   - ▶ *Action technique* : `Création dans le state local du projet`

**5. Sauvegarde**
   - *Détail* : Cmd/Ctrl+S ou clic sur "Sauvegarder" dans la barre. Toast de confirmation.
   - ▶ *Action technique* : `PATCH /api/projects/:id/files`

**6. Vérification d'erreurs en temps réel**
   - *Détail* : Le terminal (onglet "Problèmes") liste les erreurs TypeScript et ESLint avec fichier + numéro de ligne.


#### 9.2.4 Prévisualisation et test du rendu

**1. Clique "Prévisualiser" dans la barre** → `/projects/:id/editor`
   - *Détail* : Bouton dans la barre supérieure de l'éditeur

**2. Redirection ou panneau** → `/projects/:id/preview`
   - *Détail* : Selon la configuration : s'ouvre dans un panneau à droite (split view) ou dans une page dédiée.

**3. Build en cours**
   - *Détail* : Indicateur de chargement "Compilation en cours…" dans l'iframe. Le terminal affiche le log de build.

**4. Rendu affiché**
   - *Détail* : L'application est rendue dans une iframe sandbox isolée. Hot-reload actif : chaque sauvegarde déclenche une mise à jour.

**5. Teste en mode responsive**
   - *Détail* : Boutons de résolution : Mobile (375px) / Tablette (768px) / Desktop (1280px). Animation de redimensionnement.

**6. Navigue dans l'application**
   - *Détail* : La barre d'URL interne permet de naviguer entre les pages du projet.

**7. Partage le lien de prévisualisation**
   - *Détail* : Bouton "Partager l'aperçu" → génère un lien HTTPS public valable 7 jours → copié automatiquement dans le presse-papier → Toast "Lien copié !"


#### 9.2.5 Déploiement d'un projet

**1. Clique "Déployer" dans la barre de l'éditeur** → `/projects/:id/editor`
   - *Détail* : Bouton secondaire dans la barre supérieure

**2. Panneau de déploiement s'ouvre**
   - *Détail* : Sélection de la plateforme : Vercel / Netlify / Supabase Edge Functions. Si aucune plateforme connectée : bouton "Connecter Vercel" lance le flux OAuth.

**3. Configure le déploiement**
   - *Détail* : Branche sélectionnée, variables d'environnement vérifiées, domaine personnalisé optionnel.

**4. Lance le déploiement**
   - *Détail* : Bouton "Déployer maintenant". Le build est lancé.
   - ▶ *Action technique* : `POST /api/deployments via Edge Function → plateforme cible`

**5. Logs en temps réel**
   - *Détail* : Le panneau affiche le log de build en streaming : install → build → upload → propagation DNS.

**6. Déploiement réussi**
   - *Détail* : URL du déploiement affichée. Boutons "Ouvrir" et "Copier le lien".
   - ◆ *Condition* : Si erreur : message d'erreur lisible + lien vers les logs complets

**7. Historique mis à jour** → `/projects/:id/settings`
   - *Détail* : Le déploiement apparaît dans /projects/:id/settings onglet "Déploiement" avec date, durée, statut et lien.


### 9.3 Catégorie : Collaboration

#### 9.3.1 Partage d'un projet avec un collaborateur

**1. Clique "Partager" dans l'éditeur ou les paramètres** → `/projects/:id/editor`
   - *Détail* : Bouton dans la barre supérieure de l'éditeur, ou onglet "Membres" dans /projects/:id/settings

**2. Modal de partage s'ouvre**
   - *Détail* : Affiche les membres actuels avec leurs rôles. Champ email pour inviter un nouveau membre.

**3. Saisit l'email du destinataire**
   - *Détail* : Validation format email. Si l'adresse n'est pas encore un compte WormGod.ai : invitation à créer un compte envoyée.

**4. Choisit le rôle de partage**
   - *Détail* : Dropdown : Project Owner / Project Editor / Project Viewer. Description de chaque rôle affichée.
   - ▶ *Action technique* : `Choix persisté dans le formulaire`

**5. Ajoute un message optionnel**
   - *Détail* : Zone de texte optionnelle (max 200 car.) incluse dans l'email d'invitation.

**6. Clique "Inviter"**
   - *Détail* : Envoi de l'email d'invitation avec lien sécurisé.
   - ▶ *Action technique* : `POST /api/projects/:id/invitations`

**7. Destinataire reçoit l'email**
   - *Détail* : Email contient : nom du projet, rôle attribué, message, bouton "Accepter l'invitation" (lien valable 7 jours).

**8. Destinataire accepte** → `/invitations`
   - *Détail* : Il clique le lien → si non connecté, redirigé vers /login ou /register → puis acceptation automatique.

**9. Accès accordé** → `/projects/:id/editor`
   - *Détail* : Le membre apparaît dans la liste des membres du projet. Il peut accéder au projet selon son rôle.


#### 9.3.2 Création d'une équipe

**1. Va dans la sidebar → "Équipes"** → `/teams`
   - *Détail* : Lien dans la sidebar principale

**2. Clique "Créer une équipe"**
   - *Détail* : Bouton primaire en haut de la page /teams

**3. Modale de création**
   - *Détail* : Champs : Nom de l'équipe (requis), Logo (upload), Description (optionnel), URL publique (optionnel, auto-générée depuis le nom).

**4. Valide la création**
   - *Détail* : L'équipe est créée. L'utilisateur devient automatiquement Team Owner.
   - ▶ *Action technique* : `POST /api/teams`

**5. Redirection vers le dashboard équipe** → `/teams/:id`
   - *Détail* : Tableau de bord de la nouvelle équipe, encore vide avec CTA "Inviter des membres" et "Créer un projet".


#### 9.3.3 Invitation et onboarding d'un membre

**1. Va dans la gestion des membres** → `/teams/:id/members`
   - *Détail* : Dans /teams/:id, onglet "Membres" ou bouton "Inviter un membre"

**2. Clique "Inviter un membre"**
   - *Détail* : Bouton primaire en haut du tableau de membres

**3. Modale d'invitation**
   - *Détail* : Champs : Email (requis), Rôle (Developer / Team Manager — Team Owner ne peut être attribué que par Enterprise Owner), Message optionnel.

**4. Envoie l'invitation**
   - *Détail* : Email envoyé. La ligne apparaît dans "Invitations en attente" avec statut "En attente" et date d'expiration (7 jours).
   - ▶ *Action technique* : `POST /api/teams/:id/invitations`

**5. Membre reçoit l'email**
   - *Détail* : Email avec nom de l'équipe, invitant, rôle proposé, bouton "Rejoindre l'équipe".

**6. Membre clique le lien** → `/invitations`
   - *Détail* : Si non connecté → /login ou /register. Si déjà connecté → /invitations.

**7. Membre accepte ou refuse**
   - *Détail* : Bouton "Accepter" (rejoint l'équipe → /teams/:id) ou "Refuser" (invitation supprimée).

**8. Membre visible dans l'équipe** → `/teams/:id/members`
   - *Détail* : La ligne "En attente" devient une ligne active. Le membre voit l'équipe dans /teams.


#### 9.3.4 Attribution et modification d'un rôle

**1. Dans la liste des membres, localise le membre** → `/teams/:id/members`
   - *Détail* : Tableau de /teams/:id/members avec recherche et filtres

**2. Clique sur le badge de rôle actuel**
   - *Détail* : Le badge (ex : "Developer") devient un dropdown inline.

**3. Sélectionne le nouveau rôle**
   - *Détail* : Seuls les rôles accessibles selon son propre niveau sont affichés. Un Team Manager ne peut pas attribuer Team Owner.
   - ▶ *Action technique* : `Les rôles disponibles sont filtrés selon le rôle de l'utilisateur connecté`

**4. Confirmation automatique**
   - *Détail* : Toast "Rôle mis à jour". Le badge change immédiatement dans l'interface.
   - ▶ *Action technique* : `PATCH /api/teams/:id/members/:userId`

**5. Permissions mises à jour en temps réel**
   - *Détail* : Le membre concerné voit ses droits changer immédiatement sans avoir besoin de se reconnecter.


### 9.4 Catégorie : Enterprise

#### 9.4.1 Passage vers une offre Enterprise

**1. Va dans la facturation** → `/billing`
   - *Détail* : Via /settings → Facturation, ou bannière d'upsell dans le dashboard

**2. Clique "Mettre à niveau" → Enterprise**
   - *Détail* : Comparatif des plans affiché. Bouton "Nous contacter" pour Enterprise.

**3. Modale de contact commercial**
   - *Détail* : Formulaire : Nom, email, taille de l'entreprise, nb de sièges souhaités, message. Soumission → email à l'équipe commerciale.
   - ▶ *Action technique* : `POST /api/contact/enterprise`

**4. Suivi par l'équipe commerciale**
   - *Détail* : Email de confirmation automatique. L'équipe WormGod.ai contacte le prospect sous 24h ouvrées.

**5. Activation du plan Enterprise**
   - *Détail* : Une fois le contrat signé, le Super Admin active manuellement le plan Enterprise via /admin/users → modifier le plan.
   - ◆ *Condition* : Action Super Admin

**6. Accès à /enterprise débloqué** → `/enterprise`
   - *Détail* : L'utilisateur devient Enterprise Owner. Le menu "Entreprise" apparaît dans la sidebar.


### 9.5 Catégorie : Administration

#### 9.5.1 Administration — Suspension d'un compte

**1. Admin accède au panel** → `/admin`
   - *Détail* : Via la sidebar → "Administration" (visible uniquement pour Admin et Super Admin)

**2. Va dans la gestion des utilisateurs** → `/admin/users`
   - *Détail* : Onglet /admin/users. Barre de recherche par email, nom ou ID.

**3. Localise l'utilisateur**
   - *Détail* : Recherche dans la barre, filtres par statut/plan appliqués.

**4. Clique sur l'utilisateur**
   - *Détail* : Panneau latéral s'ouvre : profil complet, historique d'activité (dernières connexions, projets créés, tokens consommés), équipes.
   - ▶ *Action technique* : `Panneau slide-in depuis la droite`

**5. Clique "Suspendre"**
   - *Détail* : Modale de confirmation s'ouvre. Champ optionnel "Raison de la suspension" (visible par l'utilisateur dans l'email de notification).
   - ▶ *Action technique* : `PATCH /api/admin/users/:id { status: "suspended" }`

**6. Confirmation de la suspension**
   - *Détail* : Le statut change immédiatement. Le badge de la ligne passe à "Suspendu" (rouge). Le compte est désactivé : l'utilisateur reçoit un email de notification et ne peut plus se connecter.


### 9.6 Catégorie : Analytique

#### 9.6.1 Consultation des statistiques personnelles

**1. Va dans "Analytique" via la sidebar** → `/analytics`
   - *Détail* : Icône BarChart dans la sidebar

**2. Sélectionne une période**
   - *Détail* : Boutons : 7j / 30j / 90j / Personnalisé. Le date-range picker s'ouvre pour la période personnalisée.

**3. Lit les KPIs**
   - *Détail* : 4 cartes : Tokens IA utilisés, Projets créés, Déploiements effectués, Temps de build moyen.

**4. Analyse les graphiques**
   - *Détail* : Graphique tokens dans le temps (courbe lissée). Graphique projets actifs (barres). Tableau projets les plus actifs.

**5. Si Team Manager ou +**
   - *Détail* : Onglet "Équipe" disponible : contributions par membre, tokens par développeur, projets les plus actifs de l'équipe.
   - ◆ *Condition* : Affiché uniquement pour Team Manager, Team Owner, Enterprise Owner

**6. Exporte les données**
   - *Détail* : Bouton "Exporter CSV" → télécharge un fichier CSV avec toutes les métriques de la période sélectionnée.
   - ▶ *Action technique* : `GET /api/analytics/export?from=…&to=…`


#### 9.6.2 Gestion du dépassement de quota IA

**1. Quota à 80% : première alerte**
   - *Détail* : Notification in-app + email (si activé). Bannière orange discrète sous le chat IA : "Vous avez utilisé 80% de vos tokens ce mois."
   - ◆ *Condition* : Déclenché à 80% du quota mensuel

**2. Quota à 100% : blocage**
   - *Détail* : Le champ de saisie du chat IA est désactivé. Message "Quota mensuel atteint. Vos tokens se renouvellent le JJ/MM." Le bouton "Mettre à niveau" est mis en avant.

**3. Utilisateur consulte les options** → `/billing`
   - *Détail* : Clic sur "Mettre à niveau" → /billing avec comparatif des plans. Ou attend le renouvellement mensuel automatique.

**4. Upgrade vers Pro**
   - *Détail* : Sélection du plan Pro, paiement via Stripe Elements, confirmation. Le quota est mis à jour immédiatement.
   - ▶ *Action technique* : `POST /api/billing/subscribe`

**5. Chat IA de nouveau disponible**
   - *Détail* : La bannière d'avertissement disparaît. Le compteur de tokens est réinitialisé.


### 9.7 Catégorie : Sécurité

#### 9.7.1 Changement de mot de passe (compte actif)

**1. Va dans les paramètres** → `/settings`
   - *Détail* : Via l'avatar → "Paramètres" ou lien direct /settings

**2. Onglet "Sécurité"**
   - *Détail* : Clic sur l'onglet "Sécurité" dans la navigation des paramètres

**3. Section "Modifier le mot de passe"**
   - *Détail* : Champs : Mot de passe actuel (requis pour vérification), Nouveau mot de passe (+ indicateur de force), Confirmation.

**4. Soumet le formulaire**
   - *Détail* : Validation côté client, puis vérification du mot de passe actuel côté serveur.
   - ▶ *Action technique* : `POST /auth/update-password via Supabase`

**5. Mot de passe mis à jour**
   - *Détail* : Toast "Mot de passe modifié avec succès". Toutes les autres sessions actives sont invalidées (sécurité).
   - ◆ *Condition* : Si mot de passe actuel incorrect : message d'erreur "Mot de passe actuel incorrect"


---

## 10 — Exigences techniques

Stack technique complète recommandée pour la réalisation de WormGod.ai, organisée en 6 catégories.

### 10.1 Frontend

| Technologie | Description |
|---|---|
| **React 18** | Framework UI principal avec hooks, Suspense et concurrent features |
| **TypeScript** | Typage statique pour la robustesse du code |
| **Vite** | Build tool ultra-rapide pour le développement et la production |
| **Tailwind CSS** | Framework CSS utilitaire pour le style |
| **Monaco Editor** | Éditeur de code (même moteur que VS Code) |
| **Lucide React** | Bibliothèque d'icônes SVG cohérente |

### 10.2 Backend & Base de données

| Technologie | Description |
|---|---|
| **Supabase** | Backend-as-a-Service : PostgreSQL, Auth, Storage, Realtime, Edge Functions |
| **PostgreSQL** | Base de données relationnelle robuste avec RLS natif |
| **Supabase Edge Functions** | Fonctions serverless Deno pour la logique backend et les appels IA |
| **Supabase Realtime** | WebSockets pour la collaboration en temps réel |
| **Supabase Storage** | Stockage des assets, avatars, exports de projets |

### 10.3 Authentification & Sécurité

| Technologie | Description |
|---|---|
| **Supabase Auth** | Authentification email/password + OAuth (Google, GitHub) |
| **Row Level Security (RLS)** | Politique de sécurité au niveau des données PostgreSQL |
| **JWT** | Tokens d'accès et de rafraîchissement sécurisés |
| **HTTPS / TLS** | Toutes les communications chiffrées |
| **CSRF protection** | Protection contre les attaques cross-site |
| **2FA (TOTP)** | Authentification à deux facteurs optionnelle |

### 10.4 Intégration IA

| Technologie | Description |
|---|---|
| **OpenAI GPT-4o / Claude 3.5** | LLM principal pour la génération et modification de code |
| **Supabase Edge Functions** | Proxy sécurisé pour les appels API IA (clés non exposées au client) |
| **Streaming responses** | Réponses IA en streaming pour une UX fluide (Server-Sent Events) |
| **Context window management** | Gestion intelligente du contexte : fichiers pertinents envoyés à l'IA |
| **Embeddings vectoriels** | Pgvector pour la recherche sémantique dans l'historique IA |

### 10.5 Performance & Déploiement

| Technologie | Description |
|---|---|
| **Code splitting** | Chargement à la demande des sections pour un bundle minimal |
| **React Query / SWR** | Cache et synchronisation des données serveur |
| **CDN (Vercel Edge)** | Assets statiques distribués globalement |
| **Lighthouse score > 90** | Objectif de performance, accessibilité et SEO |
| **Preview environments** | Déploiements de prévisualisation par branche |

### 10.6 Accessibilité & Responsive

| Technologie | Description |
|---|---|
| **WCAG 2.1 AA** | Conformité aux standards d'accessibilité web |
| **ARIA labels** | Attributs sémantiques pour les lecteurs d'écran |
| **Keyboard navigation** | Navigation complète au clavier |
| **Responsive design** | Breakpoints : 375px / 768px / 1024px / 1280px / 1536px |
| **Dark mode natif** | Thème sombre par défaut, thème clair disponible |

---

## 11 — Fonctionnalités innovantes

**10 fonctionnalités différenciantes** pour positionner WormGod.ai au-delà des standards du marché.

### 11.1 Assistant IA spécialisé par framework
*Expert contextualisé*

L'utilisateur choisit le framework de son projet (React, Vue, Next.js, Node, Python Django…). L'IA est alors chargée avec un système prompt spécialisé pour ce framework, connaissant ses conventions, ses patterns, ses pièges courants et ses meilleures pratiques.

> **Différenciateur** : Une IA généraliste ne connaît pas les subtilités de chaque framework. WormGod.ai offre une expertise ciblée.

### 11.2 Génération automatique de documentation
*Doc toujours à jour*

À tout moment, l'utilisateur peut demander à l'IA de générer une documentation technique complète du projet : README, description des composants, API docs, guide de déploiement. La doc est générée en Markdown et peut être exportée en PDF.

> **Différenciateur** : Élimine la corvée de documentation manuelle — critique pour un projet académique présenté devant jury.

### 11.3 Analyse de qualité du code
*Score de qualité instantané*

L'IA analyse le code du projet et génère un rapport de qualité : complexité cyclomatique, dette technique estimée, code dupliqué, bonnes pratiques respectées / violées, lisibilité. Chaque problème est accompagné d'une suggestion de correction.

> **Différenciateur** : Feedback pédagogique et formatif sur la qualité du code, idéal pour un contexte universitaire.

### 11.4 Suggestion d'architecture
*Architectural advisor*

Lors de la création d'un projet ou à la demande, l'IA analyse le brief du projet (description, type d'application, stack) et suggère une architecture optimale : structure des dossiers, patterns à utiliser (MVC, hexagonale, feature-based…), services à intégrer.

> **Différenciateur** : Guide les développeurs juniors dans les décisions d'architecture souvent sous-estimées.

### 11.5 Score de sécurité
*Security posture indicator*

Analyse statique du code à la recherche de vulnérabilités courantes (OWASP Top 10) : injections SQL, XSS, secrets exposés, CORS mal configuré, dépendances vulnérables. Un score de 0 à 100 est attribué avec des recommandations prioritaires.

> **Différenciateur** : Sensibilise les développeurs à la sécurité dès la phase de développement.

### 11.6 Historique intelligent des prompts
*Prompt memory & learning*

L'IA mémorise et analyse les prompts récurrents de l'utilisateur pour : suggérer des reformulations plus efficaces, détecter les patterns de travail, proposer des raccourcis pour les actions fréquentes, et créer une bibliothèque de prompts réutilisables.

> **Différenciateur** : Améliore l'efficacité de l'utilisateur avec l'IA au fil du temps.

### 11.7 Mode présentation pour jury
*Jury-ready mode*

Un mode spécial "Présentation" transforme l'interface en une vue épurée, sans distractions, optimisée pour la projection sur grand écran. Affiche les points clés du projet, les captures d'écran, la démo live et les statistiques d'utilisation IA en un tableau de bord narratif.

> **Différenciateur** : Fonctionnalité unique adaptée au contexte académique et soutenance de projet.

### 11.8 Comparaison avant/après du code
*Visual diff viewer*

Chaque suggestion de l'IA affiche un diff visuel côte à côte : code original à gauche, code suggéré à droite, avec coloration syntaxique des ajouts (vert) et suppressions (rouge). L'utilisateur peut naviguer hunk par hunk et accepter / refuser des changements sélectivement.

> **Différenciateur** : Transparence totale sur ce que fait l'IA, renforçant la confiance et l'apprentissage.

### 11.9 Export du rapport technique
*Technical report generator*

Génère un rapport PDF complet du projet : architecture, dépendances, documentation des composants, historique des prompts IA, statistiques d'utilisation, score de qualité et de sécurité. Format professionnel prêt pour une annexe de rapport de fin d'étude.

> **Différenciateur** : Livrable académique directement exploitable dans un rapport de fin d'étude.

### 11.10 Tableau de bord pédagogique
*Learning progress tracker*

Un tableau de bord dédié à la progression pédagogique : compétences développées par domaine (frontend, backend, sécurité, architecture), niveau de maîtrise estimé par l'IA basé sur les prompts et le code produit, jalons atteints, comparaison avec des objectifs définis.

> **Différenciateur** : Transforme WormGod.ai en outil d'apprentissage actif, pas seulement de production de code.

---

## 12 — Roadmap & Vision long terme

La roadmap WormGod.ai est organisée en **4 phases** progressives, de la version académique actuelle (1.0) à une plateforme tout-en-un complète (4.0).

### 12.1 Phase 1 — Fondations — Éditeur IA & Rôles
**Version 1.0 (Projet académique)** — *En cours*

- **[Éditeur]** **Éditeur de code Monaco multi-fichiers** — Éditeur complet avec coloration syntaxique, onglets, arborescence de fichiers
- **[IA]** **Chat IA contextuel** — Génération et modification de code via prompts en langage naturel
- **[Éditeur]** **Prévisualisation live** — Rendu en temps réel du projet avec toggle responsive (Mobile/Tablette/Desktop)
- **[Auth]** **Authentification sécurisée** — Email/password + OAuth Google/GitHub + 2FA TOTP via Supabase Auth
- **[Sécurité]** **Système de 7 rôles** — Hiérarchie complète de Super Admin à Viewer avec permissions granulaires
- **[Collaboration]** **3 rôles de partage de projet** — Project Owner, Project Editor, Project Viewer avec permissions par projet
- **[Collaboration]** **Gestion d'équipes** — Création d'équipes, invitation de membres, gestion des rôles, invitations avec code
- **[Enterprise]** **Espace Enterprise** — Organisation multi-équipes, SSO SAML/OIDC, audit log complet, facturation centralisée
- **[Analytics]** **Tableau de bord analytique** — Statistiques d'usage IA, activité code, performance déploiements, quota
- **[DevOps]** **Déploiement intégré** — Export vers Vercel, Netlify, Supabase en un clic depuis l'éditeur

### 12.2 Phase 2 — Intelligence augmentée
**Version 2.0** — *Planifié*

- **[IA]** **Deep Search IA** — Moteur de recherche sémantique alimenté par IA : analyse, compare et synthétise des données provenant de multiples sources web et bases de connaissances pour des recherches approfondies sur n'importe quel sujet
- **[IA]** **Analyse de projet sectorielle** — Module d'analyse pour des domaines spécifiques (agriculture, finance, santé, énergie) : comparaison des données actuelles avec les 10 dernières années, tendances, prévisions basées sur les données réelles
- **[IA]** **Assistant IA multi-modèles** — Choix du modèle IA selon la tâche : GPT-4o, Claude 3.5 Sonnet, Gemini Pro, Mistral Large, Llama local
- **[IA]** **Génération de documentation automatique** — README, API docs, guides d'utilisation générés automatiquement depuis le code source analysé
- **[IA]** **Analyse de qualité du code** — Score de qualité, dette technique, suggestions d'amélioration, complexité cyclomatique, couverture de tests
- **[Sécurité]** **Score de sécurité automatique** — Détection des vulnérabilités OWASP Top 10, secrets exposés, mauvaises configurations, dépendances CVE
- **[IA]** **Bibliothèque de prompts personnelle** — Sauvegarde et réutilisation des prompts efficaces, partage de prompts dans l'équipe, suggestions basées sur l'historique
- **[Collaboration]** **Collaboration temps réel CRDT** — Édition multi-curseurs sans conflit (Conflict-free Replicated Data Type), résolution automatique des conflits assistée par IA

### 12.3 Phase 3 — Avatars IA & Création de contenu
**Version 3.0** — *Futur*

- **[IA Créative]** **Avatars IA personnalisés** — Création de personnages artificiels réalistes pour la production de contenus vidéo, publicités, tutoriels — personnalisables en apparence, voix, style et comportement
- **[IA Créative]** **Générateur de vidéos publicitaires** — Production de vidéos marketing avec avatar IA : script généré par IA, voix off synthétique, sous-titres automatiques, export multi-format (MP4, WebM, GIF)
- **[IA Créative]** **Studio de voix synthétiques** — Clonage de voix à partir d'un échantillon audio, synthèse vocale multilingue, intégration directe dans les vidéos et contenus
- **[IA Créative]** **Éditeur de contenu IA** — Génération de textes marketing, articles de blog, descriptions produits, posts réseaux sociaux, emailings — avec optimisation SEO automatique
- **[IA Créative]** **Bibliothèque d'assets IA** — Images, icônes, illustrations générées par IA (Stable Diffusion / DALL-E 3) directement utilisables dans les projets

### 12.4 Phase 4 — Plateforme tout-en-un
**Version 4.0** — *Futur*

- **[Sectoriel]** **Analyse agricole avancée** — Dashboard dédié au secteur agricole : analyse des rendements sur 10 ans par culture et région, prévisions météo IA, recommandations de culture, comparaison avec les moyennes nationales et mondiales
- **[Sectoriel]** **Analyse financière et business** — Tableaux de bord financiers IA : analyse de rentabilité, prévisions de trésorerie, comparaison sectorielle, scoring de risque, rapports automatiques
- **[Plateforme]** **Marketplace de plugins** — Écosystème de plugins communautaires : intégrations tierces, templates spécialisés, assistants IA verticaux développés par la communauté et des partenaires
- **[Plateforme]** **API publique WormGod.ai** — API REST complète et SDK JavaScript/Python pour intégrer toutes les fonctionnalités de WormGod.ai dans des applications tierces
- **[Académique]** **Mode présentation jury** — Interface épurée pour soutenance : narratif de projet, démo live intégrée, export du rapport technique PDF, timeline de développement visuelle
- **[Académique]** **Tableau de bord pédagogique** — Suivi des compétences développées par domaine (frontend, backend, IA, DevOps), jalons atteints, progression comparée à la promotion — idéal pour les établissements d'enseignement
- **[Enterprise]** **White-label Enterprise** — Déploiement de WormGod.ai sous la marque d'une entreprise cliente : logo, couleurs, domaine, fonctionnalités configurables, support dédié

### 12.5 Vision technique long terme

#### Intelligence Artificielle

- Orchestration multi-agents : un agent spécialisé par tâche (génération, tests, documentation, sécurité, déploiement)
- Mémoire persistante par projet pour des suggestions de plus en plus précises au fil du temps
- Fine-tuning sur le style de code de l'utilisateur pour une IA véritablement personnalisée
- Génération de tests automatiques (unitaires, intégration, E2E) basée sur l'analyse du code

#### Infrastructure

- Architecture microservices pour la scalabilité horizontale indépendante de chaque service
- CDN multi-régional pour la prévisualisation des projets avec une latence inférieure à 50ms
- Sandboxes isolées par projet basées sur WebAssembly pour une exécution sécurisée côté navigateur
- Système de versioning léger natif (Git-like simplifié) intégré à la plateforme

#### Sécurité & Conformité

- Chiffrement bout-en-bout du code source des projets au repos et en transit
- Conformité RGPD (droit à l'oubli, portabilité des données) et SOC 2 Type II
- Pentesting automatique des applications générées avant tout déploiement en production
- Audit de dépendances en temps réel avec alertes CVE et suggestions de mise à jour

---

## Annexe — Récapitulatif du projet

| Attribut | Valeur |
|---|---|
| **Nom du projet** | WormGod.ai |
| **Type** | Plateforme SaaS de développement assisté par IA |
| **Version du cahier des charges** | 1.0 |
| **Contexte** | Projet de fin d'étude — Soutenance académique 2026 |
| **Usage** | Académique — Non commercialisé |
| **Stack principale** | React 18 · TypeScript · Vite · Tailwind CSS · Supabase |
| **Rôles système** | 7 niveaux hiérarchiques (Viewer → Super Admin) |
| **Rôles de partage** | 3 niveaux par projet (Viewer → Owner) |
| **Espaces** | 7 espaces distincts |
| **Routes documentées** | 18 routes principales |
| **Fonctionnalités** | 17 fonctionnalités principales + 10 innovantes |
| **Composants UI** | 15 composants détaillés |
| **Actions de la matrice de permissions** | 42 actions |
| **Parcours utilisateurs** | 17 parcours détaillés en 7 catégories |
| **Phases de roadmap** | 4 phases progressives |

---

*Fin du cahier des charges WormGod.ai · Document destiné à la soutenance d'étude.*
