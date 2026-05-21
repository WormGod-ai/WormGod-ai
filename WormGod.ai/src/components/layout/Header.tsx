import { useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, HelpCircle, Search, Menu } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { useAuth } from '../../context/AuthContext';

interface HeaderProps {
  onMenuToggle?: () => void;
}

export function Header({ onMenuToggle }: HeaderProps) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const searchRef = useRef<HTMLInputElement>(null);

  const isMac = navigator.platform.toLowerCase().includes('mac');

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((isMac ? e.metaKey : e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMac]);

  return (
    <header className="h-14 bg-slate-950 border-b border-slate-800 flex items-center px-4 gap-4 flex-shrink-0">
      <button
        onClick={onMenuToggle}
        className="lg:hidden p-2 -ml-2 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-800/60 transition-colors"
      >
        <Menu className="h-5 w-5" />
      </button>

      <Link to="/dashboard" className="flex items-center gap-2.5 flex-shrink-0">
        <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-7 w-7">
          <rect width="28" height="28" rx="6" fill="#7C3AED" />
          <path d="M7 20V8l7 6 7-6v12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="text-base font-bold text-white hidden sm:block">WormGod.ai</span>
      </Link>

      <div className="flex-1 flex justify-center">
        <div className="relative w-full max-w-[400px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
          <input
            ref={searchRef}
            type="text"
            placeholder="Rechercher..."
            className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-16 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/30 transition-colors"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
            <kbd className="px-1.5 py-0.5 text-[11px] font-medium text-slate-500 bg-slate-700/60 rounded border border-slate-600/50">
              {isMac ? '⌘K' : 'Ctrl+K'}
            </kbd>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/notifications')}
          className="relative p-1.5 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-800/60 transition-colors"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute -top-0.5 -right-0.5 h-4 w-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center font-medium">
            3
          </span>
        </button>

        <button
          onClick={() => navigate('/help')}
          className="p-1.5 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-800/60 transition-colors"
        >
          <HelpCircle className="h-5 w-5" />
        </button>

        {user && (
          <button onClick={() => navigate('/settings')} className="flex-shrink-0">
            <Avatar name={user.name} size="sm" className="w-8 h-8" />
          </button>
        )}
      </div>
    </header>
  );
}
