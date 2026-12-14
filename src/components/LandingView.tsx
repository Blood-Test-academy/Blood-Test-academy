import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  FileCheck2,
  Microscope,
  ShieldCheck,
} from 'lucide-react';
import { DomainCategory, Language, SkillTrack } from '../types/certification';
import { HERO_LAB_IMAGE } from '../data/tracks';
import { UI_TRANSLATIONS } from '../data/translations';
import { LanguageToggle } from './LanguageToggle';

interface LandingViewProps {
  tracks: SkillTrack[];
  selectedTrack: SkillTrack;
  displaySkillTitle: string;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onSelectTrack: (track: SkillTrack) => void;
  onStartAssessment: (track: SkillTrack) => void;
  onOpenVerify: () => void;
  onPreviewSampleCertificate: (track: SkillTrack) => void;
}

const DOMAIN_FILTER_KEYS: DomainCategory[] = [
  'all',
  'medical-lab-technology',
  'phlebotomy',
  'hematology',
  'biochemistry',
  'immunohematology',
];

const TrackSchematicVisual: React.FC<{ code: string }> = ({ code }) => {
  if (code === 'BLB') {
    return (
      <div className="w-full h-full bg-slate-900 p-5 flex flex-col justify-between text-white">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>ABO Agglutination Reference</span>
          <span className="font-mono-tabular">2–6°C PRBC</span>
        </div>
        <div className="grid grid-cols-4 gap-2 my-auto text-center font-mono-tabular text-xs">
          <div className="bg-slate-800 py-2 rounded border border-slate-700">
            <span className="block text-slate-400 text-[10px]">Group A</span>
            <span className="text-red-400 font-semibold">Anti-A +</span>
          </div>
          <div className="bg-slate-800 py-2 rounded border border-slate-700">
            <span className="block text-slate-400 text-[10px]">Group B</span>
            <span className="text-blue-400 font-semibold">Anti-B +</span>
          </div>
          <div className="bg-slate-800 py-2 rounded border border-slate-700">
            <span className="block text-slate-400 text-[10px]">Group AB</span>
            <span className="text-amber-300 font-semibold">Both +</span>
          </div>
          <div className="bg-slate-800 py-2 rounded border border-slate-700">
            <span className="block text-slate-400 text-[10px]">Group O</span>
            <span className="text-emerald-400 font-semibold">Universal</span>
          </div>
        </div>
        <div className="text-[11px] text-slate-400">
          Forward Cell &amp; Reverse Serum Typing · DAT/IAT
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-slate-900 p-5 flex flex-col justify-between text-white">
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>Levey-Jennings Westgard QC</span>
        <span className="font-mono-tabular">ISO 15189</span>
      </div>
      <svg viewBox="0 0 280 86" className="w-full h-24 my-auto" aria-hidden="true">
        <line x1="8" y1="16" x2="272" y2="16" stroke="#EF4444" strokeDasharray="3 3" strokeWidth="1" />
        <line x1="8" y1="43" x2="272" y2="43" stroke="#64748B" strokeWidth="1" />
        <line x1="8" y1="70" x2="272" y2="70" stroke="#EF4444" strokeDasharray="3 3" strokeWidth="1" />
        <polyline
          fill="none"
          stroke="#38BDF8"
          strokeWidth="2"
          points="16,42 48,37 80,47 112,35 144,44 176,39 208,45 240,36 264,42"
        />
        {[
          [16, 42],
          [48, 37],
          [80, 47],
          [112, 35],
          [144, 44],
          [176, 39],
          [208, 45],
          [240, 36],
          [264, 42],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="3.2" fill="#FFFFFF" />
        ))}
      </svg>
      <div className="text-[11px] text-slate-400">
        IQC · EQAS Proficiency · Biosafety Protocols
      </div>
    </div>
  );
};

export const LandingView: React.FC<LandingViewProps> = ({
  tracks,
  selectedTrack,
  displaySkillTitle,
  language,
  onChangeLanguage,
  onSelectTrack,
  onStartAssessment,
  onOpenVerify,
  onPreviewSampleCertificate,
}) => {
  const [domainFilter, setDomainFilter] = useState<DomainCategory>('all');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const t = UI_TRANSLATIONS[language].landing;

  const visibleTracks =
    domainFilter === 'all'
      ? tracks
      : tracks.filter((tr) => tr.domainSlug === domainFilter);

  return (
    <main id="top">
      {/* 1. Hero Split Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-12 lg:pt-8 lg:pb-16">
          {/* Workspace Language Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
              <span className="text-blue-800 font-semibold">{selectedTrack.domainLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{t.onlineAssessment}</span>
              <span aria-hidden="true">·</span>
              <span>{t.instantCertificate}</span>
            </div>

            <LanguageToggle language={language} onChangeLanguage={onChangeLanguage} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <h1
                className="font-display font-bold tracking-tight text-slate-900 leading-[1.15] max-w-2xl"
                style={{
                  fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)',
                  textWrap: 'balance',
                }}
              >
                {t.getCertifiedPrefix} {displaySkillTitle}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {t.heroDescription(selectedTrack.passPercentage)}
              </p>

              {/* Single Dominant Primary CTA + quiet text link */}
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onStartAssessment(selectedTrack)}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-base font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                >
                  <span>{t.startFreeAssessment}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onPreviewSampleCertificate(selectedTrack)}
                  className="inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold text-slate-700 hover:text-blue-800 hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Award className="w-4 h-4 text-blue-700" aria-hidden="true" />
                  <span>{t.previewSampleCertificate}</span>
                </button>
              </div>

              <p className="mt-5 text-xs text-slate-500">
                {t.recommendedFor} {selectedTrack.targetAudience}
              </p>
            </div>

            {/* Right Visual Showcase Column */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 min-h-[290px] rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
                {!heroImgFailed ? (
                  <img
                    src={HERO_LAB_IMAGE}
                    alt="Clinical hematology and diagnostic laboratory bench at Blood Test Academy"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full lg:h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full min-h-[290px] bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 flex items-center justify-center p-8 text-center">
                    <div>
                      <Microscope className="w-10 h-10 text-blue-400 mx-auto mb-3" />
                      <p className="text-sm font-semibold text-white">{displaySkillTitle}</p>
                    </div>
                  </div>
                )}

                {/* Measured high-contrast scrim overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent flex flex-col justify-end p-6">
                  <p className="text-xs font-medium text-blue-200">
                    {t.activeTrackLabel} · {t.codeLabel} {selectedTrack.code}
                  </p>
                  <p className="font-display text-lg font-bold text-white mt-1 leading-snug">
                    {displaySkillTitle}
                  </p>
                  <div className="mt-3 pt-3 border-t border-white/15 flex items-center justify-between text-xs text-slate-200">
                    <span>{t.formatLabel}</span>
                    <span className="font-mono-tabular">
                      {t.passMarkLabel} {selectedTrack.passPercentage}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Full-Width KPI Strip below Hero Split */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-xl bg-slate-50 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 overflow-hidden">
            <div className="p-5">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <FileCheck2 className="w-4 h-4 text-blue-700" aria-hidden="true" />
                <span>{t.kpiLengthLabel}</span>
              </div>
              <p className="font-display font-mono-tabular text-xl font-bold text-slate-900 mt-1.5">
                {t.kpiLengthValue(selectedTrack.questionCount)}
              </p>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <Clock className="w-4 h-4 text-blue-700" aria-hidden="true" />
                <span>{t.kpiTimeLabel}</span>
              </div>
              <p className="font-display font-mono-tabular text-xl font-bold text-slate-900 mt-1.5">
                {t.kpiTimeValue(selectedTrack.durationMinutes)}
              </p>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                <span>{t.kpiPassLabel}</span>
              </div>
              <p className="font-display font-mono-tabular text-xl font-bold text-slate-900 mt-1.5">
                {t.kpiPassValue(selectedTrack.passPercentage)}
              </p>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <ShieldCheck className="w-4 h-4 text-blue-700" aria-hidden="true" />
                <span>{t.kpiOutputLabel}</span>
              </div>
              <p className="font-display text-xl font-bold text-slate-900 mt-1.5">
                {t.kpiOutputValue}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Certification Tracks Catalog */}
      <section id="tracks" className="py-14 lg:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                {t.tracksHeading}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
                {t.tracksSubheading}
              </p>
            </div>

            {/* Interactive Segmented Domain Filter */}
            <div
              role="tablist"
              aria-label="Filter certification tracks by domain"
              className="flex items-center gap-1 p-1 bg-slate-200/75 rounded-lg overflow-x-auto shrink-0"
            >
              {DOMAIN_FILTER_KEYS.map((key) => {
                const active = domainFilter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setDomainFilter(key)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.domainFilters[key]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleTracks.map((track) => {
              const isSelected = track.id === selectedTrack.id;
              return (
                <article
                  key={track.id}
                  className={`flex flex-col bg-white rounded-xl border transition-colors overflow-hidden ${
                    isSelected
                      ? 'border-blue-700 ring-1 ring-blue-700'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {/* Visual Header */}
                  <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-200">
                    {track.imagePath ? (
                      <img
                        src={track.imagePath}
                        alt={track.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <TrackSchematicVisual code={track.code} />
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-blue-800">{track.domainLabel}</span>
                        <span className="font-mono-tabular">
                          {track.questionCount} {t.qsShort} · {track.durationMinutes} {t.minShort}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-slate-900 mt-2 leading-snug">
                        {track.title}
                      </h3>

                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {track.shortSummary}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectTrack(track)}
                        className="text-xs font-semibold text-slate-700 hover:text-blue-800 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {isSelected ? t.selectedTrack : t.viewSyllabus}
                      </button>

                      <button
                        type="button"
                        onClick={() => onStartAssessment(track)}
                        className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {t.takeTest}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. How Certification Works & Active Curriculum */}
      <section id="process" className="py-14 lg:py-16 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Editorial Process Steps */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              {t.howHeading}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">{t.howSubheading}</p>

            <div className="mt-8 divide-y divide-slate-200 border-t border-b border-slate-200">
              {t.steps.map((step) => (
                <div key={step.title} className="py-5">
                  <h3 className="font-display text-base font-bold text-slate-900">{step.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{step.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Active Track Syllabus & Verification Callout */}
          <div
            id="curriculum"
            className="lg:col-span-7 flex flex-col justify-between bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pb-4 border-b border-slate-200">
                <span className="font-semibold text-blue-800">{t.activeBlueprint}</span>
                <span className="font-mono-tabular">
                  {t.trackPrefix} {selectedTrack.code}
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-5">
                {displaySkillTitle}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{selectedTrack.shortSummary}</p>

              <ul className="mt-6 space-y-3">
                {selectedTrack.syllabus.map((topic, index) => (
                  <li key={topic} className="flex items-start gap-3 text-sm text-slate-800 py-1">
                    <span className="font-mono-tabular text-xs font-semibold text-blue-700 mt-0.5 shrink-0">
                      0{index + 1}.
                    </span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={onOpenVerify}
                className="text-sm font-semibold text-slate-700 hover:text-blue-800 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
              >
                {t.verifyExisting}
              </button>

              <button
                type="button"
                onClick={() => onStartAssessment(selectedTrack)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{t.startTrackBtn(selectedTrack.code)}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Grounded Proof & Candidate Outcomes */}
      <section className="py-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              {t.proofHeading}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{t.proofSubheading}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.testimonials.map((item) => (
              <blockquote
                key={item.name}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <p className="text-sm text-slate-700 leading-relaxed">{item.quote}</p>
                <footer className="mt-5 pt-4 border-t border-slate-100 text-xs">
                  <p className="font-semibold text-slate-900">{item.name}</p>
                  <p className="text-slate-500 mt-0.5">{item.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Quiet Footer */}
      <footer className="bg-white py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-slate-500">
          <div>
            <p className="font-display text-sm font-bold text-slate-900">Blood Test Academy</p>
            <p className="mt-1">{t.footerSubtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#tracks" className="hover:text-slate-900 transition-colors">
              {t.footerTracks}
            </a>
            <button
              type="button"
              onClick={onOpenVerify}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              {t.footerVerify}
            </button>
            <button
              type="button"
              onClick={() => onStartAssessment(selectedTrack)}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              {t.footerStart}
            </button>
            <span>© {new Date().getFullYear()} Blood Test Academy</span>
          </div>
        </div>
      </footer>
    </main>
  );
};
