import React from 'react';
import { AppView, Language } from '../types/certification';
import { UI_TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  currentView: AppView;
  language: Language;
  onNavigateLanding: (sectionId?: string) => void;
  onStartAssessment: () => void;
  onOpenVerify: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  language,
  onNavigateLanding,
  onStartAssessment,
  onOpenVerify,
}) => {
  const t = UI_TRANSLATIONS[language].nav;

  return (
    <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateLanding();
          }}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-sm"
        >
          Blood Test Academy
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a
            href="#tracks"
            onClick={(e) => {
              e.preventDefault();
              onNavigateLanding('tracks');
            }}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.tracks}
          </a>
          <a
            href="#process"
            onClick={(e) => {
              e.preventDefault();
              onNavigateLanding('process');
            }}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.howItWorks}
          </a>
          <a
            href="#curriculum"
            onClick={(e) => {
              e.preventDefault();
              onNavigateLanding('curriculum');
            }}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.curriculum}
          </a>
          <button
            type="button"
            onClick={onOpenVerify}
            className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentView === 'verify' ? 'text-blue-700 font-semibold' : ''
            }`}
          >
            {t.verifyId}
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onStartAssessment}
            className="px-4 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
          >
            {t.startFreeTest}
          </button>
        </div>
      </div>
    </header>
  );
};
