import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import HeroBuild from './HeroBuild';
import HeroQA from './HeroQA';

export default function Hero() {
  const { isQaMode } = useTheme();
  return isQaMode ? <HeroQA /> : <HeroBuild />;
}