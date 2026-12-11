import { useEffect, useState } from 'react';

/**
 * Syncs React state with browser localStorage so data persists without a backend.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private-browsing write errors.
    }
  }, [key, value]);

  return [value, setValue];
}

