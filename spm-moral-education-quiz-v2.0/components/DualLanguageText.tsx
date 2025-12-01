import React from 'react';
import { LanguagePair } from '../types';

interface DualLanguageTextProps {
  text: LanguagePair;
  as?: 'h1' | 'h2' | 'p' | 'span';
  className?: string;
  englishClassName?: string;
}

const DualLanguageText: React.FC<DualLanguageTextProps> = ({ text, as = 'p', className = '', englishClassName = 'text-sm text-sky-400' }) => {
  const Component = as;

  return (
    <Component className={className}>
      {text.ms}
      <br />
      <span className={englishClassName}>{text.en}</span>
    </Component>
  );
};

export default DualLanguageText;