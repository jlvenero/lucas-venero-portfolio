import React from 'react';
import { Bug } from 'lucide-react';
import { navLinks } from '../../data/navData';

export default function NavbarBuild({ onViewChange, currentView, toggleQaMode }) {
  return (
    <div className="sticky top-0 z-50 w-full backdrop-blur-md transition-colors duration-500 bg-[#FAFAFA]/90 border-b border-transparent">
      <header className="flex items-center justify-between px-10 py-5 max-w-7xl w-full mx-auto text-gray-900 font-sans">
        
        <button onClick={() => onViewChange('home')} className="text-xl font-serif font-medium tracking-tight hover:opacity-80 transition-opacity">
          Lucas Venero
        </button>
        
        <nav className="hidden md:flex gap-10 text-sm">
          {currentView === 'home' ? (
            navLinks.map(link => (
              <a key={link.id} href={`#${link.id}`} className="transition-colors text-gray-500 hover:text-gray-900">
                {link.labelBuild}
              </a>
            ))
          ) : (
            <button onClick={() => onViewChange('home')} className="transition-colors text-gray-500 hover:text-gray-900">
              ← Back to Home
            </button>
          )}
        </nav>

        <div className="flex items-center rounded-full p-1 border transition-colors duration-300 bg-gray-100 border-gray-200">
          <button className="text-xs px-4 py-1.5 rounded-full flex items-center gap-2 font-medium transition-all bg-gray-900 text-white">
            <span>&lt;/&gt;</span> Build
          </button>
          <button onClick={toggleQaMode} className="text-xs px-4 py-1.5 rounded-full flex items-center gap-2 font-medium transition-all text-gray-400 hover:text-gray-600">
            <Bug size={14} strokeWidth={2.5} /> Break
          </button>
        </div>
      </header>
    </div>
  );
}