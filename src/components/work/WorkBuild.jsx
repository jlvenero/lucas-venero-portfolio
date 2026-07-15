import { useState } from 'react';
import { projects } from '../../data/workData';
import { useLanguage } from '../../context/LanguageContext'; // 1. Importamos o hook

export default function WorkBuild({ featuredOnly, onViewChange }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { language } = useLanguage(); // 2. Consumimos o idioma atual

  // 3. Dicionário local para manter o JSX limpo
  const t = {
    selected: { en: 'Selected Work', pt: 'Projetos em Destaque' },
    all: { en: 'All My Work', pt: 'Todos os Projetos' },
    desc: { 
      en: 'List of completed applications and front-end solutions.', 
      pt: 'Lista de aplicações e soluções front-end desenvolvidas.' 
    },
    live: { en: 'LIVE SITE ↗', pt: 'VER PROJETO ↗' },
    more: { en: 'More Works →', pt: 'Mais Projetos →' },
    back: { en: '← Back to Home', pt: '← Voltar ao Início' }
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ 
      x: e.clientX - rect.left, 
      y: e.clientY - rect.top 
    });
  };

  const displayedProjects = featuredOnly ? projects.slice(0, 3) : projects;

  return (
    <section id="work" className="w-full max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 relative">
      <div className="mb-12 md:mb-16">
        <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4">
          {featuredOnly ? t.selected[language] : t.all[language]}
        </h2>
        {!featuredOnly && (
          <p className="text-gray-400 font-mono text-sm">
            {t.desc[language]}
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
            className="group relative flex flex-col md:flex-row md:items-center items-start justify-between py-8 md:py-10 border-t border-gray-200 cursor-pointer overflow-hidden bg-white hover:bg-gray-50 transition-colors gap-6 md:gap-0"
          >
            {/* IMAGEM FLUTUANTE */}
            <div 
              className="hidden md:block absolute pointer-events-none z-0 w-[450px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out"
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
                loading="lazy"
              />
            </div>

            <div className="relative z-10 flex flex-col md:flex-row md:items-center items-start gap-2 md:gap-10 w-full md:w-auto">
              <span className="text-xs font-mono text-gray-400">
                {(index + 1).toString().padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-3xl md:text-5xl font-serif text-gray-900 italic transition-transform duration-300 md:group-hover:translate-x-4">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2 md:gap-4 mt-2 md:mt-3 text-[10px] tracking-[0.2em] uppercase text-gray-500 font-mono transition-transform duration-300 md:group-hover:translate-x-4">
                  {project.tags.join(' • ')}
                </div>
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between md:justify-end w-full md:w-auto gap-4 md:gap-12 text-xs tracking-widest uppercase font-mono mt-2 md:mt-0">
              <span className="text-gray-400">{project.role}</span>
              <span className="text-gray-600 font-bold flex items-center gap-2 group-hover:text-black transition-colors">
                {t.live[language]}
              </span>
            </div>
          </a>
        ))}
      </div>

      {/* CONTROLES DE NAVEGAÇÃO DE PÁGINAS NO MODO BUILD */}
      <div className="mt-12 md:mt-16 flex justify-center">
        {featuredOnly ? (
          <button 
            onClick={() => onViewChange('all-works')}
            className="px-8 py-4 border border-gray-900 text-gray-900 rounded-full hover:bg-gray-900 hover:text-white transition-all text-xs tracking-widest uppercase font-mono w-full md:w-auto text-center"
          >
            {t.more[language]}
          </button>
        ) : (
          <button 
            onClick={() => onViewChange('home')}
            className="px-8 py-4 border border-gray-200 text-gray-500 rounded-full hover:bg-gray-50 hover:text-gray-900 transition-all text-xs tracking-widest uppercase font-mono w-full md:w-auto text-center"
          >
            {t.back[language]}
          </button>
        )}
      </div>
    </section>
  );
}