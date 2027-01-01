import { useEffect } from 'react';
import { STORAGE_KEYS } from '../constants.js';
import useLocalStorage from './useLocalStorage.js';

const getPreferredTheme = () =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

/** Light/dark preference, persisted and applied as a class on <html>. */
export default function useTheme() {
  const preferred = getPreferredTheme();
  const [theme, setTheme] = useLocalStorage(
    STORAGE_KEYS.theme,
    preferred,
    (stored) => (stored === 'dark' || stored === 'light' ? stored : preferred),
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () =>
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));

  return { theme, toggleTheme };
}
