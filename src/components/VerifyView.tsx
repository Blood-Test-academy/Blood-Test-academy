import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { IssuedCertificate, Language } from '../types/certification';
import { findCertificateById, getAllCertificates, findSharedCertificateById } from '../utils/registry';
import { UI_TRANSLATIONS } from '../data/translations';
import { CertificateDocument } from './CertificateDocument';
import { LanguageToggle } from './LanguageToggle';

interface VerifyViewProps {
  initialCertId?: string;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onBackToTracks: () => void;
  onViewFullCertificate: (cert: IssuedCertificate) => void;
}

export const VerifyView: React.FC<VerifyViewProps> = ({
  initialCertId = '',
  language,
  onChangeLanguage,
  onBackToTracks,
  onViewFullCertificate,
}) => {
  const [query, setQuery] = useState(initialCertId);
  const [searchedId, setSearchedId] = useState(initialCertId);
  const [result, setResult] = useState<IssuedCertificate | null>(null);
  const [loading, setLoading] = useState(false);

  const t = UI_TRANSLATIONS[language].verify;
  const recentCertificates = getAllCertificates().slice(0, 4);

  const lookup = async (certId: string) => {
    const cleaned = certId.trim();
    if (!cleaned) { setResult(null); setLoading(false); return; }
    setLoading(true);
    try {
      const shared = await findSharedCertificateById(cleaned);
      setResult(shared ?? findCertificateById(cleaned));
    } catch {
      setResult(findCertificateById(cleaned));
    } finally { setLoading(false); }
  };

  useEffect(() => { if (initialCertId) void lookup(initialCertId); }, [initialCertId]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim();
    setSearchedId(cleaned);
    void lookup(cleaned);
  };

  const handleQuickLookup = (certId: string) => {
    setQuery(certId);
    setSearchedId(certId);
    void lookup(certId);
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <button
              type="button"
              onClick={onBackToTracks}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.backToAcademy}</span>
            </button>

            <LanguageToggle language={language} onChangeLanguage={onChangeLanguage} />
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            {t.heading}
          </h1>
          <p className="text-sm text-slate-600 mt-1.5">
            {t.subheadingPrefix}{' '}
            <button
              type="button"
              onClick={() => handleQuickLookup('BTA-MLT-2026-DEMO')}
              className="font-mono-tabular font-semibold text-blue-700 hover:underline cursor-pointer"
            >
              BTA-MLT-2026-DEMO
            </button>
            {t.subheadingSuffix}
          </p>

          <form onSubmit={handleSearch} className="mt-6 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.inputPlaceholder}
                aria-label="Certificate ID"
                className="w-full pl-10 pr-4 py-3 text-sm font-mono-tabular bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.verifyBtn}
            </button>
          </form>

          {/* Search Outcome */}
          {searchedId && (
            <div className="mt-6 pt-6 border-t border-slate-200">
              {loading ? (
                <p className="text-sm text-slate-600">Checking shared certificate registry…</p>
              ) : result ? (
                <div className="space-y-6">
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-bold text-emerald-950">{t.verifiedTitle}</p>
                        <p className="text-xs text-emerald-900 mt-1">
                          {t.verifiedBody(
                            result.candidateName,
                            result.skillTitle,
                            result.percentage,
                            result.gradeLabel
                          )}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onViewFullCertificate(result)}
                      className="px-4 py-2 text-xs font-semibold text-white bg-emerald-800 rounded-lg hover:bg-emerald-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {t.openPrintable}
                    </button>
                  </div>

                  {/* Compact Certificate Preview */}
                  <div className="overflow-x-auto pb-2 flex justify-center">
                    <div className="origin-top scale-[0.6] sm:scale-[0.72] -mb-44 sm:-mb-32">
                      <CertificateDocument certificate={result} />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-red-50 border border-red-200 rounded-xl p-5 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-red-950">{t.notFoundTitle(searchedId)}</p>
                    <p className="text-xs text-red-800 mt-1">{t.notFoundBody}</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Registry Snapshot */}
        <section className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-4">
            <ShieldCheck className="w-4 h-4 text-blue-700" aria-hidden="true" />
            <span>{t.recentRecords}</span>
          </div>
          <div className="divide-y divide-slate-200">
            {recentCertificates.map((cert) => (
              <div
                key={cert.certificateId}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm"
              >
                <div>
                  <p className="font-semibold text-slate-900">
                    {cert.candidateName}{' '}
                    <span className="text-slate-500 font-normal">· {cert.skillTitle}</span>
                  </p>
                  <p className="font-mono-tabular text-xs text-slate-500 mt-0.5">
                    {cert.certificateId} · {cert.percentage}% · {cert.issuedDateFormatted}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleQuickLookup(cert.certificateId)}
                  className="text-xs font-semibold text-blue-700 hover:underline underline-offset-4 cursor-pointer self-start sm:self-center shrink-0"
                >
                  {t.inspectRecord}
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};
