import { useEffect, useState } from 'react';

export const useTheme = () => {
  const [isLight, setIsLight] = useState<boolean>(() => {
    try {
      return localStorage.getItem('theme') === 'light';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.body.classList.toggle('light', isLight);
    try {
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
    } catch {
    }
  }, [isLight]);

  const toggleTheme = () => setIsLight((prev) => !prev);

  return { isLight, toggleTheme };
};