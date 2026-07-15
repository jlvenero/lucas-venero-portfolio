import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

export default function ContactBuild() {
  const { language } = useLanguage();

  const t = {
    title: { 
      en: "Let's Talk", 
      pt: "Bora Conversar" 
    },
    desc: { 
      en: "From landing pages to full-scale systems, I enjoy turning ideas into products that work. Tell me about your project, and let's see how I can help.", 
      pt: "De landing pages a sistemas completos, gosto de transformar ideias em produtos que funcionam. Me conta sobre o seu projeto e vamos ver como posso ajudar." 
    },
    labels: {
      name: { en: "Name", pt: "Nome" },
      email: { en: "Email", pt: "Email" },
      msg: { en: "Message", pt: "Mensagem" }
    },
    placeholders: {
      name: { en: "Your name", pt: "Seu nome" },
      email: { en: "your@email.com", pt: "seu@email.com" },
      msg: { en: "Tell me about your project...", pt: "Fale sobre o seu projeto..." }
    },
    btn: {
      en: "Send Message",
      pt: "Enviar Mensagem"
    }
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="contact" className="w-full max-w-7xl mx-auto px-6 md:px-10 pt-24 pb-12 border-t border-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-10 mb-24">
        
        <div className="flex flex-col justify-start">
          <motion.h2 
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-serif text-gray-900 mb-6"
          >
            {t.title[language]}
          </motion.h2>
          <motion.p 
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-500 text-lg leading-relaxed mb-10 max-w-md"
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
                className="w-12 h-12 flex items-center justify-center bg-[#FAFAFA] border border-gray-200 rounded-xl hover:bg-gray-100 hover:border-gray-300 transition-all text-gray-700"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {social.icon}
                </svg>
              </motion.a>
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <motion.div variants={fadeUpVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="flex flex-col gap-2">
              <label htmlFor="name" className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">{t.labels.name[language]}</label>
              <input type="text" id="name" placeholder={t.placeholders.name[language]} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-all"/>
            </motion.div>
            
            <motion.div variants={fadeUpVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }} className="flex flex-col gap-2">
              <label htmlFor="email" className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">{t.labels.email[language]}</label>
              <input type="email" id="email" placeholder={t.placeholders.email[language]} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-all"/>
            </motion.div>
            
            <motion.div variants={fadeUpVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }} className="flex flex-col gap-2">
              <label htmlFor="message" className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">{t.labels.msg[language]}</label>
              <textarea id="message" rows="4" placeholder={t.placeholders.msg[language]} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 transition-all resize-none"></textarea>
            </motion.div>
            
            <motion.button variants={fadeUpVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.5 }} type="submit" className="mt-2 w-full bg-[#0A0A0A] text-white py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 font-medium hover:bg-black transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
              {t.btn[language]}
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  );
}