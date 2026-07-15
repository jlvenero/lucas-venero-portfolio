/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext } from 'react';

// Cria o contexto
const ThemeContext = createContext();

// Provider que vai envolver a aplicação
export function ThemeProvider({ children }) {
  const [isQaMode, setIsQaMode] = useState(false);

  const toggleQaMode = () => setIsQaMode(!isQaMode);

  return (
    <ThemeContext.Provider value={{ isQaMode, toggleQaMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Hook customizado para facilitar o uso
export function useTheme() {
  return useContext(ThemeContext);
}