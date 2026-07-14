import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export default function FooterQA() {
  const { language } = useLanguage();

  const t = {
    systems: {
      en: 'All systems operational',
      pt: 'Todos os sistemas operacionais'
    }
  };

  return (
    <footer className="w-full max-w-7xl mx-auto px-6 md:px-10 py-8 border-t border-green-900/30 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-green-800 font-mono text-center md:text-left">
      <p>© {new Date().getFullYear()} Lucas Venero // BUILD: stable // ENV: production</p>
      <div className="flex items-center gap-2 text-green-600">
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
        {t.systems[language]}
      </div>
    </footer>
  );
}