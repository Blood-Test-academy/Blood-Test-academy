import React, { useEffect, useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import {
  ArrowLeft,
  Check,
  Download,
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

  const t = UI_TRANSLATIONS[language].certificate;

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

  const handleDownloadPng = async () => {
    if (!certRef.current) return;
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
    window.print();
  };

  const handleCopyVerifyLink = async () => {
    const url = buildCertificateVerifyUrl(certificate);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50 py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="no-print flex justify-end mb-4">
          <LanguageToggle language={language} onChangeLanguage={onChangeLanguage} />
        </div>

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
            className="relative"
          >
            <div
              style={{
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
                width: 920,
                height: 640,
              }}
            >
              <CertificateDocument certificate={certificate} certRef={certRef} />
            </div>
          </div>
        </div>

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

          {!isSamplePreview && (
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
