import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
  createdAt: Date;
}

interface ToastContextType {
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id' | 'createdAt'>) => string;
  removeToast: (id: string) => void;
  clearToasts: () => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

interface ToastProviderProps {
  children: ReactNode;
  maxToasts?: number;
  defaultDuration?: number;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({
  children,
  maxToasts = 5,
  defaultDuration = 5000,
}) => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timeoutsRef = useRef<Map<string, NodeJS.Timeout>>(new Map());

  // Adiciona uma nova notificação
  const addToast = useCallback(
    (toastData: Omit<Toast, 'id' | 'createdAt'>): string => {
      const id = Date.now().toString();
      const newToast: Toast = {
        ...toastData,
        id,
        duration: toastData.duration ?? defaultDuration,
        createdAt: new Date(),
      };

      setToasts(prev => {
        const updated = [newToast, ...prev];
        // Limita o número máximo de toasts
        return updated.slice(0, maxToasts);
      });

      // Configura auto-dismiss
      if (newToast.duration > 0) {
        const timeout = setTimeout(() => {
          removeToast(id);
        }, newToast.duration);

        timeoutsRef.current.set(id, timeout);
      }

      return id;
    },
    [defaultDuration, maxToasts]
  );

  // Remove uma notificação
  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));

    // Limpa o timeout se existir
    const timeout = timeoutsRef.current.get(id);
    if (timeout) {
      clearTimeout(timeout);
      timeoutsRef.current.delete(id);
    }
  }, []);

  // Limpa todas as notificações
  const clearToasts = useCallback(() => {
    setToasts([]);

    // Limpa todos os timeouts
    timeoutsRef.current.forEach(timeout => clearTimeout(timeout));
    timeoutsRef.current.clear();
  }, []);

  // Limpa timeouts quando o componente desmonta
  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach(timeout => clearTimeout(timeout));
      timeoutsRef.current.clear();
    };
  }, []);

  const contextValue: ToastContextType = {
    toasts,
    addToast,
    removeToast,
    clearToasts,
  };

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <ToastContainer />
    </ToastContext.Provider>
  );
};

// Hook para usar o contexto
export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

// Componente do container de toasts
const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map(toast => (
        <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
      ))}

      <style jsx>{`
        .toast-container {
          position: fixed;
          top: 20px;
          right: 20px;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          gap: 12px;
          max-width: 400px;
        }

        @media (max-width: 640px) {
          .toast-container {
            top: 10px;
            right: 10px;
            left: 10px;
            max-width: none;
          }
        }
      `}</style>
    </div>
  );
};

// Componente individual do toast
interface ToastItemProps {
  toast: Toast;
  onRemove: (id: string) => void;
}

const ToastItem: React.FC<ToastItemProps> = ({ toast, onRemove }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    // Animação de entrada
    const enterTimer = setTimeout(() => setIsVisible(true), 100);

    return () => clearTimeout(enterTimer);
  }, []);

  const handleRemove = useCallback(() => {
    setIsLeaving(true);
    setTimeout(() => onRemove(toast.id), 300);
  }, [toast.id, onRemove]);

  const handleAction = useCallback(() => {
    toast.action?.onClick();
    handleRemove();
  }, [toast.action, handleRemove]);

  const getToastStyles = () => {
    const baseStyles = {
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateX(0)' : 'translateX(100%)',
      transition: 'all 0.3s ease',
    };

    if (isLeaving) {
      return {
        ...baseStyles,
        opacity: 0,
        transform: 'translateX(100%)',
      };
    }

    return baseStyles;
  };

  const getTypeStyles = () => {
    const typeStyles = {
      success: { borderColor: '#10b981', icon: '✅' },
      error: { borderColor: '#ef4444', icon: '❌' },
      warning: { borderColor: '#f59e0b', icon: '⚠️' },
      info: { borderColor: '#3b82f6', icon: 'ℹ️' },
    };

    return typeStyles[toast.type];
  };

  const typeStyles = getTypeStyles();

  return (
    <div
      className="toast-item"
      style={{
        borderLeftColor: typeStyles.borderColor,
        ...getToastStyles(),
      }}
    >
      <div className="toast-header">
        <div className="toast-icon">{typeStyles.icon}</div>
        <div className="toast-content">
          <h4 className="toast-title">{toast.title}</h4>
          {toast.message && <p className="toast-message">{toast.message}</p>}
        </div>
        <button
          className="toast-close"
          onClick={handleRemove}
          aria-label="Fechar notificação"
        >
          ×
        </button>
      </div>

      {toast.action && (
        <div className="toast-actions">
          <button className="toast-action-button" onClick={handleAction}>
            {toast.action.label}
          </button>
        </div>
      )}

      <style jsx>{`
        .toast-item {
          background: white;
          border: 1px solid #e5e7eb;
          border-left: 4px solid;
          border-radius: 8px;
          box-shadow:
            0 10px 15px -3px rgba(0, 0, 0, 0.1),
            0 4px 6px -2px rgba(0, 0, 0, 0.05);
          padding: 16px;
          min-width: 300px;
        }

        .toast-header {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }

        .toast-icon {
          font-size: 20px;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .toast-content {
          flex: 1;
          min-width: 0;
        }

        .toast-title {
          margin: 0 0 4px 0;
          font-size: 14px;
          font-weight: 600;
          color: #374151;
          line-height: 1.4;
        }

        .toast-message {
          margin: 0;
          font-size: 13px;
          color: #6b7280;
          line-height: 1.4;
        }

        .toast-close {
          background: none;
          border: none;
          font-size: 20px;
          color: #9ca3af;
          cursor: pointer;
          padding: 4px;
          border-radius: 4px;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }

        .toast-close:hover {
          background-color: #f3f4f6;
          color: #6b7280;
        }

        .toast-actions {
          margin-top: 12px;
          display: flex;
          justify-content: flex-end;
        }

        .toast-action-button {
          background-color: #3b82f6;
          color: white;
          border: none;
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .toast-action-button:hover {
          background-color: #2563eb;
          transform: translateY(-1px);
        }

        @media (max-width: 640px) {
          .toast-item {
            min-width: auto;
            padding: 12px;
          }

          .toast-header {
            gap: 8px;
          }

          .toast-icon {
            font-size: 18px;
          }

          .toast-title {
            font-size: 13px;
          }

          .toast-message {
            font-size: 12px;
          }
        }
      `}</style>
    </div>
  );
};

export default ToastProvider;
