import React from 'react';
import { useTheme } from './ThemeContext';

export default function Navbar() {
  const { isQaMode, toggleQaMode } = useTheme();

  return (
    <header className={`flex items-center justify-between px-10 py-6 max-w-7xl w-full mx-auto relative z-50 transition-colors duration-500 ${isQaMode ? 'text-green-500 font-mono' : 'text-gray-900 font-sans'}`}>
      <div className={`text-xl ${isQaMode ? 'font-bold' : 'font-serif font-medium'} tracking-tight`}>
        {isQaMode ? (
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            LV_QA
          </div>
        ) : (
          "Lucas Venero"
        )}
      </div>
      
      <nav className="hidden md:flex gap-10 text-sm">
        <a href="#work" className={`transition-colors ${isQaMode ? 'text-gray-400 hover:text-green-400' : 'text-gray-500 hover:text-gray-900'}`}>
          {isQaMode ? '/work' : 'Work'}
        </a>
        <a href="#about" className={`transition-colors ${isQaMode ? 'text-gray-400 hover:text-green-400' : 'text-gray-500 hover:text-gray-900'}`}>
          {isQaMode ? '/about' : 'About'}
        </a>
        <a href="#contact" className={`transition-colors ${isQaMode ? 'text-gray-400 hover:text-green-400' : 'text-gray-500 hover:text-gray-900'}`}>
          {isQaMode ? '/contact' : 'Contact'}
        </a>
      </nav>

      {/* Toggle Build / Break */}
      <div className={`flex items-center rounded-full p-1 border transition-colors duration-300 ${isQaMode ? 'bg-black border-green-900' : 'bg-gray-100 border-gray-200'}`}>
        <button 
          onClick={() => isQaMode && toggleQaMode()}
          className={`text-xs px-4 py-1.5 rounded-full flex items-center gap-2 font-medium transition-all ${!isQaMode ? 'bg-gray-900 text-white' : 'text-gray-500 hover:text-gray-300'}`}
        >
          <span>&lt;/&gt;</span> Build
        </button>
        <button 
          onClick={() => !isQaMode && toggleQaMode()}
          className={`text-xs px-4 py-1.5 rounded-full flex items-center gap-2 font-medium transition-all ${isQaMode ? 'bg-green-500 text-black shadow-[0_0_10px_rgba(34,197,94,0.3)]' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <span>☼</span> Break
        </button>
      </div>
    </header>
  );
}