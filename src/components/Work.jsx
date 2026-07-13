import React from 'react';
import { useTheme } from './ThemeContext'; // Importar o contexto

const projects = [
  // A sua lista de projetos mantém-se exatamente igual!
  {
    id: 1,
    title: 'Twitch Dash',
    description: 'Dashboard interativo para streamers da Twitch, com foco em métricas de engajamento e análise de dados em tempo real.',
    tags: ['React', 'Node.js', 'API Integração', 'Tailwind'],
    imageUrl: 'https://via.placeholder.com/600x350/1F2937/FFFFFF?text=Twitch+Dash+Preview',
    link: 'https://dash-twitch.vercel.app/'
  },
  {
    id: 2,
    title: 'Receitas Hub',
    description: 'Plataforma web para compartilhamento de receitas, permitindo busca filtrada e um sistema robusto de gerenciamento de conteúdo.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    imageUrl: 'https://via.placeholder.com/600x350/FCA5A5/FFFFFF?text=Receitas+Hub',
    link: 'https://receitashub.vercel.app/'
  },
  {
    id: 3,
    title: 'Prime Smile',
    description: 'Landing page moderna e otimizada para conversão, desenvolvida para uma clínica odontológica de alto padrão.',
    tags: ['React', 'Tailwind CSS', 'Vite'],
    imageUrl: 'https://via.placeholder.com/600x350/60A5FA/FFFFFF?text=Prime+Smile',
    link: 'https://primesmile.vercel.app/'
  },
  {
    id: 4,
    title: 'Flor de Quintal',
    description: 'Catálogo digital focado em plantas e botânica, com uma interface limpa, navegação fluida e foco na experiência do usuário.',
    tags: ['React', 'JavaScript', 'CSS'],
    imageUrl: 'https://via.placeholder.com/600x350/34D399/FFFFFF?text=Flor+de+Quintal',
    link: 'https://flor-de-quintal.vercel.app/'
  },
  {
    id: 5,
    title: 'Rafa Dentista',
    description: 'Site institucional focado em apresentar serviços odontológicos com clareza, utilizando design responsivo e acessível.',
    tags: ['React', 'Tailwind CSS'],
    imageUrl: 'https://via.placeholder.com/600x350/A78BFA/FFFFFF?text=Rafa+Dentista',
    link: 'https://rafa-dentista.vercel.app/'
  },
  {
    id: 6,
    title: 'Legal Brilliance',
    description: 'Página de aterrissagem desenvolvida para o setor jurídico, transmitindo autoridade e facilitando o contato de clientes.',
    tags: ['React', 'TypeScript', 'Vite'],
    imageUrl: 'https://via.placeholder.com/600x350/9CA3AF/FFFFFF?text=Legal+Brilliance',
    link: 'https://legal-brilliance-landing.vercel.app/'
  }
];

export default function Work() {
  const { isQaMode } = useTheme();

  if (isQaMode) {
    // ==========================================
    // LAYOUT QA / BREAK MODE
    // ==========================================
    return (
      <section id="work" className="w-full max-w-7xl mx-auto px-6 md:px-10 py-24 font-mono relative z-10">
        
        {/* Cabeçalho QA */}
        <div className="mb-16">
          <div className="text-green-800 text-xs mb-6">&lt;!-- SECTION: selected-work --&gt;</div>
          <h2 className="text-4xl md:text-5xl text-white mb-6 tracking-tight">
            <span className="text-green-500">&gt;</span> Selected_Work
          </h2>
          <p className="text-gray-400 text-lg max-w-xl">
            // Projects tested with 100% coverage. Zero critical bugs in production.
          </p>
        </div>

        {/* Grelha de Projetos QA */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <a 
              key={project.id} 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex flex-col bg-transparent border border-dashed border-green-900/50 hover:bg-green-900/5 hover:border-green-700 transition-all duration-300 relative p-4"
            >
              {/* Etiqueta PASSED */}
              <div className="absolute -top-3 -right-3 z-20 bg-[#050505] border border-green-500 text-green-500 text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-[0_0_10px_rgba(34,197,94,0.2)]">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                PASSED
              </div>

              {/* Imagem do Projeto (Com filtro Matrix/Escuro) */}
              <div className="w-full h-64 sm:h-80 bg-[#0a0a0a] overflow-hidden relative border border-dashed border-green-900/40 mb-6 group-hover:border-green-700/50 transition-colors">
                {/* Overlay verde para dar aquele aspeto de terminal antigo */}
                <div className="absolute inset-0 bg-green-900/20 mix-blend-color z-10 pointer-events-none group-hover:bg-transparent transition-colors duration-500"></div>
                <img 
                  src={project.imageUrl} 
                  alt={`Preview do projeto ${project.title}`}
                  className="w-full h-full object-cover object-top opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-90 transition-all duration-500"
                />
              </div>

              {/* Conteúdo do Card QA */}
              <div className="flex flex-col flex-grow">
                <div className="text-green-800 text-xs mb-3">
                  &lt;ProjectCard id="proj-00{index + 1}" /&gt;
                </div>
                <h3 className="text-2xl text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-500 mb-6 flex-grow leading-relaxed text-sm">
                  {project.description}
                </p>
                
                {/* Etiquetas de Tecnologia QA */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, idx) => (
                    <span 
                      key={idx} 
                      className="px-2 py-1 bg-green-900/10 border border-green-900/30 text-green-500 text-[10px] font-bold uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
    );
  }

  // ==========================================
  // LAYOUT NORMAL / BUILD MODE (Mantém-se igual)
  // ==========================================
  return (
    <section id="work" className="w-full max-w-7xl mx-auto px-6 md:px-10 py-24 border-t border-gray-100">
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
          Selected Work
        </h2>
        <p className="text-gray-500 text-lg max-w-xl">
          A curated selection of projects where clean architecture meets rigorous quality.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {projects.map((project) => (
          <a 
            key={project.id} 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex flex-col bg-[#FAFAFA] border border-gray-100 rounded-3xl overflow-hidden hover:shadow-lg transition-all duration-300"
          >
            <div className="w-full h-64 sm:h-80 bg-gray-200 overflow-hidden relative">
              <img 
                src={project.imageUrl} 
                alt={`Preview do projeto ${project.title}`}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-2xl font-serif text-gray-900 mb-3">
                {project.title}
              </h3>
              <p className="text-gray-500 mb-6 flex-grow leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag, index) => (
                  <span 
                    key={index} 
                    className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}