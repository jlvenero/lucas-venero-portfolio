/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect, useContext } from 'react';

// Criação do contexto
export const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  // Inicializa o estado lendo do localStorage (se existir) ou define 'en' como padrão
  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem('portfolio_lang');
    return savedLanguage || 'en';
  });

  // Efeito para salvar no localStorage sempre que o idioma mudar
  useEffect(() => {
    localStorage.setItem('portfolio_lang', language);
  }, [language]);

  // Função que alterna entre os idiomas
  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'pt' : 'en'));
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

// Hook customizado para facilitar a importação nos componentes
export const useLanguage = () => useContext(LanguageContext);