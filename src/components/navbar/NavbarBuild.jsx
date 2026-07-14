import React, { useState } from 'react';
import { Bug, Menu, X } from 'lucide-react'; 
import { navLinks } from '../../data/navData';
import { useLanguage } from '../../context/LanguageContext';

export default function NavbarBuild({ onViewChange, currentView, toggleQaMode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, toggleLanguage } = useLanguage();

  const handleNavClick = (view) => {
    onViewChange(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="sticky top-0 z-50 w-full backdrop-blur-md transition-colors duration-500 bg-[#FAFAFA]/90 border-b border-transparent">
      <header className="flex items-center justify-between px-6 md:px-10 py-5 max-w-7xl w-full mx-auto text-gray-900 font-sans">
        
        {/* Esquerda: Logo (flex-1 para empurrar o centro exatamente pro meio) */}
        <div className="flex-1 flex justify-start">
          <button onClick={() => handleNavClick('home')} className="text-xl font-serif font-medium tracking-tight hover:opacity-80 transition-opacity z-50">
            Lucas Venero
          </button>
        </div>
        
        {/* Centro: Navegação Desktop perfeitamente centralizada */}
        <nav className="hidden md:flex justify-center gap-10 text-sm">
          {currentView === 'home' ? (
            navLinks.map(link => (
              <a key={link.id} href={`#${link.id}`} className="transition-colors text-gray-500 hover:text-gray-900">
                {link.labelBuild[language]}
              </a>
            ))
          ) : (
            <button onClick={() => onViewChange('home')} className="transition-colors text-gray-500 hover:text-gray-900">
              {language === 'en' ? '← Back to Home' : '← Voltar ao Início'}
            </button>
          )}
        </nav>

        {/* Direita: Botões (flex-1 para equilibrar o peso da logo na esquerda) */}
        <div className="flex-1 flex justify-end items-center gap-4 z-50">
          
          {/* UX UI: Segmented Control de Idioma Desktop */}
          <div className="hidden md:flex items-center bg-gray-100 p-1 rounded-full border border-gray-200">
            <button 
              onClick={() => language !== 'en' && toggleLanguage()}
              className={`text-[10px] font-bold px-3 py-1 rounded-full transition-all duration-300 ${language === 'en' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
            >
              EN
            </button>
            <button 
              onClick={() => language !== 'pt' && toggleLanguage()}
              className={`text-[10px] font-bold px-3 py-1 rounded-full transition-all duration-300 ${language === 'pt' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
            >
              PT
            </button>
          </div>

          <div className="hidden sm:flex items-center rounded-full p-1 border transition-colors duration-300 bg-gray-100 border-gray-200">
            <button className="text-xs px-4 py-1.5 rounded-full flex items-center gap-2 font-medium transition-all bg-gray-900 text-white">
              <span>&lt;/&gt;</span> Build
            </button>
            <button onClick={toggleQaMode} className="text-xs px-4 py-1.5 rounded-full flex items-center gap-2 font-medium transition-all text-gray-400 hover:text-gray-600">
              <Bug size={14} strokeWidth={2.5} /> Break
            </button>
          </div>

          {/* Botão Menu Mobile */}
          <button 
            className="md:hidden text-gray-900 focus:outline-none p-1" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Menu Mobile */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#FAFAFA] border-b border-gray-200 shadow-lg py-4 px-6 flex flex-col gap-4 origin-top animate-in slide-in-from-top-2">
          
          {/* UX UI: Segmented Control de Idioma Mobile */}
          <div className="flex items-center bg-gray-100 p-1 rounded-full border border-gray-200 w-full mb-2">
            <button 
              onClick={() => { if(language !== 'en') toggleLanguage(); setIsMobileMenuOpen(false); }}
              className={`w-1/2 flex justify-center text-xs font-bold px-4 py-2 rounded-full transition-all duration-300 ${language === 'en' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
            >
              EN
            </button>
            <button 
              onClick={() => { if(language !== 'pt') toggleLanguage(); setIsMobileMenuOpen(false); }}
              className={`w-1/2 flex justify-center text-xs font-bold px-4 py-2 rounded-full transition-all duration-300 ${language === 'pt' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
            >
              PT
            </button>
          </div>

          {currentView === 'home' ? (
            navLinks.map(link => (
              <a 
                key={link.id} 
                href={`#${link.id}`} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-gray-700 hover:text-gray-900 py-2 border-b border-gray-100 last:border-0"
              >
                {link.labelBuild[language]}
              </a>
            ))
          ) : (
            <button 
              onClick={() => handleNavClick('home')} 
              className="text-lg font-medium text-gray-700 hover:text-gray-900 py-2 text-left"
            >
              {language === 'en' ? '← Back to Home' : '← Voltar ao Início'}
            </button>
          )}
          
          {/* Toggle Build/QA no Mobile */}
          <div className="sm:hidden flex justify-center mt-2">
            <div className="flex items-center rounded-full p-1 border transition-colors duration-300 bg-gray-100 border-gray-200 w-full justify-between">
              <button className="w-1/2 justify-center text-xs px-4 py-2 rounded-full flex items-center gap-2 font-medium transition-all bg-gray-900 text-white">
                <span>&lt;/&gt;</span> Build
              </button>
              <button onClick={() => { toggleQaMode(); setIsMobileMenuOpen(false); }} className="w-1/2 justify-center text-xs px-4 py-2 rounded-full flex items-center gap-2 font-medium transition-all text-gray-500 hover:text-gray-800">
                <Bug size={14} strokeWidth={2.5} /> Break
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}