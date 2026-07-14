import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export default function FooterBuild() {
  const { language } = useLanguage();

  const t = {
    crafted: {
      en: 'Crafted with precision.',
      pt: 'Desenvolvido com precisão.'
    }
  };

  return (
    <footer className="w-full max-w-7xl mx-auto px-6 md:px-10 py-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400 text-center md:text-left">
      <p>© {new Date().getFullYear()} Lucas Venero. {t.crafted[language]}</p>
    </footer>
  );
}