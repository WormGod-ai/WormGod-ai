import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';

type ToastType = 'success' | 'error' | 'warning' | 'info';

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  addToast: (message: string, type: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

const typeStyles: Record<ToastType, string> = {
  success: 'bg-emerald-600/90 border-emerald-500/50',
  error: 'bg-red-600/90 border-red-500/50',
  warning: 'bg-amber-600/90 border-amber-500/50',
  info: 'bg-blue-600/90 border-blue-500/50',
};

const typeIcons: Record<ToastType, string> = {
  success: '✓',
  error: '✕',
  warning: '!',
  info: 'i',
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timers = useRef<Map<string, NodeJS.Timeout>>(new Map());

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    const timer = timers.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }
  }, []);

  const addToast = useCallback(
    (message: string, type: ToastType) => {
      const id = Date.now().toString(36) + Math.random().toString(36).slice(2);
      const newToast: Toast = { id, message, type };

      setToasts((prev) => {
        const updated = [...prev, newToast];
        return updated.length > 3 ? updated.slice(updated.length - 3) : updated;
      });

      timers.current.set(id, setTimeout(() => removeToast(id), 4000));
    },
    [removeToast]
  );

  useEffect(() => {
    return () => {
      timers.current.forEach((t) => clearTimeout(t));
    };
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 max-w-sm">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`
              flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg
              text-white text-sm font-medium
              animate-[slideIn_0.3s_ease-out]
              ${typeStyles[toast.type]}
            `}
            style={{
              animation: 'slideIn 0.3s ease-out',
            }}
          >
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-white/20 text-xs font-bold">
              {typeIcons[toast.type]}
            </span>
            {toast.message}
            <button
              onClick={() => removeToast(toast.id)}
              className="ml-auto text-white/60 hover:text-white transition-colors"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(100%); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextType => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within a ToastProvider');
  return ctx;
};
