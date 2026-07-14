import React from 'react';
import { projects } from '../../data/workData';

export default function WorkQA({ featuredOnly, onViewChange }) {
  const displayedProjects = featuredOnly ? projects.slice(0, 3) : projects;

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