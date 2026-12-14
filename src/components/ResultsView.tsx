import React, { useState } from 'react';
import {
  AlertCircle,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { IssuedCertificate, Language, SkillTrack } from '../types/certification';
import {
  generateCertificateId,
  getGradeLabel,
  saveCertificate,
} from '../utils/registry';
import { UI_TRANSLATIONS } from '../data/translations';
import { LanguageToggle } from './LanguageToggle';

interface ResultsViewProps {
  track: SkillTrack;
  canonicalEnglishSkillTitle: string;
  displaySkillTitle: string;
  canonicalEnglishDomainLabel: string;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  answers: Record<string, number>;
  elapsedSeconds: number;
  onRetake: () => void;
  onCertificateIssued: (certificate: IssuedCertificate) => void;
  onBackToTracks: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({
  track,
  canonicalEnglishSkillTitle,
  displaySkillTitle,
  canonicalEnglishDomainLabel,
  language,
  onChangeLanguage,
  answers,
  elapsedSeconds,
  onRetake,
  onCertificateIssued,
  onBackToTracks,
}) => {
  const t = UI_TRANSLATIONS[language].results;
  const totalQuestions = track.questions.length;
  const correctCount = track.questions.reduce((sum, q) => {
    return sum + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);
  const percentage = Math.round((correctCount / totalQuestions) * 100);
  const passed = percentage >= track.passPercentage;

  const [candidateName, setCandidateName] = useState('');
  const [email, setEmail] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [formError, setFormError] = useState<string | null>(null);
  const [showExplanations, setShowExplanations] = useState(!passed);

  const formatDuration = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins}m ${String(rem).padStart(2, '0')}s`;
  };

  const handleIssueSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = candidateName.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setFormError(t.errName);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError(t.errEmail);
      return;
    }

    setFormError(null);
    const now = new Date();
    const issuedDateFormatted = now.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const englishRole = UI_TRANSLATIONS.en.results.roles[roleIndex] ?? 'Medical Lab Technician';

    const newCertificate: IssuedCertificate = {
      certificateId: generateCertificateId(track.code),
      candidateName: trimmedName,
      email: trimmedEmail,
      affiliation: affiliation.trim(),
      role: englishRole,
      skillTitle: canonicalEnglishSkillTitle,
      domainLabel: canonicalEnglishDomainLabel,
      trackCode: track.code,
      score: correctCount,
      totalQuestions,
      percentage,
      gradeLabel: getGradeLabel(percentage),
      issuedAtIso: now.toISOString(),
      issuedDateFormatted,
    };

    saveCertificate(newCertificate);
    onCertificateIssued(newCertificate);
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Language Bar */}
        <div className="flex justify-end">
          <LanguageToggle language={language} onChangeLanguage={onChangeLanguage} />
        </div>

        {/* Outcome Summary Card */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-slate-200">
            <div>
              <div className="inline-flex items-center gap-2 text-sm font-semibold">
                {passed ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                    <span className="text-emerald-800">{t.passedBadge}</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-5 h-5 text-red-700" aria-hidden="true" />
                    <span className="text-red-800">{t.failedBadge(track.passPercentage)}</span>
                  </>
                )}
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
                {displaySkillTitle}
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                {passed ? t.passedDesc : t.failedDesc}
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl px-6 py-4 text-center shrink-0">
              <p className="text-xs uppercase tracking-wider text-slate-500 font-medium">
                {t.finalScore}
              </p>
              <p className="font-display font-mono-tabular text-3xl font-bold text-slate-900 mt-1">
                {percentage}%
              </p>
              <p className="font-mono-tabular text-xs text-slate-600 mt-1">
                {correctCount} / {totalQuestions} {t.correctLabel} · {formatDuration(elapsedSeconds)}
              </p>
            </div>
          </div>

          {/* Passed Form OR Retake CTA */}
          {passed ? (
            <form onSubmit={handleIssueSubmit} className="mt-6 space-y-5" noValidate>
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">{t.detailsTitle}</h2>
                <p className="text-xs text-slate-500 mt-0.5">{t.detailsHint}</p>
              </div>

              {formError && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 text-red-800 text-sm px-4 py-3 rounded-lg flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="candidate-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {t.fullNameLabel}
                  </label>
                  <input
                    id="candidate-name"
                    type="text"
                    required
                    value={candidateName}
                    onChange={(e) => setCandidateName(e.target.value)}
                    placeholder={t.fullNamePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="candidate-email"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {t.emailLabel}
                  </label>
                  <input
                    id="candidate-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.emailPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="candidate-role"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {t.roleLabel}
                  </label>
                  <select
                    id="candidate-role"
                    value={roleIndex}
                    onChange={(e) => setRoleIndex(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                  >
                    {t.roles.map((item, idx) => (
                      <option key={item} value={idx}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="candidate-affiliation"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {t.affiliationLabel}
                  </label>
                  <input
                    id="candidate-affiliation"
                    type="text"
                    value={affiliation}
                    onChange={(e) => setAffiliation(e.target.value)}
                    placeholder={t.affiliationPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                  />
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={onRetake}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.retakeHigher}</span>
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
                >
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>{t.generateCertificate}</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRetake}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{t.retakeAssessment}</span>
              </button>
              <button
                type="button"
                onClick={onBackToTracks}
                className="px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                {t.browseTracks}
              </button>
            </div>
          )}
        </section>

        {/* Answer Key & Clinical Rationales */}
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <button
            type="button"
            onClick={() => setShowExplanations((prev) => !prev)}
            className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">
                {t.answerKeyTitle}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">{t.answerKeyHint}</p>
            </div>
            {showExplanations ? (
              <ChevronUp className="w-5 h-5 text-slate-500" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-500" aria-hidden="true" />
            )}
          </button>

          {showExplanations && (
            <div className="divide-y divide-slate-200 border-t border-slate-200">
              {track.questions.map((q, idx) => {
                const userChoice = answers[q.id];
                const isCorrect = userChoice === q.correctIndex;
                return (
                  <div key={q.id} className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-xs font-medium text-slate-500">
                        Q{idx + 1} · {q.topic}
                      </p>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          isCorrect ? 'text-emerald-700' : 'text-red-700'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t.correctTag}</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>
                              {userChoice === undefined ? t.unansweredTag : t.incorrectTag}
                            </span>
                          </>
                        )}
                      </span>
                    </div>

                    <p className="font-display text-sm sm:text-base font-bold text-slate-900 mt-2">
                      {q.prompt}
                    </p>

                    <div className="mt-3 text-xs sm:text-sm space-y-1">
                      {userChoice !== undefined && !isCorrect && (
                        <p className="text-red-700">
                          {t.yourAnswer} <span className="font-medium">{q.options[userChoice]}</span>
                        </p>
                      )}
                      <p className="text-emerald-800">
                        {t.correctAnswer}{' '}
                        <span className="font-semibold">{q.options[q.correctIndex]}</span>
                      </p>
                    </div>

                    <p className="mt-3 text-xs sm:text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3 leading-relaxed">
                      {q.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};
