import React from 'react';
import { motion } from 'framer-motion';
import { devStats, devSkills } from '../../data/aboutData';

export default function AboutBuild() {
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
                    About
                  </motion.h2>
                  
                  <motion.p 
                    variants={fadeUpVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-gray-500 text-lg leading-relaxed mb-6"
                  >
                    With 4 years of experience, I've built my career at the rare intersection of development and quality assurance — crafting systems that are as resilient as they are elegant.
                  </motion.p>
                  
                  <motion.p 
                    variants={fadeUpVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-gray-500 text-lg leading-relaxed mb-12"
                  >
                    I specialize in high-reliability environments — enterprise platforms and financial technology — where downtime isn't an option and every edge case matters.
                  </motion.p>
                  
                  <div className="flex gap-10">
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
                    <h3 className="text-xl font-serif font-medium">Development Stack</h3>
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
                            transition={{ duration: 1, ease: "easeOut", delay: index * 0.1 }} // Animação de crescimento da barra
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