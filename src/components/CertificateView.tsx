import React, { useEffect, useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import {
  ArrowLeft,
  Award,
  Check,
  Download,
  Lock,
  Printer,
  Share2,
  ShieldCheck,
} from 'lucide-react';
import { IssuedCertificate, Language } from '../types/certification';
import { UI_TRANSLATIONS } from '../data/translations';
import { buildCertificateVerifyUrl } from '../utils/registry';
import { CertificateDocument } from './CertificateDocument';
import { LanguageToggle } from './LanguageToggle';

interface CertificateViewProps {
  certificate: IssuedCertificate;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  isSamplePreview?: boolean;
  onStartFromPreview?: () => void;
  onVerifyId: (certId: string) => void;
  onBackToTracks: () => void;
}

// Yahan apna asli SuperProfile payment link paste karein:
const SUPERPROFILE_PAYMENT_URL = 'https://superprofile.bio/vp/blood-test-academy';

export const CertificateView: React.FC<CertificateViewProps> = ({
  certificate,
  language,
  onChangeLanguage,
  isSamplePreview = false,
  onStartFromPreview,
  onVerifyId,
  onBackToTracks,
}) => {
  const certRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);
  const [isExporting, setIsExporting] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  // Payment unlock state (localStorage aur URL ?payment=success se check karega)
  const storageKey = `bta_paid_${certificate.certificateId}`;
  const [isPaid, setIsPaid] = useState<boolean>(() => {
    if (isSamplePreview) return true;
    const params = new URLSearchParams(window.location.search);
    if (params.get('payment') === 'success') {
      localStorage.setItem(storageKey, 'true');
      return true;
    }
    return localStorage.getItem(storageKey) === 'true';
  });

  const t = UI_TRANSLATIONS[language].certificate;

  // Percentage calculation (agar certificate object mein percentage na ho to score se nikalega)
  const score = (certificate as any).score ?? 10;
  const totalQuestions = (certificate as any).totalQuestions ?? 10;
  const percentage =
    (certificate as any).percentage ??
    Math.round((score / totalQuestions) * 100);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('payment') === 'success' && !isSamplePreview) {
      localStorage.setItem(storageKey, 'true');
      setIsPaid(true);
      // URL clean kar dein
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, [isSamplePreview, storageKey]);

  useEffect(() => {
    const updateScale = () => {
      if (!containerRef.current) return;
      const available = containerRef.current.clientWidth;
      setScale(Math.min(1, available / 920));
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const handlePayNow = () => {
    // Payment ke liye jaane se pehle current certificate ID save karein
    localStorage.setItem('bta_pending_cert_id', certificate.certificateId);
    window.location.href = SUPERPROFILE_PAYMENT_URL;
  };

  const handleDownloadPng = async () => {
    if (!certRef.current || !isPaid) return;
    setIsExporting(true);
    setDownloadError(null);
    try {
      const dataUrl = await toPng(certRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: '#ffffff',
        width: 920,
        height: 640,
      });
      const link = document.createElement('a');
      const safeName = certificate.candidateName.replace(/[^a-z0-9]+/gi, '_');
      link.download = `BloodTestAcademy_${certificate.trackCode}_${safeName}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      setDownloadError(t.pngError);
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrintPdf = () => {
    if (!isPaid) return;
    window.print();
  };

  const handleCopyVerifyLink = async () => {
    if (!isPaid) return;
    const url = buildCertificateVerifyUrl(certificate);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  const isLocked = !isSamplePreview && !isPaid;

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50 py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="no-print flex justify-end mb-4">
          <LanguageToggle language={language} onChangeLanguage={onChangeLanguage} />
        </div>

        {/* Congratulations + Percentage Banner (Bina blur ke clear dikhega) */}
        {!isSamplePreview && (
          <div className="no-print bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-xl p-5 sm:p-6 mb-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 bg-white/15 rounded-lg shrink-0 mt-0.5">
                  <Award className="w-7 h-7 text-amber-300" aria-hidden="true" />
                </div>
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full mb-1.5">
                    Test Passed • {percentage}% Score
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-bold">
                    🎉 Congratulations, {certificate.candidateName}!
                  </h2>
                  <p className="text-sm text-emerald-50 mt-1">
                    Aapne <strong>{certificate.skillTitle}</strong> test{' '}
                    <strong>{percentage}%</strong> ({score}/{totalQuestions}) ke saath
                    safaltapoorvak pass kar liya hai.
                  </p>
                </div>
              </div>

              <div className="bg-white/15 backdrop-blur-xs rounded-lg px-4 py-3 text-center shrink-0 border border-white/20">
                <div className="text-xs uppercase tracking-wider text-emerald-100">
                  Final Score
                </div>
                <div className="text-2xl font-extrabold text-white mt-0.5">
                  {percentage}%
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Header (hidden when printing) */}
        <div className="no-print bg-white border border-slate-200 rounded-xl p-5 sm:p-6 mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
              <ShieldCheck className="w-4 h-4 text-emerald-700" aria-hidden="true" />
              <span>{isSamplePreview ? t.sampleBanner : t.issuedBanner}</span>
            </div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-1.5">
              {certificate.skillTitle}
            </h1>
            <p className="font-mono-tabular text-xs text-slate-600 mt-1">
              {t.credentialId} {certificate.certificateId} · {t.issuedPrefix}{' '}
              {certificate.issuedDateFormatted}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {isSamplePreview && onStartFromPreview ? (
              <button
                type="button"
                onClick={onStartFromPreview}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.takeTestToEarn}
              </button>
            ) : isLocked ? (
              <button
                type="button"
                onClick={handlePayNow}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 shadow-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <Lock className="w-4 h-4" aria-hidden="true" />
                <span>Get Your Certificate ₹199</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  disabled={isExporting}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{isExporting ? t.preparingPng : t.downloadPng}</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>{t.savePdf}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyVerifyLink}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                      <span>{t.linkCopied}</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4" aria-hidden="true" />
                      <span>{t.copyVerifyLink}</span>
                    </>
                  )}
                </button>
              </>
            )}
          </div>
        </div>

        {downloadError && (
          <div className="no-print mb-4 bg-amber-50 border border-amber-200 text-amber-900 text-sm px-4 py-3 rounded-lg">
            {downloadError}
          </div>
        )}

        {/* Responsive Scaled Certificate Stage */}
        <div ref={containerRef} className="w-full flex justify-center">
          <div
            style={{
              width: 920 * scale,
              height: 640 * scale,
            }}
            className="relative overflow-hidden rounded-xl"
          >
            {/* Certificate Document (Locked hone par blur rahega) */}
            <div
              style={{
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
                width: 920,
                height: 640,
              }}
              className={
                isLocked
                  ? 'blur-md select-none pointer-events-none transition-all duration-300'
                  : 'transition-all duration-300'
              }
            >
              <CertificateDocument certificate={certificate} certRef={certRef} />
            </div>

            {/* Blur Certificate ke upar Lock Overlay */}
            {isLocked && (
              <div className="no-print absolute inset-0 flex flex-col items-center justify-center bg-slate-900/20 backdrop-blur-[2px] p-4 text-center">
                <div className="bg-white/95 border border-slate-200 shadow-xl rounded-2xl p-6 max-w-md">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3">
                    <Lock className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Your Official Certificate is Ready!
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5">
                    Unlock karke high-resolution PNG aur PDF certificate download karein
                    aur verification ID paayein.
                  </p>
                  <button
                    type="button"
                    onClick={handlePayNow}
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-bold text-white bg-emerald-600 rounded-xl hover:bg-emerald-700 shadow-md transition-colors cursor-pointer"
                  >
                    <span>Get Your Certificate ₹199</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Certificate ke bilkul neeche bhi Get Your Certificate ₹199 button */}
        {isLocked && (
          <div className="no-print mt-6 flex flex-col items-center">
            <button
              type="button"
              onClick={handlePayNow}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base sm:text-lg font-bold text-white bg-emerald-600 rounded-xl hover:bg-emerald-700 shadow-lg transition-all cursor-pointer"
            >
              <Lock className="w-5 h-5" />
              <span>Get Your Certificate ₹199</span>
            </button>
            <p className="text-xs text-slate-500 mt-2">
              Instant unlock &amp; PNG / PDF download after payment via SuperProfile
            </p>
          </div>
        )}

        {/* Bottom Navigation */}
        <div className="no-print mt-8 flex flex-wrap items-center justify-between gap-4 text-sm">
          <button
            type="button"
            onClick={onBackToTracks}
            className="inline-flex items-center gap-2 font-semibold text-slate-700 hover:text-slate-900 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.backToTracks}</span>
          </button>

          {!isSamplePreview && isPaid && (
            <button
              type="button"
              onClick={() => onVerifyId(certificate.certificateId)}
              className="font-semibold text-blue-700 hover:underline underline-offset-4 cursor-pointer"
            >
              {t.openVerifyLookup}
            </button>
          )}
        </div>
      </div>
    </main>
  );
};
