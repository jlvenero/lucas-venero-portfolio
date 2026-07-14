import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import AboutBuild from './AboutBuild';
import AboutQA from './AboutQA';

export default function About() {
  const { isQaMode } = useTheme();

  // Redireciona para o componente visual correto dependendo do estado
  return isQaMode ? <AboutQA /> : <AboutBuild />;
}