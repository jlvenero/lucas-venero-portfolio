import React, { useState } from 'react';
import { TypeAnimation } from 'react-type-animation';
import { useLanguage } from '../../context/LanguageContext'; // 1. Importa o hook

export default function HeroBuild() {
  const [hideCursor, setHideCursor] = useState(false);
  const { language } = useLanguage(); // 2. Consome o estado do idioma

  // 3. Dicionário de traduções
  const t = {
    role: { 
      en: 'Software Engineer & QA', 
      pt: 'Engenheiro de Software & QA' 
    },
    hi: { 
      en: "Hi, I'm Lucas", 
      pt: "Olá, eu sou o Lucas" 
    },
    seq1: { 
      en: 'I engineer digital experiences.', 
      pt: 'Eu desenvolvo experiências digitais.' 
    },
    seq2: { 
      en: 'A full-stack developer by profession, a bug hunter by obsession.', 
      pt: 'Full-stack por profissão, caçador de bugs por obsessão.' 
    },
    seq3: { 
      en: 'Programming things, breaking others, fixing everything.', 
      pt: 'Programando coisas, quebrando outras, consertando tudo.' 
    },
    desc: { 
      en: `I turn coffee into code and complex problems into simple solutions. I'm a developer focused on creating fast, clean applications that make sense to the user.`, 
      pt: 'Transformo café em código e problemas complexos em soluções simples. Desenvolvedor focado em criar aplicações rápidas, limpas e que fazem sentido para o usuário.' 
    },
    explore: { 
      en: 'Explore', 
      pt: 'Explorar' 
    }
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center text-center px-4 mt-20">
      {hideCursor && <style>{`.hide-type-cursor::after { display: none !important; }`}</style>}

      <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-8 font-sans">
        {t.role[language]}
      </p>
      
      <h1 className="text-7xl md:text-8xl font-serif text-black mb-4 min-h-[72px] md:min-h-[96px]">
        {/* Adicionado key={language} para reiniciar a animação ao trocar de idioma */}
        <TypeAnimation
          key={language}
          sequence={[
            t.hi[language], 800,
            () => setHideCursor(true),
          ]}
          wrapper="span"
          cursor={true}
          className="hide-type-cursor"
          repeat={0}
        />
      </h1>
      
      <h2 className="text-4xl md:text-5xl font-serif text-gray-500 mb-8 min-h-[80px] md:min-h-[60px] flex items-center justify-center px-2">
        <TypeAnimation
          key={`sub-${language}`}
          sequence={[
            1500, t.seq1[language],
            2000, t.seq2[language],
            2000, t.seq3[language], 2000
          ]}
          wrapper="span" 
          cursor={true} 
          repeat={Infinity}
        />
      </h2>

      <p className="max-w-lg text-gray-500 text-lg leading-relaxed mb-24 font-sans px-2">
        {t.desc[language]}
      </p>
      
      <div className="flex flex-col items-center gap-4 animate-bounce">
        <span className="text-xs text-gray-400 uppercase tracking-widest font-sans">
          {t.explore[language]}
        </span>
        <div className="h-10 w-px bg-gray-300"></div>
      </div>
    </main>
  );
}