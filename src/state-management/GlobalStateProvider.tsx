import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';

// Tipos para o estado
interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

interface AppState {
  user: User | null;
  theme: 'light' | 'dark';
  notifications: Notification[];
  isLoading: boolean;
  error: string | null;
}

interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
  timestamp: Date;
  read: boolean;
}

// Actions disponíveis
type AppAction =
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'UPDATE_USER'; payload: Partial<User> }
  | { type: 'TOGGLE_THEME' }
  | { type: 'SET_THEME'; payload: 'light' | 'dark' }
  | {
      type: 'ADD_NOTIFICATION';
      payload: Omit<Notification, 'id' | 'timestamp' | 'read'>;
    }
  | { type: 'MARK_NOTIFICATION_READ'; payload: string }
  | { type: 'REMOVE_NOTIFICATION'; payload: string }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'CLEAR_ERROR' };

// Estado inicial
const initialState: AppState = {
  user: null,
  theme: 'light',
  notifications: [],
  isLoading: false,
  error: null,
};

// Reducer para gerenciar o estado
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
        error: null,
      };

    case 'UPDATE_USER':
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null,
      };

    case 'TOGGLE_THEME':
      return {
        ...state,
        theme: state.theme === 'light' ? 'dark' : 'light',
      };

    case 'SET_THEME':
      return {
        ...state,
        theme: action.payload,
      };

    case 'ADD_NOTIFICATION':
      const newNotification: Notification = {
        ...action.payload,
        id: Date.now().toString(),
        timestamp: new Date(),
        read: false,
      };
      return {
        ...state,
        notifications: [newNotification, ...state.notifications],
      };

    case 'MARK_NOTIFICATION_READ':
      return {
        ...state,
        notifications: state.notifications.map(notification =>
          notification.id === action.payload
            ? { ...notification, read: true }
            : notification
        ),
      };

    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(
          notification => notification.id !== action.payload
        ),
      };

    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };

    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        isLoading: false,
      };

    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null,
      };

    default:
      return state;
  }
}

// Context para o estado global
interface AppContextType {
  state: AppState;
  actions: {
    setUser: (user: User | null) => void;
    updateUser: (updates: Partial<User>) => void;
    toggleTheme: () => void;
    setTheme: (theme: 'light' | 'dark') => void;
    addNotification: (
      notification: Omit<Notification, 'id' | 'timestamp' | 'read'>
    ) => void;
    markNotificationRead: (id: string) => void;
    removeNotification: (id: string) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    clearError: () => void;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider do estado global
interface GlobalStateProviderProps {
  children: ReactNode;
}

export const GlobalStateProvider: React.FC<GlobalStateProviderProps> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Actions memoizadas para evitar re-renders desnecessários
  const actions = useMemo(
    () => ({
      setUser: useCallback((user: User | null) => {
        dispatch({ type: 'SET_USER', payload: user });
      }, []),

      updateUser: useCallback((updates: Partial<User>) => {
        dispatch({ type: 'UPDATE_USER', payload: updates });
      }, []),

      toggleTheme: useCallback(() => {
        dispatch({ type: 'TOGGLE_THEME' });
      }, []),

      setTheme: useCallback((theme: 'light' | 'dark') => {
        dispatch({ type: 'SET_THEME', payload: theme });
      }, []),

      addNotification: useCallback(
        (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
          dispatch({ type: 'ADD_NOTIFICATION', payload: notification });
        },
        []
      ),

      markNotificationRead: useCallback((id: string) => {
        dispatch({ type: 'MARK_NOTIFICATION_READ', payload: id });
      }, []),

      removeNotification: useCallback((id: string) => {
        dispatch({ type: 'REMOVE_NOTIFICATION', payload: id });
      }, []),

      setLoading: useCallback((loading: boolean) => {
        dispatch({ type: 'SET_LOADING', payload: loading });
      }, []),

      setError: useCallback((error: string | null) => {
        dispatch({ type: 'SET_ERROR', payload: error });
      }, []),

      clearError: useCallback(() => {
        dispatch({ type: 'CLEAR_ERROR' });
      }, []),
    }),
    []
  );

  const contextValue = useMemo(() => ({ state, actions }), [state, actions]);

  return (
    <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>
  );
};

// Hook customizado para usar o contexto
export function useAppState() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppState must be used within a GlobalStateProvider');
  }
  return context;
}

// Hooks especializados para partes específicas do estado
export function useUser() {
  const { state, actions } = useAppState();
  return {
    user: state.user,
    setUser: actions.setUser,
    updateUser: actions.updateUser,
  };
}

export function useTheme() {
  const { state, actions } = useAppState();
  return {
    theme: state.theme,
    toggleTheme: actions.toggleTheme,
    setTheme: actions.setTheme,
  };
}

export function useNotifications() {
  const { state, actions } = useAppState();
  return {
    notifications: state.notifications,
    addNotification: actions.addNotification,
    markNotificationRead: actions.markNotificationRead,
    removeNotification: actions.removeNotification,
  };
}

export function useAppLoading() {
  const { state, actions } = useAppState();
  return {
    isLoading: state.isLoading,
    setLoading: actions.setLoading,
  };
}

export function useAppError() {
  const { state, actions } = useAppState();
  return {
    error: state.error,
    setError: actions.setError,
    clearError: actions.clearError,
  };
}
