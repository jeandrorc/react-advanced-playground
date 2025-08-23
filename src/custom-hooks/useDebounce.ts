import { useState, useEffect, useCallback } from 'react';

/**
 * Hook para atrasar a execução de um valor
 * @param value - O valor a ser debounced
 * @param delay - Delay em milissegundos
 * @returns O valor debounced
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

/**
 * Hook para atrasar a execução de uma função
 * @param callback - A função a ser debounced
 * @param delay - Delay em milissegundos
 * @returns A função debounced
 */
export function useDebouncedCallback<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T {
  const timeoutRef = useRef<NodeJS.Timeout>();

  const debouncedCallback = useCallback(
    (...args: Parameters<T>) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        callback(...args);
      }, delay);
    },
    [callback, delay]
  ) as T;

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return debouncedCallback;
}

/**
 * Hook para atrasar a execução de uma função com cancelamento
 * @param callback - A função a ser debounced
 * @param delay - Delay em milissegundos
 * @returns Objeto com a função debounced e função de cancelamento
 */
export function useDebouncedCallbackWithCancel<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): {
  debouncedCallback: T;
  cancel: () => void;
} {
  const timeoutRef = useRef<NodeJS.Timeout>();

  const debouncedCallback = useCallback(
    (...args: Parameters<T>) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        callback(...args);
      }, delay);
    },
    [callback, delay]
  ) as T;

  const cancel = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return { debouncedCallback, cancel };
}

/**
 * Hook para debounce de múltiplos valores
 * @param values - Objeto com valores a serem debounced
 * @param delay - Delay em milissegundos
 * @returns Objeto com valores debounced
 */
export function useMultiDebounce<T extends Record<string, any>>(
  values: T,
  delay: number
): T {
  const debouncedValues: Partial<T> = {};

  Object.entries(values).forEach(([key, value]) => {
    debouncedValues[key as keyof T] = useDebounce(value, delay);
  });

  return debouncedValues as T;
}

/**
 * Hook para debounce com diferentes delays
 * @param value - O valor a ser debounced
 * @param delays - Array de delays em milissegundos
 * @returns Array com valores debounced para cada delay
 */
export function useMultiDelayDebounce<T>(
  value: T,
  delays: number[]
): T[] {
  return delays.map(delay => useDebounce(value, delay));
}

// Import necessário para useRef
import { useRef } from 'react';
