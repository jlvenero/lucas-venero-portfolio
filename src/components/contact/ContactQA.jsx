import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

export default function ContactQA() {
  const { language } = useLanguage();

  const t = {
    title: { 
      en: "> Get_In_Touch", 
      pt: "> Contato" 
    },
    desc: { 
      en: "Have a project in mind? Landing page, full system, or something in between — message me on WhatsApp and let's talk. Response time < 24h.", 
      pt: "Tem um projeto em mente? Landing page, sistema completo ou algo no meio do caminho — me chama no WhatsApp e vamos conversar. Tempo de resposta < 24h." 
    },
    validation: {
      en: "Form Validation: Active",
      pt: "Validação de Form: Ativo"
    }
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="contact" className="w-full max-w-7xl mx-auto px-6 md:px-10 pt-24 pb-12 font-mono relative z-10 border-t border-green-900/30">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-10 mb-24">
        
        <div className="flex flex-col justify-start">
          <div className="text-green-800 text-xs mb-6">&lt;!-- SECTION: contact --&gt;</div>
          <motion.h2 
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl text-white mb-6 tracking-tight"
          >
            <span className="text-green-500">&gt;</span> {t.title[language].replace('> ', '')}
          </motion.h2>
          <motion.p 
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-400 text-base leading-relaxed mb-10 max-w-md"
          >
            {t.desc[language]}
          </motion.p>
          
          <div className="flex gap-4">
            {[
              { href: "https://github.com/lucasvenero", icon: <><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></> },
              { href: "https://linkedin.com/in/lucasvenero", icon: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></> },
              { href: "mailto:seuemail@exemplo.com", icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></> }
            ].map((social, index) => (
              <motion.a 
                key={index}
                variants={fadeUpVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + (index * 0.1) }}
                href={social.href} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-12 h-12 flex items-center justify-center bg-transparent border border-green-900/50 hover:bg-green-900/10 hover:border-green-500 transition-all text-green-500"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {social.icon}
                </svg>
              </motion.a>
            ))}
          </div>
        </div>

        <motion.div variants={fadeUpVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} className="flex flex-col relative border border-dashed border-green-900/50 p-8 rounded-xl bg-[#050505]/50 backdrop-blur-sm">
          <div className="absolute -top-3 right-8 bg-[#050505] border border-green-500 text-green-500 text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-[0_0_10px_rgba(34,197,94,0.2)] z-20">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            {t.validation[language]}
          </div>

          <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-2">
              <label htmlFor="qa-name" className="text-xs text-green-500">input.name [required]</label>
              <input type="text" id="qa-name" placeholder="string | min: 2" className="w-full px-4 py-3 bg-transparent border border-green-900/50 rounded-lg text-green-500 placeholder-green-900/70 focus:outline-none focus:border-green-500 transition-all font-mono text-sm"/>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="qa-email" className="text-xs text-green-500">input.email [required, type: email]</label>
              <input type="email" id="qa-email" placeholder="string | format: email" className="w-full px-4 py-3 bg-transparent border border-green-900/50 rounded-lg text-green-500 placeholder-green-900/70 focus:outline-none focus:border-green-500 transition-all font-mono text-sm"/>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="qa-message" className="text-xs text-green-500">textarea.message [required, min: 10]</label>
              <textarea id="qa-message" rows="4" placeholder="string | min: 10 chars" className="w-full px-4 py-3 bg-transparent border border-green-900/50 rounded-lg text-green-500 placeholder-green-900/70 focus:outline-none focus:border-green-500 transition-all font-mono text-sm resize-none"></textarea>
            </div>

            <button type="submit" className="mt-2 w-full bg-green-500 text-black py-3.5 px-6 rounded-lg flex items-center justify-center gap-2 font-bold hover:bg-green-400 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
              submit()
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}