import React, { useState, useEffect } from 'react';
import { useTheme } from './ThemeContext';

export default function Hero() {
  const { isQaMode } = useTheme();

  // Estado para armazenar as métricas dinâmicas
  const [metrics, setMetrics] = useState({
    fps: 60,
    domNodes: 364,
    memory: 13.2,
    layoutShift: 0.000
  });

  // Efeito para atualizar as métricas periodicamente no modo QA
  useEffect(() => {
    if (!isQaMode) return;

    const interval = setInterval(() => {
      setMetrics({
        // Oscila entre 58 e 62
        fps: Math.floor(Math.random() * (62 - 58 + 1)) + 58, 
        // Oscila entre 360 e 375
        domNodes: Math.floor(Math.random() * (375 - 360 + 1)) + 360, 
        // Oscila entre 12.8 e 14.5
        memory: (Math.random() * (14.5 - 12.8) + 12.8).toFixed(1), 
        // Maior parte do tempo é 0, mas ocasionalmente dá um "pico" de 0.001
        layoutShift: Math.random() > 0.95 ? 0.001 : 0.000 
      });
    }, 800); // Atualiza a cada 800ms

    return () => clearInterval(interval); // Limpa o intervalo ao sair do componente ou do modo QA
  }, [isQaMode]);

  if (isQaMode) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 relative w-full h-full font-mono mt-10">
        
        <div className="hidden lg:flex flex-col gap-2 absolute left-10 top-10 text-xs text-green-900 text-left">
          <span className="text-green-700">&lt;!-- SECTION: hero --&gt;</span>
          <span>viewport: 100vh</span>
          <span>z-index: 0</span>
        </div>

        {/* Elementos Flutuantes (Direita) - AGORA COM DADOS DINÂMICOS */}
        <div className="hidden lg:flex flex-col gap-3 absolute right-10 top-10">
          {[
            { label: 'FPS', val: metrics.fps },
            { label: 'DOM Nodes', val: metrics.domNodes },
            { label: 'Memory', val: `${metrics.memory} MB` },
            { label: 'Layout Shift', val: metrics.layoutShift.toFixed(3) }
          ].map((stat, i) => (
            <div key={i} className="flex justify-between w-40 border border-green-900/50 bg-black/50 px-3 py-1.5 text-xs rounded transition-all duration-300">
              <span className="text-green-800">{stat.label}</span>
              <span className="text-green-400">{stat.val}</span>
            </div>
          ))}
        </div>

        <div className="mb-8 border border-green-900/50 bg-green-900/10 text-green-500 px-4 py-1 rounded-full text-xs flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          QA_MODE: ACTIVE
        </div>

        <h1 className="text-6xl md:text-8xl text-white mb-4 tracking-tight flex items-center gap-4">
          <span className="text-green-500">&gt;</span> Hi, I'm Lucas
        </h1>
        
        <h2 className="text-4xl md:text-5xl text-gray-400 mb-8 max-w-2xl leading-tight">
          I engineer digital experiences
          <span className="block text-green-500 text-2xl mt-4">...and I ensure they are absolutely bulletproof.</span>
        </h2>

        <p className="max-w-2xl text-gray-500 text-base leading-relaxed mb-12">
          I build elegant, scalable systems — then rigorously stress-test them so users never see them break.
        </p>

        <div className="border border-green-900/50 bg-[#050505] rounded-xl p-6 flex gap-8 mb-20">
          <div className="flex flex-col items-center">
            <span className="text-4xl text-green-500 font-bold mb-1">47</span>
            <span className="text-[10px] text-green-800 uppercase tracking-widest">Tests Run</span>
          </div>
          <div className="w-px bg-green-900/30"></div>
          <div className="flex flex-col items-center">
            <span className="text-4xl text-green-500 font-bold mb-1">0</span>
            <span className="text-[10px] text-green-800 uppercase tracking-widest">Bugs Found</span>
          </div>
          <div className="w-px bg-green-900/30"></div>
          <div className="flex flex-col items-center">
            <span className="text-4xl text-green-500 font-bold mb-1">100%</span>
            <span className="text-[10px] text-green-800 uppercase tracking-widest">Coverage</span>
          </div>
        </div>

        {/* Scroll Indicator - AGORA COM O ANIMATE-BOUNCE */}
        <div className="flex flex-col items-center gap-4 text-green-800 text-xs animate-bounce">
          <span>SCROLL_DOWN()</span>
          <div className="h-10 w-px bg-green-900/50"></div>
        </div>

        <div className="absolute bottom-10 left-10 border border-green-900/50 bg-[#050505] text-green-500 px-4 py-2 rounded text-xs flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
          All Lighthouse audits passed
        </div>

      </main>
    );
  }

  // LAYOUT BUILD / NORMAL (Mantém-se igual)
  return (
    <main className="flex-1 flex flex-col items-center justify-center text-center px-4 mt-20">
      <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-8 font-sans">
        Full-Stack Developer & QA Engineer
      </p>
      <h1 className="text-7xl md:text-8xl font-serif text-black mb-4">
        Hi, I'm Lucas
      </h1>
      <h2 className="text-4xl md:text-5xl font-serif text-gray-500 mb-8">
        I engineer digital experiences
      </h2>
      <p className="max-w-lg text-gray-500 text-lg leading-relaxed mb-24 font-sans">
        Building elegant, scalable systems with 4 years of bridging development and quality assurance.
      </p>
      <div className="flex flex-col items-center gap-4 animate-bounce">
        <span className="text-xs text-gray-400 uppercase tracking-widest font-sans">Explore</span>
        <div className="h-10 w-px bg-gray-300"></div>
      </div>
    </main>
  );
}