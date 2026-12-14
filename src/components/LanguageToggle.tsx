import React from 'react';
import { Languages } from 'lucide-react';
import { Language } from '../types/certification';

interface LanguageToggleProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  language,
  onChangeLanguage,
}) => {
  return (
    <div
      role="group"
      aria-label="Language switch"
      className="inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg shrink-0"
    >
      <Languages className="w-3.5 h-3.5 text-slate-500 ml-1.5 mr-0.5 shrink-0" aria-hidden="true" />
      <button
        type="button"
        onClick={() => onChangeLanguage('en')}
        aria-pressed={language === 'en'}
        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer whitespace-nowrap shrink-0 ${
          language === 'en'
            ? 'bg-white text-slate-900 shadow-sm'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        English
      </button>
      <button
        type="button"
        onClick={() => onChangeLanguage('hi')}
        aria-pressed={language === 'hi'}
        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer whitespace-nowrap shrink-0 ${
          language === 'hi'
            ? 'bg-white text-slate-900 shadow-sm'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        हिन्दी
      </button>
    </div>
  );
};
