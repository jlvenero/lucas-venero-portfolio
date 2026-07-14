import React, { useState, useEffect } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Work from './components/Work';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function AppLayout() {
  const { isQaMode } = useTheme();
  // Estado para controlar qual tela está ativa
  const [currentView, setCurrentView] = useState('home'); // 'home' ou 'all-works'

  // Volta para o topo toda vez que a tela muda
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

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
        {/* Passamos o controle de navegação ao Navbar */}
        <Navbar onViewChange={setCurrentView} currentView={currentView} />
        
        {currentView === 'home' ? (
          <>
            <Hero />
            <Work featuredOnly={true} onViewChange={setCurrentView} />
            <About />
            <Contact />
            <Footer />
          </>
        ) : (
          <div className="pt-10">
            {/* Seção Completa de Trabalhos */}
            <Work featuredOnly={false} onViewChange={setCurrentView} />
          </div>
        )}
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppLayout />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;