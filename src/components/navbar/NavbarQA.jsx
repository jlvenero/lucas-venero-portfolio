import React from 'react';
import { Bug } from 'lucide-react';
import { navLinks } from '../../data/navData';

export default function NavbarQA({ onViewChange, currentView, toggleQaMode }) {
  return (
    <div className="sticky top-0 z-50 w-full backdrop-blur-md transition-colors duration-500 bg-[#050505]/90 border-b border-green-900/30">
      <header className="flex items-center justify-between px-10 py-5 max-w-7xl w-full mx-auto text-green-500 font-mono">
        
        <button onClick={() => onViewChange('home')} className="text-xl font-bold tracking-tight hover:opacity-80 transition-opacity flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          LV_QA
        </button>
        
        <nav className="hidden md:flex gap-10 text-sm">
          {currentView === 'home' ? (
            navLinks.map(link => (
              <a key={link.id} href={`#${link.id}`} className="transition-colors text-gray-400 hover:text-green-400">
                {link.labelQA}
              </a>
            ))
          ) : (
            <button onClick={() => onViewChange('home')} className="transition-colors text-gray-400 hover:text-green-400">
              /home
            </button>
          )}
        </nav>

        <div className="flex items-center rounded-full p-1 border transition-colors duration-300 bg-black border-green-900">
          <button onClick={toggleQaMode} className="text-xs px-4 py-1.5 rounded-full flex items-center gap-2 font-medium transition-all text-gray-500 hover:text-gray-300">
            <span>&lt;/&gt;</span> Build
          </button>
          <button className="text-xs px-4 py-1.5 rounded-full flex items-center gap-2 font-medium transition-all bg-green-500 text-black shadow-[0_0_10px_rgba(34,197,94,0.3)]">
            <Bug size={14} strokeWidth={2.5} /> Break
          </button>
        </div>
      </header>
    </div>
  );
}