import React from 'react';
import { projects } from '../../data/workData';
import { useLanguage } from '../../context/LanguageContext'; // 1. Importamos o hook

export default function WorkQA({ featuredOnly, onViewChange }) {
  const { language } = useLanguage(); // 2. Consumimos o idioma
  const displayedProjects = featuredOnly ? projects.slice(0, 3) : projects;

  // 3. Dicionário QA
  const t = {
    status: { en: 'STATUS: OPERATIONAL', pt: 'STATUS: OPERACIONAL' },
    passed: { en: 'PASSED', pt: 'APROVADO' },
    execute: { en: 'EXECUTE', pt: 'EXECUTAR' },
    more: { en: 'fetch_more_works()', pt: 'buscar_mais_projetos()' },
    back: { en: 'go_back_to_index()', pt: 'voltar_para_inicio()' }
  };

  return (
    <section id="work" className="w-full max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 bg-[#0a0a0a] text-green-500 font-mono">
      <div className="mb-12 md:mb-16 border-b border-green-900/50 pb-4 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 md:gap-0">
        <h2 className="text-2xl md:text-4xl font-bold tracking-tight">
          {featuredOnly ? '<TestingSuite.featured />' : '<TestingSuite.all />'}
        </h2>
        <span className="text-xs text-green-700 border border-green-900 px-2 py-1 rounded-full animate-pulse whitespace-nowrap">
          {t.status[language]}
        </span>
      </div>

      <div className="flex flex-col border-b border-green-900/30">
        {displayedProjects.map((project, index) => (
          <a 
            key={project.id} 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative flex flex-col md:flex-row md:items-center items-start justify-between py-8 md:py-10 border-t border-green-900/30 cursor-pointer overflow-hidden transition-colors gap-6 md:gap-0"
          >
            {/* === OVERLAY DO TERMINAL === */}
            <div className="absolute inset-0 z-20 hidden md:flex flex-col justify-center px-4 md:px-10 bg-[#0a0a0a]/95 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              {project.qaLogs.map((log, i) => (
                <div 
                  key={i} 
                  className="text-green-500 text-xs md:text-base mb-1 font-bold tracking-wide transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out"
                  style={{ transitionDelay: `${i * 100}ms` }} 
                >
                  {log}
                </div>
              ))}
              <div className="absolute top-4 right-4 md:top-1/2 md:-translate-y-1/2 md:right-10 border border-green-500 text-green-500 px-3 py-1 rounded-full text-[10px] md:text-xs flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-500">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                {t.passed[language]}
              </div>
            </div>

            {/* === CONTEÚDO NORMAL DA LINHA QA === */}
            <div className="relative z-10 flex flex-col md:flex-row w-full items-start md:items-center justify-between transition-opacity duration-300 md:group-hover:opacity-10 gap-4 md:gap-0">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-10 w-full md:w-auto">
                <span className="text-xs text-green-800">
                  [{index + 1}]
                </span>
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-300 group-hover:text-green-500 transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-2 md:gap-4 mt-2 md:mt-3 text-[10px] md:text-xs tracking-[0.1em] text-green-700">
                    {project.tags.join(' // ')}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-4 md:gap-12 text-xs tracking-widest text-green-600 mt-2 md:mt-0">
                <span>{project.role}</span>
                <span className="font-bold border-b border-green-600/0 group-hover:border-green-600 transition-colors">
                  {t.execute[language]}
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="mt-10 md:mt-12 flex justify-center">
        {featuredOnly ? (
          <button 
            onClick={() => onViewChange('all-works')}
            className="px-6 py-3 border border-green-500 text-green-500 hover:bg-green-500 hover:text-black transition-all font-bold rounded-lg flex items-center justify-center gap-2 text-sm shadow-[0_0_10px_rgba(34,197,94,0.1)] w-full md:w-auto"
          >
            <span>&gt;</span> {t.more[language]}
          </button>
        ) : (
          <button 
            onClick={() => onViewChange('home')}
            className="px-6 py-3 border border-green-900/50 text-gray-400 hover:text-green-500 hover:border-green-500 transition-all font-bold rounded-lg flex items-center justify-center gap-2 text-sm w-full md:w-auto"
          >
            <span>&lt;</span> {t.back[language]}
          </button>
        )}
      </div>
    </section>
  );
}