import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import ContactBuild from './ContactBuild';
import ContactQA from './ContactQA';

export default function Contact() {
  const { isQaMode } = useTheme();

  return isQaMode ? <ContactQA /> : <ContactBuild />;
}