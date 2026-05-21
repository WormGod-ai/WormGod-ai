export interface Section {
  id: string;
  number: string;
  title: string;
  icon: string;
}

export interface Route {
  name: string;
  url: string;
  objective: string;
  display: string[];
  actions: string[];
  buttons: { label: string; behavior: string }[];
  modals?: string[];
  messages?: { type: 'success' | 'error' | 'info'; text: string }[];
  redirects?: string[];
}

export interface Role {
  id: string;
  name: string;
  level: number;
  description: string;
  responsibilities: string[];
  permissions: string[];
  forbiddenActions: string[];
  accessiblePages: string[];
}

export interface Feature {
  id: string;
  name: string;
  description: string;
  details: string[];
}

export interface UIComponent {
  name: string;
  description: string;
  specs: string[];
}
