import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  BarChart3,
  Users,
  Building2,
  Shield,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { useAuth } from '../../context/AuthContext';

interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { label: 'Projects', icon: FolderKanban, path: '/projects' },
  { label: 'Analytics', icon: BarChart3, path: '/analytics' },
  { label: 'Équipes', icon: Users, path: '/teams' },
  { label: 'Enterprise', icon: Building2, path: '/enterprise' },
  { label: 'Administration', icon: Shield, path: '/admin' },
  { label: 'Paramètres', icon: Settings, path: '/settings' },
] as const;

export function Sidebar({
  collapsed = false,
  onToggle,
  mobileOpen = false,
  onMobileClose,
}: SidebarProps) {
  const location = useLocation();
  const { user } = useAuth();

  function isActive(path: string) {
    if (path === '/dashboard') {
      return location.pathname === '/dashboard';
    }
    return location.pathname.startsWith(path);
  }

  const sidebarContent = (
    <>
      <div className="flex items-center gap-2.5 h-14 px-4 border-b border-slate-800 flex-shrink-0">
        <Link to="/dashboard" className="flex items-center gap-2.5 min-w-0">
          <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 flex-shrink-0">
            <rect width="28" height="28" rx="6" fill="#7C3AED" />
            <path d="M7 20V8l7 6 7-6v12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {!collapsed && (
            <span className="text-base font-bold text-white truncate">WormGod.ai</span>
          )}
        </Link>
      </div>

      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const active = isActive(item.path);
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onMobileClose}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                ${active
                  ? 'bg-violet-700/20 border-l-2 border-violet-500 text-white'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border-l-2 border-transparent'
                }
                ${collapsed ? 'justify-center border-l-0' : ''}
              `}
            >
              <Icon className={`h-5 w-5 flex-shrink-0 ${active ? 'text-violet-400' : ''}`} />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800 flex-shrink-0">
        {collapsed ? (
          <div className="flex justify-center">
            {user && <Avatar name={user.name} size="sm" />}
          </div>
        ) : (
          <div className="flex items-center gap-3">
            {user && (
              <>
                <Avatar name={user.name} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-200 truncate">{user.name}</p>
                  <p className="text-xs text-slate-500 truncate">v1.0.0</p>
                </div>
              </>
            )}
            <button
              onClick={onToggle}
              className="p-1 text-slate-500 hover:text-slate-300 rounded-lg hover:bg-slate-800/60 transition-colors flex-shrink-0"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>
        )}
        {collapsed && onToggle && (
          <button
            onClick={onToggle}
            className="mt-3 w-full p-1 text-slate-500 hover:text-slate-300 rounded-lg hover:bg-slate-800/60 transition-colors flex justify-center"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </>
  );

  return (
    <>
      <aside className={`hidden lg:flex flex-col bg-slate-900 border-r border-slate-800 transition-all duration-300 overflow-hidden ${collapsed ? 'w-16' : 'w-60'}`}>
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 animate-fade-in"
            onClick={onMobileClose}
          />
          <aside className="fixed inset-y-0 left-0 z-50 flex flex-col w-60 bg-slate-900 border-r border-slate-800">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
