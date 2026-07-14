import React, { useState } from 'react';
import { projects } from '../../data/workData';

export default function WorkBuild({ featuredOnly, onViewChange }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ 
      x: e.clientX - rect.left, 
      y: e.clientY - rect.top 
    });
  };

  const displayedProjects = featuredOnly ? projects.slice(0, 3) : projects;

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