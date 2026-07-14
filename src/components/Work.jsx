import React, { useState } from 'react';
import { useTheme } from './ThemeContext';

// Importações das imagens originais
import recipeHub from '../assets/recipeHub.png';
import DRrafa from '../assets/DRrafa.png';
import OdontoPrime from '../assets/OdontoPrime.png';
import presti from '../assets/presti.png';
import FlorQuintal from '../assets/FlorQuintal.png';
import dashTwi from '../assets/dashTwi.png';

const projects = [
  {
    id: 1,
    title: 'RecipeHub',
    role: 'FULL-STACK DEV',
    tags: ['React', 'Node.js', 'Integrado com IA'],
    imageUrl: recipeHub,
    link: 'https://receitashub.vercel.app/',
    qaLogs: [
      '>_ test_ai_integration.sh',
      '> Running AI prompt assertions...',
      '> Response time: 112ms (p99)',
      '> DB Query optimized: 0.04s',
      '> ✓ All assertions passed'
    ]
  },
  {
    id: 2,
    title: 'Rafa-dentista',
    role: 'Front-Dev',
    tags: ['React', 'JS'],
    imageUrl: DRrafa,
    link: 'https://rafa-dentista.vercel.app/',
    qaLogs: [
      '>_ run_ui_tests.sh',
      '> Checking responsive breakpoints...',
      '> Simulating mobile interactions...',
      '> Accessibility score: 100',
      '> ✓ 0 errors detected'
    ]
  },
  {
    id: 3,
    title: 'Clinica OdontoPrime',
    role: 'Front-Dev',
    tags: ['React', 'JS'],
    imageUrl: OdontoPrime,
    link: 'https://primesmile.vercel.app/',
    qaLogs: [
      '>_ stress_test_booking.sh',
      '> Running stress test...',
      '> Simulating concurrent scheduling...',
      '> Memory usage: stable at 64MB',
      '> ✓ System operational'
    ]
  },
  // NOVOS TRABALHOS ADICIONADOS
  {
    id: 4,
    title: 'Legal Brilliance',
    role: 'Front-End Dev',
    tags: ['React', 'Tailwind', 'Landing Page'],
    imageUrl: presti,
    link: 'https://legal-brilliance-landing.vercel.app/',
    qaLogs: [
      '>_ audit_lighthouse_score.sh',
      '> Auditing performance & SEO...',
      '> Cumulative Layout Shift: 0.00',
      '> Interactive: 0.8s',
      '> ✓ Perfect 100/100 score'
    ]
  },
  {
    id: 5,
    title: 'Flor de Quintal',
    role: 'Front-End Dev',
    tags: ['React', 'CSS', 'E-Commerce'],
    imageUrl: FlorQuintal,
    link: 'https://flor-de-quintal.vercel.app/',
    qaLogs: [
      '>_ audit_checkout_flow.sh',
      '> Testing cart state persistence...',
      '> Simulating payment gateway hooks...',
      '> Cart local storage synced',
      '> ✓ checkout_flow: SUCCESS'
    ]
  },
  {
    id: 6,
    title: 'Twitch Dashboard',
    role: 'Full-Stack Dev',
    tags: ['React', 'Twitch API', 'Charts'],
    imageUrl: dashTwi,
    link: 'https://dash-twitch.vercel.app/',
    qaLogs: [
      '>_ test_stream_api_ingest.sh',
      '> Fetching concurrent live stream statistics...',
      '> Parsing JSON payload from twitch client...',
      '> Chart rendering latency: 45ms',
      '> ✓ Data ingestion: OPERATIONAL'
    ]
  }
];

export default function Work({ featuredOnly = true, onViewChange }) {
  const { isQaMode } = useTheme();
  
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ 
      x: e.clientX - rect.left, 
      y: e.clientY - rect.top 
    });
  };

  // Filtra os projetos se for apenas para mostrar os em destaque (primeiros 3)
  const displayedProjects = featuredOnly ? projects.slice(0, 3) : projects;

  // ==========================================
  // QA / BREAK MODE
  // ==========================================
  if (isQaMode) {
    return (
      <section id="work" className="w-full max-w-7xl mx-auto px-6 md:px-10 py-24 bg-[#0a0a0a] text-green-500 font-mono">
        <div className="mb-16 border-b border-green-900/50 pb-4 flex justify-between items-end">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            {featuredOnly ? '<TestingSuite.featured />' : '<TestingSuite.all />'}
          </h2>
          <span className="text-xs text-green-700 border border-green-900 px-2 py-1 rounded-full animate-pulse">
            STATUS: OPERATIONAL
          </span>
        </div>

        <div className="flex flex-col border-b border-green-900/30">
          {displayedProjects.map((project, index) => (
            <a 
              key={project.id} 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative flex items-center justify-between py-10 border-t border-green-900/30 cursor-pointer overflow-hidden transition-colors"
            >
              {/* === OVERLAY DO TERMINAL (Aparece no Hover) === */}
              <div className="absolute inset-0 z-20 flex flex-col justify-center px-10 bg-[#0a0a0a]/95 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                {project.qaLogs.map((log, i) => (
                  <div 
                    key={i} 
                    className="text-green-500 text-sm md:text-base mb-1 font-bold tracking-wide transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out"
                    style={{ transitionDelay: `${i * 100}ms` }} 
                  >
                    {log}
                  </div>
                ))}
                {/* Badge de PASSED */}
                <div className="absolute top-1/2 right-10 -translate-y-1/2 border border-green-500 text-green-500 px-3 py-1 rounded-full text-xs flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-500">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  PASSED
                </div>
              </div>

              {/* === CONTEÚDO NORMAL DA LINHA QA === */}
              <div className="relative z-10 flex w-full items-center justify-between transition-opacity duration-300 group-hover:opacity-10">
                <div className="flex items-center gap-10">
                  <span className="text-xs text-green-800">
                    [{index + 1}]
                  </span>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-300 group-hover:text-green-500 transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex gap-4 mt-3 text-xs tracking-[0.1em] text-green-700">
                      {project.tags.join(' // ')}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-12 text-xs tracking-widest text-green-600">
                  <span>{project.role}</span>
                  <span className="font-bold border-b border-green-600/0 group-hover:border-green-600 transition-colors">
                    EXECUTE
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* CONTROLES DE NAVEGAÇÃO DE PÁGINAS NO MODO QA */}
        <div className="mt-12 flex justify-center">
          {featuredOnly ? (
            <button 
              onClick={() => onViewChange('all-works')}
              className="px-6 py-3 border border-green-500 text-green-500 hover:bg-green-500 hover:text-black transition-all font-bold rounded-lg flex items-center gap-2 text-sm shadow-[0_0_10px_rgba(34,197,94,0.1)]"
            >
              <span>&gt;</span> fetch_more_works()
            </button>
          ) : (
            <button 
              onClick={() => onViewChange('home')}
              className="px-6 py-3 border border-green-900/50 text-gray-400 hover:text-green-500 hover:border-green-500 transition-all font-bold rounded-lg flex items-center gap-2 text-sm"
            >
              <span>&lt;</span> go_back_to_index()
            </button>
          )}
        </div>
      </section>
    );
  }

  // ==========================================
  // NORMAL / BUILD MODE 
  // ==========================================
  return (
    <section id="work" className="w-full max-w-7xl mx-auto px-6 md:px-10 py-24 relative">
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
          {featuredOnly ? 'Selected Work' : 'All My Work'}
        </h2>
        {!featuredOnly && (
          <p className="text-gray-400 font-mono text-sm">
            List of completed applications and front-end solutions.
          </p>
        )}
      </div>

      <div className="flex flex-col border-b border-gray-200">
        {displayedProjects.map((project, index) => (
          <a 
            key={project.id} 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer"
            onMouseMove={handleMouseMove}
            className="group relative flex items-center justify-between py-10 border-t border-gray-200 cursor-pointer overflow-hidden bg-white hover:bg-gray-50 transition-colors"
          >
            {/* IMAGEM FLUTUANTE */}
            <div 
              className="absolute pointer-events-none z-0 w-[450px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out"
              style={{ 
                left: mousePos.x, 
                top: mousePos.y,
                transform: 'translate(-50%, -50%)'
              }}
            >
              <img 
                src={project.imageUrl} 
                alt={`${project.title} Preview`} 
                className="w-full h-auto object-cover opacity-85 rounded-xl shadow-lg"
              />
            </div>

            <div className="relative z-10 flex items-center gap-10">
              <span className="text-xs font-mono text-gray-400">
                {(index + 1).toString().padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-5xl font-serif text-gray-900 italic transition-transform duration-300 group-hover:translate-x-4">
                  {project.title}
                </h3>
                <div className="flex gap-4 mt-3 text-[10px] tracking-[0.2em] uppercase text-gray-500 font-mono transition-transform duration-300 group-hover:translate-x-4">
                  {project.tags.join(' • ')}
                </div>
              </div>
            </div>

            <div className="relative z-10 flex items-center gap-12 text-xs tracking-widest uppercase font-mono">
              <span className="text-gray-400">{project.role}</span>
              <span className="text-gray-600 font-bold flex items-center gap-2 group-hover:text-black transition-colors">
                LIVE SITE ↗
              </span>
            </div>
          </a>
        ))}
      </div>

      {/* CONTROLES DE NAVEGAÇÃO DE PÁGINAS NO MODO BUILD */}
      <div className="mt-16 flex justify-center">
        {featuredOnly ? (
          <button 
            onClick={() => onViewChange('all-works')}
            className="px-8 py-4 border border-gray-900 text-gray-900 rounded-full hover:bg-gray-900 hover:text-white transition-all text-xs tracking-widest uppercase font-mono"
          >
            More Works →
          </button>
        ) : (
          <button 
            onClick={() => onViewChange('home')}
            className="px-8 py-4 border border-gray-200 text-gray-500 rounded-full hover:bg-gray-50 hover:text-gray-900 transition-all text-xs tracking-widest uppercase font-mono"
          >
            ← Back to Home
          </button>
        )}
      </div>
    </section>
  );
}