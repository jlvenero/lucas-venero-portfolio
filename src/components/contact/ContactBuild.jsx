import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

export default function ContactBuild() {
  const { language } = useLanguage();

  // ATENÇÃO: Substitua pelo seu número (Ex: 5511999999999)
  const WHATSAPP_NUMBER = "5547992695255"; 
  const WHATSAPP_MESSAGE = encodeURIComponent("Olá Lucas! Vi o seu portfólio e gostaria de falar sobre um projeto.");
  const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

  const t = {
    title: { 
      en: "Let's Talk", 
      pt: "Bora Conversar" 
    },
    desc: { 
      en: "From landing pages to full-scale systems, I enjoy turning ideas into products that work. Tell me about your project, and let's see how I can help.", 
      pt: "De landing pages a sistemas completos, gosto de transformar ideias em produtos que funcionam. Me conta sobre o seu projeto e vamos ver como posso ajudar." 
    },
    cardTitle: {
      en: "Direct Contact",
      pt: "Contato Direto"
    },
    cardDesc: {
      en: "The fastest way to reach me. I usually reply within a few hours.",
      pt: "A forma mais rápida de falar comigo. Costumo responder em poucas horas."
    },
    btn: {
      en: "Message on WhatsApp",
      pt: "Chamar no WhatsApp"
    }
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };
  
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
    <section id="contact" className="w-full max-w-7xl mx-auto px-6 md:px-10 pt-24 pb-12 border-t border-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-10 mb-24">
        
        {/* Coluna da Esquerda (Texto e Redes Sociais) */}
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
                className="w-12 h-12 flex items-center justify-center bg-[#FAFAFA] border border-gray-200 rounded-xl hover:bg-gray-100 hover:border-gray-300 transition-all text-gray-700 hover:text-black"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {social.icon}
                </svg>
              </motion.a>
            ))}
          </div>
        </div>

        {/* Coluna da Direita (Card UI/UX otimizado para Conversão) */}
        <motion.div 
          variants={fadeUpVariant} 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col items-center justify-center h-full bg-[#FAFAFA] border border-gray-200 rounded-3xl p-8 text-center shadow-sm hover:shadow-md transition-shadow duration-300"
        >
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
            </svg>
          </div>
          
          <h3 className="text-2xl font-serif text-gray-900 mb-3">{t.cardTitle[language]}</h3>
          <p className="text-gray-500 mb-8 max-w-sm mx-auto">{t.cardDesc[language]}</p>
          
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-[#25D366] text-white py-4 px-6 rounded-xl flex items-center justify-center gap-2 font-medium hover:bg-[#20bd5a] transition-all transform hover:-translate-y-1 shadow-lg shadow-green-500/30"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
            {t.btn[language]}
          </a>
        </motion.div>

      </div>
    </section>
  );
}