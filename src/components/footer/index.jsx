import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import FooterBuild from './FooterBuild';
import FooterQA from './FooterQA';

export default function Footer() {
  const { isQaMode } = useTheme();
  return isQaMode ? <FooterQA /> : <FooterBuild />;
}