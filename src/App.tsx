import { useEffect, useMemo, useState } from 'react';
import { SKILL_TRACKS } from './data/tracks';
import { getLocalizedTrack } from './data/tracksHindi';
import { AppView, IssuedCertificate, Language, SkillTrack } from './types/certification';
import {
  decodeAndStoreCertificateToken,
  getInitialLanguage,
  parseUrlContext,
  resolveInitialTrack,
  saveLanguagePreference,
} from './utils/registry';
import { Navbar } from './components/Navbar';
import { LandingView } from './components/LandingView';
import { AssessmentView } from './components/AssessmentView';
import { ResultsView } from './components/ResultsView';
import { CertificateView } from './components/CertificateView';
import { VerifyView } from './components/VerifyView';
import { AdminPanelView } from './components/AdminPanelView';

function resolvePendingPaidCertificate(): IssuedCertificate | null {
  const params = new URLSearchParams(window.location.search);
  if (params.get('payment') !== 'success') return null;

  const rawCert = localStorage.getItem('bta_pending_cert_data');
  if (!rawCert) return null;

  try {
    const parsed = JSON.parse(rawCert) as IssuedCertificate;
    if (parsed && parsed.certificateId) {
      localStorage.setItem(`bta_paid_${parsed.certificateId}`, 'true');
      localStorage.removeItem('bta_pending_cert_id');
      localStorage.removeItem('bta_pending_cert_data');
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}

function isAdminUrl(): boolean {
  const params = new URLSearchParams(window.location.search);
  return params.get('admin') === 'bta199';
}

export function App() {
  const [urlContext] = useState(() => {
    const ctx = parseUrlContext();
    if (ctx.verifyParam && ctx.certDataParam) {
      decodeAndStoreCertificateToken(ctx.verifyParam, ctx.certDataParam);
    }
    return ctx;
  });

  const [initialPaidCert] = useState<IssuedCertificate | null>(() =>
    resolvePendingPaidCertificate()
  );

  const [isAdminMode, setIsAdminMode] = useState<boolean>(() => isAdminUrl());

  const initialResolution = resolveInitialTrack(urlContext);
  const [language, setLanguage] = useState<Language>(() =>
    getInitialLanguage(urlContext.langParam)
  );
  const [selectedTrackId, setSelectedTrackId] = useState<string>(initialResolution.track.id);
  const [customUrlSkillTitle, setCustomUrlSkillTitle] = useState<string | null>(
    initialResolution.displaySkillTitle !== initialResolution.track.title
      ? initialResolution.displaySkillTitle
      : null
  );
  const [currentView, setCurrentView] = useState<AppView>(() => {
    if (initialPaidCert) return 'certificate';
    return urlContext.verifyParam ? 'verify' : 'landing';
  });
  const [assessmentAnswers, setAssessmentAnswers] = useState<Record<string, number>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [activeCertificate, setActiveCertificate] = useState<IssuedCertificate | null>(
    initialPaidCert
  );
  const [isSamplePreview, setIsSamplePreview] = useState(false);
  const [verifySeedId, setVerifySeedId] = useState<string>(urlContext.verifyParam ?? '');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView, isAdminMode]);
useEffect(() => {
    if (!initialPaidCert) return;

    const trackedKey = `bta_purchase_tracked_${initialPaidCert.certificateId}`;
    if (localStorage.getItem(trackedKey)) return;

    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'Purchase', {
        value: 199.00,
        currency: 'INR',
        content_name: initialPaidCert.skillTitle,
      });
      localStorage.setItem(trackedKey, 'true');
    }
  }, [initialPaidCert]);  

  const localizedTracks = useMemo(
    () => SKILL_TRACKS.map((track) => getLocalizedTrack(track, language)),
    [language]
  );

  const canonicalSelectedTrack = useMemo(
    () => SKILL_TRACKS.find((t) => t.id === selectedTrackId) ?? SKILL_TRACKS[0],
    [selectedTrackId]
  );

  const localizedSelectedTrack = useMemo(
    () => localizedTracks.find((t) => t.id === selectedTrackId) ?? localizedTracks[0],
    [localizedTracks, selectedTrackId]
  );

  const displaySkillTitle =
    language === 'en' && customUrlSkillTitle
      ? customUrlSkillTitle
      : localizedSelectedTrack.title;

  const canonicalEnglishSkillTitle = customUrlSkillTitle ?? canonicalSelectedTrack.title;

  const handleChangeLanguage = (nextLang: Language) => {
    setLanguage(nextLang);
    saveLanguagePreference(nextLang);
  };

  const syncTrackUrl = (track: SkillTrack) => {
    const nextParams = new URLSearchParams(window.location.search);
    nextParams.set('domain', track.domainSlug);
    nextParams.set('skill_name', track.skillSlug);
    nextParams.delete('verify');
    const nextUrl = `${window.location.pathname}?${nextParams.toString()}`;
    window.history.replaceState({}, '', nextUrl);
  };

  const handleSelectTrack = (track: SkillTrack) => {
    setSelectedTrackId(track.id);
    setCustomUrlSkillTitle(null);
    syncTrackUrl(track);
    const el = document.getElementById('curriculum');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleStartAssessment = (track: SkillTrack = localizedSelectedTrack) => {
    setIsAdminMode(false);
    if (track.id !== selectedTrackId) {
      setSelectedTrackId(track.id);
      setCustomUrlSkillTitle(null);
      syncTrackUrl(track);
    }
    setAssessmentAnswers({});
    setElapsedSeconds(0);
    setIsSamplePreview(false);
    setCurrentView('assessment');
  };

  const handleAssessmentComplete = (answers: Record<string, number>, durationSecs: number) => {
    setAssessmentAnswers(answers);
    setElapsedSeconds(durationSecs);
    setCurrentView('results');
  };

  const handleCertificateIssued = (cert: IssuedCertificate) => {
    setIsAdminMode(false);
    setActiveCertificate(cert);
    setIsSamplePreview(false);
    setCurrentView('certificate');
  };

  const handlePreviewSampleCertificate = (track: SkillTrack) => {
    const canonical =
      SKILL_TRACKS.find((t) => t.id === track.id) ?? canonicalSelectedTrack;
    const sampleCert: IssuedCertificate = {
      certificateId: `BTA-${canonical.code}-${new Date().getFullYear()}-SAMPLE`,
      candidateName: 'Sample Candidate Name',
      email: 'candidate@bloodtestacademy.org',
      affiliation: 'Blood Test Academy Diagnostic Program',
      role: 'Medical Lab Technician',
      skillTitle:
        canonical.id === selectedTrackId && customUrlSkillTitle
          ? customUrlSkillTitle
          : canonical.title,
      domainLabel: canonical.domainLabel,
      trackCode: canonical.code,
      score: 9,
      totalQuestions: 10,
      percentage: 90,
      gradeLabel: 'Passed with Distinction',
      issuedAtIso: new Date().toISOString(),
      issuedDateFormatted: new Date().toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    };
    setActiveCertificate(sampleCert);
    setIsSamplePreview(true);
    setCurrentView('certificate');
  };

  const handleNavigateLanding = (sectionId?: string) => {
    setIsAdminMode(false);
    setCurrentView('landing');
    if (sectionId) {
      window.setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    }
  };

  const handleOpenVerify = (certId?: string) => {
    setIsAdminMode(false);
    setVerifySeedId(certId ?? '');
    setCurrentView('verify');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        currentView={currentView}
        language={language}
        onNavigateLanding={handleNavigateLanding}
        onStartAssessment={() => handleStartAssessment(localizedSelectedTrack)}
        onOpenVerify={() => handleOpenVerify()}
      />

      {isAdminMode ? (
        <AdminPanelView
          onGenerateCertificate={handleCertificateIssued}
          onExitAdmin={() => handleNavigateLanding()}
        />
      ) : (
        <>
          {currentView === 'landing' && (
            <LandingView
              tracks={localizedTracks}
              selectedTrack={localizedSelectedTrack}
              displaySkillTitle={displaySkillTitle}
              language={language}
              onChangeLanguage={handleChangeLanguage}
              onSelectTrack={handleSelectTrack}
              onStartAssessment={handleStartAssessment}
              onOpenVerify={() => handleOpenVerify()}
              onPreviewSampleCertificate={handlePreviewSampleCertificate}
            />
          )}

          {currentView === 'assessment' && (
            <AssessmentView
              track={localizedSelectedTrack}
              displaySkillTitle={displaySkillTitle}
              language={language}
              onChangeLanguage={handleChangeLanguage}
              onComplete={handleAssessmentComplete}
              onExit={() => handleNavigateLanding()}
            />
          )}

          {currentView === 'results' && (
            <ResultsView
              track={localizedSelectedTrack}
              canonicalEnglishSkillTitle={canonicalEnglishSkillTitle}
              displaySkillTitle={displaySkillTitle}
              canonicalEnglishDomainLabel={canonicalSelectedTrack.domainLabel}
              language={language}
              onChangeLanguage={handleChangeLanguage}
              answers={assessmentAnswers}
              elapsedSeconds={elapsedSeconds}
              onRetake={() => handleStartAssessment(localizedSelectedTrack)}
              onCertificateIssued={handleCertificateIssued}
              onBackToTracks={() => handleNavigateLanding('tracks')}
            />
          )}

          {currentView === 'certificate' && activeCertificate && (
            <CertificateView
              certificate={activeCertificate}
              language={language}
              onChangeLanguage={handleChangeLanguage}
              isSamplePreview={isSamplePreview}
              onStartFromPreview={() => handleStartAssessment(localizedSelectedTrack)}
              onVerifyId={(id) => handleOpenVerify(id)}
              onBackToTracks={() => handleNavigateLanding('tracks')}
            />
          )}

          {currentView === 'verify' && (
            <VerifyView
              initialCertId={verifySeedId}
              language={language}
              onChangeLanguage={handleChangeLanguage}
              onBackToTracks={() => handleNavigateLanding()}
              onViewFullCertificate={(cert) => {
                setActiveCertificate(cert);
                setIsSamplePreview(false);
                setCurrentView('certificate');
              }}
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;
