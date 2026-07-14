import React from 'react';
import { useTheme } from './ThemeContext';
import { motion } from 'framer-motion'; // <-- Importação do Framer Motion

// ==========================================
// DADOS DO MODO BUILD (DEV)
// ==========================================
const devStats = [
  { value: '4+', label: 'YEARS' },
  { value: '30+', label: 'PROJECTS' },
  { value: '99.9%', label: 'UPTIME' },
];

const devSkills = [
  { name: 'React / Next.js', percentage: 95 },
  { name: 'TypeScript', percentage: 90 },
  { name: 'Node.js', percentage: 88 },
  { name: 'PostgreSQL', percentage: 85 },
  { name: 'Python', percentage: 82 },
  { name: 'Docker / K8s', percentage: 78 },
  { name: 'GraphQL', percentage: 80 },
  { name: 'AWS / GCP', percentage: 75 },
];

// ==========================================
// DADOS DO MODO BREAK (QA)
// ==========================================
const qaStats = [
  { value: '4+', label: 'years_exp' },
  { value: '30+', label: 'projects_shipped' },
  { value: '99.9%', label: 'uptime_avg' },
];

const qaSkills = [
  { name: 'Cypress / Playwright', percentage: 95 },
  { name: 'Jest / Vitest', percentage: 92 },
  { name: 'Selenium', percentage: 88 },
  { name: 'K6 / Artillery', percentage: 85 },
  { name: 'Postman / Newman', percentage: 90 },
  { name: 'BDD / Cucumber', percentage: 82 },
  { name: 'SonarQube', percentage: 78 },
  { name: 'CI/CD Pipelines', percentage: 88 },
];

export default function About() {
  const { isQaMode } = useTheme();

  // Variáveis de animação reutilizáveis para manter o código limpo
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  if (isQaMode) {
    // ==========================================
    // LAYOUT QA / BREAK MODE
    // ==========================================
    return (
      <section id="about" className="w-full max-w-7xl mx-auto px-6 md:px-10 py-24 font-mono relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-10">
          
          {/* Coluna da Esquerda: Texto QA */}
          <div className="flex flex-col justify-center">
            <div className="text-green-800 text-xs mb-6">&lt;!-- SECTION: about --&gt;</div>
            
            <motion.h2 
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl text-white mb-8 tracking-tight"
            >
              <span className="text-green-500">&gt;</span> About_Me
            </motion.h2>
            
            <motion.p 
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-base leading-relaxed mb-6"
            >
              // With 4 years in the industry, I operate at the intersection of building and breaking software. I write the code, then I write the tests that try to destroy it.
            </motion.p>
            
            <motion.p 
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-gray-400 text-base leading-relaxed mb-12"
            >
              // Specializing in high-reliability systems for enterprise and fintech. Every deployment includes automated regression, load testing, and security scanning.
            </motion.p>
            
            {/* Estatísticas QA */}
            <div className="flex gap-10">
              {qaStats.map((stat, index) => (
                <motion.div 
                  key={index}
                  variants={fadeUpVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 + (index * 0.1) }}
                >
                  <div className="text-3xl font-bold text-green-500 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Coluna da Direita: QA & Testing Tools */}
          <div className="flex flex-col justify-center">
            <motion.div 
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-10 text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-500"><path d="M9 2v10.5L3 21h18l-6-8.5V2"></path><path d="M9 2h6"></path></svg>
              <h3 className="text-xl font-medium tracking-wide">QA & Testing Tools</h3>
            </motion.div>
            
            <div className="flex flex-col gap-5">
              {qaSkills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between items-end mb-2">
                    <motion.span 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="text-white text-xs tracking-wide"
                    >
                      {skill.name}
                    </motion.span>
                    <motion.span 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="text-green-500 text-xs"
                    >
                      {skill.percentage}%
                    </motion.span>
                  </div>
                  <div className="w-full h-1 bg-green-900/30 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-green-500" 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut", delay: index * 0.1 }} // Animação de crescimento da barra
                    ></motion.div>
                  </div>
                </div>
              ))}
            </div>

            {/* Badge Verification */}
            <motion.div 
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-8 border border-green-900/50 bg-[#050505] text-green-500 px-4 py-3 rounded text-xs flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              All skill assessments: VERIFIED
            </motion.div>
          </div>

        </div>
      </section>
    );
  }

  // ==========================================
  // LAYOUT DEV / NORMAL
  // ==========================================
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