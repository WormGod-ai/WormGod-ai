import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { User, SystemRole } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  hasPermission: (requiredRole: SystemRole) => boolean;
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

  const login = useCallback(async (email: string, _password: string) => {
    const mockUser: User = {
      id: 'user-1',
      email,
      name: 'Alexandre Martin',
      role: 'developer',
      plan: 'pro',
      createdAt: new Date().toISOString(),
      twoFactorEnabled: false,
    };
    setUser(mockUser);
    localStorage.setItem('wormgod_user', JSON.stringify(mockUser));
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
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, hasPermission }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
