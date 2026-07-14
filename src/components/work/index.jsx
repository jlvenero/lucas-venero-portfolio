import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import WorkBuild from './WorkBuild';
import WorkQA from './WorkQA';

export default function Work({ featuredOnly = true, onViewChange }) {
  const { isQaMode } = useTheme();

  return isQaMode ? (
    <WorkQA featuredOnly={featuredOnly} onViewChange={onViewChange} />
  ) : (
    <WorkBuild featuredOnly={featuredOnly} onViewChange={onViewChange} />
  );
}