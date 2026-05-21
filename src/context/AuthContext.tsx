import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { User, SystemRole } from '../types';

interface MockAccount {
  email: string;
  password: string;
  user: User;
}

const mockAccounts: MockAccount[] = [
  { email: 'superadmin@wormgod.ai', password: 'admin123', user: { id: 'user-sa', email: 'superadmin@wormgod.ai', name: 'Super Admin', role: 'super_admin', plan: 'enterprise', createdAt: '2025-01-01T00:00:00Z', twoFactorEnabled: false } },
  { email: 'admin@wormgod.ai', password: 'admin123', user: { id: 'user-ad', email: 'admin@wormgod.ai', name: 'Admin Système', role: 'admin', plan: 'enterprise', createdAt: '2025-01-01T00:00:00Z', twoFactorEnabled: false } },
  { email: 'owner@wormgod.ai', password: 'owner123', user: { id: 'user-eo', email: 'owner@wormgod.ai', name: 'Alice Dubois', role: 'enterprise_owner', plan: 'enterprise', createdAt: '2025-02-01T00:00:00Z', twoFactorEnabled: false } },
  { email: 'teamlead@wormgod.ai', password: 'team123', user: { id: 'user-to', email: 'teamlead@wormgod.ai', name: 'Thomas Petit', role: 'team_owner', plan: 'pro', createdAt: '2025-03-01T00:00:00Z', twoFactorEnabled: false } },
  { email: 'manager@wormgod.ai', password: 'manager123', user: { id: 'user-tm', email: 'manager@wormgod.ai', name: 'Marie Laurent', role: 'team_manager', plan: 'pro', createdAt: '2025-03-15T00:00:00Z', twoFactorEnabled: true } },
  { email: 'dev@wormgod.ai', password: 'dev123', user: { id: 'user-dv', email: 'dev@wormgod.ai', name: 'Alexandre Martin', role: 'developer', plan: 'pro', createdAt: '2025-04-01T00:00:00Z', twoFactorEnabled: false } },
  { email: 'viewer@wormgod.ai', password: 'viewer123', user: { id: 'user-vw', email: 'viewer@wormgod.ai', name: 'Claire Simon', role: 'viewer', plan: 'starter', createdAt: '2025-05-01T00:00:00Z', twoFactorEnabled: false } },
];

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  hasPermission: (requiredRole: SystemRole) => boolean;
  mockAccounts: MockAccount[];
}

const roleHierarchy: Record<SystemRole, number> = {
  viewer: 1,
  developer: 2,
  team_manager: 3,
  team_owner: 4,
  enterprise_owner: 5,
  admin: 6,
  super_admin: 7,
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('wormgod_user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = useCallback(async (email: string, password: string) => {
    const account = mockAccounts.find(a => a.email === email && a.password === password);
    if (!account) throw new Error('Identifiants invalides');
    setUser(account.user);
    localStorage.setItem('wormgod_user', JSON.stringify(account.user));
  }, []);

  const register = useCallback(async (name: string, email: string, _password: string) => {
    const mockUser: User = {
      id: 'user-' + Date.now(),
      email,
      name,
      role: 'developer',
      plan: 'starter',
      createdAt: new Date().toISOString(),
      twoFactorEnabled: false,
    };
    setUser(mockUser);
    localStorage.setItem('wormgod_user', JSON.stringify(mockUser));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('wormgod_user');
  }, []);

  const hasPermission = useCallback((requiredRole: SystemRole): boolean => {
    if (!user) return false;
    return roleHierarchy[user.role] >= roleHierarchy[requiredRole];
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, hasPermission, mockAccounts }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
