import React, { useState } from 'react';
import { Code, Bug, Menu, X } from 'lucide-react';
import { navLinks } from '../../data/navData';
import { useLanguage } from '../../context/LanguageContext';

export default function NavbarQA({ onViewChange, currentView, toggleQaMode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, toggleLanguage } = useLanguage();

  const handleNavClick = (view) => {
    onViewChange(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="sticky top-0 z-50 w-full backdrop-blur-md transition-colors duration-500 bg-[#0A0A0A]/90 border-b border-[#00FF00]/20 font-mono">
      <header className="flex items-center justify-between px-6 md:px-10 py-5 max-w-7xl w-full mx-auto text-[#00FF00]">
        
        {/* Esquerda: Logo Terminal */}
        <div className="flex-1 flex justify-start">
          <button 
            onClick={() => handleNavClick('home')} 
            className="text-lg font-bold tracking-tighter hover:opacity-80 transition-opacity z-50 flex items-center gap-2"
          >
            <span className="animate-pulse">&gt;_</span>
            LUCAS_VENERO
          </button>
        </div>
        
        {/* Centro: Navegação Desktop */}
        <nav className="hidden md:flex justify-center gap-10 text-sm">
          {currentView === 'home' ? (
            navLinks.map(link => (
              <a 
                key={link.id} 
                href={`#${link.id}`} 
                className="transition-colors text-[#00FF00]/60 hover:text-[#00FF00] hover:underline decoration-[#00FF00]/50 underline-offset-4"
              >
                {link.labelQa[language] || link.labelBuild[language]}
              </a>
            ))
          ) : (
            <button 
              onClick={() => onViewChange('home')} 
              className="transition-colors text-[#00FF00]/60 hover:text-[#00FF00]"
            >
              {language === 'en' ? 'cd ../home' : 'cd ../inicio'}
            </button>
          )}
        </nav>

        {/* Direita: Controles */}
        <div className="flex-1 flex justify-end items-center gap-4 z-50">
          
          {/* UX UI: Segmented Control Terminal Style Desktop */}
          <div className="hidden md:flex items-center bg-[#050505] p-1 rounded-md border border-[#00FF00]/30">
            <button 
              onClick={() => language !== 'en' && toggleLanguage()}
              className={`text-[10px] font-bold px-3 py-1 rounded-sm transition-all duration-300 ${language === 'en' ? 'bg-[#00FF00]/20 text-[#00FF00] shadow-[0_0_8px_rgba(0,255,0,0.1)]' : 'text-[#00FF00]/40 hover:text-[#00FF00]/70'}`}
            >
              EN
            </button>
            <button 
              onClick={() => language !== 'pt' && toggleLanguage()}
              className={`text-[10px] font-bold px-3 py-1 rounded-sm transition-all duration-300 ${language === 'pt' ? 'bg-[#00FF00]/20 text-[#00FF00] shadow-[0_0_8px_rgba(0,255,0,0.1)]' : 'text-[#00FF00]/40 hover:text-[#00FF00]/70'}`}
            >
              PT
            </button>
          </div>

          <div className="hidden sm:flex items-center rounded-full p-1 border transition-colors duration-300 bg-black border-[#00FF00]/30">
            <button 
              onClick={toggleQaMode} 
              className="text-xs px-4 py-1.5 rounded-full flex items-center gap-2 font-medium transition-all text-[#00FF00]/50 hover:text-[#00FF00]"
            >
              <Code size={14} strokeWidth={2.5} /> Build
            </button>
            <button className="text-xs px-4 py-1.5 rounded-full flex items-center gap-2 font-bold transition-all bg-[#00FF00]/10 text-[#00FF00] border border-[#00FF00]/50 shadow-[0_0_10px_rgba(0,255,0,0.2)]">
              <Bug size={14} strokeWidth={2.5} /> QA
            </button>
          </div>

          {/* Botão Menu Mobile */}
          <button 
            className="md:hidden text-[#00FF00] hover:text-[#00FF00]/70 focus:outline-none p-1 transition-colors" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Menu Mobile */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#0A0A0A] border-b border-[#00FF00]/30 shadow-[0_10px_30px_rgba(0,255,0,0.05)] py-4 px-6 flex flex-col gap-4 origin-top animate-in slide-in-from-top-2 font-mono">
          
          {/* UX UI: Segmented Control Terminal Style Mobile */}
          <div className="flex items-center bg-[#050505] p-1 rounded-md border border-[#00FF00]/30 w-full mb-2">
            <button 
              onClick={() => { if(language !== 'en') toggleLanguage(); setIsMobileMenuOpen(false); }}
              className={`w-1/2 flex justify-center text-xs font-bold px-4 py-2 rounded-sm transition-all duration-300 ${language === 'en' ? 'bg-[#00FF00]/20 text-[#00FF00] shadow-[0_0_8px_rgba(0,255,0,0.1)]' : 'text-[#00FF00]/40 hover:text-[#00FF00]/70'}`}
            >
              LANG: EN
            </button>
            <button 
              onClick={() => { if(language !== 'pt') toggleLanguage(); setIsMobileMenuOpen(false); }}
              className={`w-1/2 flex justify-center text-xs font-bold px-4 py-2 rounded-sm transition-all duration-300 ${language === 'pt' ? 'bg-[#00FF00]/20 text-[#00FF00] shadow-[0_0_8px_rgba(0,255,0,0.1)]' : 'text-[#00FF00]/40 hover:text-[#00FF00]/70'}`}
            >
              LANG: PT
            </button>
          </div>

          {currentView === 'home' ? (
            navLinks.map(link => (
              <a 
                key={link.id} 
                href={`#${link.id}`} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg text-[#00FF00]/80 hover:text-[#00FF00] py-2 border-b border-[#00FF00]/10 last:border-0 flex items-center gap-2"
              >
                <span className="text-[#00FF00]/40 text-sm">./</span>
                {link.labelQa[language] || link.labelBuild[language]}
              </a>
            ))
          ) : (
            <button 
              onClick={() => handleNavClick('home')} 
              className="text-lg text-[#00FF00]/80 hover:text-[#00FF00] py-2 text-left"
            >
              {language === 'en' ? 'cd ../home' : 'cd ../inicio'}
            </button>
          )}
          
          {/* Toggle Build/QA no Mobile */}
          <div className="sm:hidden flex justify-center mt-4">
            <div className="flex items-center rounded-full p-1 border transition-colors duration-300 bg-black border-[#00FF00]/30 w-full justify-between">
              <button 
                onClick={() => { toggleQaMode(); setIsMobileMenuOpen(false); }} 
                className="w-1/2 justify-center text-xs px-4 py-2 rounded-full flex items-center gap-2 font-medium transition-all text-[#00FF00]/50 hover:text-[#00FF00]"
              >
                <Code size={14} strokeWidth={2.5} /> Build
              </button>
              <button className="w-1/2 justify-center text-xs px-4 py-2 rounded-full flex items-center gap-2 font-bold transition-all bg-[#00FF00]/10 text-[#00FF00] border border-[#00FF00]/50">
                <Bug size={14} strokeWidth={2.5} /> QA
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}