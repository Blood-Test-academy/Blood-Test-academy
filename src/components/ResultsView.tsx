import React, { useState } from 'react';
import { AlertCircle, Award, CheckCircle2, ChevronDown, ChevronUp, RotateCcw, XCircle } from 'lucide-react';
import { IssuedCertificate, Language, SkillTrack } from '../types/certification';
import { generateCertificateId, getGradeLabel, saveCertificate } from '../utils/registry';
import { UI_TRANSLATIONS } from '../data/translations';
import { LanguageToggle } from './LanguageToggle';

interface ResultsViewProps {
  track: SkillTrack; canonicalEnglishSkillTitle: string; displaySkillTitle: string;
  canonicalEnglishDomainLabel: string; language: Language; onChangeLanguage: (lang: Language) => void;
  answers: Record<string, number>; elapsedSeconds: number; onRetake: () => void;
  onCertificateIssued: (certificate: IssuedCertificate) => void; onBackToTracks: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = (props) => {
  const { track, canonicalEnglishSkillTitle, displaySkillTitle, canonicalEnglishDomainLabel,
    language, onChangeLanguage, answers, elapsedSeconds, onRetake, onCertificateIssued, onBackToTracks } = props;
  const t = UI_TRANSLATIONS[language].results;
  const totalQuestions = track.questions.length;
  const correctCount = track.questions.reduce((sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0), 0);
  const percentage = Math.round((correctCount / totalQuestions) * 100);
  const passed = percentage >= track.passPercentage;
  const [showExplanations, setShowExplanations] = useState(!passed);
  const [continuing, setContinuing] = useState(false);
  const duration = `${Math.floor(elapsedSeconds / 60)}m ${String(elapsedSeconds % 60).padStart(2, '0')}s`;

  const continueToCertificate = () => {
    if (!passed || continuing) return;
    setContinuing(true);
    const now = new Date();
    const certificate: IssuedCertificate = {
      certificateId: generateCertificateId(track.code),
      candidateName: 'Certificate Holder', email: '', affiliation: '', role: '',
      skillTitle: canonicalEnglishSkillTitle, domainLabel: canonicalEnglishDomainLabel,
      trackCode: track.code, score: correctCount, totalQuestions, percentage,
      gradeLabel: getGradeLabel(percentage), issuedAtIso: now.toISOString(),
      issuedDateFormatted: now.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
    };
    saveCertificate(certificate);
    onCertificateIssued(certificate);
  };

  return <main className="min-h-[calc(100vh-4rem)] bg-slate-50 py-10">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
      <div className="flex justify-end"><LanguageToggle language={language} onChangeLanguage={onChangeLanguage} /></div>
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-2 text-sm font-semibold">
              {passed ? <><CheckCircle2 className="w-5 h-5 text-emerald-700" /><span className="text-emerald-800">{t.passedBadge}</span></> : <><AlertCircle className="w-5 h-5 text-red-700" /><span className="text-red-800">{t.failedBadge(track.passPercentage)}</span></>}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2">{displaySkillTitle}</h1>
            <p className="text-sm text-slate-600 mt-1">{passed ? t.passedDesc : t.failedDesc}</p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl px-6 py-4 text-center shrink-0">
            <p className="text-xs uppercase tracking-wider text-slate-500 font-medium">{t.finalScore}</p>
            <p className="font-display font-mono-tabular text-3xl font-bold text-slate-900 mt-1">{percentage}%</p>
            <p className="font-mono-tabular text-xs text-slate-600 mt-1">{correctCount} / {totalQuestions} {t.correctLabel} · {duration}</p>
          </div>
        </div>
        {passed ? <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div><h2 className="font-display text-lg font-bold text-slate-900">Your certificate is ready</h2><p className="text-sm text-slate-600 mt-1">Continue to view the certificate payment option. No personal details are required to see your score.</p></div>
          <button type="button" onClick={continueToCertificate} disabled={continuing} className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 disabled:opacity-60 cursor-pointer whitespace-nowrap"><Award className="w-4 h-4" /><span>{continuing ? 'Please wait…' : 'Get Certificate · ₹199'}</span></button>
        </div> : <div className="mt-6 flex flex-wrap items-center gap-4">
          <button type="button" onClick={onRetake} className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800"><RotateCcw className="w-4 h-4" /><span>{t.retakeAssessment}</span></button>
          <button type="button" onClick={onBackToTracks} className="px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg">{t.browseTracks}</button>
        </div>}
      </section>
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <button type="button" onClick={() => setShowExplanations(v => !v)} className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50">
          <div><h2 className="font-display text-base font-bold text-slate-900">{t.answerKeyTitle}</h2><p className="text-xs text-slate-500 mt-0.5">{t.answerKeyHint}</p></div>
          {showExplanations ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
        </button>
        {showExplanations && <div className="divide-y divide-slate-200 border-t border-slate-200">{track.questions.map((q, idx) => {
          const choice = answers[q.id]; const correct = choice === q.correctIndex;
          return <div key={q.id} className="p-6">
            <div className="flex items-start justify-between gap-4"><p className="text-xs font-medium text-slate-500">Q{idx + 1} · {q.topic}</p>
              <span className={`inline-flex items-center gap-1 text-xs font-semibold ${correct ? 'text-emerald-700' : 'text-red-700'}`}>{correct ? <><CheckCircle2 className="w-3.5 h-3.5" /><span>{t.correctTag}</span></> : <><XCircle className="w-3.5 h-3.5" /><span>{choice === undefined ? t.unansweredTag : t.incorrectTag}</span></>}</span></div>
            <p className="font-display text-sm sm:text-base font-bold text-slate-900 mt-2">{q.prompt}</p>
            <div className="mt-3 text-xs sm:text-sm space-y-1">{choice !== undefined && !correct && <p className="text-red-700">{t.yourAnswer} <span className="font-medium">{q.options[choice]}</span></p>}<p className="text-emerald-800">{t.correctAnswer} <span className="font-semibold">{q.options[q.correctIndex]}</span></p></div>
            <p className="mt-3 text-xs sm:text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3 leading-relaxed">{q.explanation}</p>
          </div>;
        })}</div>}
      </section>
    </div>
  </main>;
};
