import { useEffect, useState } from 'react';

export default function useSiteLanguage() {
  const [language, setLanguage] = useState(() => {
    try { return localStorage.getItem('lang') || 'UZ'; } catch { return 'UZ'; }
  });
  useEffect(() => {
    const sync = (event) => setLanguage(event.detail || localStorage.getItem('lang') || 'UZ');
    window.addEventListener('langchange', sync);
    return () => window.removeEventListener('langchange', sync);
  }, []);
  return language;
}
