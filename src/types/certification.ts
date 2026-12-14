export type DomainCategory =
  | 'all'
  | 'medical-lab-technology'
  | 'phlebotomy'
  | 'hematology'
  | 'biochemistry'
  | 'immunohematology';

export interface Question {
  id: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  topic: string;
}

export interface SkillTrack {
  id: string;
  code: string;
  domainSlug: DomainCategory;
  domainLabel: string;
  skillSlug: string;
  title: string;
  shortSummary: string;
  durationMinutes: number;
  passPercentage: number;
  questionCount: number;
  targetAudience: string;
  imagePath?: string;
  syllabus: string[];
  questions: Question[];
}

export interface IssuedCertificate {
  certificateId: string;
  candidateName: string;
  email: string;
  affiliation: string;
  role: string;
  skillTitle: string;
  domainLabel: string;
  trackCode: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  gradeLabel: string;
  issuedAtIso: string;
  issuedDateFormatted: string;
}

export type Language = 'en' | 'hi';

export interface UrlContext {
  domainParam: string | null;
  skillNameParam: string | null;
  verifyParam: string | null;
  certDataParam: string | null;
  utmSource: string | null;
  langParam: Language | null;
}

export type AppView = 'landing' | 'assessment' | 'results' | 'certificate' | 'verify';
