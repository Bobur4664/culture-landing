import React from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const { pathname } = useLocation();
  if (pathname === '/about') return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-5 right-5 z-40 grid size-10 place-items-center rounded-full border border-gold/40 bg-ink/80 text-gold backdrop-blur transition hover:-translate-y-1 hover:bg-gold hover:text-ink"
    >
      <ArrowUp size={16} />
    </button>
  );
}
