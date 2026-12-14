import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
} from 'lucide-react';
import { Language, SkillTrack } from '../types/certification';
import { UI_TRANSLATIONS } from '../data/translations';
import { LanguageToggle } from './LanguageToggle';

interface AssessmentViewProps {
  track: SkillTrack;
  displaySkillTitle: string;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onComplete: (answers: Record<string, number>, elapsedSeconds: number) => void;
  onExit: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const AssessmentView: React.FC<AssessmentViewProps> = ({
  track,
  displaySkillTitle,
  language,
  onChangeLanguage,
  onComplete,
  onExit,
}) => {
  const totalSeconds = track.durationMinutes * 60;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);

  const t = UI_TRANSLATIONS[language].assessment;
  const questions = track.questions;
  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const unansweredCount = questions.length - answeredCount;
  const isLowTime = secondsLeft <= 120;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (secondsLeft === 0) {
      onComplete(answers, totalSeconds);
    }
  }, [secondsLeft, answers, totalSeconds, onComplete]);

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const handleSelectOption = (optionIdx: number) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIdx,
    }));
  };

  const toggleFlag = () => {
    setFlaggedIds((prev) => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id],
    }));
  };

  const handleSubmitAttempt = () => {
    if (unansweredCount > 0 && !showSubmitConfirm) {
      setShowSubmitConfirm(true);
      return;
    }
    onComplete(answers, totalSeconds - secondsLeft);
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Assessment Top Status Bar */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500">
              {track.domainLabel} · {t.trackLabel} {track.code}
            </p>
            <h1 className="font-display text-base sm:text-lg font-bold text-slate-900 truncate">
              {displaySkillTitle}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-5 shrink-0">
            <LanguageToggle language={language} onChangeLanguage={onChangeLanguage} />

            <div className="text-right">
              <p className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">
                {t.answered}
              </p>
              <p className="font-mono-tabular text-sm font-semibold text-slate-900">
                {answeredCount} / {questions.length}
              </p>
            </div>

            <div
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border font-mono-tabular text-sm font-semibold ${
                isLowTime
                  ? 'bg-red-50 border-red-200 text-red-800'
                  : 'bg-slate-50 border-slate-200 text-slate-900'
              }`}
              aria-live="polite"
            >
              <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{formatTimer(secondsLeft)}</span>
              {isLowTime && <span className="text-xs font-sans font-semibold">{t.lowTime}</span>}
            </div>

            <button
              type="button"
              onClick={onExit}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.exitTest}
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-3 h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-700 transition-transform duration-200 origin-left"
            style={{
              transform: `scaleX(${Math.max(0.05, answeredCount / questions.length)})`,
            }}
          />
        </div>

        {/* Unanswered Questions Warning Banner */}
        {showSubmitConfirm && unansweredCount > 0 && (
          <div
            role="alert"
            className="mt-4 bg-amber-50 border border-amber-300 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm text-amber-950">
                <p className="font-semibold">{t.unansweredHeading(unansweredCount)}</p>
                <p className="text-amber-900 mt-0.5">{t.unansweredHint}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setShowSubmitConfirm(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                {t.continueReviewing}
              </button>
              <button
                type="button"
                onClick={() => onComplete(answers, totalSeconds - secondsLeft)}
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer"
              >
                {t.submitNow}
              </button>
            </div>
          </div>
        )}

        {/* Two-Zone Assessment Stage + Palette */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Question Stage */}
          <section className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span className="font-mono-tabular font-semibold text-blue-800">
                  {t.questionOf(currentIndex + 1, questions.length)}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentQuestion.topic}</span>
              </div>

              <button
                type="button"
                onClick={toggleFlag}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  flaggedIds[currentQuestion.id]
                    ? 'bg-amber-50 border-amber-300 text-amber-900'
                    : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{flaggedIds[currentQuestion.id] ? t.flagged : t.flagForReview}</span>
              </button>
            </div>

            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 mt-6 leading-snug">
              {currentQuestion.prompt}
            </h2>

            <div className="mt-6 space-y-3" role="radiogroup" aria-label={currentQuestion.prompt}>
              {currentQuestion.options.map((optionText, idx) => {
                const isSelected = answers[currentQuestion.id] === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full min-h-[52px] text-left px-4 py-3.5 rounded-xl border flex items-start gap-3.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                      isSelected
                        ? 'bg-blue-50/70 border-blue-700 text-slate-900 ring-1 ring-blue-700'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`font-mono-tabular text-xs font-bold w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${
                        isSelected
                          ? 'bg-blue-700 text-white'
                          : 'bg-slate-100 text-slate-700 border border-slate-200'
                      }`}
                    >
                      {OPTION_LETTERS[idx]}
                    </span>
                    <span className="text-sm sm:text-base leading-relaxed">{optionText}</span>
                  </button>
                );
              })}
            </div>

            {/* Navigation Controls */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>{t.previous}</span>
              </button>

              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{t.nextQuestion}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmitAttempt}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>{t.submitAssessment}</span>
                </button>
              )}
            </div>
          </section>

          {/* Right Question Palette */}
          <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="font-display text-sm font-bold text-slate-900">{t.navigatorTitle}</h3>
            <p className="text-xs text-slate-500 mt-1">{t.navigatorHint}</p>

            <div className="mt-4 grid grid-cols-5 gap-2.5">
              {questions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = answers[q.id] !== undefined;
                const isFlagged = Boolean(flaggedIds[q.id]);

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Question ${idx + 1}${isAnswered ? ', answered' : ', unanswered'}${
                      isFlagged ? ', flagged' : ''
                    }`}
                    className={`relative h-11 rounded-lg font-mono-tabular text-sm font-semibold border transition-all cursor-pointer flex items-center justify-center ${
                      isCurrent
                        ? 'bg-slate-900 text-white border-slate-900 ring-2 ring-blue-700 ring-offset-1'
                        : isAnswered
                          ? 'bg-blue-50 text-blue-900 border-blue-300'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <span>{idx + 1}</span>
                    {isFlagged && (
                      <Flag
                        className="w-2.5 h-2.5 text-amber-600 absolute top-1 right-1"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Dual-Coded Legend */}
            <div className="mt-6 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
              <div className="flex items-center gap-2.5">
                <span className="w-4 h-4 rounded bg-blue-50 border border-blue-300 inline-block shrink-0" />
                <span>{t.legendAnswered(answeredCount)}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-4 h-4 rounded bg-white border border-slate-300 inline-block shrink-0" />
                <span>{t.legendUnanswered(unansweredCount)}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Flag className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
                <span>{t.legendFlagged}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSubmitAttempt}
              className="mt-6 w-full py-2.5 px-4 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
            >
              {t.submitAssessment}
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
};
