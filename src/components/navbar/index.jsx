import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import NavbarBuild from './NavbarBuild';
import NavbarQA from './NavbarQA';

export default function Navbar({ onViewChange, currentView }) {
  const { isQaMode, toggleQaMode } = useTheme();

  return isQaMode ? (
    <NavbarQA onViewChange={onViewChange} currentView={currentView} toggleQaMode={toggleQaMode} />
  ) : (
    <NavbarBuild onViewChange={onViewChange} currentView={currentView} toggleQaMode={toggleQaMode} />
  );
}