export type SystemRole = 'super_admin' | 'admin' | 'enterprise_owner' | 'team_owner' | 'team_manager' | 'developer' | 'viewer';
export type ProjectRole = 'owner' | 'editor' | 'viewer';
export type Theme = 'dark' | 'light' | 'system';
export type Plan = 'starter' | 'pro' | 'enterprise';
export type NotificationType = 'invitation' | 'comment' | 'deployment' | 'quota' | 'modification' | 'role_change';
export type Language = 'fr' | 'en' | 'ar' | 'es' | 'de';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: SystemRole;
  plan: Plan;
  createdAt: string;
  twoFactorEnabled: boolean;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  framework: string;
  visibility: 'private' | 'team' | 'public';
  status: 'active' | 'archived';
  createdAt: string;
  updatedAt: string;
  ownerId: string;
  teamId?: string;
  collaborators: number;
  deployments: number;
}

export interface Team {
  id: string;
  name: string;
  description?: string;
  logo?: string;
  memberCount: number;
  projectCount: number;
  createdAt: string;
  ownerId: string;
}

export interface TeamMember {
  userId: string;
  name: string;
  email: string;
  avatar?: string;
  role: SystemRole;
  joinedAt: string;
  lastActivity: string;
}

export interface Invitation {
  id: string;
  type: 'project' | 'team';
  targetId: string;
  targetName: string;
  inviterName: string;
  role: ProjectRole | SystemRole;
  expiresAt: string;
  status: 'pending' | 'accepted' | 'declined';
}

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface AISession {
  id: string;
  date: string;
  promptCount: number;
  tokensUsed: number;
  duration: number;
  messages: AIMessage[];
}

export interface Deployment {
  id: string;
  platform: 'vercel' | 'netlify' | 'supabase';
  status: 'building' | 'success' | 'failed';
  url?: string;
  createdAt: string;
  duration: number;
  branch: string;
}

export interface Permission {
  action: string;
  category: 'projects' | 'teams' | 'organization' | 'administration' | 'account';
  roles: Record<SystemRole, boolean>;
}

export interface PlanConfig {
  id: Plan;
  name: string;
  price: number;
  priceAnnual: number;
  tokensPerMonth: number;
  maxProjects: number;
  maxTeamMembers: number;
  features: string[];
}

export interface RoleInfo {
  id: SystemRole;
  level: number;
  name: string;
  color: string;
  description: string;
}
