import { useEffect, useState } from 'react';

/**
 * useState that is mirrored to localStorage.
 * `sanitize` cleans whatever was stored (for example drops invalid items).
 * If the data is missing, corrupted, or storage is blocked, `initialValue` is used.
 */
export default function useLocalStorage(key, initialValue, sanitize = (value) => value) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored === null ? initialValue : sanitize(JSON.parse(stored));
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Quota exceeded or private mode: the app keeps working in memory.
    }
  }, [key, value]);

  return [value, setValue];
}
