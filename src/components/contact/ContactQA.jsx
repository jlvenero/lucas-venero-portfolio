import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

export default function ContactQA() {
  const { language } = useLanguage();

  // ATENÇÃO: Substitua pelo seu número (Ex: 5511999999999)
  const WHATSAPP_NUMBER = "5547992695255"; 
  const WHATSAPP_MESSAGE = encodeURIComponent("INIT_CONNECTION: Olá Lucas, gostaria de falar sobre um projeto.");
  const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

  const t = {
    title: { 
      en: "> Get_In_Touch", 
      pt: "> Contato" 
    },
    desc: { 
      en: "Have a project in mind? Landing page, full system, or something in between — message me on WhatsApp and let's talk. Response time < 24h.", 
      pt: "Tem um projeto em mente? Landing page, sistema completo ou algo no meio do caminho — me chama no WhatsApp e vamos conversar. Tempo de resposta < 24h." 
    },
    status: {
      en: "STATUS: ONLINE",
      pt: "STATUS: ONLINE"
    },
    btn: {
      en: "execute_whatsapp_chat()",
      pt: "iniciar_chat_whatsapp()"
    }
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  // Array de Redes Sociais com o Instagram adicionado
  const socialLinks = [
    { 
      href: "https://github.com/jlvenero",
      ariaLabel: "Acessar meu perfil no GitHub", 
      icon: <><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></> 
    },
    { 
      href: "https://www.linkedin.com/in/lucas-venero-09a41a234/",
      ariaLabel: "Acessar meu perfil no LinkedIn",
      icon: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></> 
    },
    { 
      href: "https://www.instagram.com/_venero_",
      ariaLabel: "Acessar meu perfil no Instagram",
      icon: <><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></> 
    },
    { 
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=lucasmvenero@gmail.com",
      ariaLabel: "Enviar e-mail para mim através do Gmail", 
      icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></> 
    }
  ];

  return (
    <section id="contact" className="w-full max-w-7xl mx-auto px-6 md:px-10 pt-24 pb-12 font-mono relative z-10 border-t border-green-900/30">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-10 mb-24">
        
        {/* Coluna da Esquerda (Texto e Redes Sociais) */}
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
            {socialLinks.map((social, index) => (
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
                aria-label={social.ariaLabel}
                className="w-12 h-12 flex items-center justify-center bg-transparent border border-green-900/50 hover:bg-green-900/10 hover:border-green-500 transition-all text-green-500"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {social.icon}
                </svg>
              </motion.a>
            ))}
          </div>
        </div>

        {/* Coluna da Direita (Terminal do WhatsApp) */}
        <motion.div 
          variants={fadeUpVariant} 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          transition={{ duration: 0.6, delay: 0.3 }} 
          className="flex flex-col justify-center h-full relative border border-dashed border-green-900/50 p-8 rounded-xl bg-[#050505]/50 backdrop-blur-sm"
        >
          <div className="absolute -top-3 right-8 bg-[#050505] border border-green-500 text-green-500 text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-[0_0_10px_rgba(34,197,94,0.2)] z-20">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            SECURE_CONN_READY
          </div>

          <div className="text-green-600/70 text-sm mb-8 font-mono">
            <p className="mb-2">~/$ ping api.whatsapp.com</p>
            <p>Reply from 157.240.22.60: bytes=32 time=14ms</p>
            <p>Reply from 157.240.22.60: bytes=32 time=15ms</p>
            <p className="mt-4 text-green-400 font-bold animate-pulse">&gt; {t.status[language]}</p>
          </div>

          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-green-500 text-black py-4 px-6 rounded-lg flex items-center justify-center gap-3 font-bold hover:bg-green-400 transition-all group"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 transition-transform">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
            </svg>
            {t.btn[language]}
          </a>
        </motion.div>

      </div>
    </section>
  );
}