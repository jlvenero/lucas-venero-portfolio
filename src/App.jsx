import React from 'react';
import { ThemeProvider, useTheme } from './components/ThemeContext';
import { LanguageProvider } from './components/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Work from './components/Work';
import About from './components/About';
import Contact from './components/Contact';

function AppLayout() {
  const { isQaMode } = useTheme();

  return (
    <div className={`min-h-screen relative flex flex-col scroll-smooth transition-colors duration-500 ${isQaMode ? 'bg-[#050505]' : 'bg-[#FAFAFA]'}`}>
      
      {/* Background Grid no Modo QA */}
      {isQaMode && (
        <div className="absolute inset-0 pointer-events-none z-0" 
             style={{ 
               backgroundImage: 'linear-gradient(to right, #102a10 1px, transparent 1px), linear-gradient(to bottom, #102a10 1px, transparent 1px)', 
               backgroundSize: '40px 40px',
               opacity: 0.3
             }}>
        </div>
      )}

      {/* Linha de Scanner (Nova) */}
      {isQaMode && (
        <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden mix-blend-screen">
          <div className="w-full h-8 bg-gradient-to-b from-transparent via-green-500/20 to-transparent animate-scanline"></div>
        </div>
      )}

      {/* Conteúdo principal */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <Hero />
        <Work />
        <About />
        <Contact />
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider> {/* Adicionado aqui */}
        <AppLayout />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;