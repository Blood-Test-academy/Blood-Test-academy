import React, { useMemo } from 'react';
import QRCode from 'qrcode';
import { IssuedCertificate } from '../types/certification';
import { buildCertificateVerifyUrl } from '../utils/registry';

interface CertificateDocumentProps {
  certificate: IssuedCertificate;
  certRef?: React.RefObject<HTMLDivElement | null>;
}

/**
 * Generates a real ISO-18004 scannable QR code SVG path encoding the certificate's
 * cross-device verification URL so any mobile scanner opens and validates the credential.
 */
function buildQrSvgPath(url: string): { size: number; path: string } {
  const qr = QRCode.create(url, { errorCorrectionLevel: 'L' });
  const size = qr.modules.size;
  const data = qr.modules.data;
  const parts: string[] = [];

  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      if (data[row * size + col]) {
        parts.push(`M${col},${row}h1v1h-1z`);
      }
    }
  }

  return { size, path: parts.join('') };
}

export const CertificateDocument: React.FC<CertificateDocumentProps> = ({
  certificate,
  certRef,
}) => {
  const verifyUrl = useMemo(
    () => buildCertificateVerifyUrl(certificate),
    [certificate]
  );

  const qrSvg = useMemo(() => buildQrSvgPath(verifyUrl), [verifyUrl]);

  return (
    <div
      ref={certRef}
      className="print-only-certificate relative w-[920px] h-[640px] bg-white text-slate-900 select-none overflow-hidden shadow-xl border border-slate-300"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      {/* Subtle architectural background frame */}
      <div className="absolute inset-4 border-2 border-slate-900 pointer-events-none" />
      <div className="absolute inset-6 border border-amber-700/60 pointer-events-none" />

      {/* Corner ornamental L-brackets */}
      <div className="absolute top-3 left-3 w-5 h-5 border-t-4 border-l-4 border-blue-800 pointer-events-none" />
      <div className="absolute top-3 right-3 w-5 h-5 border-t-4 border-r-4 border-blue-800 pointer-events-none" />
      <div className="absolute bottom-3 left-3 w-5 h-5 border-b-4 border-l-4 border-blue-800 pointer-events-none" />
      <div className="absolute bottom-3 right-3 w-5 h-5 border-b-4 border-r-4 border-blue-800 pointer-events-none" />

      {/* Main layout */}
      <div className="relative h-full px-14 py-10 flex flex-col justify-between">
        {/* Header Crest & Academy Title */}
        <div className="flex items-start justify-between border-b border-slate-200 pb-5">
          <div className="flex items-center gap-4">
            {/* Academy Clinical Crest SVG */}
            <svg
              width="52"
              height="52"
              viewBox="0 0 52 52"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="52" height="52" rx="10" fill="#0F172A" />
              <path
                d="M26 11C26 11 17 22.5 17 28.5C17 33.4706 21.0294 37.5 26 37.5C30.9706 37.5 35 33.4706 35 28.5C35 22.5 26 11 26 11Z"
                fill="#DC2626"
              />
              <path
                d="M26 21V31M21 26H31"
                stroke="#FFFFFF"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
            <div>
              <p className="font-display text-lg font-bold tracking-tight text-slate-900">
                Blood Test Academy
              </p>
              <p className="text-xs tracking-wider uppercase text-slate-600 font-medium">
                Clinical Diagnostics &amp; Laboratory Competency Board
              </p>
            </div>
          </div>

          <div className="text-right">
            <p className="text-[11px] uppercase tracking-widest text-slate-500 font-medium">
              Credential ID
            </p>
            <p className="font-mono-tabular text-sm font-semibold text-slate-900 mt-0.5">
              {certificate.certificateId}
            </p>
          </div>
        </div>

        {/* Center Body */}
        <div className="text-center my-auto py-3">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-blue-800">
            Certificate of Clinical Competency
          </p>
          <p className="text-sm text-slate-600 mt-3.5">This credential is proudly awarded to</p>

          <h2
            className="font-certificate-serif text-5xl font-bold text-slate-900 mt-2.5 pb-2 px-8 inline-block border-b-2 border-amber-700/50 tracking-tight"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            {certificate.candidateName}
          </h2>

          {certificate.affiliation && (
            <p className="text-xs text-slate-500 mt-2">
              {certificate.role} · {certificate.affiliation}
            </p>
          )}

          <p className="text-sm text-slate-600 mt-4 max-w-xl mx-auto leading-relaxed">
            for successfully passing the standardized online clinical diagnostics evaluation and
            demonstrating practical theoretical mastery in
          </p>

          <h3 className="font-display text-2xl font-bold text-blue-900 mt-2.5 tracking-tight">
            {certificate.skillTitle}
          </h3>

          <div className="mt-3.5 flex items-center justify-center gap-4 text-xs font-medium text-slate-700">
            <span>Domain: {certificate.domainLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">
              Score: {certificate.score}/{certificate.totalQuestions} ({certificate.percentage}%)
            </span>
            <span aria-hidden="true">·</span>
            <span>Standing: {certificate.gradeLabel}</span>
          </div>
        </div>

        {/* Footer Signatures, Official Seal & Real Scannable QR Code */}
        <div className="flex items-end justify-between border-t border-slate-200 pt-4">
          {/* Date */}
          <div className="w-44">
            <p className="font-mono-tabular text-sm font-semibold text-slate-900">
              {certificate.issuedDateFormatted}
            </p>
            <div className="border-t border-slate-400 mt-1.5 pt-1">
              <p className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">
                Date of Issuance
              </p>
            </div>
          </div>

          {/* Center Official Embossed Seal */}
          <div className="flex flex-col items-center">
            <svg
              width="70"
              height="70"
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="40" cy="40" r="36" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
              <circle
                cx="40"
                cy="40"
                r="29"
                stroke="#92400E"
                strokeWidth="1.2"
                strokeDasharray="3 2"
              />
              <path
                d="M28 40L36 48L53 31"
                stroke="#92400E"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-amber-900 mt-1">
              Verified Seal
            </span>
          </div>

          {/* Signatory + Real Scannable Verification QR Code */}
          <div className="flex items-end gap-5">
            <div className="w-44 text-right">
              <p
                className="font-certificate-serif text-xl italic font-semibold text-slate-900"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Dr. R. K. Verma, MD
              </p>
              <div className="border-t border-slate-400 mt-1 pt-1">
                <p className="text-[11px] uppercase tracking-wider text-slate-500 font-medium">
                  Academic Director · Pathology
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center shrink-0">
              <div
                className="p-1 border border-slate-300 bg-white rounded-sm"
                title={`Scan to verify ${certificate.certificateId}`}
              >
                <svg
                  width="88"
                  height="88"
                  viewBox={`-2 -2 ${qrSvg.size + 4} ${qrSvg.size + 4}`}
                  shapeRendering="crispEdges"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label={`Verification QR code for ${certificate.certificateId}`}
                >
                  <rect
                    x="-2"
                    y="-2"
                    width={qrSvg.size + 4}
                    height={qrSvg.size + 4}
                    fill="#FFFFFF"
                  />
                  <path d={qrSvg.path} fill="#0F172A" />
                </svg>
              </div>
              <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-500 mt-1">
                Scan to Verify
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
