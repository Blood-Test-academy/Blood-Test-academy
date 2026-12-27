import { IssuedCertificate, Language, SkillTrack, UrlContext } from '../types/certification';
import { SKILL_TRACKS } from '../data/tracks';

const STORAGE_KEY = 'bta_issued_certificates_v1';
const LANG_STORAGE_KEY = 'bta_language_v1';
const SUPABASE_URL = 'https://moyabjkzbvmbbmhzocyl.supabase.co';
const SUPABASE_KEY = 'sb_publishable_z64_PjvocqLs7c6qycelOg_NPz7Bg8Q';

const SEED_CERTIFICATES: IssuedCertificate[] = [
  {
    certificateId: 'BTA-MLT-2026-DEMO',
    candidateName: 'Aarav Sharma',
    email: 'aarav.sharma@diagnostics-demo.in',
    affiliation: 'National Diagnostic Centre, Lucknow',
    role: 'Lab Technician',
    skillTitle: 'Medical Laboratory Technology Fundamentals',
    domainLabel: 'Medical Lab Technology',
    trackCode: 'MLT',
    score: 9,
    totalQuestions: 10,
    percentage: 90,
    gradeLabel: 'Passed with Distinction',
    issuedAtIso: '2026-11-23T10:30:00.000Z',
    issuedDateFormatted: '23 November 2026',
  },
  {
    certificateId: 'BTA-PHL-2026-8412',
    candidateName: 'Priya Verma',
    email: 'priya.verma@diagnostics-demo.in',
    affiliation: 'City Pathology Lab, Pune',
    role: 'Phlebotomist',
    skillTitle: 'Phlebotomy & Venipuncture Mastery',
    domainLabel: 'Phlebotomy & Collection',
    trackCode: 'PHL',
    score: 8,
    totalQuestions: 10,
    percentage: 80,
    gradeLabel: 'Passed with Merit',
    issuedAtIso: '2026-12-01T14:15:00.000Z',
    issuedDateFormatted: '1 December 2026',
  },
];

export function formatSkillSlug(raw: string): string {
  return raw
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseUrlContext(): UrlContext {
  const params = new URLSearchParams(window.location.search);
  const rawLang = params.get('lang')?.toLowerCase();
  const langParam: Language | null =
    rawLang === 'hi' || rawLang === 'en' ? rawLang : null;

  return {
    domainParam: params.get('domain'),
    skillNameParam: params.get('skill_name'),
    verifyParam: params.get('verify'),
    certDataParam: params.get('d'),
    utmSource: params.get('utm_source'),
    langParam,
  };
}

export function getInitialLanguage(urlLang: Language | null): Language {
  if (urlLang) return urlLang;
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'hi' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

export function saveLanguagePreference(lang: Language): void {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage access errors
  }
}

export function resolveInitialTrack(context: UrlContext): {
  track: SkillTrack;
  displaySkillTitle: string;
} {
  const { domainParam, skillNameParam } = context;

  if (skillNameParam) {
    const normalizedInput = formatSkillSlug(skillNameParam).toLowerCase();
    const bySkill = SKILL_TRACKS.find(
      (t) =>
        t.skillSlug.toLowerCase() === skillNameParam.toLowerCase() ||
        t.title.toLowerCase() === normalizedInput ||
        normalizedInput.includes(t.code.toLowerCase())
    );
    if (bySkill) {
      return { track: bySkill, displaySkillTitle: bySkill.title };
    }
  }

  if (domainParam) {
    const byDomain = SKILL_TRACKS.find(
      (t) => t.domainSlug.toLowerCase() === domainParam.toLowerCase()
    );
    if (byDomain) {
      return {
        track: byDomain,
        displaySkillTitle: skillNameParam ? formatSkillSlug(skillNameParam) : byDomain.title,
      };
    }
  }

  return {
    track: SKILL_TRACKS[0],
    displaySkillTitle: skillNameParam ? formatSkillSlug(skillNameParam) : SKILL_TRACKS[0].title,
  };
}

export function getAllCertificates(): IssuedCertificate[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [...SEED_CERTIFICATES];
    }
    const parsed = JSON.parse(raw) as IssuedCertificate[];
    const merged = [...parsed];
    for (const seed of SEED_CERTIFICATES) {
      if (!merged.some((item) => item.certificateId === seed.certificateId)) {
        merged.push(seed);
      }
    }
    return merged;
  } catch {
    return [...SEED_CERTIFICATES];
  }
}

export function saveCertificate(cert: IssuedCertificate): void {
  try {
    const existing = getAllCertificates().filter(
      (c) => !SEED_CERTIFICATES.some((s) => s.certificateId === c.certificateId)
    );
    const updated = [cert, ...existing];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function findCertificateById(certId: string): IssuedCertificate | null {
  const normalized = certId.trim().toUpperCase();
  if (!normalized) return null;
  return (
    getAllCertificates().find((c) => c.certificateId.toUpperCase() === normalized) ?? null
  );
}

export async function findSharedCertificateById(certId: string): Promise<IssuedCertificate | null> {
  const normalized = certId.trim().toUpperCase();
  if (!normalized) return null;
  const response = await fetch(`${SUPABASE_URL}/rest/v1/certificates?select=*&certificate_id=eq.${encodeURIComponent(normalized)}&limit=1`, {
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` }
  });
  if (!response.ok) throw new Error('Shared registry request failed');
  const rows = await response.json() as Array<Record<string, unknown>>;
  const row = rows[0];
  if (!row) return null;
  return {
    certificateId: String(row.certificate_id), candidateName: String(row.candidate_name), email: '',
    affiliation: String(row.affiliation ?? ''), role: String(row.role ?? ''),
    skillTitle: String(row.skill_title), domainLabel: String(row.domain_label ?? ''),
    trackCode: String(row.track_code ?? ''), score: Number(row.score ?? 0),
    totalQuestions: Number(row.total_questions ?? 0), percentage: Number(row.percentage ?? 0),
    gradeLabel: String(row.grade_label ?? ''), issuedAtIso: String(row.issued_at ?? ''),
    issuedDateFormatted: String(row.issued_date ?? ''),
  };
}

export function generateCertificateId(trackCode: string): string {
  const year = new Date().getFullYear();
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 5; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `BTA-${trackCode}-${year}-${suffix}`;
}

export function getGradeLabel(percentage: number): string {
  if (percentage >= 90) return 'Passed with Distinction';
  if (percentage >= 80) return 'Passed with Merit';
  return 'Certified Competency';
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(token: string): string {
  const padded = token.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((token.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function buildCertificateVerifyUrl(cert: IssuedCertificate): string {
  const compact = {
    i: cert.certificateId,
    n: cert.candidateName,
    s: cert.skillTitle,
    dl: cert.domainLabel,
    tc: cert.trackCode,
    sc: cert.score,
    tq: cert.totalQuestions,
    p: cert.percentage,
    g: cert.gradeLabel,
    dt: cert.issuedDateFormatted,
    a: cert.affiliation || '',
    r: cert.role || '',
  };
  const encoded = toBase64Url(JSON.stringify(compact));
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  return `${origin}${pathname}?verify=${encodeURIComponent(cert.certificateId)}&d=${encoded}`;
}

export function decodeAndStoreCertificateToken(
  verifyId: string,
  token: string
): IssuedCertificate | null {
  try {
    const json = fromBase64Url(token);
    const data = JSON.parse(json) as {
      i?: string;
      n?: string;
      s?: string;
      dl?: string;
      tc?: string;
      sc?: number;
      tq?: number;
      p?: number;
      g?: string;
      dt?: string;
      a?: string;
      r?: string;
    };
    if (!data.i || !data.n || !data.s || data.i.toUpperCase() !== verifyId.trim().toUpperCase()) {
      return null;
    }
    const cert: IssuedCertificate = {
      certificateId: data.i,
      candidateName: data.n,
      email: 'verified@bloodtestacademy.org',
      affiliation: data.a ?? '',
      role: data.r ?? 'Medical Lab Technician',
      skillTitle: data.s,
      domainLabel: data.dl ?? 'Medical Lab Technology',
      trackCode: data.tc ?? 'MLT',
      score: typeof data.sc === 'number' ? data.sc : 0,
      totalQuestions: typeof data.tq === 'number' ? data.tq : 10,
      percentage: typeof data.p === 'number' ? data.p : 0,
      gradeLabel: data.g ?? 'Certified Competency',
      issuedAtIso: new Date().toISOString(),
      issuedDateFormatted: data.dt ?? '',
    };
    if (!findCertificateById(cert.certificateId)) {
      saveCertificate(cert);
    }
    return cert;
  } catch {
    return null;
  }
}
