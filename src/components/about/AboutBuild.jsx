import React from 'react';
import { motion } from 'framer-motion';
import { devStats, devSkills } from '../../data/aboutData';
import { useLanguage } from '../../context/LanguageContext'; // 1. Importa o hook

export default function AboutBuild() {
  const { language } = useLanguage(); // 2. Consome o estado do idioma

  // 3. Dicionário de traduções
  const t = {
    title: { 
      en: 'About', 
      pt: 'Sobre' 
    },
    p1: { 
      en: "I’m Lucas, a landing page developer focused on results—not just on beautiful design. I have a bachelor’s degree in Software Engineering from Católica and spent four years working as a QA specialist, which has shaped my approach to work with a meticulous eye for detail, testing, and ensuring that everything works as it should—before any page goes live.", 
      pt: "Sou Lucas, desenvolvedor de landing pages focado em resultado — não só em design bonito. Sou bacharel em Engenharia de Software pela Católica e passei 4 anos atuando como QA, o que trouxe pra minha forma de trabalhar um olhar rigoroso pra detalhes, testes e garantia de que tudo funciona como deveria — antes de qualquer página ir ao ar." 
    },
    p2: { 
      en: "Today, I use that experience to create pages designed to turn visitors into customers: strategic structure, targeted copy, and conversion first and foremost. If your business needs an online presence that actually generates leads and sales, let’s talk.", 
      pt: "Hoje aplico essa experiência pra criar páginas pensadas pra transformar visitante em cliente: estrutura estratégica, copy direcionada e conversão em primeiro lugar. Se seu negócio precisa de uma presença online que realmente gera contato e venda, vamos conversar." 
    },
    stack: { 
      en: 'Development Stack', 
      pt: 'Stack de Desenvolvimento' 
    }
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="about" className="w-full max-w-7xl mx-auto px-6 md:px-10 py-24 border-t border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-10">
                
                {/* Coluna da Esquerda: Texto e Estatísticas */}
                <div className="flex flex-col justify-center">
                  <motion.h2 
                    variants={fadeUpVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-serif text-gray-900 mb-8"
                  >
                    {t.title[language]}
                  </motion.h2>
                  
                  <motion.p 
                    variants={fadeUpVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-gray-500 text-lg leading-relaxed mb-6"
                  >
                    {t.p1[language]}
                  </motion.p>
                  
                  <motion.p 
                    variants={fadeUpVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-gray-500 text-lg leading-relaxed mb-12"
                  >
                    {t.p2[language]}
                  </motion.p>
                  
                  <div className="flex gap-10">
                    {/* Nota: Os labels dos stats vêm do aboutData.js */}
                    {devStats.map((stat, index) => (
                      <motion.div 
                        key={index}
                        variants={fadeUpVariant}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 + (index * 0.1) }}
                      >
                        <div className="text-3xl font-bold text-gray-900 mb-2">
                          {stat.value}
                        </div>
                        <div className="text-xs tracking-[0.2em] text-gray-400 uppercase">
                          {stat.label}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
        
                {/* Coluna da Direita: Development Stack */}
                <div className="flex flex-col justify-center">
                  <motion.div 
                    variants={fadeUpVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex items-center gap-3 mb-10 text-gray-900"
                  >
                    <span className="font-mono text-xl font-bold">&lt;/&gt;</span>
                    <h3 className="text-xl font-serif font-medium">{t.stack[language]}</h3>
                  </motion.div>
                  
                  <div className="flex flex-col gap-6">
                    {devSkills.map((skill, index) => (
                      <div key={index}>
                        <div className="flex justify-between items-end mb-2">
                          <motion.span 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="text-gray-900 font-medium text-sm"
                          >
                            {skill.name}
                          </motion.span>
                          <motion.span 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="text-gray-400 text-xs"
                          >
                            {skill.percentage}%
                          </motion.span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-gray-900 rounded-full" 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.percentage}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: "easeOut", delay: index * 0.1 }} 
                          ></motion.div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
        
              </div>
    </section>
  );
}