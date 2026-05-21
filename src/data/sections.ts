import type { Section } from './types';

export const sections: Section[] = [
  { id: 'overview',    number: '0',  title: 'Vue d\'ensemble',              icon: 'FileText'  },
  { id: 'spaces',      number: '1',  title: 'Espaces de l\'application',    icon: 'Layout'    },
  { id: 'routes',      number: '2',  title: 'Navigation & Routes',          icon: 'Map'       },
  { id: 'features',    number: '3',  title: 'Fonctionnalités principales',  icon: 'Zap'       },
  { id: 'roles',       number: '4',  title: 'Système de rôles (7 rôles)',   icon: 'Shield'    },
  { id: 'sharing',     number: '5',  title: 'Rôles de partage',             icon: 'Share2'    },
  { id: 'permissions', number: '6',  title: 'Matrice des permissions',      icon: 'Table'     },
  { id: 'ui',          number: '7',  title: 'Composants UI',                icon: 'Layers'    },
  { id: 'design',      number: '8',  title: 'Charte graphique',             icon: 'Palette'   },
  { id: 'userflows',   number: '9',  title: 'Parcours utilisateurs',        icon: 'GitBranch' },
  { id: 'tech',        number: '10', title: 'Exigences techniques',         icon: 'Server'    },
  { id: 'innovations', number: '11', title: 'Fonctionnalités innovantes',   icon: 'Sparkles'  },
  { id: 'roadmap',     number: '12', title: 'Roadmap & Vision long terme',  icon: 'Rocket'    },
];
