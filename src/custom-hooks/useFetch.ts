import { useState, useEffect, useCallback } from 'react';

interface UseFetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface UseFetchOptions {
  immediate?: boolean;
  headers?: Record<string, string>;
}

interface UseFetchReturn<T> extends UseFetchState<T> {
  execute: (url?: string, options?: RequestInit) => Promise<void>;
  refetch: () => Promise<void>;
  reset: () => void;
}

export function useFetch<T = any>(
  url: string,
  options: UseFetchOptions = {}
): UseFetchReturn<T> {
  const { immediate = true, headers = {} } = options;

  const [state, setState] = useState<UseFetchState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const [currentUrl, setCurrentUrl] = useState(url);

  const execute = useCallback(
    async (newUrl?: string, requestOptions?: RequestInit) => {
      const targetUrl = newUrl || currentUrl;

      setState(prev => ({ ...prev, loading: true, error: null }));

      try {
        const response = await fetch(targetUrl, {
          headers: {
            'Content-Type': 'application/json',
            ...headers,
            ...requestOptions?.headers,
          },
          ...requestOptions,
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setState({ data, loading: false, error: null });
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : 'An error occurred';
        setState(prev => ({ ...prev, loading: false, error: errorMessage }));
      }
    },
    [currentUrl, headers]
  );

  const refetch = useCallback(async () => {
    await execute();
  }, [execute]);

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null });
  }, []);

  useEffect(() => {
    if (immediate && url) {
      execute(url);
    }
  }, [url, immediate, execute]);

  return {
    ...state,
    execute,
    refetch,
    reset,
  };
}

// Hook especializado para POST requests
export function usePost<T = any, D = any>(
  url: string,
  options: UseFetchOptions = {}
): UseFetchReturn<T> & { post: (data: D) => Promise<void> } {
  const fetchHook = useFetch<T>(url, { ...options, immediate: false });

  const post = useCallback(
    async (data: D) => {
      await fetchHook.execute(url, {
        method: 'POST',
        body: JSON.stringify(data),
      });
    },
    [url, fetchHook]
  );

  return {
    ...fetchHook,
    post,
  };
}

// Hook especializado para DELETE requests
export function useDelete<T = any>(
  url: string,
  options: UseFetchOptions = {}
): UseFetchReturn<T> & { deleteItem: (id?: string | number) => Promise<void> } {
  const fetchHook = useFetch<T>(url, { ...options, immediate: false });

  const deleteItem = useCallback(
    async (id?: string | number) => {
      const targetUrl = id ? `${url}/${id}` : url;
      await fetchHook.execute(targetUrl, {
        method: 'DELETE',
      });
    },
    [url, fetchHook]
  );

  return {
    ...fetchHook,
    deleteItem,
  };
}

// Hook para múltiplas requisições
export function useMultipleFetches<T extends Record<string, string>>(
  urls: T
): Record<keyof T, UseFetchReturn<any>> {
  const hooks: Record<keyof T, UseFetchReturn<any>> = {} as any;

  Object.entries(urls).forEach(([key, url]) => {
    hooks[key as keyof T] = useFetch(url);
  });

  return hooks;
}
