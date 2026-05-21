export interface RoadmapPhase {
  phase: string;
  title: string;
  period: string;
  status: 'done' | 'current' | 'planned' | 'future';
  features: { name: string; description: string; category: string }[];
}

export const roadmap: RoadmapPhase[] = [
  {
    phase: 'Phase 1',
    title: 'Fondations — Éditeur IA & Rôles',
    period: 'Version 1.0 (Projet académique)',
    status: 'current',
    features: [
      { name: 'Éditeur de code Monaco multi-fichiers', description: 'Éditeur complet avec coloration syntaxique, onglets, arborescence de fichiers', category: 'Éditeur' },
      { name: 'Chat IA contextuel', description: 'Génération et modification de code via prompts en langage naturel', category: 'IA' },
      { name: 'Prévisualisation live', description: 'Rendu en temps réel du projet avec toggle responsive (Mobile/Tablette/Desktop)', category: 'Éditeur' },
      { name: 'Authentification sécurisée', description: 'Email/password + OAuth Google/GitHub + 2FA TOTP via Supabase Auth', category: 'Auth' },
      { name: 'Système de 7 rôles', description: 'Hiérarchie complète de Super Admin à Viewer avec permissions granulaires', category: 'Sécurité' },
      { name: '3 rôles de partage de projet', description: 'Project Owner, Project Editor, Project Viewer avec permissions par projet', category: 'Collaboration' },
      { name: 'Gestion d\'équipes', description: 'Création d\'équipes, invitation de membres, gestion des rôles, invitations avec code', category: 'Collaboration' },
      { name: 'Espace Enterprise', description: 'Organisation multi-équipes, SSO SAML/OIDC, audit log complet, facturation centralisée', category: 'Enterprise' },
      { name: 'Tableau de bord analytique', description: 'Statistiques d\'usage IA, activité code, performance déploiements, quota', category: 'Analytics' },
      { name: 'Déploiement intégré', description: 'Export vers Vercel, Netlify, Supabase en un clic depuis l\'éditeur', category: 'DevOps' },
    ],
  },
  {
    phase: 'Phase 2',
    title: 'Intelligence augmentée',
    period: 'Version 2.0',
    status: 'planned',
    features: [
      { name: 'Deep Search IA', description: 'Moteur de recherche sémantique alimenté par IA : analyse, compare et synthétise des données provenant de multiples sources web et bases de connaissances pour des recherches approfondies sur n\'importe quel sujet', category: 'IA' },
      { name: 'Analyse de projet sectorielle', description: 'Module d\'analyse pour des domaines spécifiques (agriculture, finance, santé, énergie) : comparaison des données actuelles avec les 10 dernières années, tendances, prévisions basées sur les données réelles', category: 'IA' },
      { name: 'Assistant IA multi-modèles', description: 'Choix du modèle IA selon la tâche : GPT-4o, Claude 3.5 Sonnet, Gemini Pro, Mistral Large, Llama local', category: 'IA' },
      { name: 'Génération de documentation automatique', description: 'README, API docs, guides d\'utilisation générés automatiquement depuis le code source analysé', category: 'IA' },
      { name: 'Analyse de qualité du code', description: 'Score de qualité, dette technique, suggestions d\'amélioration, complexité cyclomatique, couverture de tests', category: 'IA' },
      { name: 'Score de sécurité automatique', description: 'Détection des vulnérabilités OWASP Top 10, secrets exposés, mauvaises configurations, dépendances CVE', category: 'Sécurité' },
      { name: 'Bibliothèque de prompts personnelle', description: 'Sauvegarde et réutilisation des prompts efficaces, partage de prompts dans l\'équipe, suggestions basées sur l\'historique', category: 'IA' },
      { name: 'Collaboration temps réel CRDT', description: 'Édition multi-curseurs sans conflit (Conflict-free Replicated Data Type), résolution automatique des conflits assistée par IA', category: 'Collaboration' },
    ],
  },
  {
    phase: 'Phase 3',
    title: 'Avatars IA & Création de contenu',
    period: 'Version 3.0',
    status: 'future',
    features: [
      { name: 'Avatars IA personnalisés', description: 'Création de personnages artificiels réalistes pour la production de contenus vidéo, publicités, tutoriels — personnalisables en apparence, voix, style et comportement', category: 'IA Créative' },
      { name: 'Générateur de vidéos publicitaires', description: 'Production de vidéos marketing avec avatar IA : script généré par IA, voix off synthétique, sous-titres automatiques, export multi-format (MP4, WebM, GIF)', category: 'IA Créative' },
      { name: 'Studio de voix synthétiques', description: 'Clonage de voix à partir d\'un échantillon audio, synthèse vocale multilingue, intégration directe dans les vidéos et contenus', category: 'IA Créative' },
      { name: 'Éditeur de contenu IA', description: 'Génération de textes marketing, articles de blog, descriptions produits, posts réseaux sociaux, emailings — avec optimisation SEO automatique', category: 'IA Créative' },
      { name: 'Bibliothèque d\'assets IA', description: 'Images, icônes, illustrations générées par IA (Stable Diffusion / DALL-E 3) directement utilisables dans les projets', category: 'IA Créative' },
    ],
  },
  {
    phase: 'Phase 4',
    title: 'Plateforme tout-en-un',
    period: 'Version 4.0',
    status: 'future',
    features: [
      { name: 'Analyse agricole avancée', description: 'Dashboard dédié au secteur agricole : analyse des rendements sur 10 ans par culture et région, prévisions météo IA, recommandations de culture, comparaison avec les moyennes nationales et mondiales', category: 'Sectoriel' },
      { name: 'Analyse financière et business', description: 'Tableaux de bord financiers IA : analyse de rentabilité, prévisions de trésorerie, comparaison sectorielle, scoring de risque, rapports automatiques', category: 'Sectoriel' },
      { name: 'Marketplace de plugins', description: 'Écosystème de plugins communautaires : intégrations tierces, templates spécialisés, assistants IA verticaux développés par la communauté et des partenaires', category: 'Plateforme' },
      { name: 'API publique WormGod.ai', description: 'API REST complète et SDK JavaScript/Python pour intégrer toutes les fonctionnalités de WormGod.ai dans des applications tierces', category: 'Plateforme' },
      { name: 'Mode présentation jury', description: 'Interface épurée pour soutenance : narratif de projet, démo live intégrée, export du rapport technique PDF, timeline de développement visuelle', category: 'Académique' },
      { name: 'Tableau de bord pédagogique', description: 'Suivi des compétences développées par domaine (frontend, backend, IA, DevOps), jalons atteints, progression comparée à la promotion — idéal pour les établissements d\'enseignement', category: 'Académique' },
      { name: 'White-label Enterprise', description: 'Déploiement de WormGod.ai sous la marque d\'une entreprise cliente : logo, couleurs, domaine, fonctionnalités configurables, support dédié', category: 'Enterprise' },
    ],
  },
];

export const techVision = [
  {
    area: 'Intelligence Artificielle',
    items: [
      'Orchestration multi-agents : un agent spécialisé par tâche (génération, tests, documentation, sécurité, déploiement)',
      'Mémoire persistante par projet pour des suggestions de plus en plus précises au fil du temps',
      'Fine-tuning sur le style de code de l\'utilisateur pour une IA véritablement personnalisée',
      'Génération de tests automatiques (unitaires, intégration, E2E) basée sur l\'analyse du code',
    ],
  },
  {
    area: 'Infrastructure',
    items: [
      'Architecture microservices pour la scalabilité horizontale indépendante de chaque service',
      'CDN multi-régional pour la prévisualisation des projets avec une latence inférieure à 50ms',
      'Sandboxes isolées par projet basées sur WebAssembly pour une exécution sécurisée côté navigateur',
      'Système de versioning léger natif (Git-like simplifié) intégré à la plateforme',
    ],
  },
  {
    area: 'Sécurité & Conformité',
    items: [
      'Chiffrement bout-en-bout du code source des projets au repos et en transit',
      'Conformité RGPD (droit à l\'oubli, portabilité des données) et SOC 2 Type II',
      'Pentesting automatique des applications générées avant tout déploiement en production',
      'Audit de dépendances en temps réel avec alertes CVE et suggestions de mise à jour',
    ],
  },
];
