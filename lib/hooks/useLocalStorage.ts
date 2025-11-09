/**
 * Type-safe localStorage hook with Zod validation
 * Provides React state management with automatic localStorage persistence
 */
'use client';

import { useState, useEffect, useCallback, Dispatch, SetStateAction } from 'react';
import { z } from 'zod';

/**
 * Generic localStorage hook with Zod validation
 *
 * @param key - localStorage key
 * @param schema - Zod schema for validation
 * @param defaultValue - Default value if key doesn't exist or validation fails
 * @returns [value, setValue, removeValue]
 *
 * @example
 * const [profile, setProfile] = useLocalStorage(
 *   STORAGE_KEYS.PROFILE,
 *   UserProfileSchema,
 *   null
 * );
 */
export function useLocalStorage<T>(
  key: string,
  schema: z.ZodSchema<T>,
  defaultValue: T
): [T, Dispatch<SetStateAction<T>>, () => void] {
  // State to store our value
  // Pass initial state function to useState so logic is only executed once
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return defaultValue;
    }

    try {
      const item = window.localStorage.getItem(key);
      if (!item) {
        return defaultValue;
      }

      const parsed = JSON.parse(item);
      const result = schema.safeParse(parsed);

      if (!result.success) {
        console.warn(`Validation failed for localStorage key "${key}":`, result.error);
        return defaultValue;
      }

      return result.data;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return defaultValue;
    }
  });

  // Return a wrapped version of useState's setter function that
  // persists the new value to localStorage.
  const setValue: Dispatch<SetStateAction<T>> = useCallback(
    (value) => {
      try {
        // Allow value to be a function so we have same API as useState
        const valueToStore = value instanceof Function ? value(storedValue) : value;

        // Validate before storing
        const result = schema.safeParse(valueToStore);
        if (!result.success) {
          console.error(`Validation failed for localStorage key "${key}":`, result.error);
          return;
        }

        // Save state
        setStoredValue(result.data);

        // Save to local storage
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(key, JSON.stringify(result.data));
        }
      } catch (error) {
        console.error(`Error setting localStorage key "${key}":`, error);
      }
    },
    [key, schema, storedValue]
  );

  // Remove from localStorage
  const removeValue = useCallback(() => {
    try {
      setStoredValue(defaultValue);
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(key);
      }
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
    }
  }, [key, defaultValue]);

  // Listen to storage events from other tabs
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          const result = schema.safeParse(parsed);

          if (result.success) {
            setStoredValue(result.data);
          }
        } catch (error) {
          console.error(`Error syncing localStorage key "${key}":`, error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key, schema]);

  return [storedValue, setValue, removeValue];
}

/**
 * Simpler hook for non-validated localStorage (use sparingly)
 * Prefer useLocalStorage with a Zod schema when possible
 */
export function useLocalStorageSimple<T>(
  key: string,
  defaultValue: T
): [T, Dispatch<SetStateAction<T>>, () => void] {
  const schema = z.any();
  return useLocalStorage(key, schema, defaultValue);
}
